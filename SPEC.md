# SPEC — The Funniest Thing Your Phone Would Say

## Competition
- Slug: `u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef`
- Title: The Funniest Thing Your Phone Would Say
- Harness: program/v1, node22. `main.ts` writes one text to `/output/entry.txt`.
- Gate: UTF-8 text, 1–200 characters, not only whitespace, one line.

## The joke (revised twice in-session)

### v1
"I'm at 3%, and you've told four people you're going to bed. One of us is lying, and it's not me."
- Problem: two ideas fighting (battery + lying), and the punchline accuses the owner
  rather than landing a shared truth. The "one of us is lying" twist is decent but
  the setup is clunky.

### v2
"You told four people you're going to bed, then scrolled for an hour. I'm at 3% — we're both running on empty."
- Better: one clear idea (owner lies about going to bed; phone and owner are both
  drained), the phone's voice is real (battery %), and the twist "we're both running
  on empty" ties the two halves together. Still slightly loose in the middle.

### v4 (revision pass, edit 1 — setup sharpened)
"You told four people 'going to bed now' and then scrolled until 2 a.m. I'm at 3% — we're both running on empty."
- More specific and vivid: the quoted goodnight and the concrete "2 a.m." make the
  phone's observation feel witnessed rather than summarized.

### v5 (final, edit 2 — punchline tightened)
"You told four people 'going to bed now' and then scrolled until 2 a.m. I'm at 3% — and so are you."
- Cut "we're both running on empty" to "and so are you": the turn lands harder,
  the parallel (phone drained / owner drained) is sharper, and the line is shorter
  (98 chars). One line, one idea, phone's own voice, battery truth, earned surprise.

## Why this line should win a pairwise vote
1. The phone speaks, in first person, and is funny — not a description of a phone.
2. One clear joke idea: the owner's "going to bed" lie vs. the phone's dying battery;
   both are running on empty.
3. True phone voice: battery percentage, late-night scrolling, the owner's habits.
4. Earned surprise: the twist reframes the phone from accuser to fellow sufferer.
5. Short, repeatable, survives a second read (the parallel gets better, not worse).

## Implementation
- `main.ts`: deterministically writes the v5 text (no trailing newline) to
  `/output/entry.txt`, creating `/output` if needed. No network, no randomness,
  no external input.
- `runner.ts`: runs `main.ts` via `node main.ts` (Node 22 strips types natively).
- `check.ts`: verifies the gate — file exists, valid UTF-8, 1–200 characters,
  not only whitespace, exactly one line. Exits 0 on pass, 1 on fail.
- Determinism: two runs must produce byte-identical output (verified with sha256).
