// TERRA-ARMOR: Neo Tokyo's original close-combat defence frame. Its visual
// language is white ceramic armour, red impact plating, cyan optics and a
// green plasma edge over a compact dark mechanical skeleton.

import * as THREE from 'three';
import { EMISSIVE_GAIN } from '../render/hdr';
import { arm, chassis, cylinder, finished, frustum, helmet, leg, pelvis, plate, WHITE, CYAN } from './terraFrame';

/** Thruster heat the armour takes on under boost. */
const _BOOST_HEAT = new THREE.Color(0x59d8ff);

export const MECHA_SCALE = 2.2;
export const MECHA_NAME = 'TERRA-ARMOR';

const SABER = 0x63ff83;
const CRIMSON = 0xff2448;

export class MechaModel {
  group = new THREE.Group();
  private legL: THREE.Group;
  private legR: THREE.Group;
  private armL: THREE.Group;
  private armR: THREE.Group;
  private elbowL!: THREE.Group;
  private elbowR!: THREE.Group;
  private torso: THREE.Group;
  private head: THREE.Group;
  saberBlade: THREE.Mesh;
  private saberGlow!: THREE.Mesh;
  private saberTrails: THREE.Mesh[] = [];
  private crimsonEmitter!: THREE.Mesh;
  private crimsonEdge = false;
  private aegisParts: THREE.Object3D[] = [];
  private aegisBarrier!: THREE.Mesh;
  private aegisEnabled = false;
  private aegisPulseT = 0;
  private thrusterL: THREE.Mesh;
  private thrusterR: THREE.Mesh;
  private dashJetL: THREE.Group;
  private dashJetR: THREE.Group;

  swingT = -1; // 0..1 while swinging
  /** 0 horizontal, 1 reverse horizontal, 2 overhead finisher */
  private swingStyle = 0;
  /** A chained strike starts from the previous follow-through instead of
   * visibly returning all the way to the neutral standing guard. */
  private chainedSwing = false;
  aiming = false;
  // knee pivots, so the walk cycle can bend rather than swing rigidly
  private kneeL!: THREE.Group;
  private kneeR!: THREE.Group;
  // one-shot animation triggers, set by the game and decayed in animate()
  landT = 0;    // squash on touchdown
  flinchT = 0;  // recoil from taking a hit
  recoilT = 0;  // rifle kick
  dashT = 0;    // dash lunge pose
  private prevYaw = 0;
  private bank = 0;   // smoothed lean into turns
  private lean = 0;   // smoothed forward lean with speed
  private wasAirborne = false;
  flying = false; // thrusters lit — drives the streamlined flight pose
  private muzzle!: THREE.Mesh;
  private aimT = 0; // rifle raised briefly after each shot

