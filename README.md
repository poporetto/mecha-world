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
node tests/city.mjs    # generator, destruction, collapse, repair
node tests/models.mjs  # Terra-Armor, support units and every boss
node tests/pace.mjs    # automatic resolution
```

## Reviewing the models

With Vite running, open the [six-angle turnaround](http://localhost:5173/model-review.html)
or compare the [saber stance](http://localhost:5173/model-review.html?view=1&yaw=-27&pose&at=0,6.485,0&elev=-0.164&zoom=1.384)
with [the title illustration](art/title-screen.png). The viewer loads the same
procedural meshes and materials as the game. Add `?upgrades` for the Aegis and
Crimson Edge kit or `?saber&view=1` to cycle the three attacks.

Use `?boss=Kaiju` for Gorgosaur, `?boss=Revenant` for TA-00, or the class name
of another boss. Support models use `?unit=` with `Ally`, `Digger`, `Tank`,
`Drone`, `Fighter`, or `Plane`.

## Controls

| Input | Action |
| --- | --- |
| Arrows, or W S D | move (A is attack, so strafe left on the arrow key) |
| SHIFT | tap to dodge, hold to boost |
| Mouse | camera (click the canvas to lock the cursor; Esc releases it and pauses) |
| Space | jump — hold to fly on the rocket boots; also deploys from the title |
| A / left click | attack with the selected weapon — **hold to chain** the saber |
| E (hold) | charge the rifle; the plasma beam once Gorgosaur is down |
| 1-6 | choose a weapon |
| Q | Nova Pulse, once earned |
| F | heavy finisher, once the Crimson Edge is forged |
| X | descend while flying |
| L / Tab | lock on |
| F3 | frame rate and draw counts |

On a phone or tablet the left side of the screen moves, the right side looks,
and buttons do the rest: tap BOOST to dodge or hold it to run, and swipe up on
the attack button to change weapon.


Terra-Armor walks through trees, lamps, awnings and garden walls. Buildings
have to be cut down.

## The campaign

Sixteen chapters in two acts, then endless waves. Each kaiju you bring down
leaves you something to fight the next one with. Shelters across the city have
to hold while you do it: lose one and the run starts again from chapter one.

| Ch. | Kaiju | Earns |
| --- | --- | --- |
| 1 | Gorgosaur | Plasma Beam |
| 2 | Missile Maw | Overdrive Thrusters: a faster, longer dodge and boost |
| 3 | Volt Serpent | Nova Pulse |
| 4 | Iron Colossus | Aegis Armor |
| 5 | Sky Reaver | Railgun |
| 6 | Crimson Mantis | Crimson Edge |
| 7 | Magma Golem | Overcharged Nova Pulse |
| 8 | Deep Maw | Head Vulcans |
| 9 | Cinder Wyrm | Flamethrower |
| 10 | Tide Leviathan | Aqua Blaster |
| 11–16 | Act II, out to the rift | the last one is TA-00 Revenant |

Clearing a chapter saves the run in the browser, and the title screen offers to
continue it. The DEBUG button on the HUD jumps to any chapter; `?debug` in the
address unlocks everything.

## Architecture

```
src/
  core/      game rules with no DOM and no three.js
    worldgen.ts  infinite Neo-Tokyo generator
    world.ts     chunk store, destruction, collapse, voxel raycast
    repair.ts    the city rebuilding itself
    story.ts     chapters, dialogue and barks
    tutorial.ts  the opening lessons
  render/    chunk meshing and streaming, post-processing, shadows, sculpting,
             and pace.ts, which trades resolution for frame rate
  entities/  Terra-Armor, bosses, support units, drones, traffic, citizens
  fx/        debris, explosions, fire, flood, falling buildings, sky, sound
  ui/        HUD, menus and touch controls
  game.ts    ties it together: input, combat, projectiles, the boss cycle
art/         full-size illustrations; public/ holds the compressed copies
docs/        the production build, served by GitHub Pages
```

The world is deterministic: chunks are generated on demand from pure functions
of (x, z), so the city extends forever in every direction. Destruction edits
chunk data and remeshes only the affected chunks.

## Releasing

GitHub Pages serves `docs/` from `main` at
<https://poporetto.github.io/mecha-world/>, so pushing a build publishes it.
Run the three tests and `npm run build` first, and commit `docs/` with the
source it came from.

`base: './'` and the self-contained bundle also suit a Capacitor wrapper:
`npm i @capacitor/core @capacitor/cli && npx cap init && npx cap add ios android`.
