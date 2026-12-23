// Signed-distance anatomy for creatures. Smooth unions blend muscle masses,
// hard unions preserve horns and plates, and cuts hollow sockets and bores.
// The placement grid is shared with the boss animation and effect anchors.

import * as THREE from 'three';

export type V3 = [number, number, number];

export interface Prim {
  /** Approximate signed distance; negative inside. */
  d(x: number, y: number, z: number): number;
  min: V3;
  max: V3;
  /** Palette slot the painter receives for voxels this primitive owns. */
  paint: number;
}

// ---------------------------------------------------------------- primitives

export function ellipsoid(c: V3, r: V3, paint: number): Prim {
  return {
    paint,
    min: [c[0] - r[0], c[1] - r[1], c[2] - r[2]],
    max: [c[0] + r[0], c[1] + r[1], c[2] + r[2]],
    d(x, y, z) {
      // Inigo Quilez's bound for an ellipsoid: exact sign, good near surface
      const px = (x - c[0]) / r[0], py = (y - c[1]) / r[1], pz = (z - c[2]) / r[2];
      const k0 = Math.hypot(px, py, pz);
      const k1 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
      return k1 === 0 ? -Math.min(r[0], r[1], r[2]) : (k0 * (k0 - 1)) / k1;
    },
  };
}

export function sphere(c: V3, r: number, paint: number): Prim {
  return ellipsoid(c, [r, r, r], paint);
}

/** A capsule from a (radius ra) to b (radius rb): limbs, necks, horns. */
export function cone(a: V3, b: V3, ra: number, rb: number, paint: number): Prim {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const l2 = bax * bax + bay * bay + baz * baz || 1e-6;
  const rr = ra - rb;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  const R = Math.max(ra, rb);
  return {
    paint,
    min: [Math.min(a[0], b[0]) - R, Math.min(a[1], b[1]) - R, Math.min(a[2], b[2]) - R],
    max: [Math.max(a[0], b[0]) + R, Math.max(a[1], b[1]) + R, Math.max(a[2], b[2]) + R],
    d(x, y, z) {
      // Quilez's round cone, exact
      const pax = x - a[0], pay = y - a[1], paz = z - a[2];
      const yy = pax * bax + pay * bay + paz * baz;
      const zz = yy - l2;
      const qx = pax * l2 - bax * yy, qy = pay * l2 - bay * yy, qz = paz * l2 - baz * yy;
      const x2 = qx * qx + qy * qy + qz * qz;
      const y2 = yy * yy * l2;
      const z2 = zz * zz * l2;
      const k = Math.sign(rr) * rr * rr * x2;
      if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - rb;
      if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - ra;
      return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - ra;
    },
  };
}

/** Consecutive tapered capsules through a list of points: tails, spines. */
export function chain(points: V3[], radii: number[], paint: number): Prim[] {
  const out: Prim[] = [];
  for (let i = 0; i < points.length - 1; i++) out.push(cone(points[i], points[i + 1], radii[i], radii[i + 1], paint));
  return out;
}

/** Rounded box, for armour plates and other made things. */
export function roundBox(c: V3, half: V3, round: number, paint: number): Prim {
  return {
    paint,
    min: [c[0] - half[0] - round, c[1] - half[1] - round, c[2] - half[2] - round],
    max: [c[0] + half[0] + round, c[1] + half[1] + round, c[2] + half[2] + round],
    d(x, y, z) {
      const qx = Math.abs(x - c[0]) - half[0], qy = Math.abs(y - c[1]) - half[1], qz = Math.abs(z - c[2]) - half[2];
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0);
      return Math.hypot(ox, oy, oz) + Math.min(Math.max(qx, qy, qz), 0) - round;
    },
  };
}

