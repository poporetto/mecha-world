// Day/night cycle: orbiting sun + moon, sky/fog color blending, drifting
// voxel clouds. game.ts applies the returned light parameters each frame.

import * as THREE from 'three';
import { RIFT_SITE } from '../core/worldgen';
import { glow } from '../render/hdr';

const CYCLE = 300; // seconds for a full day
// Where the sky goes as the seam takes over. Deliberately desaturated and
// dark: near the rift it should read as colour draining out of the world
// rather than as a different time of day.
const RIFT_SKY = new THREE.Color(0x1a0f2b);
const RIFT_FOG = new THREE.Color(0x3a1f52);
const _WHITE = new THREE.Color(0xffffff);
/**
 * The day, keyed on the height of the sun (sine of its elevation).
 *
 * Overhead and horizon are keyed apart because that is what an evening is:
 * the sky above stays blue while the edge of it burns. They used to share one
 * dusk colour, and blending the whole sky from blue to orange goes straight
 * through grey, so the best light of the day was the colour of cardboard.
 * Each step here sits next to its neighbours on the way round, never across.
 *
 * `key` is the light the sun or moon throws, `fill` the light off the sky and
 * `glow` the air lit up around a low sun, which outlasts the sun itself.
 */
const HOURS = [
  { at: -0.34, zenith: 0x0a1130, horizon: 0x1e2b55, key: 0x9fbaff, fill: 0x8193e2, ground: 0x2b3357, glow: 0x000000 },
  { at: -0.14, zenith: 0x17265e, horizon: 0x4c5190, key: 0x9fbaff, fill: 0x9a90dc, ground: 0x3b3a63, glow: 0xc0563e },
  { at: -0.02, zenith: 0x3d59a8, horizon: 0xe28d80, key: 0xff7c48, fill: 0xd9b0bf, ground: 0x7d6a72, glow: 0xff7a3c },
  { at: 0.09, zenith: 0x4582c6, horizon: 0xf8c195, key: 0xffa95c, fill: 0xf0d2c4, ground: 0x94866f, glow: 0xffa04c },
  { at: 0.21, zenith: 0x3b92d5, horizon: 0xfbe5c4, key: 0xffdca6, fill: 0xf4e6d8, ground: 0x90937c, glow: 0xb38a50 },
  { at: 0.37, zenith: 0x329cde, horizon: 0xb9eafb, key: 0xfff4dd, fill: 0xe6f6ff, ground: 0x8a9a86, glow: 0x2a2820 },
].map((h) => ({
  at: h.at, zenith: new THREE.Color(h.zenith), horizon: new THREE.Color(h.horizon),
  key: new THREE.Color(h.key), fill: new THREE.Color(h.fill), ground: new THREE.Color(h.ground),
  glow: new THREE.Color(h.glow),
}));
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/**
 * A cumulus built out of cubes on a lattice, the way a voxel game would draw
 * one. A single stretched box reads as a slab; what sells a cloud is the
 * stepped silhouette you get when you fill overlapping ellipsoid lobes with
 * same-sized cubes and let the edges fall where the lattice says they do.
 *
 * `cell` is the cube edge, `lobes` the blobs that make up the mass. Cubes are
 * merged into one geometry so a hundred-cube cloud is still one draw call.
 */
function voxelCloud(
  cell: number,
  lobes: { x: number; y: number; z: number; rx: number; ry: number; rz: number }[],
  mat: THREE.Material,
  seed = 1,
  /** Per-cube alpha from local height, baked into vertex colours. */
  fade?: (y: number) => number,
): THREE.Mesh {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const l of lobes) {
    minX = Math.min(minX, l.x - l.rx); maxX = Math.max(maxX, l.x + l.rx);
    minY = Math.min(minY, l.y - l.ry); maxY = Math.max(maxY, l.y + l.ry);
    minZ = Math.min(minZ, l.z - l.rz); maxZ = Math.max(maxZ, l.z + l.rz);
  }
  const geos: THREE.BufferGeometry[] = [];
  // one cube geometry, cloned and offset — cheaper than building each from new
  const unit = new THREE.BoxGeometry(cell * 1.02, cell * 1.02, cell * 1.02);
  const rnd = (a: number, b: number, c: number) => {
    const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + seed * 4.1) * 43758.5453;
    return v - Math.floor(v);
  };
  const solid = (x: number, y: number, z: number): boolean => {
    let d = 0;
    for (const l of lobes) {
      const dx = (x - l.x) / l.rx, dy = (y - l.y) / l.ry, dz = (z - l.z) / l.rz;
      d = Math.max(d, 1 - (dx * dx + dy * dy + dz * dz));
    }
    // jitter the threshold so the rim crumbles instead of reading as a clean
    // ellipsoid staircase
    return d >= 0.06 + rnd(x, y, z) * 0.22;
  };
  for (let x = minX; x <= maxX; x += cell) {
    for (let y = minY; y <= maxY; y += cell) {
      for (let z = minZ; z <= maxZ; z += cell) {
        if (!solid(x, y, z)) continue;
        // shell only — a cube buried on all six sides is never seen, and
        // these clouds are semi-transparent so interiors would only muddy it
        if (solid(x + cell, y, z) && solid(x - cell, y, z)
         && solid(x, y + cell, z) && solid(x, y - cell, z)
         && solid(x, y, z + cell) && solid(x, y, z - cell)) continue;
        const g = unit.clone();
        g.translate(x, y, z);
        if (fade) {
          const a = fade((y - minY) / Math.max(1e-3, maxY - minY));
          if (a <= 0.02) { g.dispose(); continue; }
          const n = g.getAttribute('position').count;
          const col = new Float32Array(n * 4);
          for (let i = 0; i < n; i++) { col[i * 4] = 1; col[i * 4 + 1] = 1; col[i * 4 + 2] = 1; col[i * 4 + 3] = a; }
          g.setAttribute('color', new THREE.BufferAttribute(col, 4));
        }
        geos.push(g);
      }
    }
  }
  unit.dispose();
  const merged = mergeGeometries(geos);
  for (const g of geos) g.dispose();
  return new THREE.Mesh(merged, mat);
}

