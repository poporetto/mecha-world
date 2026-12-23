import { Game } from './game';
import { prewarmBossModels } from './entities/bossModels';
import { cacheSculpt, type SculptBuffers } from './render/voxelSculpt';

const boot = document.getElementById('boot');
try {
  new Game();
  boot?.remove();
} catch (err) {
  // By far the likeliest cause is a browser with no WebGL 2, which used to
  // leave a blank page and nothing to say why.
  console.error(err);
  boot?.classList.add('failed');
  const gl = document.createElement('canvas').getContext('webgl2');
  const msg = document.getElementById('boot-msg');
  if (msg) {
    msg.textContent = gl
      ? 'Something went wrong while starting up. Reloading the page usually clears it.'
      : 'This game draws with WebGL 2, which is off or missing in this browser. Try a current Chrome, Edge, Firefox or Safari, and check that hardware acceleration is on.';
  }
  throw err;
}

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
