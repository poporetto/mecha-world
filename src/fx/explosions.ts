// Explosion visuals, in the city's own material: solid cubes that burst
// outward and shrink away. A hot shell of fire, the smoke it turns into, and
// a shockwave on the ground for the big ones. Two instanced pools, so a
// kaiju coming through a tower costs two draw calls however much burns.

import * as THREE from 'three';

const MAX_SMOKE = 1400;
const MAX_FIRE = 900;

interface Flash {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  size: number;
}

interface Puff {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  /** Below zero while it waits its turn behind the fire. */
  life: number;
  maxLife: number;
  size: number;
  gray: number;
  /** How quickly the burst runs out of push. */
  drag: number;
  spin: number;
}

interface Ring {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  size: number;
}

const dummy = new THREE.Object3D();
const tmpColor = new THREE.Color();
const flashGeo = new THREE.SphereGeometry(1, 12, 10);
const ringGeo = new THREE.RingGeometry(0.82, 1, 32);
/** White heat, through flame, to the last red before it is only smoke. */
const FIRE = [0xfff3c4, 0xffd05a, 0xff8a2a, 0xd8431c].map((c) => new THREE.Color(c));

export class Explosions {
  group = new THREE.Group();
  private flashes: Flash[] = [];
  private smoke: THREE.InstancedMesh;
  private fire: THREE.InstancedMesh;
  private puffs: Puff[] = [];
  private flames: Puff[] = [];
  private rings: Ring[] = [];

