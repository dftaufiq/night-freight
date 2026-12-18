# NIGHT FREIGHT — Duel of the Last Conductor

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/dftaufiq/night-freight/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/dftaufiq/night-freight/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![play](https://img.shields.io/badge/play-in%20browser-orange)](#play)

Built for the [make.fun best card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).
Join make.fun: https://make.fun/r/bqc0tvks

A complete, original card game for the browser. Couple freight-wagon cards to
three tracks against three rival conductors whose intents are telegraphed
before you play. Counter the intent suit (+3), build coupled runs (+4) and
full loads (+6), burn cards for steam, and spend it on brakes and whistles.
First schedule to zero loses the duel; beat all three conductors to reach
dawn.

Suits are told apart by colour **and** shape: Coal ◆, Grain ●, Timber ▲,
Mail ✉, plus wild Engine 10s.

## Play

Serve `game/` with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

Mouse: click a card, click a track, press DEPART. Keyboard: `1`–`5` pick a
card, `Q`/`W`/`E` pick a track, `Enter` departs, `B` burns, `H` shows rules.
No network requests; every file the game loads lives under `game/`.

## Layout

- `game/index.html` — the page
- `game/css/` — poster palette, cards, table, screens (one job each)
- `game/js/` — suits, deck, rules, rivals, state, rendering, audio, controller
- `screenshots/` — real renders of the game (cover first)
- `main.ts` — copies `game/` + `screenshots/` to the output and writes the dossier
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

MIT licensed. Built for make.fun's best-card-game bounty.
