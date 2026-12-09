// main.ts — The Funniest Thing Your Phone Would Say
// Deterministically writes one funny one-line phone-voice text to /output/entry.txt.
// No network, no randomness, no external input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "You told four people 'going to bed now' and then scrolled until 2 a.m. I'm at 3% — and so are you.";

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