  constructor() {
    const pool = (mat: THREE.Material, max: number): THREE.InstancedMesh => {
      const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, max);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.setColorAt(0, new THREE.Color(1, 1, 1));
      this.group.add(mesh);
      return mesh;
    };
    // Solid, not see-through. Overlapping glass boxes showed every inner face
    // and read as a heap of crates; cubes that shrink to nothing read as smoke.
    this.smoke = pool(new THREE.MeshLambertMaterial({ color: 0xffffff }), MAX_SMOKE);
    // The emitter gain on High is 2.6; from full white every cube bloomed into
    // a ball of light. At this it glows and still has edges.
    this.fire = pool(new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(0.42) }), MAX_FIRE);
  }

  private add(list: Puff[], max: number, p: Puff): void {
    if (list.length >= max) list.shift();
    list.push(p);
  }

  boom(p: THREE.Vector3, radius: number): void {
    // the flash itself: gone in a tenth of a second
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(flashGeo, mat);
    mesh.position.copy(p);
    mesh.scale.setScalar(radius * 0.3);
    this.group.add(mesh);
    this.flashes.push({ mesh, life: 0.12, maxLife: 0.12, size: radius * 0.62 });

    // ground shockwave ring for sizeable blasts
    if (radius >= 5) {
      const rmat = new THREE.MeshBasicMaterial({
        color: 0xffe0a8, transparent: true, opacity: 0.8,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, rmat);
      ring.position.set(p.x, p.y - radius * 0.4, p.z);
      ring.rotation.x = -Math.PI / 2;
      ring.scale.setScalar(radius * 0.5);
      this.group.add(ring);
      this.rings.push({ mesh: ring, life: 0.5, maxLife: 0.5, size: radius });
    }

    // Fire goes out as a shell; the smoke follows it a beat later, slower
    // and higher, so a blast has a front and a body instead of appearing.
    const cube = Math.min(3.4, 0.7 + radius * 0.26);
    const burst = (list: Puff[], max: number, n: number, speed: number, life: number, wait: number, size: number, rise: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, u = Math.random() * 1.7 - 0.7;
        const flat = Math.sqrt(Math.max(0, 1 - u * u));
        const dir = new THREE.Vector3(Math.sin(a) * flat, u, Math.cos(a) * flat);
        // Big and slow at the heart, small and fast at the edge: that is what
        // gives it a middle. All one size and speed, it was only a scatter.
        const out = Math.random() ** 0.8, push = speed * (0.12 + out);
        this.add(list, max, {
          pos: p.clone().addScaledVector(dir, radius * 0.3 * out),
          vel: new THREE.Vector3(dir.x * push, dir.y * push * 0.8 + rise * (0.4 + Math.random() * 0.8), dir.z * push),
          life: -wait * Math.random(), maxLife: life * (1.25 - out * 0.6 + Math.random() * 0.3),
          size: size * (1.15 - out * 0.85) * (0.8 + Math.random() * 0.4),
          // paler toward the outside; fire reads the same number as its heat
          gray: 0.68 + out * 0.2 + Math.random() * 0.1, drag: 4.2, spin: Math.random() * 1.6 - 0.8,
        });
      }
    };
    burst(this.flames, MAX_FIRE, Math.min(46, 9 + Math.round(radius * 3)), radius * 2.7, 0.34, 0.04, cube, 1.5);
    burst(this.puffs, MAX_SMOKE, Math.min(50, 9 + Math.round(radius * 3.2)), radius * 2.3, 1.05, 0.12, cube * 1.1, 5);
  }

  /** Smoke without a fireball — used for the trail off a stricken airliner. */
  smokePuff(p: THREE.Vector3, radius: number, count = 4, dark = false): void {
    const size = Math.min(2.6, 0.7 + radius * 0.3);
    for (let i = 0, n = Math.ceil(count * 1.6); i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * radius * 0.6;
      this.add(this.puffs, MAX_SMOKE, {
        pos: new THREE.Vector3(p.x + Math.sin(a) * r, p.y + (Math.random() - 0.5) * radius * 0.4, p.z + Math.cos(a) * r),
        vel: new THREE.Vector3((Math.random() - 0.5) * 2.4, 1.2 + Math.random() * 2.8, (Math.random() - 0.5) * 2.4),
        life: 0, maxLife: 1.7 + Math.random() * 1.7,
        size: size * (0.6 + Math.random() * 0.7),
        gray: dark ? 0.1 + Math.random() * 0.12 : 0.5 + Math.random() * 0.32, drag: 0.6, spin: Math.random() * 2 - 1,
      });
    }
  }

  /** Road dust kicked up by a foot: low, pale and gone in under a second. */
  dust(p: THREE.Vector3, radius: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, r = radius * (0.4 + Math.random() * 0.6);
      this.add(this.puffs, MAX_SMOKE, {
        pos: new THREE.Vector3(p.x + Math.sin(a) * r, p.y + 0.3, p.z + Math.cos(a) * r),
        vel: new THREE.Vector3(Math.sin(a) * 5, 1 + Math.random() * 1.4, Math.cos(a) * 5),
        life: 0, maxLife: 0.4 + Math.random() * 0.35,
        size: 0.35 + Math.random() * 0.55, gray: 0.78 + Math.random() * 0.12, drag: 3, spin: Math.random() * 4 - 2,
      });
    }
  }

  private run(list: Puff[], mesh: THREE.InstancedMesh, dt: number, paint: (s: Puff, k: number) => void): void {
    for (let i = list.length - 1; i >= 0; i--) if ((list[i].life += dt) >= list[i].maxLife) list.splice(i, 1);
    mesh.count = list.length;
    if (!list.length) return;
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      const k = Math.max(0, s.life / s.maxLife);
      s.pos.addScaledVector(s.vel, dt);
      const slow = Math.exp(-dt * s.drag);
      s.vel.x *= slow; s.vel.z *= slow; s.vel.y *= Math.exp(-dt * s.drag * 0.55);
      // swells out of nothing, then eats itself from the outside in
      const grow = Math.min(1, k / 0.16), fade = 1 - Math.max(0, (k - 0.35) / 0.65) ** 1.6;
      dummy.position.copy(s.pos);
      dummy.scale.setScalar(Math.max(0.001, s.life < 0 ? 0 : s.size * grow * fade));
      dummy.rotation.set(s.spin * k, s.spin * k * 1.4 + i, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      paint(s, k);
      mesh.setColorAt(i, tmpColor);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  update(dt: number): void {
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.life -= dt;
      if (f.life <= 0) {
        this.group.remove(f.mesh);
        (f.mesh.material as THREE.Material).dispose();
        this.flashes.splice(i, 1);
        continue;
      }
      const k = 1 - f.life / f.maxLife;
      f.mesh.scale.setScalar(f.size * (0.45 + k * 0.9));
      (f.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k);
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.group.remove(r.mesh);
        (r.mesh.material as THREE.Material).dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const k = 1 - r.life / r.maxLife;
      r.mesh.scale.setScalar(r.size * (0.5 + k * 2.6));
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - k);
    }

    this.run(this.flames, this.fire, dt, (s, k) => {
      // the heart stays white-hot while the edge is already going red
      const at = Math.min(FIRE.length - 1.001, Math.max(0, k * 2.6 + (s.gray - 0.76) * 5));
      tmpColor.lerpColors(FIRE[Math.floor(at)], FIRE[Math.floor(at) + 1], at % 1);
    });
    this.run(this.puffs, this.smoke, dt, (s, k) => {
      // warm where it left the fire, cool and paler as it thins
      const g = s.gray * (0.82 + k * 0.3);
      tmpColor.setRGB(g * 1.03, g, g * 0.99);
    });
  }
}
