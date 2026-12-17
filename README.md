# 🚀 RED MARS: A Life on Mars

**Play it:** [work-2-mcwdenxunkhdjrbd.prod-runtime.all-hands.dev/red-mars/mars-crash.html#game](https://work-2-mcwdenxunkhdjrbd.prod-runtime.all-hands.dev/red-mars/mars-crash.html#game)

**Jump to any chapter:** [red-mars/missions.html](https://work-2-mcwdenxunkhdjrbd.prod-runtime.all-hands.dev/red-mars/missions.html)

**SenPi Science Chingari · Vibe Coding · Grades 9–11**  
Built with **Three.js**, **WebGL**, **Canvas 2D**, and **OpenHands**.

[![SenPi Science Chingari](https://img.shields.io/badge/SenPi_Science_Chingari-Vibe_Coding-FF6B35?style=for-the-badge&labelColor=080C14)](https://github.com/zayaanakhan16-lang/StockSense)
[![Grades 9–11](https://img.shields.io/badge/Grades-9–11-4DE1FF?style=for-the-badge&labelColor=080C14)](#)
[![Built with OpenHands](https://img.shields.io/badge/Built_with-OpenHands-8FD8FF?style=for-the-badge&labelColor=080C14)](#how-ai-was-used)

A SUPARCO mission launches from the Thar Desert, runs low on fuel during Mars descent, and crashes on the red planet. Astronaut **Ayaan Khan** is left behind. The habitat is rated for thirty days. The next ship is years away.

Farm. Repair the rover. Cross the canyon. Reach Islamabad. Survive the dust storm. Strip the ascent vehicle. Bring him home.

![RED MARS title screen](readme/banner.png)

## What you can do

- **Launch from Pakistan.** A full SUPARCO prologue: Thar Desert pad, Islamabad mission control, countdown, max-Q, PAKSAT transit and Mars arrival.
- **Crash-land on Mars.** Fly the emergency descent, find the green pad, and keep the lander in one piece.
- **Walk the surface.** Cross the canyon, scavenge the wreck, jump in 38% gravity and explore the habitat.
- **Farm and build.** Restore hydroponics, grow potatoes, repair the rover and bring the base back online.
- **Drive the rover.** Run the gate course across the plain and reach the comms tower.
- **Fly to Islamabad.** Build the second rocket, appeal to the Director General and launch the rescue.
- **Fly the asteroid field.** Dodge rocks, shoot what you can and reach Mars.
- **Strip the ship.** Throw out mass, keep the trim and make the ascent vehicle light enough to fly.
- **Launch from Mars.** Lift off, rendezvous with PAKSAT and earn one of the endings.
- **Collect 12 suits and 20 achievements.** Find capsules across the surface; press **F3** to inspect live story state.

## The 12 chapters

1. **Launch Prep** — fuel the PAKSAT rocket at SUPARCO Station.
2. **Ignition** — prime the engine and board the cockpit.
3. **Liftoff** — climb through the Earth atmosphere.
4. **Transit** — steer through space and dodge the asteroid field.
5. **Crash Landing** — emergency descent on low fuel.
6. **Wreckage** — scavenge the broken lander.
7. **The Signal** — follow the beacon across the Mars plain.
8. **Oxygen Shelter** — force the airlock and restore hydroponics.
9. **Base Camp** — bring the habitat back to life.
10. **Power Up & Comms** — solar array online; reach the tower.
11. **Dust Storm & The Truth** — survive the storm and the mission record.
12. **Ascent** — the final Mars launch.

> The live mission-select page uses the current playable phase names: Descent, Surface, Farm, Rover, Islamabad, Appeal, Flight Prep, Asteroid Run, Rescue, Strip the Ship, Launch, and EVA.

## Controls

| Key | Action |
|---|---|
| **W A S D** / arrows | Move / steer |
| **Mouse** | Look / aim |
| **Space** | Jump · double jump · rover boost |
| **Shift** | Sprint · rover nitro |
| **E** | Interact · hold to repair / load |
| **Q** | Drop / back |
| **F** | Enter or exit the rover |
| **Hold Tab** | Objective / mission log |
| **C** | Cycle camera |
| **Right mouse** | Zoom / scan |
| **Ctrl** | Slide |
| **Run at a wall** | Wall-run |
| **Esc** | Pause |
| **F3** | Debug overlay |

**Mobile:** left thumb moves, right thumb looks, and context buttons handle thrust, jump, sprint, interact and the rover. Best in landscape.

## How it is built

Plain HTML, CSS and JavaScript. **No build step. No backend. No install.**

| File | What it does |
|---|---|
| `red-mars/mars-crash.html` | The complete game: story engine, HUD, menus, Three.js scenes and Canvas 2D prologue |
| `red-mars/missions.html` | Mission-select page — jump straight into any chapter |
| `red-mars/mars-crash-*.js` | Model, audio, scene and animation sidecars |
| `index.html` | Root redirect to the game |
| `readme/` | README banner and chapter stills |
| `tests/` | Puppeteer smoke tests for desktop, mobile, prologue, missions and UI |

The 3D world uses **Three.js** and **WebGL** with procedural textures, PBR materials, PMREM visor reflections, directional and point lights, and a post-processing pass for bloom, vignette and film grain. The launch prologue is hand-drawn **Canvas 2D**. Audio is procedural **WebAudio**. Saves, achievements and suit unlocks live in **localStorage**.

## Run it locally

```bash
git clone https://github.com/zayaanakhan16-lang/StockSense.git
cd StockSense
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/red-mars/mars-crash.html#game
```

Or open `index.html` directly in Chrome or Edge.

### Deploy

| Platform | Setting |
|---|---|
| **Vercel** | Import repo → Framework **Other** → Output directory **`.`** → Deploy |
| **Netlify** | New site → Publish directory **`.`** → Deploy |
| **GitHub Pages** | Settings → Pages → Branch **main** → Folder **/ (root)** |

## Status

A complete, playable browser game: 12 chapters, 20 achievements, 12 suit capsules, a full SUPARCO launch prologue and multiple endings. Progress saves in your browser. All characters, companies and places are original.

The live preview URL above is a session preview. Replace it with your production Vercel or Netlify URL after deploying.

## How AI was used

Designed and built for **SenPi Science Chingari — Vibe Coding (Grades 9–11)** by **Zayaan Ahmed Khan**, iteratively engineered with **OpenHands** under the author's direction. The agent implemented and tested the mission flow, prologue, SUPARCO crew, Islamabad mission control, direct mission links, GitHub source link and this README. The game design, story and final creative decisions are the author's.

## Licence

MIT. See [LICENSE](LICENSE).

---

**Author:** Zayaan Ahmed Khan · **Mission:** SUPARCO MARS-1 · **Source:** [github.com/zayaanakhan16-lang/StockSense](https://github.com/zayaanakhan16-lang/StockSense)
