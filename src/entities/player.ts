// Player controller: third-person movement, voxel AABB collision, abilities.

import * as THREE from 'three';
import { World } from '../core/world';
import { BASE_SITE } from '../core/worldgen';
import { MechaModel } from './mecha';

const HALF = 1.7; // half-width of collision box
const HEIGHT = 9.3;
const GRAVITY = 34;
const JUMP_V = 17;
const WALK = 14;
const RUN = 23;
/**
 * Seconds for the drive to close most of the gap to the speed asked for.
 * The frame used to reach a sprint and stop dead within one frame, which is
 * how a cursor moves, not ten metres of armour. These are short enough that
 * the controls still answer on the press; the mass shows in the leaving and
 * the arriving. In the air there is nothing to push against, so it carries.
 */
const PICK_UP = 0.1, SETTLE = 0.075, AIR_PICK_UP = 0.2, AIR_SETTLE = 0.42;
const FLY_V = 15;
export const DASH_DURATION = 1.4;

export interface Abilities {
  beam: boolean;
  boots: boolean; // rocket boots — on from the start
  thrust: boolean; // overdrive: faster, higher flight
  dash: boolean; // blue boot burst, earned with overdrive after boss two
  nova: boolean;
  shield: boolean;
  blades: boolean; // Crimson Edge: stronger saber and longer combo window
  quake: boolean; // ground-slam shockwave
}

export class Player {
  model = new MechaModel();
  pos = new THREE.Vector3(2.5, 2, 2.5);
  vel = new THREE.Vector3();
  yaw = 0; // facing of the model
  grounded = false;
  /** 0..1 how far the boost thrusters have wound up. */
  boostSpool = 0;
  /** True while standing on a moving platform (an airliner deck). The plane
   *  check runs after update(), so this carries over one frame and keeps the
   *  mecha in a standing pose instead of flipping to the flight animation. */
  onPlatform = false;
  hp = 100;
  maxHp = 100;
  // rocket boots ship with the mecha; everything else is earned from bosses
  abilities: Abilities = {
    beam: false, boots: true, thrust: false, dash: false, nova: false,
    shield: false, blades: false, quake: false,
  };
  /** Told what the frame has just walked through. */
  onCrush: ((hit: { ids: number[]; count: number; dirty: Set<string>; tree: boolean }) => void) | null = null;
  /** Planted hard out of a run, this frame: 0..1 for how hard. */
  skid = 0;
  private driveX = 0;
  private driveZ = 0;
  /** How far the model still has to rise after stepping up onto something. */
  private stepLag = 0;
  private animT = 0;
  private dashVel = new THREE.Vector3();
  private dashTime = 0;
  private impulseDuration = 1;
  private running = false;

  constructor(private world: World) {}

  /** Deploy (or redeploy) from the launch pad at home base. */
  respawn(): void {
    const { x, z } = BASE_SITE;
    this.pos.set(x, this.world.groundHeight(x, z) + 1, z);
    this.vel.set(0, 0, 0);
    this.driveX = this.driveZ = this.stepLag = 0;
    this.onPlatform = false;
    this.hp = this.maxHp;
  }

