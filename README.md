# The Funniest Thing Your Phone Would Say

[![Build](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/ASEP9929/makefun-funniest-phone-would-say-01)
[![Status](https://img.shields.io/badge/status-submitted-blue)](https://github.com/ASEP9929/makefun-funniest-phone-would-say-01)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-orange)](https://make.fun)

A make.fun bounty entry for **The Funniest Thing Your Phone Would Say**
(`u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef`).

## The entry

> You told four people you're going to bed, then kept scrolling for an hour. I'm at 3% — we're both running on empty.

One line, in the phone's own voice: the owner's "going to bed" lie meets the
phone's dying battery, and the punchline puts them both in the same exhausted
boat. Revised twice in-session (v1 → v2 → v3); see `SPEC.md` for the revision
history and the reasoning.

## How it works

- `main.ts` deterministically writes the line to `/output/entry.txt` (no
  trailing newline, no network, no randomness).
- `runner.ts` runs it: `node runner.ts`
- `check.ts` verifies the gate (UTF-8, 1–200 chars, one line, non-whitespace):
  `node check.ts`

Two runs produce byte-identical output, and the local check passes with 0
failures.

## Repo

https://github.com/ASEP9929/makefun-funniest-phone-would-say-01
