// Run with node tests/city.mjs. Exercise the actual generator and damage
// pipeline without requiring a browser or starting a network listener.
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, ws: false },
});
const load = path => vite.ssrLoadModule('/src/' + path + '.ts');
try {
  const { B, BLOCK_COLORS, isSolid, isFoliage } = await load('core/blocks');
  const { CS, generateChunkData } = await load('core/worldgen');
  const { World } = await load('core/world');
  const { RepairManager } = await load('core/repair');
  const { buildChunkGeometry } = await load('render/mesher');
  const { buildFallingChunk } = await load('fx/collapse');
  const { faceUV } = await load('render/cityAtlas');

  function checkGeometry(geo) {
    const { position, uv } = geo.attributes;
    assert.equal(uv.count, position.count);
    assert(uv.normalized);
    assert(uv.array.every(v => v > 0 && v < 65535));
    for (const attr of Object.values(geo.attributes)) assert(attr.array.every(Number.isFinite));
    assert(geo.index.array.every(i => i < position.count));
    geo.dispose();
  }

  const city = new World();
  for (const [x, z] of [[0,-1], [-1,-1], [1,-1], [-7,6], [-5,7], [0,0]]) {
    const chunk = city.getChunk(x, z);
    assert.deepEqual(chunk, generateChunkData(x, z));
    for (const id of new Set(chunk)) if (id) assert(BLOCK_COLORS[id] !== undefined);
    checkGeometry(buildChunkGeometry(city, x, z));
  }

  // The printed lintel crosses x=0. Its halves meet exactly and a hit
  // straddling the seam must regenerate geometry and repair on both sides.
  const left = new Uint16Array(8), right = new Uint16Array(8);
  faceUV(left, 0, B.Hangar, 4, -1, 13, -15);
  faceUV(right, 0, B.Hangar, 4, 0, 13, -15);
  assert.equal(left[0], right[6]);
  assert.equal(left[1], right[7]);
  assert.equal(city.getBlock(0, 13, -15), B.Hangar);
  const hit = city.destroySphere(0, 13.5, -14.5, 2);
  assert.deepEqual(hit.dirty, new Set(['-1,-1', '0,-1']));
  assert.equal(city.getBlock(0, 13, -15), B.Air);
  assert.equal(city.getBlock(5, 13, -15), B.Hangar);
  checkGeometry(buildChunkGeometry(city, 0, -1));
  const repair = new RepairManager(city);
  repair.noteDamage(hit.dirty, 0);
  for (let i = 0; i < 5; i++) repair.update(1, 30 + i, 100, 100);
  for (const cx of [-1, 0]) assert.deepEqual(city.getChunk(cx, -1), generateChunkData(cx, -1));

  // A hanging billboard must become part of the falling component. Its
  // coordinates on the sheet must still refer to its original lot.
  assert.equal(city.foundationScan(41, -11, 3), null);
  city.destroySphere(41.5, 2, -10.5, 7.5);
  const fall = city.foundationScan(41, -11, 7);
  assert(fall && fall.blocks.length > 1000);
  const panel = fall.blocks.filter(([, , , id]) => id >= B.Realty && id <= B.Pharmacy);
  assert.equal(panel.length, 9 * 5);
  for (const [x, y, z] of panel) assert.equal(city.getBlock(x, y, z), B.Air);
  const piece = buildFallingChunk(fall.blocks, 1);
  const [x, y, z, id] = panel.find(([x, , z]) => x === 41 && z === -11);
  faceUV(left, 0, id, panel.every(b => b[0] === x) ? 0 : 4, x, y, z);
  const uv = piece.mesh.geometry.attributes.uv.array;
  assert(uv.some((v, i) => i % 8 === 0 && v === left[0] && left.every((n, j) => uv[i + j] === n)));
  checkGeometry(piece.mesh.geometry);

  // A narrow tenant sign can lose a single character without removing
  // the shop underneath or turning the surviving panel into a whole sign.
  const cornerShop = [-82, -48];
  const [sx, sz] = cornerShop;
  assert.equal(city.getBlock(sx, 6, sz), B.Karaoke);
  assert.equal(city.destroySphere(sx + 0.5, 6.5, sz + 0.5, 0.6).count, 1);
  assert.equal(city.getBlock(sx, 6, sz), B.Air);
  assert.equal(city.getBlock(sx, 7, sz), B.Karaoke);
  assert.equal(city.getBlock(sx, 1, sz), B.Shop);
  checkGeometry(buildChunkGeometry(city, Math.floor(sx / CS), Math.floor(sz / CS)));

  // Nearby unhit structures should never shed pre-detached ornaments.
  assert.equal(city.collapseScan(55, 10, -45, 24), null);
  assert.equal(city.collapseScan(-190, 10, 196, 24), null);
  for (const [x, y, z] of [[-179, 29, 200], [-155, 5, 236], [-204, 25, 245], [22, 7, 16]]) {
    assert(isSolid(city.getBlock(x, y, z)));
    assert.equal(city.destroySphere(x + 0.5, y + 0.5, z + 0.5, 0.6).count, 1);
    assert.equal(city.getBlock(x, y, z), B.Air);
  }
  assert.equal(city.getBlock(-155, 0, 236), B.Water);
  assert(isFoliage(city.getBlock(22, 8, 16)));
  city.setBlock(CS, 65, CS, B.Lime);
  const corner = city.destroySphere(CS + 0.5, 65.5, CS + 0.5, 0.6);
  assert.deepEqual(corner.dirty, new Set(['1,1', '0,1', '1,0', '0,0']));
  console.log('Checked city generation, UVs, cross-chunk damage, repair, falling signs, trees and waterfront.');
} finally {
  await vite.close();
}
