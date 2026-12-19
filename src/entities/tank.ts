// KUROGANE — Kotetsu's mecha-tank.
//
// He is a support mechanic, not a pilot. Command put him in the only frame
// left, which is a tracked gun platform. It is slow, it hits like a falling
// building, and his aim is genuinely poor — shells drift wide and take the
// skyline with them. That collateral is the point, not a bug: he is a
// liability you are glad to have.

import * as THREE from 'three';
import { batchArmor, shell, barrel, metalSky } from '../render/armor';
import { World } from '../core/world';

const HULL = 0x4d6472;
const PLATE = 0xd9e2e6;
const METAL = 0x7f8792;
const TRACK = 0x2b3138;
const GLASS = 0x8ef0c8;

function box(w: number, h: number, d: number, color: number, emissive = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(
    shell(w, h, d),
    new THREE.MeshStandardMaterial({
      color, emissive, emissiveIntensity: emissive ? 1.5 : 0,
      metalness: color === METAL || color === TRACK ? 0.78 : 0.36,
      roughness: 0.42, envMap: metalSky(), envMapIntensity: 0.65,
    })
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export interface TankCtx {
  world: World;
  playerPos: THREE.Vector3;
  target: THREE.Vector3 | null;
  /** Lob a shell. `spread` is how far off-aim it already is. */
  fire: (from: THREE.Vector3, toward: THREE.Vector3) => void;
}

export class Tank {
  group = new THREE.Group();
  active = false;
  private turret: THREE.Group;
  private barrel: THREE.Mesh;
  private wheels: THREE.Mesh[] = [];
  private yaw = 0;
  private turretYaw = 0;
  private fireT = 4;

  /** How far his shots wander, in radians. He is not a good shot. */
  readonly spread = 0.16;

  constructor() {
    const g = this.group;
    g.scale.setScalar(2.0);

    // low wide hull sitting between two track units
    const hull = box(3.4, 1.1, 5.0, HULL);
    hull.position.y = 1.5;
    const glacis = box(3.2, 0.7, 1.4, PLATE);
    glacis.position.set(0, 1.4, 2.5);
    glacis.rotation.x = -0.4;
    const deck = box(3.0, 0.2, 4.2, PLATE);
    deck.position.y = 2.08;
    const glacisInset = box(1.5, 0.34, 0.12, TRACK);
    glacisInset.position.set(0, 1.57, 3.13);
    glacisInset.rotation.x = -0.4;
    const headlampL = box(0.34, 0.28, 0.12, GLASS, 0x2b6f5a);
    headlampL.position.set(-1.12, 1.7, 3.12);
    const headlampR = headlampL.clone();
    headlampR.position.x = 1.12;
    g.add(hull, glacis, deck, glacisInset, headlampL, headlampR);

    // tracks, with road wheels that spin while he trundles along
    for (const side of [-1, 1]) {
      const track = box(0.9, 1.5, 5.6, TRACK);
      track.position.set(side * 2.0, 0.9, 0);
      const guard = box(1.1, 0.25, 5.2, HULL);
      guard.position.set(side * 2.0, 1.75, 0);
      const outerTrack = box(0.12, 1.18, 5.25, TRACK);
      outerTrack.position.set(side * 2.47, 0.9, 0);
      g.add(track, guard, outerTrack);
      for (const y of [0.244,1.473]) for (let i = 0; i < 15; i++) {
        const shoe = box(0.297,0.142,0.284,TRACK);
        shoe.position.set(side*2.465,y,-2.38+i*0.34);
        g.add(shoe);
      }
      for (let i = 0; i < 4; i++) {
        const w = new THREE.Mesh(
          new THREE.CylinderGeometry(0.5, 0.5, 0.28, 16),
          new THREE.MeshLambertMaterial({ color: METAL })
        );
        w.rotation.z = Math.PI / 2;
        w.position.set(side * 2.48, 0.82, -1.9 + i * 1.25);
        g.add(w);
        this.wheels.push(w);
        const hub = box(0.14, 0.24, 0.24, PLATE);
        hub.position.set(side * 2.63, 0.82, -1.9 + i * 1.25);
        g.add(hub);
      }
    }

    // turret, offset so the huge gun looks like it barely fits
    this.turret = new THREE.Group();
    this.turret.position.y = 2.2;
    g.add(this.turret);
    const ring = box(2.2, 0.25, 2.2, METAL);
    const body = box(2.4, 1.1, 2.8, HULL);
    body.position.y = 0.65;
    const turretBrow = box(2.0, 0.24, 2.35, PLATE);
    turretBrow.position.set(0, 1.16, 0.1);
    const mantlet = box(1.2, 0.9, 0.7, PLATE);
    mantlet.position.set(0, 0.65, 1.5);
    const cupola = box(0.9, 0.5, 0.9, PLATE);
    cupola.position.set(-0.6, 1.35, -0.4);
    const vision = box(0.5, 0.2, 0.1, GLASS, 0x2b6f5a);
    vision.position.set(-0.6, 1.4, 0.06);
    // stowage: he is a mechanic, so the deck is covered in his kit
    const toolbox = box(0.9, 0.4, 0.7, 0xd8a24a);
    toolbox.position.set(0.8, 1.4, -0.9);
    const drum = box(0.55, 0.55, 0.55, 0xc9705a);
    drum.position.set(0.85, 1.45, 0.2);
    const cheekL = box(0.38, 0.62, 1.7, PLATE);
    cheekL.position.set(-1.12, 0.62, 0.12);
    const cheekR = cheekL.clone();
    cheekR.position.x = 1.12;
    const antenna = box(0.08, 1.25, 0.08, METAL);
    antenna.position.set(-0.95, 1.8, -0.72);
    this.turret.add(ring, body, turretBrow, mantlet, cupola, vision, toolbox, drum, cheekL, cheekR, antenna);

    this.barrel = barrel(0.275, 5.24, METAL);
    this.barrel.position.set(0, 0.65, 3.6);
    const barrelSleeve = box(0.72, 0.72, 1.35, PLATE);
    barrelSleeve.position.set(0, 0.65, 2.15);
    this.turret.add(this.barrel, barrelSleeve);
    batchArmor(this.turret, [this.barrel]);
    batchArmor(g, this.wheels);
    g.visible = false;
  }

  deploy(at: THREE.Vector3): void {
    this.active = true;
    this.group.visible = true;
    this.group.position.copy(at);
    this.fireT = 3;
  }

  retire(): void {
    this.active = false;
    this.group.visible = false;
  }

  update(dt: number, t: number, ctx: TankCtx): void {
    if (!this.active) return;
    const pos = this.group.position;

    // trundles after the player, well behind — this thing is slow
    const want = ctx.playerPos.clone();
    want.x += 22;
    want.z += 18;
    const dx = want.x - pos.x, dz = want.z - pos.z;
    const dist = Math.hypot(dx, dz);
    // A tracked support frame should never keep pace with a sprinting mecha.
    // It catches up eventually, but is deliberately far slower than Terra-Armor.
    const speed = Math.min(5, 1.4 + dist * 0.1);
    const moving = dist > 5;
    if (moving) {
      const groundY = ctx.world.groundHeight(pos.x, pos.z, 6);
      const nextX = pos.x + (dx / dist) * speed * dt;
      const nextZ = pos.z + (dz / dist) * speed * dt;
      const nextGroundY = ctx.world.groundHeight(nextX, nextZ, 6);
      // Do not treat a building wall as a ramp. The low scan only sees street
      // level terrain, and an upward step above one block is impassable.
      if (nextGroundY <= groundY + 1.1) {
        pos.x = nextX;
        pos.z = nextZ;
      }
      // hull turns slowly to face where it is going
      const wantYaw = Math.atan2(dx, dz);
      let d = wantYaw - this.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.yaw += d * Math.min(1, dt * 1.4);
    }
    this.group.rotation.y = this.yaw;

    const gy = ctx.world.groundHeight(pos.x, pos.z, 6);
    pos.y += (gy - pos.y) * Math.min(1, dt * 4);

    // road wheels spin with travel
    if (moving) for (const w of this.wheels) w.rotation.x += dt * 7;

    // turret tracks the target independently, and lazily
    if (ctx.target) {
      const wantT = Math.atan2(ctx.target.x - pos.x, ctx.target.z - pos.z) - this.yaw;
      let d = wantT - this.turretYaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.turretYaw += d * Math.min(1, dt * 1.1);
    }
    this.turret.rotation.y = this.turretYaw;

    // slow, heavy, wildly inaccurate fire
    this.fireT -= dt;
    if (ctx.target && this.fireT <= 0 && Math.abs(this.turretYaw) < Math.PI) {
      this.fireT = 3.4 + Math.random() * 1.8;
      const from = pos.clone();
      from.y += 2.85 * 2.0;
      this.barrel.position.z = 3.0; // recoil
      ctx.fire(from, ctx.target);
    }
    this.barrel.position.z += (3.6 - this.barrel.position.z) * Math.min(1, dt * 4);
  }
}
