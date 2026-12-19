import { bossParts } from '../entities/bossModels';
import type { SculptBuffers } from './voxelSculpt';

// Transfer each unique part as soon as it is ready. The worker never renders
// from these buffers and releases its copy of the Three.js cache on exit.
for (const build of bossParts) {
  const g = build();
  const part: SculptBuffers = {
    key: g.name,
    position: g.getAttribute('position').array as Float32Array,
    normal: g.getAttribute('normal').array as Float32Array,
    color: g.getAttribute('color').array as Float32Array,
    index: g.index!.array as Uint16Array | Uint32Array,
  };
  self.postMessage(part, {transfer: [part.position.buffer, part.normal.buffer, part.color.buffer, part.index.buffer]});
}
self.close();