/** Minimal geometry merge — avoids pulling in the addons build. */
function mergeGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const out = new THREE.BufferGeometry();
  if (!geos.length) return out;
  let vTotal = 0, iTotal = 0;
  for (const g of geos) {
    vTotal += g.getAttribute('position').count;
    iTotal += g.getIndex()!.count;
  }
  const hasColor = !!geos[0].getAttribute('color');
  const pos = new Float32Array(vTotal * 3);
  const nor = new Float32Array(vTotal * 3);
  const col = hasColor ? new Float32Array(vTotal * 4) : null;
  const idx = new Uint32Array(iTotal);
  let vo = 0, io = 0;
  for (const g of geos) {
    const gp = g.getAttribute('position') as THREE.BufferAttribute;
    const gn = g.getAttribute('normal') as THREE.BufferAttribute;
    const gi = g.getIndex()!;
    pos.set(gp.array as Float32Array, vo * 3);
    nor.set(gn.array as Float32Array, vo * 3);
    if (col) col.set(g.getAttribute('color').array as Float32Array, vo * 4);
    for (let i = 0; i < gi.count; i++) idx[io + i] = gi.getX(i) + vo;
    vo += gp.count; io += gi.count;
  }
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 4));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}

export interface SkyState {
  /** Toward whatever is lighting the city: the sun, or the moon after it. */
  sunDir: THREE.Vector3;
  sunIntensity: number;
  hemiIntensity: number;
  sunColor: THREE.Color;
  fillColor: THREE.Color;
  groundColor: THREE.Color;
  /** 0 by day, 1 once the street lights are on. */
  night: number;
  skyColor: THREE.Color;
  fogColor: THREE.Color;
}

interface Cloud {
  group: THREE.Group;
  speed: number;
}

interface Bird {
  group: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
  center: THREE.Vector3; // flock circling center (relative to player)
  radius: number;
  angle: number;
  speed: number;
  height: number;
  flap: number;
}

const _sky = new THREE.Color();
const _fog = new THREE.Color();

const _sunAt = new THREE.Vector3(0, 1, 0);
const _glow = new THREE.Color();