  update(dt: number, moveX: number, moveZ: number, camYaw: number, jump: boolean, run: boolean, descend = false): void {
    // Boost SPOOL. Holding the boost winds the thrusters up rather than
    // snapping to a fixed sprint: overdrive both raises the ceiling and keeps
    // pulling for longer, so the rocket boots read as an engine you spin up
    // and not a speed toggle. Releasing bleeds it back down quickly.
    const spoolRate = this.abilities.thrust ? 0.55 : 0.9;
    this.boostSpool = run
      ? Math.min(1, this.boostSpool + dt * spoolRate)
      : Math.max(0, this.boostSpool - dt * 2.4);
    // overdrive: a higher top end, and the spool reaches further into it
    const top = this.abilities.thrust ? RUN * 1.95 : RUN;
    const speed = run || this.boostSpool > 0
      ? WALK + (top - WALK) * (run ? 0.55 + this.boostSpool * 0.45 : this.boostSpool)
      : WALK;
    let vx = 0, vz = 0;
    if (moveX !== 0 || moveZ !== 0) {
      const len = Math.hypot(moveX, moveZ);
      const nx = moveX / len, nz = moveZ / len;
      const sin = Math.sin(camYaw), cos = Math.cos(camYaw);
      vx = (nx * cos - nz * sin) * speed;
      vz = (nx * -sin - nz * cos) * speed;
      const targetYaw = Math.atan2(vx, vz);
      let d = targetYaw - this.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.yaw += d * Math.min(1, dt * 12);
    }
    const planted = this.grounded || this.onPlatform;
    const pushing = vx !== 0 || vz !== 0;
    const was = Math.hypot(this.driveX, this.driveZ);
    const tau = planted ? (pushing ? PICK_UP : SETTLE) : (pushing ? AIR_PICK_UP : AIR_SETTLE);
    const k = 1 - Math.exp(-dt / tau);
    this.driveX += (vx - this.driveX) * k;
    this.driveZ += (vz - this.driveZ) * k;
    if (!pushing && Math.hypot(this.driveX, this.driveZ) < 0.4) this.driveX = this.driveZ = 0;
    // letting go at a run digs the feet in, once
    this.skid = planted && !pushing && this.running && was > 17 ? Math.min(1, was / 34) : 0;
    this.running = pushing && was > 17;
    this.vel.x = this.driveX;
    this.vel.z = this.driveZ;
    // dash impulse decays over its short lifetime, layered on top of input
    if (this.dashTime > 0) {
      this.dashTime -= dt;
      const fade = Math.max(0, this.dashTime / this.impulseDuration);
      this.vel.x += this.dashVel.x * fade;
      this.vel.z += this.dashVel.z * fade;
    }

    // A deck counts as ground: you stand on it, and jumping lifts off it.
    const standing = this.grounded || this.onPlatform;
    if (descend && !standing) {
      // Deliberate fast descent for aerial strafing. It accelerates rather
      // than teleporting altitude, so releasing X still gives a recoverable arc.
      this.vel.y = Math.max(-32, this.vel.y - 120 * dt);
      this.model.setThrusters(false);
    } else if (this.abilities.boots && jump && !standing) {
      // overdrive thrusters climb harder and top out higher
      const climb = this.abilities.thrust ? 150 : 80;
      const top = this.abilities.thrust ? FLY_V * 1.9 : FLY_V;
      this.vel.y = Math.min(this.vel.y + climb * dt, top);
      this.model.setThrusters(true);
    } else {
      // never light the thrusters while planted on ground or a deck
      this.model.setThrusters(this.abilities.boots && jump && !standing);
      this.vel.y -= GRAVITY * dt;
    }
    if (jump && standing) {
      this.vel.y = JUMP_V;
      this.grounded = false;
      this.onPlatform = false; // released — the plane check will confirm
    }
    this.vel.y = Math.max(this.vel.y, -40);

    this.moveAxis(0, this.vel.x * dt);
    this.moveAxis(2, this.vel.z * dt);
    this.grounded = false;
    this.moveAxis(1, this.vel.y * dt);
    if (this.pos.y < 0.5) {
      this.pos.y = 0.5;
      this.vel.y = 0;
      this.grounded = true;
    }

    this.animT += dt;
    const hspeed = Math.hypot(this.vel.x, this.vel.z);
    // the body is on the step at once; the armour takes a moment to follow
    this.stepLag *= Math.exp(-dt * 13);
    if (this.stepLag < 0.01 || !this.grounded) this.stepLag = 0;
    this.model.group.position.copy(this.pos);
    this.model.group.position.y -= this.stepLag;
    this.model.group.rotation.y = this.yaw;
    this.model.animate(this.animT, hspeed, this.grounded || this.onPlatform, dt);
  }