/** Squash or stretch a primitive about a point (e.g. a capsule into a blade). */
export function squash(p: Prim, about: V3, s: V3): Prim {
  const ext = (i: 0 | 1 | 2, v: number) => about[i] + (v - about[i]) / s[i];
  return {
    paint: p.paint,
    min: [Math.min(ext(0, p.min[0]), ext(0, p.max[0])), Math.min(ext(1, p.min[1]), ext(1, p.max[1])), Math.min(ext(2, p.min[2]), ext(2, p.max[2]))],
    max: [Math.max(ext(0, p.min[0]), ext(0, p.max[0])), Math.max(ext(1, p.min[1]), ext(1, p.max[1])), Math.max(ext(2, p.min[2]), ext(2, p.max[2]))],
    d: (x, y, z) => p.d(about[0] + (x - about[0]) * s[0], about[1] + (y - about[1]) * s[1], about[2] + (z - about[2]) * s[2]),
  };
}

/**
 * A fin in any orientation: the profile of a round cone from `base` to `tip`
 * in the plane through that axis, extruded to a constant thickness along
 * `normal` (made perpendicular to the axis). Side fins, frills, sails.
 */
export function fin(base: V3, tip: V3, rBase: number, rTip: number, thick: number, normal: V3, paint: number): Prim {
  const profile = cone(base, tip, rBase, rTip, paint);
  const ax = tip[0] - base[0], ay = tip[1] - base[1], az = tip[2] - base[2];
  const al = Math.hypot(ax, ay, az) || 1;
  const ux = ax / al, uy = ay / al, uz = az / al;
  // Gram-Schmidt the normal against the axis
  const dn = normal[0] * ux + normal[1] * uy + normal[2] * uz;
  let nx = normal[0] - dn * ux, ny = normal[1] - dn * uy, nz = normal[2] - dn * uz;
  const nl = Math.hypot(nx, ny, nz) || 1;
  nx /= nl; ny /= nl; nz /= nl;
  const h = thick / 2;
  return {
    paint,
    min: [profile.min[0] - h, profile.min[1] - h, profile.min[2] - h],
    max: [profile.max[0] + h, profile.max[1] + h, profile.max[2] + h],
    d(x, y, z) {
      const off = (x - base[0]) * nx + (y - base[1]) * ny + (z - base[2]) * nz;
      return Math.max(profile.d(x - off * nx, y - off * ny, z - off * nz), Math.abs(off) - h);
    },
  };
}

/** Craggy rock: the surface pushed in and out by smooth noise. */
export function rough(p: Prim, amp: number, freq: number, seed: number): Prim {
  return {
    paint: p.paint,
    min: [p.min[0] - amp, p.min[1] - amp, p.min[2] - amp],
    max: [p.max[0] + amp, p.max[1] + amp, p.max[2] + amp],
    d: (x, y, z) => p.d(x, y, z) + (noise3(x * freq, y * freq, z * freq, seed) - 0.5) * amp * 2,
  };
}

/** Left/right pairs: returns the primitive and its mirror across x = 0. */
export function mirrorX(prims: Prim[]): Prim[] {
  const out = [...prims];
  for (const p of prims) {
    out.push({
      paint: p.paint,
      min: [-p.max[0], p.min[1], p.min[2]],
      max: [-p.min[0], p.max[1], p.max[2]],
      d: (x, y, z) => p.d(-x, y, z),
    });
  }
  return out;
}

// --------------------------------------------------------------------- noise

const fract = (v: number) => v - Math.floor(v);
const hash = (x: number, y: number, z: number, s: number) =>
  fract(Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453);
/** Smooth 3D value noise, 0..1 — for mottling at the scale of a few voxels. */
export function noise3(x: number, y: number, z: number, seed = 0): number {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), uz = fz * fz * (3 - 2 * fz);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const h = (dx: number, dy: number, dz: number) => hash(ix + dx, iy + dy, iz + dz, seed);
  return l(
    l(l(h(0, 0, 0), h(1, 0, 0), ux), l(h(0, 1, 0), h(1, 1, 0), ux), uy),
    l(l(h(0, 0, 1), h(1, 0, 1), ux), l(h(0, 1, 1), h(1, 1, 1), ux), uy),
    uz,
  );
}

// ------------------------------------------------------------------ sculpting

export interface Painter {
  /**
   * Colour for one surface voxel. `slot` is the owning primitive's paint
   * slot, `p` the voxel centre, `n` the outward surface normal there.
   * Return a hex colour (sRGB, as everywhere else in the codebase).
   */
  (slot: number, p: V3, n: V3): number;
}

