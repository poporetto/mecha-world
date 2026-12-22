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
  collapseScan(px: number, py: number, pz: number, r: number): { blocks: [number, number, number, number][]; dirty: Set<string> } | null {
    const BOUND = 48; // horizontal search limit from blast center
    const COMP_CAP = 22000; // truly huge components count as supported (bail)
    const visited = new Set<string>();
    const out: [number, number, number, number][] = [];
    const dirty = new Set<string>();

    const R = Math.ceil(r) + 1;
    const cx0 = Math.floor(px), cy0 = Math.floor(py), cz0 = Math.floor(pz);

    for (let sy = Math.max(1, cy0 - R); sy <= Math.min(H - 1, cy0 + R + 1); sy++) {
      for (let sz = cz0 - R; sz <= cz0 + R; sz++) {
        for (let sx = cx0 - R; sx <= cx0 + R; sx++) {
          if (!isSolid(this.getBlock(sx, sy, sz))) continue;
          const skey = sx + ',' + sy + ',' + sz;
          if (visited.has(skey)) continue;

          // BFS this component
          const comp: [number, number, number][] = [];
          const queue: [number, number, number][] = [[sx, sy, sz]];
          visited.add(skey);
          let supported = false;
          while (queue.length > 0) {
            const [x, y, z] = queue.pop()!;
            comp.push([x, y, z]);
            if (comp.length > COMP_CAP) { supported = true; break; }
            if (y <= 1) { supported = true; } // resting on the ground layer
            if (Math.abs(x - cx0) > BOUND || Math.abs(z - cz0) > BOUND) {
              supported = true; // reached search limit — assume anchored
              continue;
            }
            const neighbors: [number, number, number][] = [
              [x + 1, y, z], [x - 1, y, z], [x, y + 1, z], [x, y - 1, z], [x, y, z + 1], [x, y, z - 1],
            ];
            for (const [nx, ny, nz] of neighbors) {
              if (ny < 1 || ny >= H) continue;
              const nkey = nx + ',' + ny + ',' + nz;
              if (visited.has(nkey)) continue;
              if (!isSolid(this.getBlock(nx, ny, nz))) continue;
              visited.add(nkey);
              queue.push([nx, ny, nz]);
            }
          }

          if (!supported && comp.length >= 4 && out.length + comp.length <= 22000) {
            for (const [x, y, z] of comp) {
              const id = this.getBlock(x, y, z);
              out.push([x, y, z, id]);
              this.setBlock(x, y, z, B.Air);
              this.markDirty(x, z, dirty);
            }
          }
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
  foundationScan(px: number, pz: number, bandTop: number): { blocks: [number, number, number, number][]; dirty: Set<string> } | null {
    const BOUND = 26; // horizontal reach — one building, not the block
    const CAP = 40000;
    const cx = Math.floor(px), cz = Math.floor(pz);
    const seedTop = Math.min(H - 1, Math.max(4, Math.round(bandTop)) + 2);

    // seed from solid blocks standing just above the blast band
    const visited = new Set<string>();
    const queue: [number, number, number][] = [];
    for (let dx = -6; dx <= 6; dx++) {
      for (let dz = -6; dz <= 6; dz++) {
        for (let dy = 0; dy <= 4; dy++) {
          const x = cx + dx, y = seedTop + dy, z = cz + dz;
          if (y >= H || !isSolid(this.getBlock(x, y, z))) continue;
          const k = x + ',' + y + ',' + z;
          if (!visited.has(k)) { visited.add(k); queue.push([x, y, z]); }
        }
      }
    }
    if (queue.length === 0) return null;

    // flood the full connected component (up, down, sideways) within bounds
    const comp: [number, number, number][] = [];
    const columns = new Set<number>(); // distinct (x,z) the structure occupies
    const footed = new Set<number>();  // distinct (x,z) still resting on ground
    let anchored = false;
    while (queue.length > 0) {
      const [x, y, z] = queue.pop()!;
      comp.push([x, y, z]);
      if (comp.length > CAP) { anchored = true; break; }
      const col = x * 8192 + z;
      columns.add(col);
      // count the COLUMN once, not every block in it — counting blocks double
      // counted y=1 and y=2 and made the support ratio exceed 1.
      if (y <= 2) footed.add(col);
      if (Math.abs(x - cx) > BOUND || Math.abs(z - cz) > BOUND) { anchored = true; continue; }
      const nb: [number, number, number][] = [
        [x + 1, y, z], [x - 1, y, z], [x, y + 1, z], [x, y - 1, z], [x, y, z + 1], [x, y, z - 1],
      ];
      for (const [nx, ny, nz] of nb) {
        if (ny < 1 || ny >= H) continue;
        const nk = nx + ',' + ny + ',' + nz;
        if (visited.has(nk) || !isSolid(this.getBlock(nx, ny, nz))) continue;
        visited.add(nk);
        queue.push([nx, ny, nz]);
      }
    }
    // Stable if it runs off to a neighbour. Otherwise judge it on how much of
    // its footprint still reaches the ground: a real structure fails well
    // before every last column is gone, so ~30% of footings lost brings it
    // down. Voxel buildings here are solid, so a stricter bar meant a player
    // could never realistically topple one.
    if (anchored || comp.length < 12) return null;
    if (footed.size > columns.size * 0.7) return null;

    // critically undermined — the whole component comes down
    const out: [number, number, number, number][] = [];
    const dirty = new Set<string>();
    for (const [x, y, z] of comp) {
      const id = this.getBlock(x, y, z);
      out.push([x, y, z, id]);
      this.setBlock(x, y, z, B.Air);
      this.markDirty(x, z, dirty);
    }
    return { blocks: out, dirty };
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
