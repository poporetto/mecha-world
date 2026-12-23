// The resolution governor, against simulated machines. Run: node tests/pace.mjs
import { createServer } from 'vite';
import assert from 'node:assert/strict';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { Pace } = await server.ssrLoadModule('/src/render/pace.ts');
  /** Play `seconds` on a machine whose frame costs fixed + pixels * scale^2, on a vsync'd screen. */
  const play = (pace, seconds, { fixed, pixels, floor = 16.6 }) => {
    let t = 0, changes = 0, full = 0;
    const seen = [];
    while (t < seconds * 1000) {
      const ms = Math.max(floor, fixed + pixels * pace.scale ** 2);
      t += ms;
      if (pace.scale === 1) full += ms;
      if (pace.frame(ms)) { changes++; seen.push(pace.scale); }
    }
    return { changes, seen, full: full / t, ms: Math.max(floor, fixed + pixels * pace.scale ** 2) };
  };

  // fast machine: never touched
  let p = new Pace();
  assert.equal(play(p, 120, { fixed: 3, pixels: 8 }).changes, 0);
  assert.equal(p.scale, 1);

  // pixel-bound machine: steps down until it is quick enough, and stays there
  p = new Pace();
  let r = play(p, 20, { fixed: 4, pixels: 26 });
  assert.ok(p.scale < 1 && r.ms <= 21, `still ${r.ms} ms at ${p.scale}`);
  r = play(p, 600, { fixed: 4, pixels: 26 });
  assert.ok(r.changes <= 12, `flapped ${r.changes} times in ten minutes`);

  // capped at 30 fps by the browser: resolution cannot help, so keep it, and
  // look again less and less often
  p = new Pace();
  r = play(p, 600, { fixed: 3, pixels: 5, floor: 33.3 });
  assert.ok(r.full > 0.95 && r.changes <= 14, `soft for ${100 - r.full * 100}% of it, ${r.changes} changes`);
  assert.equal(p.exhausted, false);

  // the street gets busier in the middle of the first step down, hiding what
  // it gained: one unlucky reading must not cost more than a few seconds
  p = new Pace();
  while (p.scale === 1) play(p, 0.01, { fixed: 4, pixels: 20 });
  r = play(p, 14, { fixed: 4, pixels: 32 });
  assert.equal(r.seen[0], 1, 'the unlucky reading this checks did not happen');
  assert.ok(p.scale < 1, 'one bad reading switched it off');

  // hopeless machine: goes all the way down and says so
  p = new Pace();
  play(p, 30, { fixed: 12, pixels: 90 });
  assert.ok(p.scale < 0.6 && p.exhausted);

  // slow for a while, then fine: sharpness comes back
  p = new Pace();
  play(p, 20, { fixed: 4, pixels: 40 });
  assert.ok(p.scale < 1);
  play(p, 90, { fixed: 3, pixels: 8 });
  assert.equal(p.scale, 1);

  // a stall or a returning tab is not a frame rate
  p = new Pace();
  for (let i = 0; i < 500; i++) p.frame(i % 12 === 0 ? 900 : 16.6);
  assert.equal(p.scale, 1);
  console.log('Resolution governor: all checks passed');
} finally {
  await server.close();
}
