# Rename the Planet — build notes

Competition: `u-motasimfuad-rename-the-planet-094b0369` ($3.10, 10 paid places).
Judge: pairwise, on (1) how funny, (2) whether the why earns the name — the
reason must lean on that planet's own traits (heat, rings, size, moons) so it
would not fit any other planet, (3) fresh angle, (4) tight wording.
Gate: `/output/entry.txt`, 1–200 UTF-8 chars, not only whitespace.
Tie-break: smaller text (fewer bytes), then earlier receipt — so short wins ties.

## Method (lessons.md rules 15 + 17)

Our one-liner finals show the screening judge kills generic lines: 11 of 13
one-liners this batch were screened out with 0 matches. The 2 that cleared
(apology 168/1,692, excuse 302/3,810) both had ONE concrete mishap + a double
twist ending in a CONSEQUENCE, self-contained in 3 seconds. Screened out:
in-jokes about our own history, explanatory lines ("which means..."), generic
humor with the obvious payoff, lists, pretty sentences with no turn, abstract
AI vocabulary with no concrete object. Every candidate below was scored
against that screening question first, then on the kit's four criteria
(Funny / Why-earns-name / Fresh / Tight, each 1–5).

## Candidates (all verified < 200 chars)

| # | Line (chars) | F | W | A | T | Total | Screening |
|---|--------------|---|---|---|---|-------|-----------|
| C1 | Rename Venus 'The Overtime Shift' — its day lasts longer than its year, so it clocks out after next year has already begun. (123) | 4 | 5 | 4 | 4 | **17** | PASS |
| C2 | Rename Neptune 'Reply-All' — its winds hit 2,100 km/h, so one storm there cc's the entire solar system. (103) | 4 | 4 | 4 | 5 | **17** | PASS |
| C3 | Rename Saturn 'The Life Raft' — it's the only planet light enough to float, so when the solar system floods, everybody climbs aboard. (133) | 3 | 5 | 3 | 4 | 15 | borderline |
| C4 | Rename Mercury 'The Intern' — it laps the Sun every 88 days and still gets the hottest desk in the office. (106) | 3 | 4 | 3 | 4 | 14 | borderline |
| C5 | Rename Uranus 'The Sick Day' — it rolls around the Sun lying on its side, so half its year is technically spent in bed. (119) | 3 | 4 | 3 | 4 | 14 | soft pass |
| C6 | Rename Jupiter 'The Roommate' — its Great Red Spot has been one storm for 300 years and it still hasn't cleaned up after itself. (128) | 3 | 4 | 3 | 4 | 14 | borderline |
| C7 | Rename Mars 'The One-Up' — its volcano is three Everests tall, so every mountain on Earth is now technically a speed bump. (122) | 4 | 4 | 4 | 4 | 16 | PASS |
| C8 | Rename Venus 'The Contrarian' — it spins backwards, so its Sun rises in the west and it still insists everyone else is doing it wrong. (134) | 3 | 4 | 3 | 3 | 13 | soft pass |

## Why C1 won

C1 and C2 tied at 17/20. C1 wins the head-to-head on the criterion that
decides this competition: the why earns the name. Venus's day (243 Earth
days) outlasting its year (225 days) is a paradox no other planet shares,
and "The Overtime Shift" is earned by that fact itself — a shift longer
than a year. The payoff is a genuine paradox-consequence (clocking out
after next year already began), not just an image. C2's "cc's the solar
system" is the sharpest single image and the tightest line (103 chars), but
its name-mapping is looser (fast winds → Reply-All is about spread, not
speed). C7 was third: "Earth's mountains are now speed bumps" is a vivid
consequence, but "tall volcano" is a less surprising fact than "day longer
than a year".

Rejected, with reasons:
- C3: the payoff ("everybody climbs aboard") is the setup's obvious
  conclusion; "Saturn floats" is also the best-known Saturn trivia.
- C4: "hottest desk" is the obvious payoff of closest-to-Sun (rule 17:
  if the reader can guess the last clause from the first, rewrite it).
- C5: "technically spent in bed" is slightly explanatory, and tilt → lying
  down is the first joke anyone makes about Uranus's tilt.
- C6: "hasn't cleaned up" is a generic roommate payoff, not a consequence
  of the storm itself.
- C8: backwards → contrarian is the first joke anyone makes about
  retrograde spin; longest line (134) with two beats.

## Verification

- `node main.ts` run twice into fresh output dirs (2026-11-26 ~22:47 WITA):
  byte-identical `entry.txt`, sha256
  `c06f4f546268a202f54002545629beb222009352a958919108bc1ce683dfc821`.
- Line: 123 chars / 125 bytes, inside the 1–200 gate; not whitespace-only.
- `main.ts` written then revised in-session (round-trip verification added —
  lessons.md rule 11), sha256
  `6a477e7c8a689de227f6c112dc18a35220b1532e1cc9aea602d481a9fd203b31`.
- Kit `makefun check` (dev kit, worktree, no transcripts yet): PASS
  competition_open, snapshot, entrypoint (main.ts → node22 accepted);
  FAIL license_osi at the time (LICENSE written after that run) and
  transcripts_present (bundle is the parent's step at submit time). No
  local grade exists for this competition — the server grades every entry.

## Package contents

- `main.ts` — entrypoint; writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
  hard gate 1–200 chars + write round-trip verification.
- `README.md` — the 3 live make.fun badges (template, owner kanzaa28, repo
  = competition slug) + the line + run instructions.
- `LICENSE` — MIT, SPDX-License-Identifier line included.
- `.makefun/owner.json` — `{"wallet":"5WZTqcSuhjjizXsWk2pF7RyoN1UrYFAbT1xLWYxdqb5d"}`.
- `NOTES.md` — this file.