  constructor() {
    const g = this.group;
    // The rig is authored facing +Z. Mirror the complete pose so the saber
    // is in the pilot’s right hand as in the title illustration. The palm
    // muzzle inherits the same transform when reporting its world position.
    g.scale.set(-MECHA_SCALE, MECHA_SCALE, MECHA_SCALE);

    pelvis(g);
    [this.legL, this.kneeL] = leg(-1);
    [this.legR, this.kneeR] = leg(1);
    g.add(this.legL, this.legR);

    const makeDashJet = (x: number): THREE.Group => {
      const jet = new THREE.Group();
      jet.position.set(x, 0.48, -0.42);
      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.113, 0.01, 2.1, 12).rotateX(Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0xbff7ff, toneMapped: false })
      );
      core.position.z = -1.05;
      const halo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.012, 2.5, 12).rotateX(Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0x168cff, transparent: true, opacity: 0.48,
          blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      );
      halo.position.z = -1.2;
      const light = new THREE.PointLight(0x249dff, 7, 7, 2);
      light.position.z = -0.65;
      jet.add(halo, core, light);
      jet.visible = false;
      g.add(jet);
      return jet;
    };
    this.dashJetL = makeDashJet(-0.37);
    this.dashJetR = makeDashJet(0.37);

    this.torso = chassis();
    this.head = helmet();
    [this.armL, this.elbowL] = arm(-1);
    [this.armR, this.elbowR] = arm(1);
    this.torso.add(this.head, this.armL, this.armR);
    g.add(this.torso);
    this.muzzle = finished(new THREE.SphereGeometry(0.05, 10, 6), 0xffb0e8, 0xffb0e8);
    this.muzzle.position.set(0, -1.07, 0.1);
    this.muzzle.visible = false;
    this.elbowL.add(this.muzzle);

    this.thrusterL = cylinder(0.134, 0.16, 0xffb054, 14);
    this.thrusterL.position.set(-0.25, 0.36, -0.69);
    const burnerMaterial = this.thrusterL.material as THREE.MeshStandardMaterial;
    burnerMaterial.emissive.setHex(0xff6b24);
    burnerMaterial.emissiveIntensity = 4.5;
    burnerMaterial.toneMapped = false;
    const flameCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.116, 0.008, 1.18, 12),
      new THREE.MeshBasicMaterial({
        color: 0xfff0a6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    flameCore.position.y = -0.48;
    const flameHalo = new THREE.Mesh(
      new THREE.CylinderGeometry(0.206, 0.003, 1.51, 14),
      new THREE.MeshBasicMaterial({
        color: 0xff5a1f,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    flameHalo.position.y = -0.5;
    const burnerLight = new THREE.PointLight(0xff6a2a, 9, 7, 2);
    burnerLight.position.set(0, -0.62, 0);
    this.thrusterL.add(flameHalo, flameCore, burnerLight);
    this.thrusterL.visible = false;
    this.thrusterR = this.thrusterL.clone();
    this.thrusterR.position.x = 0.25;
    this.torso.add(this.thrusterL, this.thrusterR);

    this.saberBlade = finished(new THREE.CylinderGeometry(0.073, 0.036, 3.15, 12), SABER, SABER);
    this.saberBlade.position.set(0, -2.82, 0.22);
    this.saberBlade.visible = false;
    this.saberGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.143, 0.081, 3.2, 12),
      new THREE.MeshBasicMaterial({ color: SABER, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    this.saberBlade.add(this.saberGlow);
    // A short fan of translucent blade echoes turns the animated joint motion
    // into a readable cutting arc. They are parented to the forearm rather
    // than the blade so each echo can lag at a different angle.
    for (let i = 0; i < 4; i++) {
      const trail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04 + i * 0.023, 0.032, 3.08, 8),
        new THREE.MeshBasicMaterial({
          color: SABER, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
        })
      );
      trail.position.set(0, -2.82, 0.22);
      trail.visible = false;
      this.elbowR.add(trail);
      this.saberTrails.push(trail);
    }
    // The upgrade remains visible even while the blade is retracted: a red
    // emitter cage locks around the original hilt.
    this.crimsonEmitter = cylinder(0.145, 0.18, CRIMSON, 12);
    this.crimsonEmitter.position.set(0, -1.23, 0.22);
    const emitterMat = this.crimsonEmitter.material as THREE.MeshStandardMaterial;
    emitterMat.emissive.setHex(0x8e061d);
    emitterMat.emissiveIntensity = 2.2;
    this.crimsonEmitter.visible = false;
    this.elbowR.add(this.crimsonEmitter);
    this.elbowR.add(this.saberBlade);
    this.buildAegisArmor();

    this.aegisBarrier = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.35, 1),
      new THREE.MeshBasicMaterial({
        color: 0x45eaff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, wireframe: true,
        toneMapped: false,
      })
    );
    this.aegisBarrier.position.y = 2.45;
    this.aegisBarrier.scale.set(0.72, 1.18, 0.72);
    this.aegisBarrier.visible = false;
    this.group.add(this.aegisBarrier);
  }

  /** Toggle the earned weapon skin without replacing the existing rig. */
  setCrimsonEdge(on: boolean): void {
    this.crimsonEdge = on;
    this.crimsonEmitter.visible = on;
    const bladeMat = this.saberBlade.material as THREE.MeshStandardMaterial;
    bladeMat.color.setHex(on ? CRIMSON : SABER);
    bladeMat.emissive.setHex(on ? 0xff0b32 : SABER);
    bladeMat.emissiveIntensity = on ? 3.6 : 1.65;
    bladeMat.toneMapped = !on;
    const glowMat = this.saberGlow.material as THREE.MeshBasicMaterial;
    glowMat.color.setHex(on ? 0xff163d : SABER);
    glowMat.opacity = on ? 0.58 : 0.35;
    for (const trail of this.saberTrails) {
      (trail.material as THREE.MeshBasicMaterial).color.setHex(on ? 0xff1744 : SABER);
    }
  }

  /** Show the physical Aegis reinforcement kit earned with the shield. */
  setAegisArmor(on: boolean): void {
    this.aegisEnabled = on;
    for (const part of this.aegisParts) part.visible = on;
    if (!on) {
      this.aegisPulseT = 0;
      this.aegisBarrier.visible = false;
    }
  }

  /** Briefly flare the projected shield through the physical armor seams. */
  pulseAegis(): void {
    if (!this.aegisEnabled) return;
    this.aegisPulseT = 0.34;
    this.aegisBarrier.visible = true;
  }

  private buildAegisArmor(): void {
    const add = (parent: THREE.Object3D, part: THREE.Object3D) => {
      part.visible = false;
      parent.add(part);
      this.aegisParts.push(part);
      return part;
    };

    // Split chest carapace preserves the red Terra-Armor emblem beneath it.
    for (const side of [-1, 1]) {
      const chest = frustum(0.228, 0.428, 0.667, 0.212, 0.249, WHITE);
      chest.position.set(side * 0.501, 1.133, 0.504);
      chest.rotation.set(0.089, side * 0.245, -side * 0.176);
      add(this.torso, chest);
      const chestRim = plate(0.049, 0.45, 0.066, CYAN);
      chestRim.position.set(side * 0.373, 1.118, 0.642);
      chestRim.rotation.x = 0.137;
      const rimMat = chestRim.material as THREE.MeshStandardMaterial;
      rimMat.emissive.setHex(0x087d9d);
      rimMat.emissiveIntensity = 1.8;
      add(this.torso, chestRim);

      const shoulder = frustum(0.66, 0.46, 0.24, 0.76, 0.58, WHITE);
      shoulder.position.set(side * 0.08, 0.518, -0.02);
      shoulder.rotation.z = side * -0.1;
      add(side < 0 ? this.armL : this.armR, shoulder);

      const forearm = frustum(0.46, 0.36, 0.58, 0.16, 0.12, WHITE);
      forearm.position.set(side * 0.05, -0.387, 0.271);
      forearm.rotation.x = 0.163;
      add(side < 0 ? this.elbowL : this.elbowR, forearm);

      const thigh = frustum(0.39, 0.368, 0.459, 0.14, 0.1, WHITE);
      thigh.position.set(side * 0.04, -0.49, 0.295);
      add(side < 0 ? this.legL : this.legR, thigh);

      const shin = frustum(0.5, 0.36, 0.66, 0.16, 0.11, WHITE);
      shin.position.set(side * 0.04, -0.52, 0.348);
      shin.rotation.x = -0.156;
      add(side < 0 ? this.kneeL : this.kneeR, shin);
    }

    const socket = cylinder(0.145, 0.095, 0x23262b, 8);
    socket.rotation.x = Math.PI / 2;
    socket.position.set(0, 1.156, 0.693);
    add(this.torso, socket);
    const aegisCore = cylinder(0.098, 0.041, CYAN, 8);
    aegisCore.rotation.x = Math.PI / 2;
    aegisCore.position.set(0, 1.156, 0.744);
    const coreMat = aegisCore.material as THREE.MeshStandardMaterial;
    coreMat.emissive.setHex(CYAN);
    coreMat.emissiveIntensity = 2.5;
    add(this.torso, aegisCore);

    // Rear stabilisers make the upgrade readable from the normal chase camera.
    for (const side of [-1, 1]) {
      const fin = frustum(0.13, 0.2, 0.74, 0.42, 0.3, WHITE);
      fin.position.set(side * 0.563, 1.15, -0.74);
      fin.rotation.z = side * -0.18;
      fin.rotation.x = -0.1;
      add(this.torso, fin);
    }
  }

  private boostGlow = 0;
  private overdrive = false;
  private boostLitParts: THREE.Mesh[] = [];

  setThrusters(on: boolean): void {
    this.thrusterL.visible = on;
    this.thrusterR.visible = on;
    this.flying = on;
  }

  /**
   * Overdrive online. Until Missile Maw goes down the frame is running on its
   * stock lift jets: the blue thruster bloom and the whole-armour boost heat
   * are the visible proof of the upgrade, so neither appears before it is
   * earned. The dodge still exists without them, it is just plainer and slower.
   */
  setOverdrive(on: boolean): void {
    this.overdrive = on;
    if (!on) {
      this.dashJetL.visible = false;
      this.dashJetR.visible = false;
      this.setBoostGlow(0);
    }
  }

  setDashThrusters(on: boolean): void {
    const lit = on && this.overdrive;
    this.dashJetL.visible = lit;
    this.dashJetR.visible = lit;
  }

  /**
   * Boost heat across the WHOLE frame, not just the two ankle flames.
   *
   * `v` is 0..1 spool. Every painted panel picks up a rising cyan-white
   * emissive, so the armour visibly loads up as the thrusters wind on and
   * cools back down when you let go — the boost reads as the machine working
   * rather than as two small jets somewhere below the knees.
   */
  setBoostGlow(v: number): void {
    if (!this.overdrive) v = 0; // stock thrusters do not glow
    if (v <= 0.001 && this.boostGlow <= 0.001) return; // nothing to do, stay cheap
    this.boostGlow = v;
    if (!this.boostLitParts.length) {
      this.group.traverse((o) => {
        const m = o as THREE.Mesh;
        const mat = m.material as THREE.MeshLambertMaterial | undefined;
        if (m.isMesh && mat && 'emissive' in mat) this.boostLitParts.push(m);
      });
    }
    const k = v * v; // late-loading, so a tap does not light the whole suit
    // Panel heat is a tint, not a light source. On High every emissive term
    // is scaled up for bloom, and at full spool that turned the panels
    // into one glowing blob with no readable form; dividing the gain back out
    // keeps the whole-armour heat exactly as it looked before HDR and leaves
    // the actual glow to the thrusters and dash jets.
    const heat = (k * 0.55) / EMISSIVE_GAIN.value;
    for (const m of this.boostLitParts) {
      const mat = m.material as THREE.MeshLambertMaterial;
      const base = mat.userData.boostBase ??
        (mat.userData.boostBase = mat.emissive.clone());
      // restore from the remembered base each time; the old version ratcheted
      // intensity upward with Math.max and never brought it back down
      const baseI = mat.userData.boostBaseI ??
        (mat.userData.boostBaseI = mat.emissiveIntensity ?? 1);
      mat.emissive.copy(base).lerp(_BOOST_HEAT, heat);
      mat.emissiveIntensity = baseI + (1 - baseI) * k;
    }
  }

  private flickerThrusters(t: number): void {
    if (!this.thrusterL.visible) return;
    const s = 0.85 + Math.abs(Math.sin(t * 31)) * 0.5;
    this.thrusterL.scale.set(1, s, 1);
    this.thrusterR.scale.set(1, 1.35 - (s - 0.85), 1);
  }

  animate(t: number, speed: number, grounded: boolean, dt: number): void {
    this.flickerThrusters(t);
    if (this.dashJetL.visible) {
      const s = 0.82 + Math.abs(Math.sin(t * 43)) * 0.5;
      const stretch = 1 + this.boostGlow * this.boostGlow * 1.6;
      this.dashJetL.scale.set(1, 1, s * stretch);
      this.dashJetR.scale.set(1, 1, (1.32 - (s - 0.82)) * stretch);
    }

    // decay the one-shot triggers
    this.landT = Math.max(0, this.landT - dt);
    this.flinchT = Math.max(0, this.flinchT - dt);
    this.recoilT = Math.max(0, this.recoilT - dt);
    this.dashT = Math.max(0, this.dashT - dt);
    this.aegisPulseT = Math.max(0, this.aegisPulseT - dt);
    if (this.aegisBarrier.visible) {
      const life = this.aegisPulseT / 0.34;
      const flare = Math.sin(Math.max(0, life) * Math.PI);
      const barrierMat = this.aegisBarrier.material as THREE.MeshBasicMaterial;
      barrierMat.opacity = flare * 0.48;
      const swell = 1 + (1 - life) * 0.12;
      this.aegisBarrier.scale.set(0.72 * swell, 1.18 * swell, 0.72 * swell);
      this.aegisBarrier.rotation.y += dt * 1.8;
      this.aegisBarrier.rotation.x = Math.sin(t * 2.4) * 0.04;
      if (this.aegisPulseT <= 0) this.aegisBarrier.visible = false;
    }

    // landing squash: fire when we touch down after being airborne
    if (grounded && this.wasAirborne) this.landT = 0.18;
    this.wasAirborne = !grounded;

    // Lean: pitch forward with speed, bank into turns. Both are smoothed so
    // the mecha settles rather than snapping between poses.
    let dYaw = this.group.rotation.y - this.prevYaw;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    this.prevYaw = this.group.rotation.y;
    const run = Math.min(1, speed / 20);
    const targetLean = grounded
      ? run * 0.2 + this.dashT * 0.9
      : (this.flying ? 0.38 : 0.16);
    const targetBank = Math.max(-0.32, Math.min(0.32, -dYaw * 7));
    this.lean += (targetLean - this.lean) * Math.min(1, dt * 7);
    this.bank += (targetBank - this.bank) * Math.min(1, dt * 6);

    const walk = Math.min(1, speed / 9);
    // stride quickens with speed; a run reads faster than a walk
    const ph = t * (7 + run * 5);

    if (grounded && walk > 0.05) {
      // Weighted heel-to-toe walk: the planted knee never locks perfectly,
      // the passing foot tucks up, and shoulders counter-rotate against hips.
      const sL = Math.sin(ph), sR = Math.sin(ph + Math.PI);
      this.legL.rotation.x = sL * 0.66 * walk;
      this.legR.rotation.x = sR * 0.66 * walk;
      this.kneeL.rotation.x = (0.18 + Math.max(0, -sL) * 1.22) * walk;
      this.kneeR.rotation.x = (0.18 + Math.max(0, -sR) * 1.22) * walk;
      this.armL.rotation.x = sR * 0.48 * walk;
      this.armR.rotation.x = sL * 0.36 * walk + 0.08;
      this.elbowL.rotation.x = -(0.16 + Math.max(0, sR) * 0.34) * walk;
      this.elbowR.rotation.x = -(0.2 + Math.max(0, sL) * 0.28) * walk;
      this.legL.rotation.z = -0.025 * walk;
      this.legR.rotation.z = 0.025 * walk;
      this.armL.rotation.z = -0.04;
      this.armR.rotation.z = 0.04;
      this.group.position.y += (0.055 + Math.abs(Math.sin(ph)) * 0.11) * walk;
      this.torso.rotation.y = -sL * 0.13 * walk;
      this.torso.rotation.z = -sL * 0.035 * walk;
      this.head.rotation.y = sL * 0.06 * walk;
      this.head.rotation.z = sL * 0.025 * walk;
    } else if (!grounded) {
      // Flight mirrors the reference: one leg drives long through the thrust
      // line while the other tucks high, with arms separated for balance.
      const bob = Math.sin(t * 5.5);
      const yaw2 = Math.sin(t * 2.3);
      if (this.flying) {
        this.legL.rotation.x = -0.88 + bob * 0.05;
        this.kneeL.rotation.x = 1.65 + bob * 0.08;
        this.legR.rotation.x = 0.18 - bob * 0.035;
        this.kneeR.rotation.x = 0.2 + bob * 0.025;
        this.legL.rotation.z = 0.12;
        this.legR.rotation.z = -0.05;
        this.armL.rotation.x = -0.45 + bob * 0.05;
        this.armR.rotation.x = 0.22 - bob * 0.04;
        this.armL.rotation.z = -0.34;
        this.armR.rotation.z = 0.24;
        this.elbowL.rotation.x = -(0.82 + bob * 0.05);
        this.elbowR.rotation.x = -(0.34 - bob * 0.03);
        this.torso.rotation.y = yaw2 * 0.07;
        this.torso.rotation.z = -0.08 + yaw2 * 0.025;
        this.head.rotation.x = -0.18;
        this.head.rotation.y = -yaw2 * 0.06;
        this.head.rotation.z = 0.05;
        this.group.position.y += bob * 0.055;
      } else {
        // free fall / jump arc: legs part, arms come up for balance
        this.legL.rotation.x = -0.22 + bob * 0.08;
        this.legR.rotation.x = 0.3 - bob * 0.08;
        this.kneeL.rotation.x = 0.82;
        this.kneeR.rotation.x = 0.32;
        this.legL.rotation.z = 0;
        this.legR.rotation.z = 0;
        this.armL.rotation.x = -0.12;
        this.armR.rotation.x = -0.06;
        this.armL.rotation.z = -0.34;  // arms out wide for balance
        this.armR.rotation.z = 0.34;
        this.elbowL.rotation.x = -0.48;
        this.elbowR.rotation.x = -0.42;
        this.torso.rotation.y *= 0.85;
        this.head.rotation.x = -0.08;
        this.head.rotation.y *= 0.82;
        this.head.rotation.z *= 0.82;
      }
    } else {
      // Neutral ready stance: feet apart, knees unlocked, elbows relaxed and
      // weight biased subtly from one leg to the other. Exponential blending
      // lets every action settle here without snapping to a rigid T-pose.
      const settle = 1 - Math.exp(-dt * 8);
      const breath = Math.sin(t * 1.55);
      const weight = Math.sin(t * 0.68);
      this.legL.rotation.x = THREE.MathUtils.lerp(this.legL.rotation.x, -0.045 + weight * 0.008, settle);
      this.legR.rotation.x = THREE.MathUtils.lerp(this.legR.rotation.x, -0.025 - weight * 0.008, settle);
      this.kneeL.rotation.x = THREE.MathUtils.lerp(this.kneeL.rotation.x, 0.17 - weight * 0.018, settle);
      this.kneeR.rotation.x = THREE.MathUtils.lerp(this.kneeR.rotation.x, 0.2 + weight * 0.018, settle);
      this.legL.rotation.z = THREE.MathUtils.lerp(this.legL.rotation.z, -0.055, settle);
      this.legR.rotation.z = THREE.MathUtils.lerp(this.legR.rotation.z, 0.055, settle);
      this.armL.rotation.x = THREE.MathUtils.lerp(this.armL.rotation.x, 0.055 + breath * 0.018, settle);
      this.armR.rotation.x = THREE.MathUtils.lerp(this.armR.rotation.x, 0.035 - breath * 0.014, settle);
      this.armL.rotation.z = THREE.MathUtils.lerp(this.armL.rotation.z, -0.08, settle);
      this.armR.rotation.z = THREE.MathUtils.lerp(this.armR.rotation.z, 0.08, settle);
      this.elbowL.rotation.x = THREE.MathUtils.lerp(this.elbowL.rotation.x, -0.24, settle);
      this.elbowR.rotation.x = THREE.MathUtils.lerp(this.elbowR.rotation.x, -0.28, settle);
      this.torso.rotation.y = THREE.MathUtils.lerp(this.torso.rotation.y, weight * 0.018, settle);
      this.torso.rotation.z = THREE.MathUtils.lerp(this.torso.rotation.z, -weight * 0.012, settle);
      this.head.rotation.x = THREE.MathUtils.lerp(this.head.rotation.x, -0.018, settle);
      this.head.rotation.y = THREE.MathUtils.lerp(this.head.rotation.y, -weight * 0.02, settle);
      this.head.rotation.z = THREE.MathUtils.lerp(this.head.rotation.z, weight * 0.008, settle);
      this.torso.position.y = THREE.MathUtils.lerp(
        this.torso.position.y,
        2.25 + breath * 0.012,
        settle
      );
    }

    // Landing: a light weight-absorb, not a jump crouch. Just enough give in
    // the knees to sell the impact, then straight back to a standing posture.
    if (this.landT > 0) {
      const k = this.landT / 0.18;          // 1 -> 0
      const absorb = Math.sin(k * Math.PI) * 0.28;
      this.kneeL.rotation.x += absorb;
      this.kneeR.rotation.x += absorb;
      this.legL.rotation.x += absorb * 0.25;
      this.legR.rotation.x += absorb * 0.25;
      this.group.position.y -= absorb * 0.62;
    }

    this.group.rotation.z = this.bank;
    this.torso.rotation.x = this.lean + (this.flinchT > 0 ? -Math.sin(this.flinchT / 0.22 * Math.PI) * 0.28 : 0);

    // Shoulder yaw and forearm roll are reserved for weapon actions. Blend
    // them home independently from the locomotion pose so the saber never
    // leaves an arm twisted after a combo is interrupted by movement.
    if (this.swingT < 0) {
      const unwind = 1 - Math.exp(-dt * 11);
      this.armL.rotation.y = THREE.MathUtils.lerp(this.armL.rotation.y, 0, unwind);
      this.armR.rotation.y = THREE.MathUtils.lerp(this.armR.rotation.y, 0, unwind);
      this.elbowL.rotation.y = THREE.MathUtils.lerp(this.elbowL.rotation.y, 0, unwind);
      this.elbowR.rotation.y = THREE.MathUtils.lerp(this.elbowR.rotation.y, 0, unwind);
      this.elbowL.rotation.z = THREE.MathUtils.lerp(this.elbowL.rotation.z, 0, unwind);
      this.elbowR.rotation.z = THREE.MathUtils.lerp(this.elbowR.rotation.z, 0, unwind);
    }

    // Saber swing. Three phases with real easing: a deliberate wind-up, an
    // explosive strike that decelerates through the arc, then a settle. The
    // blade extends as it ignites and retracts on the way out, and the hips
    // and shoulders drive the motion rather than the arm alone.
    if (this.swingT >= 0) {
      // Slightly longer than the old snap-cut: the eye can read preparation,
      // contact and recovery as three distinct beats.
      this.swingT += dt / 0.62;
      const s = this.swingT;
      const style = this.swingStyle;
      const overhead = style === 2;
      const diagonal = style === 0;
      const horizontal = style === 1;
      const dir = style === 1 ? -1 : 1; // style 1 comes back the other way

      this.saberBlade.visible = true;
      // ignition: the blade shoots out, then draws back at the end
      const ignite = s < 0.14 ? s / 0.14 : s > 0.86 ? Math.max(0, (1 - s) / 0.14) : 1;
      const bladeWidth = this.crimsonEdge ? 1.28 : 1;
      this.saberBlade.scale.set(bladeWidth, Math.max(0.05, ignite), bladeWidth);
      this.saberBlade.position.y = -2.82 + (1 - ignite) * 1.58;
      const trailLife = s > 0.2 && s < 0.74
        ? Math.sin(((s - 0.2) / 0.54) * Math.PI)
        : 0;
      for (let i = 0; i < this.saberTrails.length; i++) {
        const trail = this.saberTrails[i];
        const trailMat = trail.material as THREE.MeshBasicMaterial;
        trail.visible = trailLife > 0.01;
        trailMat.opacity = trailLife * (0.24 - i * 0.035) * (this.crimsonEdge ? 1.45 : 1);
        trail.position.y = this.saberBlade.position.y;
        trail.scale.set(bladeWidth, Math.max(0.05, ignite), bladeWidth);
        const trailDir = style === 1 ? -1 : 1;
        trail.rotation.z = horizontal
          ? trailDir * (0.015 + i * 0.025) * trailLife
          : trailDir * (0.055 + i * 0.065) * trailLife;
        trail.rotation.y = -trailDir * i * 0.035 * trailLife;
      }

      if (s < 0.34) {
        // WIND UP — ease out, so it snaps back then hangs for anticipation
        const k = 1 - (1 - s / 0.34) * (1 - s / 0.34);
        if (overhead) {
          this.armR.rotation.x = THREE.MathUtils.lerp(0.035, -2.2, k);
          this.armR.rotation.z = THREE.MathUtils.lerp(0.08, 0.14, k);
          // The free hand braces the chest instead of pretending to grip a
          // two-handed weapon that is physically attached to the right wrist.
          this.armL.rotation.x = THREE.MathUtils.lerp(0.055, -0.78, k);
          this.armL.rotation.z = THREE.MathUtils.lerp(-0.08, 0.24, k);
          this.elbowR.rotation.x = THREE.MathUtils.lerp(-0.28, -1.02, k);
          this.elbowL.rotation.x = THREE.MathUtils.lerp(-0.24, -0.92, k);
          this.armR.rotation.y = -0.12 * k;
          this.armL.rotation.y = 0.22 * k;
          this.elbowR.rotation.y = 0.18 * k;
          this.elbowL.rotation.y = -0.18 * k;
          this.elbowR.rotation.z = -0.1 * k;
          this.elbowL.rotation.z = 0.05 * k;
          this.torso.rotation.y = 0.22 * k;
          this.torso.rotation.x = this.lean - 0.15 * k;
        } else {
          this.armR.rotation.x = THREE.MathUtils.lerp(
            this.chainedSwing ? -0.72 : 0.035,
            diagonal ? -1.48 : -1.38,
            k,
          );
          // The reverse cut chambers with the saber almost level at shoulder
          // height. A large Z rotation is required because the blade extends
          // down the forearm's local Y axis.
          // A level cut is a shoulder YAW with the arm held out in front, not
          // a roll. Rolling the shoulder to 1.34 swung the whole arm across
          // the chest and buried it in the torso; z now only holds the arm
          // clear of the ribs and the arc comes from rotation.y below.
          this.armR.rotation.z = THREE.MathUtils.lerp(
            0.08,
            horizontal ? -0.18 : -0.48 * dir,
            k,
          );
          // The support arm closes into a compact guard without crossing
          // unrealistically through the chest.
          this.armL.rotation.x = THREE.MathUtils.lerp(0.055, -0.62, k);
          this.armL.rotation.z = THREE.MathUtils.lerp(-0.08, 0.18 * dir, k);
          // Chambered with a real bend — the blade sits back beside the head,
          // not on the end of a locked-out arm.
          // For a LEVEL cut the elbow must not fold on X. With the upper arm
          // held out forward, elbow X pitches the forearm — and therefore the
          // blade, which runs down the forearm's -Y — towards the floor: the
          // cut measured 49-82 degrees off horizontal, a pendulum rather than
          // a slash. The fold moves to Z, which swings the forearm sideways
          // in the horizontal plane and keeps the blade level all the way.
          this.elbowR.rotation.x = THREE.MathUtils.lerp(-0.28, horizontal ? -0.06 : -1.02, k);
          this.elbowL.rotation.x = THREE.MathUtils.lerp(-0.24, -0.78, k);
          // Draw the weapon behind the shoulder and across the body. Shoulder
          // yaw creates the broad arc; forearm roll keeps the blade edge
          // aligned instead of letting it paddle flat through the target.
          this.armR.rotation.y = (horizontal ? 0 : -0.54 * dir) * k;
          this.armL.rotation.y = 0.18 * dir * k;
          this.elbowR.rotation.y = (horizontal ? -0.08 : 0.38 * dir) * k;
          this.elbowL.rotation.y = -0.2 * dir * k;
          // chambered across the body: forearm folded to the left, blade level
          this.elbowR.rotation.z = (horizontal ? -0.62 : -0.13 * dir) * k;
          this.elbowL.rotation.z = 0.08 * dir * k;
          this.torso.rotation.y = (horizontal ? -0.30 : 0.58 * dir) * k;
          this.torso.rotation.x = this.lean - (diagonal ? 0.16 : 0.06) * k;
        }
        this.torso.rotation.z = -0.12 * k * dir;
        this.head.rotation.y = -0.2 * k * dir;
        // Load the rear leg while keeping both feet under the centre of mass.
        this.legL.rotation.x = THREE.MathUtils.lerp(-0.045, -0.12 * dir, k);
        this.legR.rotation.x = THREE.MathUtils.lerp(-0.025, 0.12 * dir, k);
        this.legL.rotation.z = THREE.MathUtils.lerp(-0.055, -0.11, k);
        this.legR.rotation.z = THREE.MathUtils.lerp(0.055, 0.11, k);
        this.kneeL.rotation.x = THREE.MathUtils.lerp(0.17, dir > 0 ? 0.36 : 0.58, k);
        this.kneeR.rotation.x = THREE.MathUtils.lerp(0.2, dir > 0 ? 0.58 : 0.36, k);
      } else if (s < 0.64) {
        // STRIKE — front-loaded curve: explosive, then decelerating
        const t = (s - 0.34) / 0.30;
        const k = 1 - Math.pow(1 - t, 3);
        if (overhead) {
          this.armR.rotation.x = -2.2 + 2.78 * k;
          this.armR.rotation.z = 0.14 - 0.3 * k;
          this.armL.rotation.x = THREE.MathUtils.lerp(-0.78, -0.5, k);
          this.armL.rotation.z = THREE.MathUtils.lerp(0.24, 0.12, k);
          // The elbows extend through impact, then retain a safe amount of bend.
          this.elbowR.rotation.x = -(1.02 - 0.74 * k);
          this.elbowL.rotation.x = THREE.MathUtils.lerp(-0.92, -0.62, k);
          this.armR.rotation.y = THREE.MathUtils.lerp(-0.12, 0.18, k);
          this.armL.rotation.y = THREE.MathUtils.lerp(0.22, -0.08, k);
          this.elbowR.rotation.y = THREE.MathUtils.lerp(0.18, -0.1, k);
          this.elbowL.rotation.y = THREE.MathUtils.lerp(-0.12, 0.08, k);
          this.elbowR.rotation.z = THREE.MathUtils.lerp(-0.1, 0.08, k);
          this.elbowL.rotation.z = THREE.MathUtils.lerp(0.08, -0.05, k);
          this.torso.rotation.y = 0.22 - 0.38 * k;
          this.torso.rotation.x = this.lean - 0.15 + 0.49 * k;
        } else {
          // Link one descends shoulder-to-hip; link two travels level back
          // across the body. Their distinct blade planes make the combination
          // readable even from the chase camera.
          this.armR.rotation.x = diagonal
            ? THREE.MathUtils.lerp(-1.48, -0.88, k)
            : THREE.MathUtils.lerp(-1.38, -1.46, k);
          // stays outboard through the finish so the upper arm rides beside
          // the ribs instead of inside them
          this.armR.rotation.z = horizontal
            ? THREE.MathUtils.lerp(-0.18, 0.18, k)
            : (-0.48 + 1.26 * k) * dir;
          this.armL.rotation.x = -0.62 - 0.08 * k;
          this.armL.rotation.z = (0.18 + 0.10 * k) * dir;
          // The elbow opens through contact but never locks straight; a
          // fully extended arm is what made the cut read as stiff.
          // The forearm wraps on the follow-through rather than straightening
          // out — a level cut finishes with the hand past the far shoulder and
          // the elbow still bent, not with a locked arm pointing across.
          // stays out of the vertical plane so the blade never dips
          this.elbowR.rotation.x = horizontal
            ? THREE.MathUtils.lerp(-0.06, -0.1, k)
            : -(1.02 - 0.68 * k);
          this.elbowL.rotation.x = -(0.78 - 0.18 * k);
          // The sweep itself: shoulder yaw carries the blade across the front
          // in a level plane, clear of the chest the whole way.
          // A level cut travels because the HIPS turn, not because the arm
          // folds across the chest. Driving the whole arc from the shoulder
          // walked the elbow to the body centreline, which is what read as
          // the arm passing through the torso; the shoulder now stops short
          // and the torso yaw below covers the rest of the distance.
          // Link two now cuts OUTWARD — chambered across the chest, opening
          // to the right — instead of starting outboard and sweeping inward
          // through the body. Same level blade plane, same readable arc, but
          // the arm is travelling away from the torso the whole way rather
          // than into it.
          // Kept inside a forward cone. At -0.75 the arm carried on past the
          // right shoulder and the cut finished beside the body, then swung
          // behind on the recovery — a slash the player could not see.
          // The sweep is carried by the hips and the elbow fold, not shoulder
          // yaw: with the arm pointing forward, yaw acts on almost nothing and
          // the cut degenerated into a thrust.
          this.armR.rotation.y = horizontal
            ? 0
            : THREE.MathUtils.lerp(-0.54, 0.82, k) * dir;
          this.armL.rotation.y = THREE.MathUtils.lerp(0.18, -0.16, k) * dir;
          this.elbowR.rotation.y = horizontal
            ? THREE.MathUtils.lerp(-0.08, 0.08, k)
            : THREE.MathUtils.lerp(0.38, -0.28, k) * dir;
          this.elbowL.rotation.y = THREE.MathUtils.lerp(-0.2, 0.16, k) * dir;
          // the fold releases through the cut, level the whole way: a whip
          this.elbowR.rotation.z = horizontal
            ? THREE.MathUtils.lerp(-0.62, 0.62, k)
            : THREE.MathUtils.lerp(-0.13, 0.12, k) * dir;
          this.elbowL.rotation.z = THREE.MathUtils.lerp(0.08, -0.07, k) * dir;
          this.torso.rotation.y = horizontal
            ? THREE.MathUtils.lerp(-0.30, 0.36, k)
            : (0.58 - 1.25 * k) * dir;
          this.torso.rotation.x = diagonal
            ? this.lean - 0.16 + 0.42 * k
            : this.lean - 0.06 + 0.18 * k;
        }
        this.torso.rotation.z = (-0.12 + 0.28 * k) * dir;
        this.head.rotation.y = (-0.2 + 0.34 * k) * dir;
        // Transfer weight from the loaded rear leg into the front knee.
        this.legL.rotation.x = (-0.12 + 0.22 * k) * dir;
        this.legR.rotation.x = (0.12 - 0.22 * k) * dir;
        this.legL.rotation.z = -0.11;
        this.legR.rotation.z = 0.11;
        const kneeLStart = dir > 0 ? 0.36 : 0.58;
        const kneeRStart = dir > 0 ? 0.58 : 0.36;
        const kneeLEnd = dir > 0 ? 0.66 : 0.3;
        const kneeREnd = dir > 0 ? 0.3 : 0.66;
        this.kneeL.rotation.x = THREE.MathUtils.lerp(kneeLStart, kneeLEnd, k);
        this.kneeR.rotation.x = THREE.MathUtils.lerp(kneeRStart, kneeREnd, k);
      } else if (s < 1) {
        // FOLLOW THROUGH — drift a little further, then ease back to guard
        const t = (s - 0.64) / 0.36;
        const k = t * t * (3 - 2 * t); // smoothstep settle
        const over = Math.sin(t * Math.PI) * 0.12; // slight overswing
        if (overhead) {
          this.armR.rotation.x = THREE.MathUtils.lerp(0.58 + over, 0.035, k);
          this.armR.rotation.z = THREE.MathUtils.lerp(-0.16, 0.08, k);
          this.armL.rotation.x = THREE.MathUtils.lerp(-0.5, 0.055, k);
          this.armL.rotation.z = THREE.MathUtils.lerp(0.12, -0.08, k);
          this.elbowR.rotation.x = THREE.MathUtils.lerp(-0.28, -0.28, k);
          this.elbowL.rotation.x = THREE.MathUtils.lerp(-0.42, -0.24, k);
          this.armR.rotation.y = THREE.MathUtils.lerp(0.18, 0, k);
          this.armL.rotation.y = THREE.MathUtils.lerp(-0.12, 0, k);
          this.elbowR.rotation.y = THREE.MathUtils.lerp(-0.1, 0, k);
          this.elbowL.rotation.y = THREE.MathUtils.lerp(0.08, 0, k);
          this.elbowR.rotation.z = THREE.MathUtils.lerp(0.08, 0, k);
          this.elbowL.rotation.z = THREE.MathUtils.lerp(-0.05, 0, k);
          this.torso.rotation.x = this.lean + 0.34 * (1 - k);
        } else {
          const followX = diagonal ? -0.88 : horizontal ? -1.46 : 0.12;
          const recoverX = this.chainedSwing ? -0.72 : 0.035;
          this.armR.rotation.x = THREE.MathUtils.lerp(followX - over, recoverX, k);
          this.armR.rotation.z = THREE.MathUtils.lerp(
            horizontal ? 0.18 : 0.78 * dir,
            0.08,
            k,
          );
          this.armL.rotation.x = THREE.MathUtils.lerp(-0.7, 0.055, k);
          this.armL.rotation.z = THREE.MathUtils.lerp(0.28 * dir, -0.08, k);
          this.elbowR.rotation.x = THREE.MathUtils.lerp(horizontal ? -0.1 : -0.34, -0.28, k);
          this.elbowL.rotation.x = THREE.MathUtils.lerp(-0.56, -0.24, k);
          this.armR.rotation.y = THREE.MathUtils.lerp(horizontal ? 0 : 0.82 * dir, 0, k);
          this.armL.rotation.y = THREE.MathUtils.lerp(-0.42 * dir, 0, k);
          this.elbowR.rotation.y = THREE.MathUtils.lerp(-0.28 * dir, 0, k);
          this.elbowL.rotation.y = THREE.MathUtils.lerp(0.16 * dir, 0, k);
          this.elbowR.rotation.z = THREE.MathUtils.lerp(horizontal ? 0.62 : 0.12 * dir, 0, k);
          this.elbowL.rotation.z = THREE.MathUtils.lerp(-0.07 * dir, 0, k);
          this.torso.rotation.x = this.lean + 0.2 * (1 - k);
        }
        this.torso.rotation.y = (overhead ? -0.16 : horizontal ? 0.36 : -0.67 * dir) * (1 - k);
        this.torso.rotation.z = 0.16 * dir * (1 - k);
        this.legL.rotation.x = THREE.MathUtils.lerp(dir > 0 ? 0.1 : -0.1, -0.045, k);
        this.legR.rotation.x = THREE.MathUtils.lerp(dir > 0 ? -0.1 : 0.1, -0.025, k);
        this.kneeL.rotation.x = THREE.MathUtils.lerp(dir > 0 ? 0.66 : 0.3, 0.17, k);
        this.kneeR.rotation.x = THREE.MathUtils.lerp(dir > 0 ? 0.3 : 0.66, 0.2, k);
        this.legL.rotation.z = THREE.MathUtils.lerp(-0.11, -0.055, k);
        this.legR.rotation.z = THREE.MathUtils.lerp(0.11, 0.055, k);
        this.head.rotation.y = (overhead ? 0.06 : 0.14 * dir) * (1 - k);
      } else {
        this.swingT = -1;
        this.chainedSwing = false;
        this.saberBlade.visible = false;
        const bladeWidth = this.crimsonEdge ? 1.28 : 1;
        this.saberBlade.scale.set(bladeWidth, 1, bladeWidth);
        this.saberBlade.position.y = -2.82;
        for (const trail of this.saberTrails) trail.visible = false;
      }
    } else if (grounded && walk > 0.05) {
      this.armR.rotation.x = Math.sin(ph) * 0.42 * walk;
    }

    // rifle arm levels at the target while beaming or just after a shot,
    // with a sharp kick back on the shot itself
    this.aimT -= dt;
    if (this.aiming || this.aimT > 0) {
      const kick = this.recoilT > 0 ? Math.sin(this.recoilT / 0.18 * Math.PI) * 0.5 : 0;
      this.armL.rotation.x = -Math.PI / 2 + kick;
      this.armL.rotation.z = -0.16;
      this.elbowL.rotation.x = -(0.12 + kick * 0.22);
      this.armR.rotation.x = 0.28;
      this.armR.rotation.z = 0.2;
      this.elbowR.rotation.x = -0.48;
      this.legL.rotation.x = 0.3;
      this.kneeL.rotation.x = 1.02;
      this.legR.rotation.x = -0.16;
      this.kneeR.rotation.x = 0.34;
      this.legL.rotation.z = -0.13;
      this.legR.rotation.z = 0.13;
      this.torso.rotation.y += 0.18 + kick * 0.12;
      this.torso.rotation.x += 0.1;
      this.head.rotation.y = -0.12;
      this.head.rotation.x = -0.05;
    }
  }

  // Raise the rifle for a shot and report the muzzle's world position.
  // Forces a matrix update so the very first shot spawns at the muzzle.
  fireRifle(out: THREE.Vector3): void {
    this.aimT = 0.3;
    this.recoilT = 0.18; // kick, played out in animate()
    this.armL.rotation.x = -Math.PI / 2;
    this.group.updateMatrixWorld(true);
    this.muzzle.getWorldPosition(out);
  }

  startSwing(style = 0, chained = false): boolean {
    if (this.swingT >= 0 && this.swingT < 0.7) return false;
    this.chainedSwing = chained;
    this.swingT = 0;
    this.swingStyle = style % 3;
    return true;
  }
}
