# The Tide Vault — an escape room

[![make.fun competition](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Auliahanna/tide-vault/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Auliahanna/tide-vault/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

Entered in [Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600) on make.fun.

The keeper locked the vault with three locks and left before high tide.
You have ten minutes, one room, and everything you need is in plain sight:
a tide poster, a row of singing books, a shuttered painting, a screwed-shut
toolbox — and a plant pot that glints.

- **Three locks**: a keypad (the tide's own hour), three symbol dials
  (the painting's order), and a brass key (where the tools sleep).
- **A clue chain that answers itself**: small key → desk drawer →
  screwdriver + note → books in rainbow order → crank → winch lifts the
  shutter → toolbox → vault key.
- **Inventory bar**, click-to-use items, keyboard shortcuts (1–6 select,
  H hint, Esc close, digits type the keypad, arrows turn the dials).
- A hint only once the room has stalled for 45 seconds; WebAudio clicks,
  cranks and waves; no network, no assets, pure canvas.

## Play

Serve `game/` with any static server and open `index.html`, or just open
the file in a desktop browser.

## Hand in

`node main.ts` copies `game/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the kit's
`buildDossier` from `vendor/makefun-game.ts`.

MIT licensed. Original art, names and puzzles.
