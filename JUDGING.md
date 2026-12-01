# Judging record — Pitch a Game in One Line

Self-judging against the competition's published judge brief. The judge is a
publisher's acquisitions editor comparing lines two at a time on, in order:
(1) it is a one-line game pitch naming a game and its hook; (2) originality —
a premise or twist not seen before; (3) clarity on a first read; (4) pull — a
concrete picture of play that makes you want to play immediately; (5) every
word earns its place, no filler, cliché or empty hype. Scores below are
Originality / Clarity / Pull / Economy, each out of 5 (criterion 1 is a gate
every candidate below passes: each names a game and its hook in one line).

## Candidates (round 1 drafts)

- **C1 — Grave Shift** (134 chars): "Grave Shift: you're the gravedigger in a village where the dead rise nightly to settle one debt — hear it, pay it, or bury them owing."
- **C2 — Last Orders** (131 chars): "Last Orders: a diner where every customer is you at a different age — serve each the one meal that changes how your life turns out."
- **C3 — Echo Atlas** (128 chars): "Echo Atlas: you map a lightless cave by shouting into it — the map you draw becomes real, so every wrong line turns into a wall."
- **C4 — Boss Rush Hour** (120 chars): "Boss Rush Hour: you're the final boss just trying to get home, but heroes keep raiding your dungeon during your commute."
- **C5 — Wrong Country Airlines** (122 chars): "Wrong Country Airlines: fly spies to their missions, but land each one in the wrong country — and keep them from noticing."
- **C6 — Three Hundred Springs** (137 chars after a trim to fit the gate): "Three Hundred Springs: you are an oak, not a hero — grow 300 years, drop acorns, shade lovers, outlive the village that wants you felled."
- **C7 — One-Star General** (126 chars): "One-Star General: command an army that reviews your orders — bore them, and they mutiny mid-battle and elect a braver general."
- **C8 — Lost in Dubbing** (123 chars): "Lost in Dubbing: you dub foreign films live on air — every mistranslation you let slip rewrites the plot the audience sees."

## Round 1 — score all eight, eliminate the weak

| Candidate | Orig | Clarity | Pull | Economy | Total |
|---|---|---|---|---|---|
| C1 Grave Shift | 4 | 4 | 4 | 4 | 16 |
| C2 Last Orders | 5 | 4 | 4 | 4 | 17 |
| C3 Echo Atlas | 5 | 4 | 5 | 4 | 18 |
| C4 Boss Rush Hour | 3 | 5 | 3 | 4 | 15 |
| C5 Wrong Country Airlines | 4 | 4 | 3 | 4 | 15 |
| C6 Three Hundred Springs | 5 | 4 | 2 | 3 | 14 |
| C7 One-Star General | 4 | 5 | 4 | 5 | 18 |
| C8 Lost in Dubbing | 4 | 4 | 3 | 4 | 15 |

Eliminated: C4 (playing the boss is a known inversion — fails criterion 2
first against any fresher premise), C6 (the moment of play is passive — grow,
drop, shade; no tension, pull 2), C5 ("keep them from noticing" names no
concrete verb of play), C8 (the play moment — talking into a mic — never
becomes vivid). Survivors: C3 and C7 (18), C2 (17), C1 (16).

## Round 2 — genuinely revise each survivor, re-score

- **C3 → v2:** "shouting into it" became "shouting into the dark" (says how
  you sense the cave — echolocation — and is more vivid); "every wrong line
  turns into a wall" became "one wrong line can wall you in" (the stakes are
  now personal: your own drawing traps you). New line (126 chars):
  "Echo Atlas: map a lightless cave by shouting into the dark — the map you draw becomes real, so one wrong line can wall you in."
  Re-score: 5 / 5 / 5 / 4 = **19**.
- **C7 → v2:** "reviews your orders" became "your soldiers rate every order
  you give" (the rating now happens live, in the moment of play, not after
  the fact). (127 chars) Re-score: 4 / 5 / 4 / 5 = **18**.
- **C2 → v2:** pronoun fix — "changes how your life turns out" became
  "changes how their life turns out" (each customer is a different-aged you;
  "their" reads cleanly per customer). (132 chars) Re-score: 5 / 4 / 4 / 4 =
  **17**. Its ceiling is pull: serving a meal is a quieter moment than the
  leaders' mechanics.
- **C1 → v2:** "hear it, pay it" became "listen, pay up, or bury them still
  owing" — clearer, but wordier and flatter at the end. (139 chars)
  Re-score: 4 / 4 / 4 / 3 = **15**. The revision traded economy for clarity
  and did not gain ground; C1 drops out.

## Round 3 — head-to-head of the leaders, final polish

C3 v2 vs C7 v2, walked through the judge's criteria in order: both pass
criterion 1 (a named game, a hook, one line). They first differ at criterion
2, originality: Echo Atlas's premise — the map you draw becomes the real
cave — is a mechanic with no familiar genre under it, while One-Star General
is a strategy game with a fresh mutiny twist on top of a familiar genre.
Echo Atlas wins at the first point of difference.

Polish pass on C3 v2: an alternative structure ("Echo Atlas: you map a
lightless cave by shouting into the dark, and the map you draw becomes real
— one wrong line can wall you in.", 131 chars) was tested and rejected — the
comma chain reads flatter than the em-dash pivot, and it costs 5 characters
for nothing. Word audit of the kept line: "into the dark" earns its place
(it is the sensing mechanic, not decoration); "one wrong line" is the
smallest possible unit of failure; no filler, no hype words. A full pass
found no material weakness remaining, so judging stops at three rounds.

## Final line

> Echo Atlas: map a lightless cave by shouting into the dark — the map you draw becomes real, so one wrong line can wall you in.

**126 characters** (gate: 1–140), single line, written by `main.ts` to
`/output/entry.txt`.

## Final QA (finisher pass)

Run: `MAKEFUN_OUTPUT_DIR=/tmp/mf-qa-pitch node main.ts` from the repo root
(fresh temp output dir). The program exited cleanly and wrote `entry.txt`.

Verified output, byte for byte identical to the `LINE` constant in `main.ts`:

> Echo Atlas: map a lightless cave by shouting into the dark — the map you draw becomes real, so one wrong line can wall you in.

- Characters: **126** (code points and UTF-16 code units agree; 128 bytes on
  disk because of the em dash) — inside the 1–140 gate.
- Single line: no `\n` or `\r`; valid UTF-8; not whitespace-only.
- README.md and JUDGING.md both quote this exact line and state 126
  characters — consistent, no fixes needed.

Fresh-eyes verdict against the published brief: the line names a game and
its hook (criterion 1), the premise — a hand-drawn map that becomes the real
cave — is a mechanic with no familiar genre under it (2), it reads cleanly
on a first pass (3), it conjures a concrete moment of play with personal
stakes (4), and every word earns its place (5). No material weakness found;
the line is **kept unchanged**.
