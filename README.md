# MECHA CITY — Neo Tokyo

An infinite, fully destructible voxel open world. You pilot the Terra-Armor through a
procedurally generated Tokyo-inspired city — carve through skyscrapers with a
light saber and laser cannon, scatter (unharmable) citizens and their dogs,
and hunt kaiju-class bosses. Every boss you defeat teaches you a new power.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in docs/
node tests/models.mjs
node tests/city.mjs
```

## Reviewing the models

With Vite running, open the [six-angle turnaround](http://localhost:5173/model-review.html)
or compare the [saber stance](http://localhost:5173/model-review.html?view=1&yaw=-27&pose&at=0,6.485,0&elev=-0.164&zoom=1.384)
with [the title illustration](public/title-screen.png). The viewer loads the same
procedural meshes and materials as the game. Add `?upgrades` for the Aegis and
Crimson Edge kit or `?saber&view=1` to cycle the three attacks.

Use `?boss=Kaiju` for Gorgosaur, `?boss=Revenant` for TA-00, or the class name
of another boss. Support models use `?unit=` with `Ally`, `Digger`, `Tank`,
`Drone`, `Fighter`, or `Plane`.

## Controls

| Input | Action |
| --- | --- |
| WASD / arrows | move (A is attack, so strafe left on the arrow key) |
| SHIFT | tap to dodge, hold to boost |
| Mouse | camera (click the canvas to lock the cursor; Esc releases it and pauses) |
| Space | jump — hold to fly on the rocket boots; also deploys from the title |
| A / left click | attack with the selected weapon — **hold to chain** the saber |
| E (hold) | charge the rifle; the plasma beam once Gorgosaur is down |
| 1-6 | choose a weapon |
| L / Tab | lock on |

Terra-Armor walks through trees, lamps, awnings and garden walls. Buildings
have to be cut down.

## Progression

1. **GORGOSAUR** (kaiju) stomps through the city → defeat it to unlock the **Plasma Beam**.
2. **MISSILE MAW** (rocket beast) bombards you from the air → defeat it to unlock **Rocket Boots** (flight).
3. Endless mode: stronger bosses keep coming; each kill grants full repairs.

## Architecture

```
src/
  core/      platform-agnostic game logic (no DOM, no three.js)
    blocks.ts    block ids + colors
    noise.ts     deterministic hashing / value noise
    worldgen.ts  infinite Neo-Tokyo generator (districts, roads, river,
                 landmarks: red lattice tower, spire, torii gates)
    world.ts     chunk store, destruction, voxel raycast
  render/    three.js chunk meshing + streaming
  entities/  mecha model, player controller, NPCs, monsters
  fx/        instanced voxel debris
  ui/        DOM HUD (health, boss bar, unlocks, toasts)
  game.ts    orchestrator (input, combat, projectiles, boss cycle)
```

The world is deterministic: chunks are generated on demand from pure functions
of (x, z), so the city extends forever in every direction. Destruction edits
chunk data and remeshes only the affected chunks.

## Mobile roadmap (iOS / Android)

The build is Capacitor-ready (`base: './'`, self-contained bundle):

1. `npm i @capacitor/core @capacitor/cli && npx cap init && npx cap add ios android`
2. Add a touch input layer (virtual joystick + attack buttons) behind the same
   input interface the keyboard uses — `src/core` needs no changes.
3. Lower `MESH_R`/pixel ratio on mobile GPUs; consider greedy meshing.

## Ideas for next milestones

- More bosses/upgrades: shield generator, grappling hook, time-slow reactor
- Sound design (saber hum, kaiju roars, crumbling concrete)
- Day/night cycle with lit windows and neon signage at night
- Save/load (persist edited chunks + unlocks to IndexedDB)
- More landmark districts: crossing with giant video screens, stadium, harbor