// The horizon follows the same day, dusk and rift colours as the fog, and the
// air on the sun's side of it lights up as the sun goes down through it.
function paintedSky() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { sky: { value: _sky }, haze: { value: _fog }, sun: { value: _sunAt }, glow: { value: _glow } },
    vertexShader: `
      varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform vec3 sky, haze, sun, glow;
      varying vec3 ray;
      void main() {
        vec3 d = normalize(ray);
        vec3 color = mix(haze, sky, smoothstep(-0.06, 0.64, d.y));
        float near = max(dot(d, sun), 0.);
        color += glow * (0.55 * pow(near, 3.) * exp(-abs(d.y) * 5.) + 0.4 * pow(near, 30.));
        // a grain of noise, or a slow evening gradient shows its steps
        color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 200.;
        gl_FragColor = vec4(max(color, 0.), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 18), material);
  dome.renderOrder = -10;
  return dome;
}

export class Sky {
  private dome = paintedSky();
  group = new THREE.Group();
  private sun: THREE.Group;
  private fuji: THREE.Mesh;
  private fujiLight = { value: new THREE.Color() };
  private fujiFill = { value: new THREE.Color() };
  private rift: THREE.Group;
  /**
   * A second, smaller tear that opens over the city during a breach. The main
   * rift is hundreds of units out at the seam — anything born there would
   * spend a minute in transit — so a breach opens locally in the same visual
   * language, and the distant tear flares in sympathy.
   */
  private tear!: THREE.Group;
  private tearT = 0;
  private tearLife = 0;
  /** 0..1, how far open the local tear is. Read by game.ts to time spawns. */
  get tearOpen(): number {
    if (this.tearLife <= 0) return 0;
    const t = 1 - this.tearT / this.tearLife;
    return Math.min(1, Math.sin(Math.min(1, t) * Math.PI) * 1.6);
  }
  /** Extra brightness on the distant rift while a breach is running. */
  private riftFlare = 0;
  private moon: THREE.Group;
  private clouds: Cloud[] = [];
  private birds: Bird[] = [];
  private birdMat = new THREE.MeshLambertMaterial({ color: 0xfff8dd });
  private stars!: THREE.Points;
  private starMat!: THREE.PointsMaterial;
  private cloudMat: THREE.MeshBasicMaterial;
  private cirrusMat: THREE.MeshBasicMaterial;
  private footCloud: THREE.Group | null = null;
  private footMat = new THREE.MeshBasicMaterial({
    color: 0xeef4fc, fog: false, transparent: true, opacity: 0.8, depthWrite: false,
  });
  private ash: THREE.Points;
  /** Low cloud ring at the streaming edge, so the world does not just stop. */
  private haze!: THREE.Group;
  private ashPos: Float32Array;
  private state: SkyState = {
    sunDir: new THREE.Vector3(0.6, 1, 0.35).normalize(),
    sunIntensity: 1.3,
    hemiIntensity: 1.2,
    sunColor: new THREE.Color(0xfff4dd),
    fillColor: new THREE.Color(0xe6f6ff),
    groundColor: new THREE.Color(0x8a9a86),
    night: 0,
    skyColor: _sky,
    fogColor: _fog,
  };

  /**
   * Fuji. It rides with the player, so it always stands on the horizon beyond
   * the fog rather than being a place you reach.
   *
   * It was a stack of cylinders with a collar of cloud to hide the foot, and
   * the cloud was the colour of the sky: from most angles it bit straight
   * through the slopes and left the mountain cut off square with a loose
   * piece hanging beside it. This is one surface, stepped in the city's own
   * voxels, on the long concave sweep the real one has. The foot needs no
   * hiding because it is not there: the air thickens down the slope until the
   * mountain is exactly the colour of the horizon it stands on.
   */
  private buildFuji(): THREE.Mesh {
    const H = 270, R = 560, CELL = 14, STEP = 7;
    const n = Math.ceil(R / CELL);
    const wobble = (a: number, f: number, p: number) => Math.sin(a * f + p) * 0.6 + Math.sin(a * f * 2.3 + p * 1.7) * 0.4;
    const height = (i: number, j: number): number => {
      const x = i * CELL, z = j * CELL, r = Math.hypot(x, z) / R;
      if (r >= 1) return 0;
      const a = Math.atan2(z, x);
      const sweep = (Math.exp(-2.5 * r) - Math.exp(-2.5)) / (1 - Math.exp(-2.5));
      // gullies deepen down the flank and vanish at the crater and the foot
      const gully = wobble(a, 9, 1.3) * 9 * Math.sin(Math.min(1, r * 2.6) * Math.PI * 0.5) * (1 - r);
      const top = H * 0.9 + wobble(a, 3, 0.4) * 5;
      return Math.max(0, Math.round(Math.min(top, H * sweep + gully) / STEP) * STEP);
    };
    const pos: number[] = [], nor: number[] = [], col: number[] = [];
    const rock = new THREE.Color(0x5d6f9c), scree = new THREE.Color(0x8691b4), snow = new THREE.Color(0xf7faff);
    const c = new THREE.Color();
    const quad = (v: number[][], nx: number, ny: number, nz: number, h: number, a: number) => {
      // the snow line drops down the gullies in tongues
      const line = H * (0.56 + wobble(a, 7, 0.6) * 0.1);
      c.copy(rock).lerp(scree, clamp01(h / H * 1.3 - 0.35));
      if (h > line) c.copy(snow);
      for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...v[k]); nor.push(nx, ny, nz); col.push(c.r, c.g, c.b); }
    };
    // Only ever seen from the city's side, south and east of it, so the two
    // far faces of every step are left out.
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const h = height(i, j);
      if (h <= 0) continue;
      const x = i * CELL, z = j * CELL, X = x + CELL, Z = z + CELL, a = Math.atan2(z, x);
      quad([[x, h, z], [x, h, Z], [X, h, Z], [X, h, z]], 0, 1, 0, h, a);
      const e = height(i + 1, j), s2 = height(i, j + 1);
      if (e < h) quad([[X, e, z], [X, h, z], [X, h, Z], [X, e, Z]], 1, 0, 0, h, a);
      if (s2 < h) quad([[X, s2, Z], [X, h, Z], [x, h, Z], [x, s2, Z]], 0, 0, 1, h, a);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      vertexColors: true, fog: false,
      uniforms: { haze: { value: _fog }, sun: { value: this.state.sunDir }, light: this.fujiLight, fill: this.fujiFill },
      vertexShader: `
        varying vec3 vTint, vN; varying float vUp;
        void main() {
          vTint = color; vN = normal; vUp = position.y / ${H.toFixed(1)};
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        uniform vec3 haze, sun, light, fill;
        varying vec3 vTint, vN; varying float vUp;
        void main() {
          vec3 lit = vTint * (fill * (0.75 + 0.25 * vN.y) + light * max(dot(normalize(vN), sun), 0.));
          vec3 color = mix(haze, lit, 0.82 * smoothstep(0.1, 0.5, vUp));
          gl_FragColor = vec4(color, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    mesh.renderOrder = -5;
    mesh.frustumCulled = false;
    return mesh;
  }

  /**
   * The tear. Unlike Fuji this sits at a fixed world position — it is a place
   * you walk to, not scenery — but it is drawn without fog and tall enough to
   * clear the skyline, so it is on the horizon from the first chapter and
   * grows the whole way in.
   */
  private buildRift(H = 430): THREE.Group {
    const g = new THREE.Group();
    // a ragged vertical slash: stacked slabs of decreasing width, jittered
    // sideways so the edge reads as torn rather than cut
    for (let i = 0; i < 26; i++) {
      const t = i / 25;
      // widest at a third height, tapering to nothing at both ends
      const taper = Math.sin(Math.pow(t, 0.8) * Math.PI);
      const w = 4 + taper * 30;
      const band = H / 26 + 2;
      // Draw back to front: the dark sheath has to be added first or the
      // bright core blends over it and the whole tear washes out against a
      // daylight sky.
      const sheath = new THREE.Mesh(
        new THREE.BoxGeometry(w + 22 + taper * 34, band, 1),
        new THREE.MeshBasicMaterial({
          color: 0x150720, fog: false, transparent: true, opacity: 0.55 + taper * 0.4,
          depthWrite: false,
        })
      );
      const jitter = Math.sin(i * 2.3) * 9;
      sheath.position.set(jitter, t * H, -3);
      const core = new THREE.Mesh(
        new THREE.BoxGeometry(w, band, 1),
glow(new THREE.MeshBasicMaterial({
          color: 0xc79bff, fog: false, transparent: true, opacity: 0.5 + taper * 0.45,
          depthWrite: false,
        }))
      );
      core.position.set(jitter, t * H, 0);
      // a thin white-hot filament down the middle of the tear
      const filament = new THREE.Mesh(
        new THREE.BoxGeometry(Math.max(1.6, w * 0.22), band, 1),
glow(new THREE.MeshBasicMaterial({
          color: 0xfdf4ff, fog: false, transparent: true, opacity: 0.5 + taper * 0.45,
          depthWrite: false,
        }))
      );
      filament.position.set(jitter, t * H, 1.5);
      g.add(sheath, core, filament);
    }
    g.renderOrder = -1;
    return g;
  }

  constructor() {
    this.group.add(this.dome);
    this.fuji = this.buildFuji();
    this.group.add(this.fuji);
    this.rift = this.buildRift();
    this.rift.position.set(RIFT_SITE.x, 0, RIFT_SITE.z);
    this.group.add(this.rift);
    this.tear = this.buildRift(120);
    this.tear.visible = false;
    this.group.add(this.tear);
    this.sun = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.CircleGeometry(30, 48),
      glow(new THREE.MeshBasicMaterial({ color: 0xffcd31, fog: false }))
    );
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(45, 48),
      new THREE.MeshBasicMaterial({ color: 0xfff0b0, fog: false, transparent: true, opacity: 0.28, depthWrite: false })
    );
    halo.position.z = -0.5;
    this.sun.add(core, halo);
    this.group.add(this.sun);

    // Stars. Scattered on the upper half of a sphere that rides with the
    // player, so they never resolve into a pattern you can walk out of, and
    // kept as one Points draw call. Voxel-flavoured: no size attenuation, so
    // each one is a crisp screen-space square rather than a soft blob.
    const STARS = 900;
    const starPos = new Float32Array(STARS * 3);
    const starSize = new Float32Array(STARS);
    for (let i = 0; i < STARS; i++) {
      // even-ish spread over the dome rather than clustered at the zenith
      const u = Math.random(), v = Math.random() * 0.92 + 0.06;
      const az = u * Math.PI * 2;
      const el = Math.acos(1 - v);       // 0 at the zenith
      const r = 1170; // beyond the mountain, inside the dome
      starPos[i * 3] = Math.sin(el) * Math.cos(az) * r;
      starPos[i * 3 + 1] = Math.cos(el) * r;
      starPos[i * 3 + 2] = Math.sin(el) * Math.sin(az) * r;
      // a handful of bright ones so the field has structure
      starSize[i] = Math.random() < 0.08 ? 2.3 : 1 + Math.random() * 0.55;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1));
    this.starMat = new THREE.PointsMaterial({
      color: 0xe8efff, size: 1.35, sizeAttenuation: false, fog: false,
      transparent: true, opacity: 0, depthWrite: false,
    });
    // per-star size, so the bright ones actually read as brighter
    this.starMat.onBeforeCompile = (shader) => {
      shader.vertexShader = 'attribute float aSize;\n' +
        shader.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = max(1., size * aSize);')
          .replace('void main() {', 'varying float vStar;\nvoid main() {\n vStar = smoothstep(10., 260., position.y) * (0.35 + 0.5 * aSize);');
      // thinner toward the horizon, where there is more air in the way
      shader.fragmentShader = 'varying float vStar;\n' + shader.fragmentShader.replace(
        '#include <opaque_fragment>', 'diffuseColor.a *= min(1., vStar);\n#include <opaque_fragment>');
    };
    this.stars = new THREE.Points(starGeo, this.starMat);
    this.stars.renderOrder = -2; // behind everything, including the clouds
    this.group.add(this.stars);

    // The moon was a flat 16-unit disc — present, but so plain and so small
    // that it read as a smudge. It is now a proper body: a bigger face, a
    // scatter of darker maria, a bitten terminator so it is not a perfect
    // circle, and a halo like the sun's so it has presence in a dark sky.
    this.moon = new THREE.Group();
    const MOON_R = 27;
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(MOON_R, 26),
      new THREE.MeshBasicMaterial({ color: 0xf2f4ff, fog: false, transparent: true, opacity: 0.96 })
    );
    this.moon.add(face);
    // maria: flat darker patches, square because everything here is voxels
    const maria = [
      [-8, 6, 9], [5, 10, 6], [10, -4, 7], [-4, -9, 5], [-12, -3, 4], [2, -2, 4],
    ];
    for (const [mx, my, mr] of maria) {
      const patch = new THREE.Mesh(
        new THREE.PlaneGeometry(mr * 1.6, mr * 1.5),
        new THREE.MeshBasicMaterial({
          color: 0xd2d7ee, fog: false, transparent: true, opacity: 0.75, depthWrite: false,
        })
      );
      patch.position.set(mx, my, 0.4);
      patch.rotation.z = (mx + my) * 0.11;
      this.moon.add(patch);
    }
    // a shallow bite out of one limb so the disc is not machine-perfect
    const bite = new THREE.Mesh(
      new THREE.CircleGeometry(MOON_R * 0.55, 18),
      new THREE.MeshBasicMaterial({ color: 0xd2d7ee, fog: false, transparent: true, opacity: 0.35, depthWrite: false })
    );
    bite.position.set(MOON_R * 0.72, MOON_R * 0.38, 0.3);
    this.moon.add(bite);
    const moonHalo = new THREE.Mesh(
      new THREE.CircleGeometry(MOON_R * 2.2, 26),
      new THREE.MeshBasicMaterial({
        color: 0xcdd8ff, fog: false, transparent: true, opacity: 0.16, depthWrite: false,
      })
    );
    moonHalo.position.z = -0.6;
    this.moon.add(moonHalo);
    this.group.add(this.moon);

    // Same material as the Fuji banks: unlit and pale. A lit material makes
    // these read as dark olive slabs at night instead of cloud.
    this.cloudMat = new THREE.MeshBasicMaterial({
      color: 0xf2f6fb, fog: false, transparent: true, opacity: 0.85, depthWrite: false,
    });
    // High cirrus is barely there — at full opacity it reads as a second deck
    // of cumulus sitting impossibly high.
    this.cirrusMat = new THREE.MeshBasicMaterial({
      color: 0xf6f9ff, fog: false, transparent: true, opacity: 0.4, depthWrite: false,
    });
    // Fine ash becomes visible as the line approaches the seam. Keeping it as
    // one Points draw call adds atmosphere without multiplying scene objects.
    this.ashPos = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      this.ashPos[i * 3] = (Math.random() - 0.5) * 180;
      this.ashPos[i * 3 + 1] = Math.random() * 90;
      this.ashPos[i * 3 + 2] = (Math.random() - 0.5) * 180;
    }
    const ashGeo = new THREE.BufferGeometry();
    ashGeo.setAttribute('position', new THREE.BufferAttribute(this.ashPos, 3));
    this.ash = new THREE.Points(ashGeo, new THREE.PointsMaterial({
      color: 0xd7c9e0, size: 0.65, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.NormalBlending,
    }));
    this.group.add(this.ash);
    // A real sky is not one kind of cloud scattered evenly at one height. It
    // is layered — flat sheets low down, heaped cumulus in the middle, torn
    // wisps up high — and it is clumped, with wide clear gaps between groups.
    // The old field was sixteen identical cumulus at uniformly random points
    // in one 45-unit altitude band, which is why it read as decoration rather
    // than weather.
    //
    // Clumping comes from picking a handful of weather centres and scattering
    // around them, so the gaps between groups are as much of the composition
    // as the clouds are.
    const centres = Array.from({ length: 4 }, () => ({
      x: (Math.random() - 0.5) * 620,
      z: (Math.random() - 0.5) * 620,
    }));
    type Kind = 'stratus' | 'cumulus' | 'cirrus';
    const plan: Kind[] = [
      'stratus', 'stratus', 'stratus', 'stratus', 'stratus',
      'cumulus', 'cumulus', 'cumulus', 'cumulus', 'cumulus', 'cumulus', 'cumulus',
      'cirrus', 'cirrus', 'cirrus', 'cirrus', 'cirrus', 'cirrus',
    ];
    // Lobes are placed as a CLUSTER, not a chain. Chaining same-sized lobes
    // along one axis is what produced 125x10 planks with flat tops and
    // straight edges: the union of a row of equal boxes is a box. A cloud
    // needs a big core, satellites scattered around it in both horizontal
    // axes, and — the part that actually matters — lobes that get smaller
    // towards the edges, so the silhouette tapers instead of ending square.
    const cluster = (
      core: { rx: number; ry: number; rz: number },
      count: number,
      spread: number,
      rise: number,
      flatBase: boolean,
    ): { x: number; y: number; z: number; rx: number; ry: number; rz: number }[] => {
      const out = [{ x: 0, y: 0, z: 0, ...core }];
      for (let l = 0; l < count; l++) {
        // walk outward around the core; taper hard with distance from it
        const ang = Math.random() * Math.PI * 2;
        const dist = (0.35 + Math.random() * 0.75) * spread;
        const falloff = 1 - Math.min(0.72, (dist / spread) * 0.72);
        const scale = falloff * (0.45 + Math.random() * 0.45);
        const ry = core.ry * scale;
        out.push({
          x: Math.sin(ang) * dist * core.rx,
          // heaped clouds pile upward and sit on a flat base, so a smaller
          // lobe rides higher rather than hanging below the bottom
          y: flatBase ? (core.ry - ry) * rise * Math.random() : (Math.random() - 0.5) * core.ry * rise,
          z: Math.cos(ang) * dist * core.rz * 0.75,
          rx: core.rx * scale, ry, rz: core.rz * scale,
        });
      }
      return out;
    };

    for (let i = 0; i < plan.length; i++) {
      const kind = plan[i];
      const g = new THREE.Group();
      let lobes: { x: number; y: number; z: number; rx: number; ry: number; rz: number }[];
      let cell = 2.4;
      let y = 0;

      if (kind === 'stratus') {
        // a broad low raft: many small lobes scattered across a wide disc, so
        // the outline is ragged rather than a straight-edged sheet
        // A sheet one or two voxels thick is a plank no matter how ragged its
        // outline is, so the raft is kept at least four cubes deep.
        cell = 2.6;
        y = 74 + Math.random() * 16;
        lobes = cluster(
          { rx: 16 + Math.random() * 7, ry: 6 + Math.random() * 2, rz: 14 + Math.random() * 6 },
          7 + Math.floor(Math.random() * 4), 1.6, 0.6, true,
        );
      } else if (kind === 'cumulus') {
        // heaped and flat-bottomed, wider than tall but not by a lot
        cell = 2.4;
        y = 106 + Math.random() * 40;
        lobes = cluster(
          { rx: 12 + Math.random() * 5, ry: 13 + Math.random() * 5, rz: 10 + Math.random() * 4 },
          6 + Math.floor(Math.random() * 4), 1.35, 1.2, true,
        );
      } else {
        // high wisps: a short, thin, tapering streak — still a cluster, just
        // stretched, so the ends fray instead of stopping square
        // Same trap as the stratus: this used to come out exactly one cube
        // thick — a 45-unit plank hanging in the sky.
        cell = 2.2;
        y = 168 + Math.random() * 55;
        lobes = cluster(
          { rx: 14 + Math.random() * 6, ry: 4.5 + Math.random() * 1.5, rz: 6 + Math.random() * 3 },
          5 + Math.floor(Math.random() * 3), 1.5, 0.8, false,
        );
      }

      const mat = kind === 'cirrus' ? this.cirrusMat : this.cloudMat;
      g.add(voxelCloud(cell, lobes, mat, i + 1));
      const c = centres[i % centres.length];
      // scatter tightly around a weather centre, not across the whole sky
      g.position.set(
        c.x + (Math.random() - 0.5) * 260,
        y,
        c.z + (Math.random() - 0.5) * 260,
      );
      g.rotation.y = Math.random() * Math.PI * 2;
      this.group.add(g);
      // One wind, and the higher layers ride it faster — that shear is most of
      // what makes a sky look alive rather than a slideshow.
      const shear = kind === 'cirrus' ? 2.4 : kind === 'cumulus' ? 1 : 0.55;
      this.clouds.push({ group: g, speed: (1.1 + Math.random() * 0.7) * shear });
    }

    // A ring of low cloud out at the streaming boundary. Terrain simply stops
    // being generated past the view distance, and from the air that edge is
    // visible as a hard rim of nothing — this gives the horizon something to
    // dissolve into, the same job the fog does at ground level.
    this.haze = new THREE.Group();
    for (let i = 0; i < 44; i++) {
      const a2 = (i / 44) * Math.PI * 2;
      const rr = 430 + Math.sin(i * 2.7) * 40;
      const bank = new THREE.Group();
      const lobes = [];
      for (let p = 0; p < 3; p++) {
        lobes.push({
          x: (p - 1) * 44, y: Math.sin(i * 2.1 + p) * 7, z: Math.sin(i + p * 2) * 12,
          rx: 34 + Math.sin(i + p) * 10, ry: 9 + Math.sin(i * 1.7 + p) * 4, rz: 22,
        });
      }
      bank.add(voxelCloud(10, lobes, new THREE.MeshBasicMaterial({
        color: 0xdceaf6, fog: false, transparent: true,
        opacity: 0.34 + Math.sin(i * 1.3) * 0.08, depthWrite: false,
      }), i + 101));
      bank.position.set(Math.sin(a2) * rr, 16 + Math.sin(i * 1.9) * 14, Math.cos(a2) * rr);
      bank.rotation.y = -a2;
      this.haze.add(bank);
    }
    this.haze.renderOrder = -1;
    this.group.add(this.haze);

    // small flocks of birds circling over the city
    for (let f = 0; f < 3; f++) {
      const center = new THREE.Vector3((Math.random() - 0.5) * 160, 0, (Math.random() - 0.5) * 160);
      const n = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 1.4), this.birdMat);
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 0.7), this.birdMat);
        wingL.geometry.translate(-1, 0, 0);
        const wingR = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 0.7), this.birdMat);
        wingR.geometry.translate(1, 0, 0);
        g.add(body, wingL, wingR);
        g.scale.setScalar(0.72);
        this.group.add(g);
        this.birds.push({
          group: g, wingL, wingR, center,
          radius: 14 + Math.random() * 18,
          angle: Math.random() * Math.PI * 2,
          speed: 0.35 + Math.random() * 0.25,
          height: 38 + Math.random() * 22,
          flap: Math.random() * 10,
        });
      }
    }
  }

  // time in seconds; starts mid-morning
  /**
   * A low collar of cloud around a boss's feet. Bosses can land past the
   * streaming edge, where the ground under them has not been meshed yet and
   * they read as standing on nothing. Cloud around the ankles reads as
   * distance and weather instead of as missing world — and it deliberately
   * stops below the knee, so the silhouette the player has to fight stays
   * completely clear.
   */
  showFootCloud(x: number, y: number, z: number, radius: number): void {
    if (!this.footCloud) {
      const g = new THREE.Group();
      // a ring of squat lobes, built once and scaled per boss
      for (let i = 0; i < 7; i++) {
        const a2 = (i / 7) * Math.PI * 2;
        const lobes = [];
        for (let l = 0; l < 3; l++) {
          lobes.push({
            x: (l - 1) * 3.6, y: (Math.random() - 0.5) * 1.2, z: (Math.random() - 0.5) * 2.4,
            rx: 3.4 + Math.random() * 1.6, ry: 1.5 + Math.random() * 0.7, rz: 2.6 + Math.random() * 1.2,
          });
        }
        const puff = voxelCloud(0.85, lobes, this.footMat, 300 + i);
        puff.position.set(Math.sin(a2) * 7, Math.sin(i * 2.1) * 0.9, Math.cos(a2) * 7);
        puff.rotation.y = -a2;
        g.add(puff);
      }
      this.footCloud = g;
      this.group.add(g);
    }
    const s = Math.max(0.6, radius / 7);
    this.footCloud.visible = true;
    this.footCloud.position.set(x, y, z);
    this.footCloud.scale.set(s, Math.min(1.2, s * 0.7), s);
  }

  hideFootCloud(): void {
    if (this.footCloud) this.footCloud.visible = false;
  }

  /** Open a tear over a spot in the city. Returns where its mouth sits. */
  openTear(x: number, z: number, groundY: number, seconds = 11): THREE.Vector3 {
    this.tear.position.set(x, groundY + 24, z);
    this.tear.visible = true;
    this.tearLife = seconds;
    this.tearT = seconds;
    this.riftFlare = 1;
    return new THREE.Vector3(x, groundY + 70, z);
  }

  get tearActive(): boolean { return this.tearLife > 0; }

  update(dt: number, time: number, center: THREE.Vector3, camera: THREE.Camera, corruption = 0): SkyState {
    const phase = ((time / CYCLE) + 0.22) % 1; // 0..1, sunrise near 0
    const theta = phase * Math.PI * 2;
    const elev = Math.sin(theta); // >0 day, <0 night
    _sunAt.set(Math.cos(theta) * 0.9, elev, 0.35).normalize();

    // where the sun's height falls between two of the keyed hours
    let i = 0;
    while (i < HOURS.length - 2 && elev > HOURS[i + 1].at) i++;
    const from = HOURS[i], to = HOURS[i + 1];
    const k = clamp01((elev - from.at) / (to.at - from.at));
    _sky.lerpColors(from.zenith, to.zenith, k);
    _fog.lerpColors(from.horizon, to.horizon, k);
    this.state.sunColor.lerpColors(from.key, to.key, k);
    this.state.fillColor.lerpColors(from.fill, to.fill, k);
    this.state.groundColor.lerpColors(from.ground, to.ground, k);
    _glow.lerpColors(from.glow, to.glow, k).multiplyScalar(1 - corruption);

    // The seam bleeds over the top of the day/night cycle: near the rift it is
    // always the same dim violet whatever the sun is doing.
    if (corruption > 0.001) {
      _sky.lerp(RIFT_SKY, corruption);
      _fog.lerp(RIFT_FOG, corruption);
    }

    let day = Math.max(0, Math.min(1, elev * 3 + 0.2)); // 0 night .. 1 day
    // the sun stops reaching the ground as the seam takes over
    day *= 1 - corruption * 0.75;
    this.dome.position.copy(camera.position);
    // The moon takes over once the sun has stopped lighting anything. The
    // light only changes sides while both are dark, so nothing jumps.
    const moon = clamp01((-elev - 0.1) * 4.5) * (1 - corruption * 0.75);
    const sunDir = this.state.sunDir.copy(_sunAt);
    if (day <= 0 && elev < 0) {
      sunDir.negate();
      this.state.sunColor.copy(HOURS[0].key);
    }
    this.state.sunIntensity = day * 1.35 + moon * 0.3;
    this.state.hemiIntensity = 0.42 + day * 0.86;
    this.state.night = clamp01(1 - (0.05 + day * 1.3) / 0.75);
    this.fujiLight.value.copy(this.state.sunColor).multiplyScalar(this.state.sunIntensity * 0.62);
    this.fujiFill.value.copy(this.state.fillColor).multiplyScalar(0.12 + this.state.hemiIntensity * 0.42);

    // position sun and moon; hide whichever is below the horizon
    this.sun.position.copy(center).addScaledVector(_sunAt, 430);
    this.sun.visible = elev > -0.06;
    this.sun.lookAt(camera.position);
    // Stars fade up as the sun goes under and turn very slowly overhead. Near
    // the seam they are smothered — that sky is not a night sky.
    this.stars.position.copy(center);
    this.stars.rotation.y = time * 0.004;
    this.stars.rotation.z = 0.22;
    const night = Math.max(0, Math.min(1, -elev * 4));
    this.starMat.opacity = night * 0.9 * (1 - corruption * 0.85);
    this.stars.visible = this.starMat.opacity > 0.01;

    this.moon.position.copy(center).addScaledVector(_sunAt, -430);
    this.moon.visible = elev < 0.06;
    this.moon.lookAt(camera.position);

    // Fuji sits far to the north-west, always the same distance away. Its
    // foot is below the horizon and its shoulders stand clear of the towers.
    this.fuji.position.set(center.x - 620, -64, center.z - 880);

    // The tear pulses, slowly and out of time with anything else, and burns
    // brighter the closer you get.
    const beat = 0.86 + Math.sin(time * 0.7) * 0.07 + Math.sin(time * 2.3) * 0.03;
    this.rift.scale.set(1 + corruption * 0.35 + this.riftFlare * 0.22, beat, 1);
    // Billboard it. The tear is built from flat slabs, so without this it
    // thins to nothing when approached from the side — and a hole in the
    // world should look the same from every angle anyway.
    this.rift.rotation.y = Math.atan2(
      camera.position.x - this.rift.position.x,
      camera.position.z - this.rift.position.z,
    );
    this.rift.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        const mat = m.material as THREE.MeshBasicMaterial;
        const base = mat.userData.baseOpacity ?? (mat.userData.baseOpacity = mat.opacity);
        mat.opacity = Math.min(1, base * (0.75 + corruption * 0.6 + this.riftFlare * 0.5) * beat);
      }
    });

    // The local tear: tears open, hangs, then seals. Scaled on Y so it
    // unzips vertically the way the main rift reads, and billboarded the same.
    if (this.tearLife > 0) {
      this.tearT = Math.max(0, this.tearT - dt);
      const open = this.tearOpen;
      this.tear.scale.set(0.35 + open * 0.85, Math.max(0.02, open), 1);
      this.tear.rotation.y = Math.atan2(
        camera.position.x - this.tear.position.x,
        camera.position.z - this.tear.position.z,
      );
      this.tear.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = m.material as THREE.MeshBasicMaterial;
        const base = mat.userData.baseOpacity ?? (mat.userData.baseOpacity = mat.opacity);
        mat.opacity = Math.min(1, base * open * 1.2);
      });
      if (this.tearT <= 0) { this.tearLife = 0; this.tear.visible = false; }
    }
    this.riftFlare = Math.max(0, this.riftFlare - dt * 0.16);

    // clouds take the sky's own colour rather than darkening to grey, so at
    // night they read as pale cloud lit by the sky, not black slabs
    this.cloudMat.color.copy(_fog).lerp(_WHITE, 0.07 + moon * 0.06 + day * 0.73);
    this.cirrusMat.color.copy(_fog).lerp(_WHITE, 0.12 + moon * 0.08 + day * 0.73);
    this.footMat.color.copy(_fog).lerp(_WHITE, 0.15 + day * 0.65);

    const ashMat = this.ash.material as THREE.PointsMaterial;
    ashMat.opacity = Math.max(0, (corruption - 0.08) * 0.8);
    this.ash.visible = ashMat.opacity > 0.01;
    this.ash.position.set(center.x, center.y, center.z);
    if (this.ash.visible) {
      for (let i = 0; i < this.ashPos.length; i += 3) {
        this.ashPos[i] += dt * (1.4 + corruption * 2.2);
        this.ashPos[i + 1] -= dt * (2.1 + (i % 7) * 0.08);
        if (this.ashPos[i] > 90) this.ashPos[i] = -90;
        if (this.ashPos[i + 1] < 0) this.ashPos[i + 1] = 90;
      }
      (this.ash.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    }

    // the boundary haze rides with the player and takes the sky's colour, so
    // it reads as distance rather than as a wall of white at dusk or night
    this.haze.position.set(center.x, 0, center.z);
    this.haze.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.color.copy(_fog).lerp(_WHITE, 0.38 * day);
    });

    // A single prevailing wind, slightly off-axis so the drift is not a
    // perfectly straight line across the screen.
    const WIND_X = 0.94, WIND_Z = 0.34;
    for (const c of this.clouds) {
      c.group.position.x += c.speed * WIND_X * dt;
      c.group.position.z += c.speed * WIND_Z * dt;
      if (c.group.position.x - center.x > 330) c.group.position.x -= 660;
      if (c.group.position.x - center.x < -330) c.group.position.x += 660;
      if (c.group.position.z - center.z > 330) c.group.position.z -= 660;
      if (c.group.position.z - center.z < -330) c.group.position.z += 660;
    }

    // birds circle their flock center; hide them at night (they roost)
    const birdsVisible = day > 0.25;
    for (const b of this.birds) {
      b.group.visible = birdsVisible;
      if (!birdsVisible) continue;
      b.angle += b.speed * dt;
      b.flap += dt * (7 + b.speed * 6);
      const x = center.x + b.center.x + Math.sin(b.angle) * b.radius;
      const z = center.z + b.center.z + Math.cos(b.angle) * b.radius;
      b.group.position.set(x, b.height + Math.sin(b.angle * 3) * 2, z);
      // face along the circle tangent
      b.group.rotation.y = b.angle + Math.PI / 2;
      const w = Math.sin(b.flap) * 0.6;
      b.wingL.rotation.z = w;
      b.wingR.rotation.z = -w;
    }
    return this.state;
  }
}
