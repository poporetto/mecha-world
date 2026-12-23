// Chunk store + block queries + voxel destruction + DDA raycast.
// Pure logic, no rendering — designed so it can run on any platform later.

import { B, isCloth, isFoliage, isFurniture, isSolid, isTree, lampReach } from './blocks';
import { CS, H, generateChunkData } from './worldgen';

export interface RayHit {
  x: number; y: number; z: number; // block coords
  px: number; py: number; pz: number; // hit point
  dist: number;
}

export interface DestroyResult {
  count: number;
  ids: number[]; // sample of destroyed block ids (for debris colors)
  dirty: Set<string>;
  cx: number; cy: number; cz: number;
}

export type CutBlock = [number, number, number, number];
export interface CutResult { blocks: CutBlock[]; dirty: Set<string> }

const SOLID = Uint8Array.from({ length: 256 }, (_, id) => (isSolid(id) ? 1 : 0));

/**
 * Working space for walking connected blocks inside a square column of the
 * world. Cells are numbered rather than named: these walks visit tens of
 * thousands of blocks, and keying each one with a string froze the game for
 * a tenth of a second or more every time a building was cut.
 */
class Flood {
  /** Which group reached a cell, 0 for none. */
  seen = new Uint16Array(0);
  stack = new Int32Array(0);
  found = new Int32Array(0);
  columns = new Uint8Array(0);
  /** Steps to the cell above, and to the next row in z. */
  up = 0;
  across = 0;
  /** One past the last cell. */
  top = 0;
  private bound = 0;
  private cx = 0; private cz = 0;
  private ox = 0; private oz = 0;
  private world!: World;
  private chunks: (Uint8Array | null)[] = [];
  private wide = 0;
  private c0x = 0; private c0z = 0;

  open(world: World, cx: number, cz: number, bound: number): this {
    // one cell past the bound is visited, one past that is looked at
    const side = bound * 2 + 5;
    this.world = world;
    this.bound = bound;
    this.cx = cx; this.cz = cz;
    this.ox = cx - bound - 2; this.oz = cz - bound - 2;
    this.across = side;
    this.up = side * side;
    this.top = this.up * H;
    if (this.seen.length < this.top) {
      this.seen = new Uint16Array(this.top);
      this.stack = new Int32Array(this.top);
      this.found = new Int32Array(this.top);
      this.columns = new Uint8Array(this.up);
    } else {
      this.seen.fill(0, 0, this.top);
    }
    this.c0x = Math.floor(this.ox / CS); this.c0z = Math.floor(this.oz / CS);
    this.wide = Math.floor((this.ox + side) / CS) - this.c0x + 1;
    this.chunks.length = 0;
    return this;
  }

  at(x: number, y: number, z: number): number {
    return y * this.up + (z - this.oz) * this.across + (x - this.ox);
  }
  xOf(i: number): number { return (i % this.across) + this.ox; }
  yOf(i: number): number { return Math.floor(i / this.up); }
  zOf(i: number): number { return Math.floor((i % this.up) / this.across) + this.oz; }
  outside(x: number, z: number): boolean {
    return Math.abs(x - this.cx) > this.bound || Math.abs(z - this.cz) > this.bound;
  }

  solid(i: number): boolean {
    const x = this.xOf(i), z = this.zOf(i);
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    const k = (cz - this.c0z) * this.wide + (cx - this.c0x);
    // fetched only when reached: asking for a chunk can mean generating it
    const c = this.chunks[k] ??= this.world.getChunk(cx, cz);
    return SOLID[c[(this.yOf(i) * CS + (z - cz * CS)) * CS + (x - cx * CS)]] === 1;
  }
}

/** Lamps above this are signs on a skyline, not light on a street. */
export const LIT_HEIGHT = 26;

export class World {
  chunks = new Map<string, Uint8Array>();

  key(cx: number, cz: number): string {
    return cx + ',' + cz;
  }

  getChunk(cx: number, cz: number): Uint8Array {
    const k = this.key(cx, cz);
    let c = this.chunks.get(k);
    if (!c) {
      c = generateChunkData(cx, cz);
      this.chunks.set(k, c);
    }
    return c;
  }

  hasChunk(cx: number, cz: number): boolean {
    return this.chunks.has(this.key(cx, cz));
  }

