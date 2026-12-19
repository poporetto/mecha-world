import { Game } from './game';
import { prewarmBossModels } from './entities/bossModels';
import { cacheSculpt, type SculptBuffers } from './render/voxelSculpt';

new Game();

// Keep sculpting off the input/render thread. Embedded webviews that block
// module workers can still prepare the same parts during idle slots.
try {
  const worker = new Worker(new URL('./render/bossWorker.ts', import.meta.url), {type: 'module'});
  worker.onmessage = (e: MessageEvent<SculptBuffers>) => cacheSculpt(e.data);
  worker.onerror = () => {
    worker.terminate();
    prewarmBossModels();
  };
} catch {
  prewarmBossModels();
}
