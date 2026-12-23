// Builds a single mesh out of a cut-loose block component so it can fall
// as one crumbling piece, then updates its physics until impact.

import * as THREE from 'three';
import { BLOCK_COLORS } from '../core/blocks';
import { hash3 } from '../core/noise';

import { FACES } from '../render/mesher';
import { cityAtlas, faceUV, printed } from '../render/cityAtlas';

const col = new THREE.Color();
const material = new THREE.MeshLambertMaterial({ vertexColors: true });

export interface FallingChunk {
  mesh: THREE.Mesh;
  vel: number;
  spin: number;
  tipAxis: THREE.Vector3; // horizontal axis the piece topples around
  tipRate: number; // radians/sec of toppling
  tip: number; // accumulated tip angle
  yaw: number; // accumulated vertical spin
  bottomY: number; // world y of the lowest block at spawn
  groundY: number; // where it lands
  blockCount: number;
  sampleIds: number[];
}

export function buildFallingChunk(blocks: [number, number, number, number][], groundY: number): FallingChunk {
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const [x, y, z] of blocks) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }
  // which cells of the piece are filled, with an empty margin all round so a
  // face can look at its neighbour without checking for the edge
  const across = maxX - minX + 3, up = across * (maxZ - minZ + 3);
  const cell = (x: number, y: number, z: number): number =>
    (y - minY + 1) * up + (z - minZ + 1) * across + (x - minX + 1);
  const filled = new Uint8Array(up * (maxY - minY + 3));
  for (const [x, y, z] of blocks) filled[cell(x, y, z)] = 1;
  const ox = (minX + maxX + 1) / 2, oz = (minZ + maxZ + 1) / 2;

  let faces = 0;
  for (const [x, y, z] of blocks) for (const f of FACES) {
    if (!filled[cell(x + f.d[0], y + f.d[1], z + f.d[2])]) faces++;
  }
  // sized once and written in place: a tower is a hundred thousand vertices,
  // and growing plain arrays to that length was half the cost of dropping one
  const positions = new Float32Array(faces * 12);
  const normals = new Float32Array(faces * 12);
  const colors = new Float32Array(faces * 12);
  const uvs = new Uint16Array(faces * 8);
  const indices = new Uint32Array(faces * 6);
  const sampleIds: number[] = [];

  let q = 0;
  for (const [x, y, z, id] of blocks) {
    if (sampleIds.length < 6) sampleIds.push(id);
    col.setHex(printed(id) ? 0xffffff : BLOCK_COLORS[id] ?? 0x999999);
    const grain = 0.978 + 0.022 * hash3(x, y, z);
    for (let fi = 0; fi < FACES.length; fi++) {
      const f = FACES[fi];
      if (filled[cell(x + f.d[0], y + f.d[1], z + f.d[2])]) continue;
      faceUV(uvs, q * 8, id, fi, x, y, z);
      const shade = f.s * grain;
      const cr = Math.min(1, col.r * shade), cg = Math.min(1, col.g * shade), cb = Math.min(1, col.b * shade);
      for (let k = 0; k < 4; k++) {
        const v = f.v[k], at = q * 12 + k * 3;
        positions[at] = x - ox + v[0]; positions[at + 1] = y - minY + v[1]; positions[at + 2] = z - oz + v[2];
        normals[at] = f.d[0]; normals[at + 1] = f.d[1]; normals[at + 2] = f.d[2];
        colors[at] = cr; colors[at + 1] = cg; colors[at + 2] = cb;
      }
      const base = q * 4, i = q * 6;
      indices[i] = base; indices[i + 1] = base + 1; indices[i + 2] = base + 2;
      indices[i + 3] = base; indices[i + 4] = base + 2; indices[i + 5] = base + 3;
      q++;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2, true));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  if (!material.map && typeof document !== 'undefined') material.map = cityAtlas();

  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(ox, minY, oz);

  // Tall slender pieces topple; squat rubble just tumbles a little. Pick a
  // random horizontal axis and a tip rate that scales with how top-heavy it is.
  const spanX = maxX - minX + 1, spanZ = maxZ - minZ + 1;
  const tall = blocks.length / Math.max(1, spanX * spanZ); // ~stack height
  const a = Math.random() * Math.PI * 2;
  const tipAxis = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  const tipRate = Math.min(2.2, 0.3 + tall * 0.06) * (Math.random() < 0.5 ? 1 : -1);

  return {
    mesh,
    vel: 0,
    spin: (Math.random() - 0.5) * 0.25,
    tipAxis,
    tipRate,
    tip: 0,
    yaw: 0,
    bottomY: minY,
    groundY,
    blockCount: blocks.length,
    sampleIds,
  };
}

const _q = new THREE.Quaternion();
const _qy = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);

// Returns true when the chunk has landed (caller removes it + spawns dust).
export function updateFallingChunk(f: FallingChunk, dt: number): boolean {
  f.vel += 24 * dt;
  f.mesh.position.y -= f.vel * dt;
  // topple about a fixed horizontal axis, plus a little spin about vertical
  const dir = Math.sign(f.tipRate);
  f.tip = dir * Math.min(Math.PI / 2, Math.abs(f.tip) + Math.abs(f.tipRate) * dt);
  f.yaw += f.spin * dt;
  _qy.setFromAxisAngle(_up, f.yaw);
  _q.setFromAxisAngle(f.tipAxis, f.tip);
  f.mesh.quaternion.copy(_qy).multiply(_q);
  return f.mesh.position.y <= f.groundY;
}
