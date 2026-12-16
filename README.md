# BIG-EYE TWINS — 6 giant scenes, 5-7 bold diffs, combo x5, hint ring, 90s timer

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mlzl1426/makefun-spot-difference-1216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mlzl1426/makefun-spot-difference-1216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game built for giant, readable scenes instead of
pixel hunts. Two twin panels fill the frame; each of the 6 scenes
(Sunny Farm, Harbor Dawn, Night Rocket, Candy Desert, Snow Village,
Jungle Temple) hides 5–7 bold, whole-object differences — a balloon
vanishes, a house changes colour, a tree shrinks to half size.

## How to play

- Click a difference on either panel. Found ones get a thick ring and
  a big green check; the huge counter at the top shows how many remain.
- You have 90 seconds per scene. Fast consecutive finds build a combo
  multiplier up to x5 (100 × combo points each); the combo cools off
  after 9 quiet seconds.
- A wrong click costs 5 seconds and breaks the combo.
- Press **H** (or tap for a hint) for a pulsing hint ring around one
  unfound difference — 3 per scene, −150 points each.
- Clearing a scene banks a time bonus of 10 points per second left.
- Keyboard works too: arrow keys move the crosshair, Space/Enter
  stamps, H hints, R restarts.

## Run it

Static files, no build step, no network: open `game/index.html` in a
desktop browser, or serve the folder with any static server.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies
`game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

## Layout

- `game/src/scenes.js` — the 6 scenes and their bold differences
- `game/src/draw.js` — thick-outline flat-shape painter for the objects
- `game/src/game.js` — state, combo, timer, hints, scoring
- `game/src/render.js` — giant twin panels, extra-large HUD, markers
- `game/src/audio.js` — WebAudio find/miss/clear blips
- `game/src/main.js` — input wiring and main loop

MIT licensed; all art is drawn in code.