export interface SculptSpec {
  /** Voxel edge in model units. */
  cell: number;
  /** Smooth-union radius for the masses. */
  blend: number;
  add: Prim[];
  hard?: Prim[];
  cut?: Prim[];
  paint: Painter;
  seed?: number;
}

const smin = (a: number, b: number, k: number): number => {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};

/**
 * A primitive further than this outside its own bounds cannot change the
 * sign of the field, its smooth blend, or which primitive owns a voxel, so
 * the field skips it. Without this every voxel paid for every primitive.
 */
const near = (p: Prim, x: number, y: number, z: number, m: number): boolean =>
  x > p.min[0] - m && x < p.max[0] + m && y > p.min[1] - m && y < p.max[1] + m && z > p.min[2] - m && z < p.max[2] + m;

/** The primitives a field is evaluated over (all of a spec's, or one slab's). */
interface Field { add: Prim[]; hard: Prim[]; cut: Prim[]; blend: number; cell: number }
const fieldOf = (spec: SculptSpec): Field =>
  ({ add: spec.add, hard: spec.hard ?? [], cut: spec.cut ?? [], blend: spec.blend, cell: spec.cell });

// evalField's result, kept in module scope: it runs once per voxel per
// sample and an object per call was a measurable share of a boss's build
let fieldSlot = 0;

/** Field value at a point, and (in fieldSlot) which primitive owns it. */
function evalField(f: Field, x: number, y: number, z: number): number {
  const m = f.blend + f.cell * 2;
  let d = Infinity, best = Infinity, slot = 0;
  for (const p of f.add) {
    if (!near(p, x, y, z, m)) continue;
    const v = p.d(x, y, z);
    d = d === Infinity ? v : smin(d, v, f.blend);
    if (v < best) { best = v; slot = p.paint; }
  }
  for (const p of f.hard) {
    if (!near(p, x, y, z, m)) continue;
    const v = p.d(x, y, z);
    if (v < d) d = v;
    // accents win ownership wherever they are solid, so a claw stays claw-
    // coloured right up to where it meets the hide
    if (v <= 0 && v < best + f.cell) { best = v; slot = p.paint; }
  }
  for (const p of f.cut) if (near(p, x, y, z, m)) d = Math.max(d, -p.d(x, y, z));
  fieldSlot = slot;
  return d;
}

/** Only the primitives that can matter within a slab of z. */
function slab(f: Field, z0: number, z1: number): Field {
  const m = f.blend + f.cell * 2;
  const keep = (p: Prim) => p.max[2] + m > z0 && p.min[2] - m < z1;
  return { add: f.add.filter(keep), hard: f.hard.filter(keep), cut: f.cut.filter(keep), blend: f.blend, cell: f.cell };
}

/** ...and within one row of y inside that slab. */
function row(f: Field, y: number): Field {
  const m = f.blend + f.cell * 2;
  const keep = (p: Prim) => p.max[1] + m > y && p.min[1] - m < y;
  return { add: f.add.filter(keep), hard: f.hard.filter(keep), cut: f.cut.filter(keep), blend: f.blend, cell: f.cell };
}

/** Centre of the lattice cell containing v, so a part lands on whole voxels. */
export const onLattice = (v: number, cell: number): number => (Math.floor(v / cell) + 0.5) * cell;

/**
 * First point where a ray from `from` along `dir` enters a sculpt, or null.
 * Accents and attachments use it to sit on the hide instead of being placed
 * by hand and ending up buried in it or floating off it.
 */
export function surfaceHit(spec: SculptSpec, from: V3, dir: V3, range = 120, step = 0): V3 | null {
  const f = fieldOf(spec);
  const l = Math.hypot(dir[0], dir[1], dir[2]) || 1;
  const dx = dir[0] / l, dy = dir[1] / l, dz = dir[2] / l;
  for (let t = 0; t < range;) {
    const x = from[0] + dx * t, y = from[1] + dy * t, z = from[2] + dz * t;
    const d = evalField(f, x, y, z);
    if (d <= 0) return [x, y, z];
    // A fixed step marches lattice centres. Otherwise sphere-trace: the
    // field is a distance bound, halved because squashed primitives can
    // overstate it, and empty space reads as one long stride.
    t += step > 0 ? step : Math.max(0.02, Math.min(d === Infinity ? 1 : d * 0.5, 1));
  }
  return null;
}

