import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { batchArmor, loft, metalSky, shell } from '../render/armor';

// Palette keys also drive the TA-00 conversion in revenant.ts.
export const WHITE = 0xf4f5f8, RED = 0xe13b30, CYAN = 0x28dff2, STEEL = 0x89919d;
const JOINT = 0x3a3d45, DARK = 0x23262b;
const HALF_PI = Math.PI / 2;

export function finished(geometry: THREE.BufferGeometry, color: number, emissive = 0) {
  const metal = color === STEEL || color === JOINT || color === DARK;
  const mat = new THREE.MeshStandardMaterial({
    color, emissive, emissiveIntensity: emissive ? 1.65 : 0,
    metalness: metal ? 0.74 : 0.19, roughness: color === STEEL ? 0.26 : metal ? 0.42 : 0.31,
    envMap: metalSky(), envMapIntensity: metal ? 0.86 : 0.36,
  });
  mat.userData.armor = !emissive;
  // Blend shallow changes of curvature across the helmet and pauldrons.
  // Hard folds and the bevels on machined parts keep their own normals.
  if (!geometry.index && geometry.type === 'BufferGeometry') toCreasedNormals(geometry, 0.59);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

export function plate(w: number, h: number, d: number, color = WHITE) {
  return finished(shell(w,h,d), color);
}

export function frustum(w: number, topW: number, h: number, d: number, topD: number, color = WHITE) {
  return finished(shell(w,h,d,topW,topD), color);
}

export function cylinder(r: number, h: number, color: number, sides = 20) {
  return finished(new THREE.CylinderGeometry(r,r,h,sides), color);
}

function mount(parent: THREE.Group) {
  function fit(mesh: THREE.Mesh, x: number, y: number, z: number, roll = 0, pitch = 0, yaw = 0) {
    mesh.position.set(x,y,z);
    mesh.rotation.set(pitch,yaw,roll);
    parent.add(mesh);
    return mesh;
  }
  function panel(color: number, x: number, y: number, z: number, w: number, h: number, d: number,
                 roll = 0, pitch = 0, yaw = 0) {
    return fit(plate(w,h,d,color),x,y,z,roll,pitch,yaw);
  }
  function lamp(x: number, y: number, z: number, w: number, h: number, d: number, roll = 0, yaw = 0) {
    fit(finished(shell(w,h,d),CYAN,CYAN),x,y,z,roll,0,yaw);
  }
  function bearing(x: number, y: number, z: number, radius: number, side: number) {
    fit(cylinder(radius,0.11,DARK), x,y,z,HALF_PI);
    fit(cylinder(radius*0.78,0.045,STEEL), x+side*0.065,y,z,HALF_PI);
    fit(cylinder(radius*0.56,0.055,JOINT,8), x+side*0.074,y,z,HALF_PI);
    fit(cylinder(radius*0.28,0.04,STEEL,6), x+side*0.087,y,z,HALF_PI);
  }
  return {fit, panel, lamp, bearing};
}

export function pelvis(root: THREE.Group) {
  const {fit,panel} = mount(root);
  fit(frustum(0.96,0.76,0.35,0.52,0.56,DARK),0,2.08,0);
  fit(frustum(0.23,0.35,0.38,0.23,0.22,RED),0,2.02,0.27);
  panel(WHITE,0,1.909,0.384,0.22,0.14,0.075);
  for (const s of [-1,1]) {
    fit(frustum(0.31,0.25,0.43,0.13,0.19),s*0.29,1.94,0.315,s*0.23,-0.24);
    panel(RED,s*0.265,2.073,0.401,0.197,0.117,0.048,s*0.23);
    fit(frustum(0.17,0.25,0.49,0.52,0.37),s*0.56,1.93,0,s*0.25);
    panel(WHITE,s*0.67,1.93,0.02,0.07,0.21,0.28,s*0.25);
    fit(frustum(0.31,0.32,0.45,0.14,0.19),s*0.26,1.94,-0.316,s*0.18,0.19);
    panel(JOINT,s*0.26,1.91,-0.406,0.18,0.07,0.04,s*0.18);
  }
  batchArmor(root);
}

export function helmet() {
  const head = new THREE.Group();
  head.position.y = 1.956;
  const {fit,panel,lamp} = mount(head);
  // The white crown projects over a single cyan faceplate. The black gasket
  // follows the same outline to keep the glass distinct against pale skies.
  fit(finished(loft([[-0.25,0.34,0.35],[-0.09,0.55,0.53],[0.14,0.565,0.6],[0.285,0.37,0.37]]),DARK),0,0,0);
  const dome = loft([
    [-0.127,0.46,0.306,0,-0.138],[0.105,0.604,0.711,0,0.023],
    [0.195,0.571,0.644,0,0.014],[0.283,0.485,0.512,0,-0.008],
    [0.349,0.324,0.331,0,-0.032],[0.372,0.148,0.188,0,-0.047],
  ],0.298);
  fit(finished(dome,WHITE),0,0,0);
  fit(finished(loft([[0.124,0.134,0.708,0,0.03],[0.203,0.155,0.659,0,0.01],
    [0.293,0.151,0.547,0,-0.005],[0.365,0.118,0.351,0,-0.035],[0.38,0.105,0.181,0,-0.044]]),STEEL),0,0,0);
  fit(finished(loft([[0.126,0.118,0.723,0,0.03],[0.207,0.138,0.668,0,0.01],
    [0.298,0.134,0.557,0,-0.005],[0.37,0.101,0.363,0,-0.035],[0.385,0.096,0.189,0,-0.044]]),WHITE),0,0,0);
  fit(finished(loft([[-0.133,0.197,0.203],[-0.044,0.481,0.234],[0.117,0.576,0.244]],0.32),DARK),0,0,0.245);
  const visor = finished(loft([[-0.101,0.151,0.156],[-0.053,0.279,0.164],[-0.017,0.431,0.171],
    [0.048,0.467,0.194],[0.081,0.482,0.193]],0.28),CYAN,0x006d94);
  const glass = visor.geometry.getAttribute('position');
  const tint = new THREE.BufferAttribute(new Float32Array(glass.count*3),3);
  for (let i = 0; i < glass.count; i++) {
    const light = THREE.MathUtils.smoothstep(0.083-glass.getY(i),0,0.119);
    tint.setXYZ(i,light,0.12+light,0.32+light);
  }
  visor.geometry.setAttribute('color',tint);
  visor.material.vertexColors = true;
  visor.material.roughness = 0.13;
  fit(visor,0,0,0.288);
  fit(finished(loft([[-0.254,0.158,0.122,0,-0.058],[-0.194,0.206,0.142,0,-0.022],
    [-0.098,0.128,0.134]]),WHITE),0,0,0.298);
  for (const s of [-1,1]) {
    fit(frustum(0.109,0.152,0.211,0.197,0.228),s*0.138,-0.145,0.208,-s*0.32,0.13,s*0.439);
    panel(WHITE,s*0.22,-0.09,0.143,0.082,0.171,0.231,-s*0.26,0.15,s*0.418);
    fit(cylinder(0.165,0.126,JOINT),s*0.276,0.012,-0.047,HALF_PI);
    fit(cylinder(0.142,0.121,WHITE,10),s*0.31,0.012,-0.047,HALF_PI);
    panel(STEEL,s*0.371,0.014,-0.045,0.029,0.191,0.157);
    panel(WHITE,s*0.389,0.024,-0.043,0.045,0.187,0.13);
    // Segmented red masts set into the ear housings, almost upright.
    const mast = (y: number, r: number, top: number, length: number, color: number) =>
      fit(finished(new THREE.CylinderGeometry(top,r,length,8),color),
        s*(0.302+y*0.21),0.072+y,-0.063-y*0.12,-s*0.207,-0.12);
    mast(0.071,0.066,0.056,0.139,DARK);
    mast(0.203,0.052,0.043,0.148,RED);
    mast(0.28,0.044,0.044,0.018,JOINT);
    mast(0.427,0.044,0.028,0.29,RED);
    mast(0.572,0.028,0.02,0.02,RED);
    panel(WHITE,s*0.139,-0.019,-0.231,0.183,0.219,0.166,-s*0.2);
  }
  for (const x of [-0.133,0.133])
    fit(cylinder(0.019,0.027,STEEL,6),x,0.144,0.355,0,HALF_PI);
  panel(DARK,0,0.066,-0.309,0.27,0.101,0.065);
  lamp(0,0.065,-0.346,0.147,0.026,0.021);
  batchArmor(head);
  return head;
}

export function chassis() {
  const torso = new THREE.Group();
  torso.position.y = 2.25;
  const {fit,panel} = mount(torso);
  for (const s of [-1,1]) {
    fit(cylinder(0.043,0.394,STEEL),s*0.227,0.314,0.224,-s*0.227);
    fit(cylinder(0.066,0.17,DARK),s*0.248,0.421,0.224,-s*0.227);
    fit(cylinder(0.049,0.62,STEEL),s*0.147,1.782,0.139);
  }
  fit(cylinder(0.29,0.8,DARK),0,0.29,0);
  for (let i = 0; i < 3; i++) {
    fit(frustum(0.55+i*0.06,0.63+i*0.06,0.143,0.55,0.59,JOINT),0,0.11+i*0.165,0);
    panel(STEEL,0,0.15+i*0.165,0.289,0.28,0.032,0.042);
  }
  fit(finished(loft([[0.46,0.66,0.55],[0.95,1.32,0.85],[1.34,1.59,0.82],[1.57,1.03,0.63]]),DARK),0,0,0);
  fit(cylinder(0.236,0.31,JOINT),0,1.632,0);
  for (const s of [-1,1]) {
    // Ivory breastplate above a dark intake and a pair of red cheek plates.
    fit(frustum(0.264,0.525,0.523,0.626,0.77),s*0.432,0.788,0.043,-s*0.32);
    fit(frustum(0.424,0.462,0.376,0.269,0.348),s*0.478,1.299,0.344,-s*0.189,0.04,s*0.283);
    panel(DARK,s*0.476,1.105,0.456,0.376,0.136,0.094,-s*0.188,0,s*0.283);
    fit(frustum(0.216,0.338,0.266,0.148,0.162,RED),s*0.459,0.937,0.46,-s*0.152,0.23,s*0.303);
    panel(STEEL,s*0.503,1.467,0.495,0.349,0.019,0.025,-s*0.189,0,s*0.283);
    fit(frustum(0.49,0.34,0.22,0.72,0.53),s*0.48,1.511,0.014,s*0.28);
    panel(WHITE,s*0.442,1.626,-0.052,0.128,0.175,0.57,-s*0.13,-0.1);
    panel(WHITE,s*0.598,1.02,-0.249,0.28,0.59,0.347,-s*0.31);
    panel(STEEL,s*0.331,0.366,-0.157,0.092,0.449,0.116,-s*0.27);
  }
  fit(frustum(0.324,0.541,0.593,0.259,0.292),0,0.687,0.327,0,0.187);
  fit(frustum(0.461,0.651,0.342,0.271,0.301),0,1.387,0.354);
  fit(finished(loft([[0.673,0.216,0.199,0,0.423],[1.128,0.573,0.259,0,0.526],
    [1.293,0.544,0.269,0,0.508],[1.396,0.401,0.201,0,0.456]]),DARK),0,0,0);
  fit(finished(loft([[0.722,0.191,0.153,0,0.48],[0.79,0.272,0.182,0,0.523],
    [1.114,0.507,0.245,0,0.564],[1.143,0.496,0.242,0,0.564]]),RED),0,0,0);
  fit(finished(loft([[1.155,0.502,0.244,0,0.566],[1.274,0.485,0.236,0,0.554],
    [1.368,0.363,0.183,0,0.508]]),RED),0,0,0);
  // Rear reactor, turbine lips, coolant rails and removable side covers.
  fit(frustum(0.78,0.94,0.911,0.472,0.5,JOINT),0,1.056,-0.518);
  for (const s of [-1,1]) {
    fit(frustum(0.169,0.252,0.79,0.45,0.326),s*0.471,1.157,-0.6,-s*0.16);
    panel(WHITE,s*0.386,1.135,-0.777,0.163,0.674,0.12,-s*0.073);
    panel(RED,s*0.388,1.341,-0.839,0.116,0.123,0.033,-s*0.073);
    for (let i = 0; i < 4; ++i) panel(STEEL,s*0.176,1.28+i*0.063,-0.796,0.247,0.026,0.117,0,-0.29);
    fit(cylinder(0.204,0.345,DARK),s*0.25,0.729,-0.69);
    for (const y of [0.546,0.664,0.776]) fit(cylinder(0.21,0.048,STEEL),s*0.25,y,-0.69);
    fit(finished(new THREE.CylinderGeometry(0.14,0.204,0.175,20),JOINT),s*0.25,0.469,-0.69);
    fit(finished(new THREE.TorusGeometry(0.166,0.017,6,24),CYAN,CYAN),s*0.25,0.388,-0.69,0,HALF_PI);
  }
  for (const [radius,depth,z,color] of [[0.305,0.14,-0.794,STEEL],[0.27,0.118,-0.854,DARK],[0.16,0.09,-0.915,JOINT]])
    fit(cylinder(radius,depth,color),0,1.045,z,0,HALF_PI);
  fit(finished(new THREE.TorusGeometry(0.203,0.024,8,32),CYAN,CYAN),0,1.045,-0.926);
  fit(finished(new THREE.CylinderGeometry(0.09,0.09,0.04,6),CYAN,CYAN),0,1.045,-0.966,0,HALF_PI);
  batchArmor(torso);
  return torso;
}

export function leg(s: number) {
  const hip = new THREE.Group(), knee = new THREE.Group();
  hip.position.set(s*0.354,2.08,0);
  knee.position.y = -0.901;
  const thigh = mount(hip);
  thigh.fit(cylinder(0.197,0.807,JOINT),0,-0.396,0);
  thigh.fit(frustum(0.384,0.492,0.545,0.502,0.561),0,-0.459,0.019);
  thigh.panel(STEEL,s*0.053,-0.469,0.288,0.014,0.469,0.018,0,0.054);
  thigh.panel(RED,s*0.199,-0.556,0.03,0.094,0.262,0.238,-s*0.11);
  thigh.panel(DARK,0,-0.536,-0.238,0.227,0.23,0.076);
  for (const x of [-0.066,0.066]) thigh.fit(cylinder(0.036,0.331,STEEL),x,-0.659,-0.24);
  const {fit,panel,lamp,bearing} = mount(knee);
  fit(cylinder(0.191,0.465,DARK),0,0,0,HALF_PI);
  bearing(s*0.205,0,0,0.175,s);
  fit(frustum(0.256,0.442,0.361,0.182,0.245,RED),0,0.007,0.213,0,0.2);
  panel(JOINT,0,0.073,0.343,0.199,0.045,0.039);
  fit(finished(loft([[-0.927,0.329,0.365],[-0.525,0.49,0.569,0,-0.03],[-0.169,0.434,0.409]]),JOINT),0,0,0);
  fit(frustum(0.432,0.343,0.64,0.249,0.193),0,-0.5,0.199,0,-0.113);
  for (const x of [-0.084,0.084]) panel(STEEL,x,-0.499,0.314,0.012,0.534,0.016,0,-0.154);
  panel(WHITE,0,-0.481,0.323,0.149,0.518,0.029,0,-0.154);
  panel(JOINT,0,-0.725,0.374,0.115,0.028,0.021,0,-0.15);
  fit(frustum(0.157,0.198,0.573,0.368,0.441),s*0.201,-0.506,-0.04,-s*0.089);
  panel(RED,s*0.284,-0.48,-0.072,0.042,0.289,0.137,-s*0.091);
  fit(frustum(0.349,0.437,0.479,0.226,0.221),0,-0.436,-0.231,0,-0.176);
  panel(DARK,0,-0.446,-0.34,0.257,0.312,0.073,0,-0.176);
  for (let j = 0; j < 3; j++) panel(STEEL,0,-0.476+j*0.083,-0.389-j*0.011,0.215,0.027,0.068,0,-0.35);
  lamp(0,-0.567,-0.365,0.171,0.038,0.021);
  bearing(s*0.188,-0.854,0,0.123,s);
  // Sole meets the collision plane at 2.08 - 0.901 - 1.179.
  panel(DARK,0,-1.123,0.143,0.552,0.112,0.91);
  fit(frustum(0.534,0.453,0.192,0.876,0.67,RED),0,-1.003,0.147,0,-0.052);
  fit(frustum(0.457,0.34,0.209,0.49,0.333),0,-0.921,0.109,0,-0.242);
  panel(WHITE,0,-0.923,-0.215,0.409,0.203,0.176);
  panel(JOINT,0,-0.997,-0.313,0.26,0.09,0.048);
  batchArmor(hip);
  batchArmor(knee);
  hip.add(knee);
  return [hip,knee] as const;
}

export function arm(s: number) {
  const shoulder = new THREE.Group(), elbow = new THREE.Group();
  shoulder.position.set(s*0.981,1.302,0);
  elbow.position.y = -0.906;
  const {fit,panel,bearing} = mount(shoulder);
  fit(cylinder(0.308,0.725,JOINT),0,0,0,HALF_PI);
  fit(cylinder(0.334,0.112,DARK),-s*0.185,0.07,0,HALF_PI);
  // A curved two-piece pauldron. Both panels share the same seam, with
  // a narrow dark channel between their rolled edges.
  const sections = [
    // height, inboard, seam, outboard, depth
    [-0.177,-0.098,0.185,0.349,0.537],
    [-0.071,-0.161,0.207,0.407,0.693],
    [0.106,-0.229,0.248,0.499,0.795],
    [0.221,-0.235,0.203,0.523,0.816],
    [0.344,-0.195,0.188,0.477,0.75],
    [0.437,-0.142,0.166,0.392,0.623],
    [0.499,-0.074,0.153,0.271,0.447],
    [0.518,0.012,0.14,0.194,0.274],
  ];
  for (const color of [WHITE, RED, JOINT]) {
    const courses = sections.map(([y,inboard,seam,outboard,depth]): [number,number,number,number] => {
      const left = color === WHITE ? inboard : color === RED ? seam+0.005 : seam-0.04;
      const right = color === WHITE ? seam-0.005 : color === RED ? outboard : seam+0.04;
      return [y, right-left, color === JOINT ? depth-0.044 : depth, s*(left+right)/2];
    });
    fit(finished(loft(courses,0.112),color),0,0,0);
  }
  for (const face of [-1,1]) {
    for (const x of [-0.041,0.118])
      fit(cylinder(0.014,0.025,STEEL,6),s*x,0.264,face*0.392,0,HALF_PI);

    panel(JOINT,s*0.053,0.3,face*0.388,0.209,0.035,0.023,-s*0.073,0.154*face);
  }
  fit(cylinder(0.169,0.109,DARK),s*0.42,-0.028,0,HALF_PI);
  fit(cylinder(0.108,0.079,JOINT,10),s*0.449,-0.028,0,HALF_PI);
  fit(cylinder(0.16,0.659,DARK),0,-0.509,0);
  fit(frustum(0.335,0.439,0.536,0.391,0.461),0,-0.436,0.016);
  panel(STEEL,s*0.058,-0.488,0.227,0.011,0.36,0.011,0,0.065);
  panel(JOINT,0,-0.694,0.123,0.174,0.109,0.105);
  panel(JOINT,s*0.173,-0.514,0,0.086,0.211,0.213,-s*0.134);
  for (const x of [-0.084,0.084]) fit(cylinder(0.032,0.282,STEEL),x,-0.714,-0.115);
  fit(cylinder(0.171,0.38,DARK),0,-0.906,0,HALF_PI);
  bearing(s*0.167,-0.906,0,0.149,s);

  const lower = mount(elbow);
  lower.panel(STEEL,0,-0.147,0.134,0.159,0.184,0.122);
  lower.panel(DARK,0,-0.113,0.182,0.092,0.14,0.043);
  lower.fit(cylinder(0.147,0.713,JOINT),0,-0.434,0);
  lower.fit(frustum(0.327,0.462,0.493,0.391,0.521),0,-0.405,0.025);
  lower.fit(frustum(0.089,0.14,0.433,0.331,0.424,WHITE),s*0.191,-0.344,0,-s*0.152);
  for (const x of [-0.093,0.093]) {
    lower.panel(STEEL,x,-0.407,0.254,0.012,0.399,0.014,0,0.132);
    lower.fit(cylinder(0.016,0.023,JOINT,6),x,-0.569,0.232,0,HALF_PI);
  }
  lower.panel(DARK,0,-0.349,-0.206,0.215,0.27,0.048,0,-0.114);
  lower.lamp(0,-0.337,-0.235,0.076,0.163,0.017);
  lower.fit(frustum(0.354,0.391,0.137,0.388,0.422,RED),0,-0.676,0.014);
  lower.panel(DARK,0,-0.891,0,0.326,0.326,0.31);
  lower.panel(WHITE,s*0.139,-0.884,-0.02,0.097,0.234,0.278);
  for (let i = 0; i < 4; i++)
    lower.panel(JOINT,0,-0.775-i*0.084,0.158,0.305,0.073,0.135);
  lower.panel(STEEL,-s*0.129,-0.867,0.199,0.103,0.186,0.117,-s*0.399);
  if (s < 0) {
    lower.fit(cylinder(0.142,0.094,STEEL),0,-1.045,0.081);
    lower.fit(finished(new THREE.CylinderGeometry(0.096,0.096,0.04,16),CYAN,CYAN),0,-1.092,0.081);
  } else {
    lower.fit(cylinder(0.112,0.521,DARK),0,-1.011,0.222);
    for (const y of [-0.779,-1.121,-1.204]) lower.fit(cylinder(0.126,0.04,STEEL),0,y,0.222);
    lower.panel(RED,0,-1.131,0.225,0.469,0.083,0.154);
  }
  batchArmor(shoulder);
  batchArmor(elbow);
  shoulder.add(elbow);
  return [shoulder,elbow] as const;
}