  private collides(px: number, py: number, pz: number): boolean {
    const x0 = Math.floor(px - HALF), x1 = Math.floor(px + HALF);
    const y0 = Math.floor(py), y1 = Math.floor(py + HEIGHT - 0.01);
    const z0 = Math.floor(pz - HALF), z1 = Math.floor(pz + HALF);
    for (let y = y0; y <= y1; y++) {
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          if (this.world.solidAt(x, y, z)) return true;
        }
      }
    }
    return false;
  }

  private canStep(axis: 0 | 1 | 2, delta: number): boolean {
    return this.grounded && axis !== 1 && Math.abs(delta) > 0
      && !this.collides(this.pos.x, this.pos.y + 1.05, this.pos.z);
  }

  /** Flatten whatever the frame is now standing in, if all of it gives. */
  private breakThrough(axis: 0 | 1 | 2): boolean {
    // coming down on a lamp post or a wall lands on it; only trees give way
    const hit = this.world.crush(this.pos.x, this.pos.y, this.pos.z, HALF, HEIGHT, axis === 1);
    if (!hit) return false;
    this.driveX *= 0.8;
    this.driveZ *= 0.8;
    if (axis === 1) this.vel.y *= 0.55; // the crown takes some of the fall
    this.onCrush?.(hit);
    return true;
  }

  private moveAxis(axis: 0 | 1 | 2, delta: number): void {
    if (delta === 0) return;
    const p = this.pos;
    const key = axis === 0 ? 'x' : axis === 1 ? 'y' : 'z';
    p[key] += delta;
    if (!this.collides(p.x, p.y, p.z)) return;
    // Trees cannot hold the frame up, and neither they nor street furniture
    // can stop it: whatever gives way does, and it keeps moving, a shade
    // slower for the trouble. Low things are stepped onto first, below.
    if ((axis === 1 || !this.canStep(axis, delta)) && this.breakThrough(axis)) return;
    // step back to boundary
    if (axis === 1) {
      if (delta < 0) {
        p.y = Math.floor(p.y) + 1.001;
        this.grounded = true;
      } else {
        p.y = Math.floor(p.y + HEIGHT) - HEIGHT - 0.001;
      }
      this.vel.y = 0;
    } else {
      const sign = Math.sign(delta);
      if (sign > 0) p[key] = Math.floor(p[key] + HALF) - HALF - 0.001;
      else p[key] = Math.floor(p[key] - HALF) + 1 + HALF + 0.001;
      // Step up over kerbs, planters and low walls: anything up to the knee.
      // One block was the limit, so a garden wall stopped the frame dead.
      if (this.grounded) for (const rise of [1.05, 2.05]) {
        if (this.collides(p.x + (axis === 0 ? delta : 0), p.y + rise, p.z + (axis === 2 ? delta : 0))) continue;
        p[key] += delta;
        p.y += rise;
        this.stepLag = Math.min(2.2, this.stepLag + rise);
        return;
      }
      if (axis === 0) this.vel.x = this.driveX = 0;
      else this.vel.z = this.driveZ = 0;
    }
  }

  // Evasive burst: a decaying horizontal impulse layered on normal movement.
  dash(dir: THREE.Vector3): void {
    const airborne = !this.grounded && !this.onPlatform;
    // A stock frame can sidestep; an overdriven one can relocate. Before
    // Missile Maw the dodge is deliberately a short, slow hop that still gets
    // you out of the way, so the upgrade is felt as a change in kind.
    const od = this.abilities.thrust;
    const speed = od ? (airborne ? 70 : 58) : (airborne ? 34 : 29);
    this.dashVel.set(dir.x, 0, dir.z).normalize().multiplyScalar(speed);
    this.dashTime = this.impulseDuration = DASH_DURATION * (od ? 1 : 0.62);
    if (this.grounded) this.vel.y = 6;
    else if (airborne) this.vel.y = Math.max(this.vel.y, -3); // air-dodge recovery
    this.yaw = Math.atan2(dir.x, dir.z);
  }

  /**
   * Shoved by something bigger than you. Rides the same decaying impulse as a
   * dash, because per-frame input overwrites plain velocity — and unlike a
   * dash it does not turn the mecha to face the direction of travel, so you
   * get knocked back still looking at whatever hit you.
   */
  knockback(dir: THREE.Vector3, force: number, lift = 0): void {
    this.dashVel.set(dir.x, 0, dir.z).normalize().multiplyScalar(force);
    this.dashTime = Math.max(this.dashTime, 0.34);
    this.impulseDuration = this.dashTime;
    if (lift) this.vel.y = Math.max(this.vel.y, lift);
  }

  /**
   * Seconds of invulnerability remaining. Redeploying at half integrity into
   * the same kaiju that just killed you, with no grace at all, is how a bad
   * moment turns into an unrecoverable one.
   */
  invulnT = 0;

  damage(amount: number): void {
    if (this.invulnT > 0) return;
    this.hp = Math.max(0, this.hp - amount);
  }

  heal(amount: number): void {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }
}