  getBlock(x: number, y: number, z: number): number {
    if (y < 0) return B.Dirt; // bedrock — nothing falls through
    if (y >= H) return B.Air;
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    const c = this.getChunk(cx, cz);
    const lx = x - cx * CS, lz = z - cz * CS;
    return c[(y * CS + lz) * CS + lx];
  }

  setBlock(x: number, y: number, z: number, id: number): void {
    if (y < 0 || y >= H) return;
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    const c = this.getChunk(cx, cz);
    const lx = x - cx * CS, lz = z - cz * CS;
    const i = (y * CS + lz) * CS + lx;
    // A lamp going out, or coming back, darkens ground well past the blocks
    // around it, so every chunk its light reached has to be redrawn.
    const reach = Math.max(lampReach(c[i]), lampReach(id));
    c[i] = id;
    if (!reach || y >= LIT_HEIGHT) return;
    this.lamps.delete(this.key(cx, cz));
    for (const dx of [-reach, 0, reach]) for (const dz of [-reach, 0, reach]) {
      this.relit.add(this.key(Math.floor((x + dx) / CS), Math.floor((z + dz) / CS)));
    }
  }

  /** Chunks whose lamplight has changed since the streamer last asked. */
  readonly relit = new Set<string>();
  private lamps = new Map<string, number[]>();

  /**
   * Everything in a chunk that lights the street, as x, y, z, reach in world
   * blocks. Shop fronts are a whole wall of glass; one pane in three speaks
   * for them.
   */
  lampsIn(cx: number, cz: number): number[] {
    const key = this.key(cx, cz);
    let list = this.lamps.get(key);
    if (list) return list;
    list = [];
    const c = this.getChunk(cx, cz);
    for (let y = 1, i = CS * CS; y < LIT_HEIGHT; y++) for (let lz = 0; lz < CS; lz++) for (let lx = 0; lx < CS; lx++, i++) {
      const reach = lampReach(c[i]);
      if (!reach || (c[i] === B.Shop && (y !== 2 || (lx + lz) % 3))) continue;
      list.push(cx * CS + lx, y, cz * CS + lz, reach);
    }
    this.lamps.set(key, list);
    return list;
  }

  // The AO and crown stencils also sample the diagonal chunk at corners.
  private markDirty(x: number, z: number, keys: Set<string>): void {
    const cx = Math.floor(x / CS), cz = Math.floor(z / CS);
    const lx = x - cx * CS, lz = z - cz * CS;
    const dx = lx === 0 ? -1 : lx === CS - 1 ? 1 : 0;
    const dz = lz === 0 ? -1 : lz === CS - 1 ? 1 : 0;
    keys.add(this.key(cx, cz));
    if (dx) keys.add(this.key(cx + dx, cz));
    if (dz) keys.add(this.key(cx, cz + dz));
    if (dx && dz) keys.add(this.key(cx + dx, cz + dz));
  }

  dirtyKeysFor(x: number, z: number): string[] {
    const keys = new Set<string>();
    this.markDirty(x, z, keys);
    return [...keys];
  }

