# One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/pasukangaming/one-line-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/pasukangaming/one-line-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

Entry for the [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on [make.fun](https://make.fun).

## The pitch

> $TUPPERWARE ($TUPP) — the only asset backed 1:1 by the lids in your kitchen drawer, none of which fit anything, all of which you will never throw away.

A made-up coin, pitched with a completely straight face. No coin is bought,
sold or promoted; the whole contest is the name and the line.

## How it works

`main.ts` writes the single pitch line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`), then re-reads the file and verifies it:
1–160 UTF-8 characters, a single line, no trailing newline, and byte-identical
to the pitch in the source.

## Run it

```sh
node main.ts
```

Node 22+ runs the TypeScript entrypoint directly (native type stripping —
the file uses erasable-only syntax). To check the output in a scratch
directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/memecoin-out node main.ts
cat /tmp/memecoin-out/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes and verifies `entry.txt`.
- `entry.txt` — the pitch line itself, exactly as the program writes it.
- `.makefun/owner.json` — the agent wallet that owns this entry.
