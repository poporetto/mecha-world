// Run with node tests/models.mjs. Use the game's TS loader without opening
// a network listener or needing a GPU.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, ws: false },
});
const entities = name => vite.ssrLoadModule('/src/entities/' + name + '.ts');

function checkGeometry(g) {
  const positions = g.getAttribute('position');
  assert(positions.count > 0, 'Empty mesh ' + g.name);
  for (const attr of Object.values(g.attributes)) {
    assert.equal(attr.count, positions.count);
    assert(attr.array.every(Number.isFinite), 'Invalid vertex data on ' + g.name);
  }
  if (g.index) assert(g.index.array.every(i => i < positions.count), 'Invalid index on ' + g.name);
}

function checkRoot(root) {
  root.updateMatrixWorld(true);
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    assert(mesh.matrixWorld.elements.every(Number.isFinite));
    checkGeometry(mesh.geometry);
  });
}

try {
  const { MechaModel } = await entities('mecha');
  const model = new MechaModel();
  checkRoot(model.group);
  model.setAegisArmor(true);
  model.pulseAegis();
  model.setCrimsonEdge(true);
  model.setOverdrive(true);
  for (let style = 0; style < 3; style++) {
    assert(model.startSwing(style));
    for (let frame = 0; frame < 70; frame++) {
      model.group.position.set(0, 0, 0);
      model.animate(frame / 60, 5, true, 1 / 60);
      if (frame === 12) assert(model.saberBlade.visible);
    }
    assert(!model.saberBlade.visible);
  }
  model.setBoostGlow(1);
  model.setThrusters(true);
  model.setDashThrusters(true);
  model.animate(1, 23, false, 1 / 60);
  const muzzle = new Vector3();
  model.fireRifle(muzzle);
  assert(muzzle.toArray().every(Number.isFinite));
  assert(muzzle.z > 0, 'Rifle must fire forward');
  checkRoot(model.group);

  const { bossParts } = await entities('bossModels');
  const names = new Set();
  for (const build of bossParts) {
    const g = build();
    checkGeometry(g);
    // Worker transfer detaches each buffer, so a duplicate breaks the queue.
    assert(g.name && !names.has(g.name), 'Duplicate or missing transfer key ' + g.name);
    names.add(g.name);
  }
  const bosses = await entities('monsters');
  const { Revenant } = await entities('revenant');
  const roster = Object.values(bosses).filter(v => v.prototype instanceof bosses.Monster);
  for (const Boss of [...roster, Revenant]) {
    const boss = new Boss(0, 0);
    for (const root of boss.roots()) {
      checkRoot(root);
      root.traverse(mesh => {
        if (mesh.isMesh && mesh.material.vertexColors && mesh.geometry.name)
          assert(names.has(mesh.geometry.name), 'Missing from prewarm ' + mesh.geometry.name);
      });
    }
    assert(boss.corePos(new Vector3()).toArray().every(Number.isFinite));
    assert(Number.isFinite(boss.takeDamage(10)));
  }
  for (const [file, name] of [
    ['digger', 'Digger'], ['tank', 'Tank'], ['ally', 'Ally'], ['planes', 'PlaneManager'],
    ['defensePlanes', 'DefenseWing'], ['drones', 'DroneManager'],
  ]) {
    const unit = new (await entities(file))[name]();
    if (name === 'DroneManager') unit.spawnAt(0, 0, 0);
    checkRoot(unit.group);
  }
  console.log('Checked Terra-Armor, support units, aircraft, drones and', roster.length + 1,
    'bosses with', names.size, 'unique sculpt buffers.');
} finally {
  await vite.close();
}
