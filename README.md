# Lantern Lane — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aimoranran/spot-the-difference-lantern-lane/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aimoranran/spot-the-difference-lantern-lane/reward.svg)

Entry for [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

A cozy spot-the-difference game. Three hand-drawn scenes, seven hidden
changes in each, one ticking clock.

![Screenshot](screenshots/01-night-market.png)

## Play

Open [`game/index.html`](game/index.html) in any browser — it is fully
self-contained (no dependencies, no network, works offline), or serve the
folder with any static host.

- **Tap either picture** where something changed. Found spots get circled
  on both copies.
- **Wrong taps cost 3 seconds** and reset your combo.
- **Combo scoring:** consecutive finds are worth more (100, 125, 150, …),
  plus 5 points per second left when you finish a scene.
- **3 hints per scene** (−50 points each) ring a hiding spot for you.
- **Three scenes** with a difficulty ramp: Night Market (100s),
  Sunrise Harbor (90s), Rainy Garden (80s, tighter tap radius).
- Sound effects are synthesized with WebAudio — no audio files. Toggle
  in-game. Fully playable on mobile (touch) and desktop (mouse).

## How it's built

Every scene is drawn procedurally as inline SVG by one painter function.
The "changed" copy is the same scene rendered with a set of difference
flags flipped — a lantern changes colour, the cat's tail moves, the shop
sign swaps, a balloon pops — so the two pictures can never drift apart
except exactly where a difference is planted.

- `game/index.html` — the complete playable game (HTML/CSS/JS, one file).
- `main.ts` — the make.fun kit program (Node 22): copies `game/` and
  `screenshots/` to `/output` and writes `dossier.json` with the vendored
  library. Locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
- `screenshots/` — 4 PNG renders from the game's own scene painter
  (first by name is the cover).
- `makefun-transcripts.tar.gz` — AI coding-session transcript bundle.

## License

MIT — see [LICENSE](LICENSE).
