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
  const { B, BLOCK_COLORS, isSolid, isFoliage, isTree } = await load('core/blocks');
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

  // Whatever comes down must have come loose: no block left standing may touch
  // a piece that fell, or a building sheds chunks while still holding them.
  const wreck = new World();
  let roll = 991, fallen = 0;
  const rnd = () => (roll = (roll * 16807) % 2147483647) / 2147483647;
  for (let site = 0; site < 14; site++) {
    const hx = (rnd() - 0.5) * 500, hz = (rnd() - 0.5) * 500;
    for (let i = 0; i < 16; i++) {
      const x = hx + (rnd() - 0.5) * 26, y = 1 + rnd() * (i % 3 ? 7 : 40), z = hz + (rnd() - 0.5) * 26, r = 2.5 + rnd() * 5;
      wreck.destroySphere(x, y, z, r);
      const cut = wreck.collapseScan(x, y, z, r);
      if (!cut) continue;
      fallen++;
      for (const [bx, by, bz, id] of cut.blocks) {
        assert(isSolid(id) && wreck.getBlock(bx, by, bz) === B.Air);
        for (const [dx, dy, dz] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]) {
          if (by + dy >= 1) assert(!isSolid(wreck.getBlock(bx + dx, by + dy, bz + dz)), 'a fallen piece was still attached');
        }
      }
      checkGeometry(buildFallingChunk(cut.blocks, 1).mesh.geometry);
    }
  }
  assert(fallen > 5);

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
  // The frame walks through trees and street furniture, never through a
  // building, and takes a tree whole: no trunkless crown is left hanging.
  const town = new World();
  let felled = 0, lamps = 0;
  for (let x = -40; x <= 60; x++) for (let z = 16; z <= 90; z++) {
    const id = town.getBlock(x, 1, z);
    if (id === B.Trunk || id === B.SakuraTrunk) {
      const hit = town.crush(x + 0.5, 1.01, z + 0.5, 0.4, 3);
      assert(hit && hit.tree && hit.count > 5);
      felled++;
      const seen = new Set();
      for (let a = x - 9; a <= x + 9; a++) for (let b = z - 9; b <= z + 9; b++) for (let y = 3; y < 14; y++) {
        const k = a + ',' + y + ',' + b;
        if (seen.has(k) || !isFoliage(town.getBlock(a, y, b))) continue;
        let rooted = false, n = 0;
        const open = [[a, y, b]];
        while (open.length) {
          const [i, j, l] = open.pop(), key = i + ',' + j + ',' + l;
          if (seen.has(key) || !isTree(town.getBlock(i, j, l))) continue;
          seen.add(key);
          n++;
          if (!isFoliage(town.getBlock(i, j, l))) rooted = true;
          if (n > 4000) { rooted = true; break; }
          open.push([i + 1, j, l], [i - 1, j, l], [i, j + 1, l], [i, j - 1, l], [i, j, l + 1], [i, j, l - 1]);
        }
        assert(rooted, 'Blossom left hanging near ' + k);
      }
    } else if (id === B.Pole && town.getBlock(x, 7, z) === B.Lantern) {
      const hit = town.crush(x + 0.5, 1.01, z + 0.5, 0.4, 3);
      assert(hit && !hit.tree);
      for (let y = 1; y <= 7; y++) assert.equal(town.getBlock(x, y, z), B.Air);
      lamps++;
    }
  }
  assert(felled > 10 && lamps > 0);
  assert.equal(town.crush(sx + 0.5, 5.5, sz + 0.5, 1.7, 9.3), null);

  // A lamp's light belongs to the lamp: gone with it, and back when the crew
  // rebuilds it, in every chunk it reached.
  const night = new World();
  let post = null;
  for (let x = -130; x < 130 && !post; x++) for (let z = -130; z < 130; z++) {
    if (((x % CS) + CS) % CS <= 5 && night.getBlock(x, 1, z) === B.Pole && night.getBlock(x, 7, z) === B.Lantern) { post = [x, z]; break; }
  }
  const [px, pz] = post, pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
  const brightest = (cx, wx) => {
    const geo = buildChunkGeometry(night, cx, pcz), { position: p, aGlow: g } = geo.attributes;
    let best = 0;
    for (let i = 0; i < p.count; i++) {
      if (Math.abs(p.getX(i) + cx * CS - wx) < 1.1 && Math.abs(p.getZ(i) + pcz * CS - pz) < 1.1 && p.getY(i) < 1.5) best = Math.max(best, g.getX(i));
    }
    assert(best < 0.5, 'Lamplight must stay under the next surface code');
    geo.dispose();
    return best;
  };
  const seam = pcx * CS - 1;
  const lit = [brightest(pcx, px + 2), brightest(pcx - 1, seam)];
  assert(lit[0] > 0.05 && lit[1] > 0.02);
  night.relit.clear();
  night.setBlock(px, 7, pz, B.Air);
  assert(night.relit.has(pcx + ',' + pcz) && night.relit.has(pcx - 1 + ',' + pcz));
  assert(brightest(pcx, px + 2) < lit[0] && brightest(pcx - 1, seam) < lit[1]);
  night.setBlock(px, 7, pz, B.Lantern);
  assert.deepEqual([brightest(pcx, px + 2), brightest(pcx - 1, seam)], lit);

  console.log('Checked city generation, crushing, lamplight, UVs, cross-chunk damage, repair, falling signs, trees and waterfront.');
} finally {
  await vite.close();
}