/** Height of a sculpt's surface above (x, z), or NaN if the column is empty. */
export function surfaceY(spec: SculptSpec, x: number, z: number, top = 60): number {
  const hit = surfaceHit(spec, [x, top, z], [0, -1, 0], top * 2);
  return hit ? hit[1] : NaN;
}

/**
 * The part of `p` that lies within `depth` under a sculpt's surface: cracks,
 * veins and inlays. As a cut it opens a channel in the hide only that deep;
 * with `inside` it is the matching fill, flush with the surface, to light.
 */
export function inShell(spec: SculptSpec, p: Prim, depth: number, inside: boolean, paint = p.paint): Prim {
  const f = fieldOf(spec);
  return {
    paint, min: p.min, max: p.max,
    d(x, y, z) {
      const distance = p.d(x, y, z);
      // Outside the interpolation band the sign is already known. Avoid
      // re-evaluating the entire rocky host for every nearby crack.
      if (distance > spec.cell) return distance;
      const s = evalField(f, x, y, z);
      const d = Math.max(distance, -s - depth);
      return inside ? Math.max(d, s) : d;
    },
  };
}

// Surface nets. Every lattice edge with a sign change owns a quad, shared
// by the four cells touching it. Place each cell vertex at the centroid of
// its intersections, keeping thin spikes and moving parts in model space.
const edges: [number, number, number][] = [];
for (let a = 0; a < 8; a++) for (let axis = 0; axis < 3; axis++) {
  const bit = 1 << axis;
  if (!(a & bit)) edges.push([a, a | bit, axis]);
}

