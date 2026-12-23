import * as THREE from 'three';
import { isSharedSculpt } from './voxelSculpt';

/**
 * Give back the GPU memory of a model that has left the scene for good. The
 * renderer keeps every shape it has drawn until told otherwise, so anything
 * that spawns and despawns has to come through here or be built from shapes
 * it shares. Materials are left alone: the renderer lets those go by itself,
 * and disposing the last user of a shader means compiling it again next time.
 */
export function releaseModel(root: THREE.Object3D): void {
  root.traverse((o) => {
    const geo = (o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined;
    if (geo && !isSharedSculpt(geo)) geo.dispose();
  });
}
