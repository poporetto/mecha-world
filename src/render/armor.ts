import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Horizontal sections, listed sole to crown. Moving a section off axis
// gives us swept fins, sloped glacis plates and overhanging brows.
type Section = [y: number, width: number, depth: number, x?: number, z?: number];
type XYZ = [number, number, number];

export function loft(sections: Section[], corner = 0.22): THREE.BufferGeometry {
  const positions: number[] = [];
  const triangle = (a: XYZ, b: XYZ, c: XYZ) => positions.push(...a, ...b, ...c);
  let prev: XYZ[] = [];
  sections.forEach(([y, w, d, x = 0, z = 0], layer) => {
    const a = w / 2, b = d / 2;
    const u = a - Math.min(w * corner, d * 0.4), v = b - Math.min(d * corner, w * 0.4);
    const ring: XYZ[] = [[u,b], [-u,b], [-a,v], [-a,-v], [-u,-b], [u,-b], [a,-v], [a,v]]
      .map(([dx, dz]) => [x + dx, y, z + dz]);
    for (let i = 0; i < 8; ++i) {
      const j = (i + 1) % 8;
      if (layer === 0) triangle([x,y,z], ring[i], ring[j]);
      else {
        triangle(prev[i], ring[i], ring[j]);
        triangle(prev[i], ring[j], prev[j]);
      }
      if (layer === sections.length - 1) triangle([x,y,z], ring[j], ring[i]);
    }
    prev = ring;
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.computeVertexNormals();
  return g;
}

/** Clipped corners and a second, shallow bevel that catches the key light. */
export function shell(w: number, h: number, d: number, topW = w, topD = d, sweep = 0) {
  const e = Math.min(w, d, topW, topD, h) * 0.095;
  return loft([
    [-h/2, w-2*e, d-2*e], [-h/2+e, w, d],
    [h/2-e, topW, topD, 0, sweep], [h/2, topW-2*e, topD-2*e, 0, sweep],
  ], 0.16);
}

// Camera-independent reflection cards. Only machinery uses this probe, so
// metal can reflect a cool sky and warm ground without relighting the city.
let probe: THREE.DataTexture | undefined;
export function metalSky() {
  if (probe) return probe;
  const w = 128, h = 64, data = new Uint16Array(w * h * 4);
  for (let j = 0; j < h; ++j) for (let i = 0; i < w; ++i) {
    const y = (j + 0.5) / h, x = i / w;
    const sky = new THREE.Color(y < 0.48 ? 0x383239 : 0x94b9ee);
    sky.multiplyScalar(y < 0.48 ? 1 : 1.28 - y);
    const card = (x > 0.08 && x < 0.22 || x > 0.6 && x < 0.66) && y > 0.5 && y < 0.76;
    sky.addScalar(card ? 3 : y > 0.47 && y < 0.51 ? 0.72 : 0);
    data.set([sky.r, sky.g, sky.b, 1].map(THREE.DataUtils.toHalfFloat), (j*w+i)*4);
  }
  probe = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  probe.mapping = THREE.EquirectangularReflectionMapping;
  probe.magFilter = probe.minFilter = THREE.LinearFilter;
  probe.needsUpdate = true;
  return probe;
}

/** Combine rigid siblings by finish. Keep pivots, lights, moving parts and
 * individually switchable upgrades out of the batch. */
export function batchArmor(parent: THREE.Group, moving: THREE.Object3D[] = []) {
  const batches = new Map<string, THREE.Mesh[]>();
  for (const child of parent.children) {
    if (!(child instanceof THREE.Mesh) || !child.visible || child.children.length || moving.includes(child)) continue;
    const m = child.material as THREE.MeshStandardMaterial;
    if (!m.isMeshStandardMaterial && !(child.material as THREE.MeshLambertMaterial).isMeshLambertMaterial) continue;
    const key = [m.type, m.color.getHex(), m.emissive.getHex(), m.emissiveIntensity, m.roughness, m.metalness].join('/');
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key)!.push(child);
  }
  for (const meshes of batches.values()) {
    if (meshes.length === 1) continue;
    const parts = meshes.map(mesh => {
      mesh.updateMatrix();
      const part = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      part.deleteAttribute('uv');
      return part.applyMatrix4(mesh.matrix);
    });
    const merged = new THREE.Mesh(mergeGeometries(parts), meshes[0].material);
    merged.castShadow = meshes[0].castShadow;
    merged.receiveShadow = meshes[0].receiveShadow;
    parent.remove(...meshes);
    parent.add(merged);
  }
}

/** A barrel down local +Z, with the bore recessed behind the lip. */
export function barrel(r: number, length: number, color: number) {
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(r*0.85,r,length,20).rotateX(Math.PI/2),
    new THREE.MeshStandardMaterial({color, metalness:0.7, roughness:0.32, envMap:metalSky()}));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r*0.77,r*0.21,8,20), tube.material);
  rim.position.z = length/2;
  const bore = new THREE.Mesh(new THREE.CircleGeometry(r*0.74,20), new THREE.MeshStandardMaterial({color:0x090f17}));
  bore.position.z = length/2 + r*0.012;
  tube.add(rim,bore);
  tube.castShadow = tube.receiveShadow = true;
  return tube;
}