  solidAt(x: number, y: number, z: number): boolean {
    return isSolid(this.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)));
  }

  // Standing height (top of highest solid block + 1) scanning down from `from`.
  groundHeight(x: number, z: number, from = H - 1): number {
    const bx = Math.floor(x), bz = Math.floor(z);
    for (let y = Math.min(from, H - 1); y >= 0; y--) {
      if (isSolid(this.getBlock(bx, y, bz))) return y + 1;
    }
    return 0;
  }

  destroySphere(px: number, py: number, pz: number, r: number): DestroyResult {
    const dirty = new Set<string>();
    const ids: number[] = [];
    let count = 0;
    const r2 = r * r;
    const x0 = Math.floor(px - r), x1 = Math.ceil(px + r);
    const y0 = Math.max(1, Math.floor(py - r)), y1 = Math.min(H - 1, Math.ceil(py + r));
    const z0 = Math.floor(pz - r), z1 = Math.ceil(pz + r);
    for (let y = y0; y <= y1; y++) {
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          const dx = x + 0.5 - px, dy = y + 0.5 - py, dz = z + 0.5 - pz;
          if (dx * dx + dy * dy + dz * dz > r2) continue;
          const id = this.getBlock(x, y, z);
          if (id === B.Air || id === B.Water) continue;
          this.setBlock(x, y, z, B.Air);
          count++;
          if (ids.length < 6) ids.push(id);
          this.markDirty(x, z, dirty);
        }
      }
    }
    return { count, ids, dirty, cx: px, cy: py, cz: pz };
  }

  /** A lamp's housing or a transformer: masonry by id, but only a post holds it. */
  private onPost(x: number, y: number, z: number, id: number): boolean {
    if (y > 10 || (id !== B.Roof && id !== B.Steel)) return false;
    const under = this.getBlock(x, y - 1, z);
    return under === B.Pole || under === B.BlockWall;
  }

  /**
   * What a body this size flattens by being here. Null when something it
   * cannot go through (a wall, a roof, a kerb) is in the way as well: trees
   * and street furniture give, buildings do not.
   *
   * It takes the whole thing, not a body-shaped bite: a tree goes down trunk
   * and crown, a lamp goes down with its head, so nothing is left hanging.
   */
  crush(px: number, py: number, pz: number, half: number, height: number, treesOnly = false):
    { ids: number[]; count: number; dirty: Set<string>; tree: boolean } | null {
    const hits: [number, number, number, number][] = [];
    const x0 = Math.floor(px - half), x1 = Math.floor(px + half);
    const y0 = Math.floor(py), y1 = Math.floor(py + height - 0.01);
    const z0 = Math.floor(pz - half), z1 = Math.floor(pz + half);
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const id = this.getBlock(x, y, z);
      if (!isSolid(id)) continue;
      if (!isTree(id) && (treesOnly || !(isFurniture(id) || this.onPost(x, y, z, id)))) return null;
      hits.push([x, y, z, id]);
    }
    if (!hits.length) return null;

    const dirty = new Set<string>();
    const ids: number[] = [];
    let count = 0, tree = false;
    const take = (x: number, y: number, z: number, id: number): void => {
      this.setBlock(x, y, z, B.Air);
      this.markDirty(x, z, dirty);
      if (ids.length < 8) ids.push(id);
      count++;
    };
    for (const [hx, hy, hz, hid] of hits) {
      if (this.getBlock(hx, hy, hz) === B.Air) continue; // went with an earlier one
      if (isTree(hid)) {
        // the connected tree, bounded so one step in a grove fells one tree
        tree = true;
        const queue: [number, number, number][] = [[hx, hy, hz]];
        const rim: [number, number, number][] = [];
        while (queue.length && count < 420) {
          const [x, y, z] = queue.pop()!;
          const id = this.getBlock(x, y, z);
          if (y < 1 || y >= H || !isTree(id)) continue;
          if (Math.abs(x - hx) > 5 || Math.abs(z - hz) > 5) { rim.push([x, y, z]); continue; }
          take(x, y, z, id);
          queue.push([x + 1, y, z], [x - 1, y, z], [x, y + 1, z], [x, y - 1, z], [x, y, z + 1], [x, y, z - 1]);
        }
        // Crowns grow into each other, so the cut can leave a slab of blossom
        // with no trunk under it any more. That comes down as well.
        const seen = new Set<string>();
        for (const start of rim) {
          const piece: [number, number, number, number][] = [];
          const open: [number, number, number][] = [start];
          let rooted = false;
          while (open.length) {
            const [x, y, z] = open.pop()!;
            const k = x + ',' + y + ',' + z;
            if (seen.has(k)) continue;
            const id = this.getBlock(x, y, z);
            if (!isTree(id)) continue;
            seen.add(k);
            if (!isFoliage(id) || piece.length > 400) { rooted = true; continue; }
            piece.push([x, y, z, id]);
            open.push([x + 1, y, z], [x - 1, y, z], [x, y + 1, z], [x, y - 1, z], [x, y, z + 1], [x, y, z - 1]);
          }
          if (!rooted) for (const [x, y, z, id] of piece) take(x, y, z, id);
        }
        continue;
      }
      if (isCloth(hid)) {
        // an awning tears off its frame around where it was caught
        for (let x = hx - 2; x <= hx + 2; x++) for (let z = hz - 2; z <= hz + 2; z++) for (let y = hy - 1; y <= hy + 1; y++) {
          if (isCloth(this.getBlock(x, y, z))) take(x, y, z, hid);
        }
        continue;
      }
      // a post: its whole column, with the housing and crossarm it carries
      const fits = (y: number): boolean => {
        const id = this.getBlock(hx, y, hz);
        return isFurniture(id) || (y <= 10 && (id === B.Roof || id === B.Steel || id === B.Red));
      };
      let bottom = hy, top = hy;
      while (bottom > 1 && fits(bottom - 1)) bottom--;
      while (top < H - 1 && fits(top + 1)) top++;
      for (let y = bottom; y <= top; y++) {
        take(hx, y, hz, this.getBlock(hx, y, hz));
        for (const [nx, nz] of [[hx + 1, hz], [hx - 1, hz], [hx, hz + 1], [hx, hz - 1]]) {
          if (y > 5 && y <= 10 && this.getBlock(nx, y, nz) === B.Steel) take(nx, y, nz, B.Steel);
        }
      }
    }
    return { ids, count, dirty, tree };
  }

  // Structural collapse: after a destruction at (px,py,pz), find connected
  // groups of blocks near the blast that no longer reach the ground and cut
  // them loose. Returns their blocks (for a falling mesh) + dirtied chunks.
  collapseScan(px: number, py: number, pz: number, r: number): CutResult | null {
    const BOUND = 48; // horizontal search limit from blast center
    const COMP_CAP = 22000; // truly huge components count as supported (bail)
    const R = Math.ceil(r) + 1;
    const cx0 = Math.floor(px), cy0 = Math.floor(py), cz0 = Math.floor(pz);
    const f = this.flood.open(this, cx0, cz0, BOUND);
    const out: CutBlock[] = [];
    const dirty = new Set<string>();
    // Whether each group found so far is held up. A group is abandoned as soon
    // as that is known, so a later one that runs into it is held up as well.
    const held: boolean[] = [true];

    for (let sy = Math.max(1, cy0 - R); sy <= Math.min(H - 1, cy0 + R + 1); sy++) {
      for (let sz = cz0 - R; sz <= cz0 + R; sz++) {
        for (let sx = cx0 - R; sx <= cx0 + R; sx++) {
          const seed = f.at(sx, sy, sz);
          if (f.seen[seed] || !f.solid(seed)) continue;
          const group = held.length;
          held.push(false);
          let head = 0, open = 0, supported = false;
          f.seen[seed] = group;
          f.stack[open++] = seed;
          while (open > 0) {
            const i = f.stack[--open];
            f.found[head++] = i;
            const x = f.xOf(i), y = f.yOf(i), z = f.zOf(i);
            if (head > COMP_CAP || y <= 1 || f.outside(x, z)) { supported = true; break; }
            // down goes on last so it comes off first: a standing building is
            // settled by one walk to the pavement instead of a tour of it
            for (const n of [i + 1, i - 1, i + f.up, i + f.across, i - f.across, i - f.up]) {
              if (n >= f.top) continue;
              const g = f.seen[n];
              if (g === group) continue;
              if (g) { if (held[g]) supported = true; continue; }
              if (!f.solid(n)) continue;
              f.seen[n] = group;
              f.stack[open++] = n;
            }
            if (supported) break;
          }
          held[group] = supported;
          if (!supported && head >= 4 && out.length + head <= 22000) this.cutLoose(f, head, out, dirty);
        }
      }
    }
    return out.length > 0 ? { blocks: out, dirty } : null;
  }

  // Foundation collapse: flood the whole connected structure touched by the
  // blast and compare its ground footings to how many vertical columns it has.
  // A sound building foots nearly every column on the ground; once the base is
  // gutted most columns hang in the air, so the whole thing topples even if a
  // stray corner still stands. Bounded by a box + block cap around the blast.
  foundationScan(px: number, pz: number, bandTop: number): CutResult | null {
    const BOUND = 26; // horizontal reach — one building, not the block
    const CAP = 40000;
    const cx = Math.floor(px), cz = Math.floor(pz);
    const seedTop = Math.min(H - 1, Math.max(4, Math.round(bandTop)) + 2);
    const f = this.flood.open(this, cx, cz, BOUND);

    // seed from solid blocks standing just above the blast band
    let open = 0;
    for (let dx = -6; dx <= 6; dx++) {
      for (let dz = -6; dz <= 6; dz++) {
        for (let dy = 0; dy <= 4 && seedTop + dy < H; dy++) {
          const i = f.at(cx + dx, seedTop + dy, cz + dz);
          if (f.seen[i] || !f.solid(i)) continue;
          f.seen[i] = 1;
          f.stack[open++] = i;
        }
      }
    }
    if (open === 0) return null;

    // flood the full connected component (up, down, sideways) within bounds
    let count = 0;
    let columns = 0; // distinct (x,z) the structure occupies
    let footed = 0;  // distinct (x,z) still resting on ground
    f.columns.fill(0);
    while (open > 0) {
      const i = f.stack[--open];
      f.found[count++] = i;
      const x = f.xOf(i), y = f.yOf(i), z = f.zOf(i);
      // Stable if it runs off to a neighbour, or is too big to be one building.
      if (count > CAP || f.outside(x, z)) return null;
      const col = i % f.up;
      if (!(f.columns[col] & 1)) { f.columns[col] |= 1; columns++; }
      // count the COLUMN once, not every block in it — counting blocks double
      // counted y=1 and y=2 and made the support ratio exceed 1.
      if (y <= 2 && !(f.columns[col] & 2)) { f.columns[col] |= 2; footed++; }
      for (const n of [i + 1, i - 1, i + f.up, i - f.up, i + f.across, i - f.across]) {
        if (n < f.up || n >= f.top || f.seen[n] || !f.solid(n)) continue;
        f.seen[n] = 1;
        f.stack[open++] = n;
      }
    }
    // Otherwise judge it on how much of its footprint still reaches the
    // ground: a real structure fails well before every last column is gone, so
    // ~30% of footings lost brings it down. Voxel buildings here are solid, so
    // a stricter bar meant a player could never realistically topple one.
    if (count < 12) return null;
    if (footed > columns * 0.7) return null;

    // critically undermined — the whole component comes down
    const out: CutBlock[] = [];
    const dirty = new Set<string>();
    this.cutLoose(f, count, out, dirty);
    return { blocks: out, dirty };
  }

  private flood = new Flood();

  /** Lift the first `count` blocks a flood found out of the world. */
  private cutLoose(f: Flood, count: number, out: CutBlock[], dirty: Set<string>): void {
    let lastCol = -1;
    for (let k = 0; k < count; k++) {
      const i = f.found[k];
      const x = f.xOf(i), y = f.yOf(i), z = f.zOf(i);
      const id = this.getBlock(x, y, z);
      out.push([x, y, z, id]);
      this.setBlock(x, y, z, B.Air);
      const col = i % f.up;
      if (col !== lastCol) { this.markDirty(x, z, dirty); lastCol = col; }
    }
  }

  // Voxel DDA raycast. dir must be normalized.
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number): RayHit | null {
    let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz);
    const stepX = dx > 0 ? 1 : -1, stepY = dy > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const tDeltaX = dx !== 0 ? Math.abs(1 / dx) : Infinity;
    const tDeltaY = dy !== 0 ? Math.abs(1 / dy) : Infinity;
    const tDeltaZ = dz !== 0 ? Math.abs(1 / dz) : Infinity;
    let tMaxX = dx !== 0 ? (dx > 0 ? (x + 1 - ox) : (ox - x)) * tDeltaX : Infinity;
    let tMaxY = dy !== 0 ? (dy > 0 ? (y + 1 - oy) : (oy - y)) * tDeltaY : Infinity;
    let tMaxZ = dz !== 0 ? (dz > 0 ? (z + 1 - oz) : (oz - z)) * tDeltaZ : Infinity;
    let t = 0;
    for (let i = 0; i < 512 && t <= maxDist; i++) {
      if (y >= 0 && y < H && isSolid(this.getBlock(x, y, z))) {
        return { x, y, z, px: ox + dx * t, py: oy + dy * t, pz: oz + dz * t, dist: t };
      }
      if (tMaxX < tMaxY && tMaxX < tMaxZ) {
        t = tMaxX; tMaxX += tDeltaX; x += stepX;
      } else if (tMaxY < tMaxZ) {
        t = tMaxY; tMaxY += tDeltaY; y += stepY;
      } else {
        t = tMaxZ; tMaxZ += tDeltaZ; z += stepZ;
      }
    }
    return null;
  }
}