export function sculpt(spec: SculptSpec): THREE.BufferGeometry {
  const all = [...spec.add, ...(spec.hard ?? [])];
  const lo: V3 = [Infinity, Infinity, Infinity], hi: V3 = [-Infinity, -Infinity, -Infinity];
  for (const p of all) for (let i = 0; i < 3; i++) {
    lo[i] = Math.min(lo[i], p.min[i]);
    hi[i] = Math.max(hi[i], p.max[i]);
  }
  // Keep the original placement grid for sockets, sample twice as finely
  // for the mesh. The extra border guarantees all four neighbours exist.
  const step = spec.cell / 2;
  const pad = spec.blend + 2 * step;
  const [ox, oy, oz] = lo.map(v => Math.floor((v - pad) / step) * step);
  const origin = [ox, oy, oz];
  const [nx, ny, nz] = hi.map((v,a) => Math.ceil((v + pad - origin[a]) / step) + 1);
  const slice = nx * ny, count = slice * nz;
  const field = fieldOf(spec);
  const values = new Float32Array(count).fill(step * 2);
  const owners = new Uint8Array(count);
  for (let k = 0; k < nz; k++) {
    const z = oz + k * step, zs = slab(field, z, z);
    for (let j = 0; j < ny; j++) {
      const y = oy + j * step, f = row(zs, y);
      if (!f.add.length && !f.hard.length) continue;
      for (let i = 0, n = k * slice + j * nx; i < nx; i++, n++) {
        values[n] = Math.min(step * 2, evalField(f, ox + i * step, y, z));
        owners[n] = fieldSlot;
      }
    }
  }

  const stride = [1, nx, slice];
  const offset = [0, 1, nx, nx+1, slice, slice+1, slice+nx, slice+nx+1];
  const vertex = new Uint32Array(count);
  const slots: number[] = [], positions: number[] = [], indices: number[] = [];
  for (let k = 0; k < nz-1; k++) for (let j = 0; j < ny-1; j++) {
    for (let i = 0, n = k*slice + j*nx; i < nx-1; i++, n++) {
      let mask = 0;
      for (let a = 0; a < 8; a++) if (values[n+offset[a]] <= 0) mask |= 1 << a;
      if (mask === 0 || mask === 255) continue;
      let x = 0, y = 0, z = 0, samples = 0, closest = -Infinity, slot = 0;
      for (const [a,b,axis] of edges) {
        const u = n+offset[a], v = n+offset[b];
        const da = values[u], db = values[v];
        if ((da <= 0) === (db <= 0)) continue;
        const t = da / (da - db);
        x += axis === 0 ? t : a & 1;
        y += axis === 1 ? t : (a >> 1) & 1;
        z += axis === 2 ? t : a >> 2;
        samples++;
        const inside = da <= 0 ? u : v;
        if (values[inside] > closest) { closest = values[inside]; slot = owners[inside]; }
      }
      const id = vertex[n] = slots.length;
      slots.push(slot);
      positions.push(ox+(i+x/samples)*step, oy+(j+y/samples)*step, oz+(k+z/samples)*step);

      // Edges starting at this cell's minimum corner only. The other three
      // vertices have already been written in scan order.
      for (let axis = 0; axis < 3; axis++) {
        if ((values[n] <= 0) === (values[n+stride[axis]] <= 0)) continue;
        const u = stride[(axis+1)%3], v = stride[(axis+2)%3];
        const a = vertex[n-u], b = vertex[n-u-v], c = vertex[n-v];
        if (values[n] <= 0) indices.push(id,a,b, id,b,c);
        else indices.push(id,c,b, id,b,a);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const normal = geo.getAttribute('normal');
  const colors = new Float32Array(positions.length);
  const color = new THREE.Color();
  for (let i = 0; i < slots.length; ++i) {
    const x = positions[i*3], y = positions[i*3+1], z = positions[i*3+2];
    const n: V3 = [normal.getX(i),normal.getY(i),normal.getZ(i)];
    color.setHex(spec.paint(slots[i], [x,y,z], n));
    // Sample above the surface to darken folds and the roots of spines.
    const ix = Math.round((x-ox)/step + n[0]*1.6);
    const iy = Math.round((y-oy)/step + n[1]*1.6);
    const iz = Math.round((z-oz)/step + n[2]*1.6);
    const d = values[ix + iy*nx + iz*slice] ?? step*2;
    const occlusion = THREE.MathUtils.clamp(d / step, 0, 1.5);
    color.multiplyScalar((0.55 + 0.3*occlusion) * (0.94 + 0.06*hash(x,y,z,spec.seed ?? 1)));
    color.toArray(colors, i*3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors,3));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  return geo;
}

// --------------------------------------------------------------------- cache

const cache = new Map<string, THREE.BufferGeometry>();
/**
 * Sculpt once per key and share the geometry. Act II reuses five bosses and
 * each sculpt costs a few milliseconds; instances never modify the shared
 * geometry (corruption clones before it tints).
 */
export function sculpted(key: string, spec: () => SculptSpec): THREE.BufferGeometry {
  let g = cache.get(key);
  if (!g) { g = sculpt(spec()); g.name = key; cache.set(key, g); }
  return g;
}

/** True for the cached original, not for a corrupted boss's tinted copy. */
export function isSharedSculpt(g: THREE.BufferGeometry): boolean {
  return g.name !== '' && cache.get(g.name) === g;
}

export interface SculptBuffers {
  key: string;
  position: Float32Array;
  normal: Float32Array;
  color: Float32Array;
  index: Uint16Array | Uint32Array;
}

/** A chapter jump may have already built this part on the main thread. */
export function cacheSculpt(part: SculptBuffers) {
  if (cache.has(part.key)) return;
  const g = new THREE.BufferGeometry();
  g.name = part.key;
  for (const key of ['position', 'normal', 'color'] as const)
    g.setAttribute(key, new THREE.BufferAttribute(part[key], 3));
  g.setIndex(new THREE.BufferAttribute(part.index, 1));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  cache.set(part.key, g);
}

/** A lit, vertex-coloured material for a sculpted part. One per instance. */
export function hideMaterial(roughness = 0.56, metalness = 0.04): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness });
  // marks sculpted hide, which takes boss state tints at reduced strength
  m.userData.hide = true;
  return m;
}
