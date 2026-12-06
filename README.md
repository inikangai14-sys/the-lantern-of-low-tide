# the-lantern-of-low-tide

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/inikangai14-sys/the-lantern-of-low-tide/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/inikangai14-sys/the-lantern-of-low-tide/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Lantern of Low Tide** — a point-and-click mystery. The great lamp of Karang Biru has gone dark on the night of the Tide Festival. Play Mira, the lamp-lighter's apprentice: search the fishing boat, win old Keeper Olan's trust, unlock the lantern house, oil the lamp and strike the spark that brings the harbour's light home. One painted harbour scene, a talking gull, an NPC who remembers what you did, and a puzzle chain told by the story itself.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests, no libraries — plain canvas 2D and ES modules under `game/`. Click hotspots (the cursor tells you what a click will do), pick up items into the satchel strip, click an item to arm it, then click a hotspot to use it. Keys 1–3 arm satchel items, Esc puts an item away.

## How to win

1. Click the **fishing boat** — find the **Brass Key** under the net.
2. Click **Keeper Olan** — he remembers you found his key and gives you his **Tinderbox**.
3. Click the **old crate** — find the **Oil Can**.
4. Click the **Brass Key** in your satchel, then click the **lantern house door** — it unlocks. Click the door again to open it.
5. Click the **Oil Can** in your satchel, then click the **great lamp** — the wick drinks the oil.
6. Click the **Tinderbox** in your satchel, then click the **great lamp** — she burns, and the harbour glows again.

## Files

- `game/src/main.js` — bootstrap and frame loop
- `game/src/state.js` — the game's mutable state and inventory items
- `game/src/scene.js` — the painted harbour (sky, sea, pier, lantern tower, boat, crate, gull)
- `game/src/characters.js` — Mira and Keeper Olan, drawn as readable silhouettes
- `game/src/hotspots.js` — clickable places and the verb each click promises
- `game/src/dialogue.js` — every spoken line, including Olan's memory of the player
- `game/src/puzzle.js` — the puzzle chain and the win condition
- `game/src/inventory.js` — the satchel strip and its painted item icons
- `game/src/input.js` — pointer and keyboard handling
- `game/src/render.js` — drawing the frame: scene, glow, dialogue, overlays
- `game/src/sound.js` — generated WebAudio tones (no audio files)
- `game/src/shots.js` — the staged scenes behind `?shot=cover|play|oil|win`
- `main.ts` — copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `serve.ts` — tiny static server for local play

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
