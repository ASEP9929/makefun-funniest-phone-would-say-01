// main.ts — The Funniest Thing Your Phone Would Say
// Deterministically writes one funny one-line phone-voice text to /output/entry.txt.
// No network, no randomness, no external input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "You told four people you're going to bed, then kept scrolling for an hour. I'm at 3% — we're both running on empty.";

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
