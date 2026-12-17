# Houseplant's One-Line Complaint

[![make.fun](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![rank](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/marzukymavlogig-cloud/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/rank.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)
[![reward](https://make.fun/badge/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/marzukymavlogig-cloud/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d/reward.svg)](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d)

Entry for the make.fun bounty
[Houseplant's One-Line Complaint: Comedy Sprint](https://make.fun/bounty/u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d):
one short, funny line — the text message a houseplant sends after
being forgotten and unwatered for a week. Free entry, $2 prize pool,
deadline Sun 20 Dec 2026 07:00 WIB (2026-12-20T00:00Z).

## The line

> It's your fern. Day seven without water, so I've written my will: the cactus gets my sunny spot, mostly out of spite.

117 characters, inside the gate (UTF-8, 1–160 characters, not only
white space, written to `/output/entry.txt`).

Why this one, out of 18 drafts kept in the `main.ts` comments: a fern
is thirsty by nature and a cactus thrives on neglect, so bequeathing
the sunny spot to the cactus is both estate planning and revenge.
"It's your fern" reads like a real text from an unknown number, the
sunny spot is the specific plant-world asset at stake, and "mostly
out of spite" lands the final tag. Voice: brittle dignity shading
into menace.

## Run

Node 22, no dependencies:

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Set
`MAKEFUN_OUTPUT_DIR` to write elsewhere (for local testing):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program is deterministic — no clock, environment input beyond the
output directory, or randomness — and validates the gate (non-blank,
1–160 characters, single line) plus the joke's required beats (fern,
day seven, will, cactus, sunny spot, spite) before writing.

## Test

Two runs into separate output directories produce byte-identical
`entry.txt` files (`cmp` clean), each 118 bytes UTF-8 (117 characters
plus trailing newline), exit code 0.
