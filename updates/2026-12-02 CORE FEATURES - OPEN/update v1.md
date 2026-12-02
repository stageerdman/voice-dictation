# CORE FEATURES — the 3–5 feature showcase

**Status:** OPEN · created 2026-12-02 · plan v1 · feature `f-3-5-core-features-showcase`

## Goal
The section under the hero on the main page. A visitor who just read
**"Just say it. Your Mac types it."** scrolls and, in a few seconds per
feature, sees *why* they'll love it. Each feature gets:
- a one-liner that is understood instantly and has a small wow,
- a 1–2 sentence description of what it lets them do,
- one picture that shows that one feature (not a whole-app screenshot).

## The two jobs
(Team process: at most two jobs; anything serving neither gets cut; job 1 wins.)

1. **Make the main line believable, one angle at a time.** Every feature is a
   proof of "Just say it. Your Mac types it." Speaking is typing, everywhere.
   If a feature doesn't make that line more true or more exciting, it's cut.
2. **Be true.** Every claim must hold in the app as it ships today, in its
   default setup. Anything that depends on a setting (cloud mode, AI cleanup)
   is either left out or said with its condition.

## Roadmap
Each phase starts only when the one before is committed. Each ends with a check.

### Phase 1 — Roadmap + jobs (Steve)
- This file: goal, the two jobs, phases.
- **Check:** the jobs can be used as a pass/fail test on any feature line.

### Phase 2 — Truth sheet (Steve)
- List what the app really does, from the code, with the file that proves it.
  Mark what's true only in some modes.
- **Check:** every claim in Phase 3 points to a row in the truth sheet →
  [`marketing/features/truth-sheet.md`](../../marketing/features/truth-sheet.md).

### Phase 3 — Pick 3–5 features, write the copy (Steve)
- Candidates scored pass/fail against the two jobs. Pick 3–5.
- For each: one-liner, 1–2 sentence description, the one picture.
- Same voice as the main line and the loop video: short, calm, plain words,
  full stops, no "AI", "model", "transcription" or "dictation".
- **Check:** each pick passes both jobs; no claim fails the truth sheet; no
  two features say the same thing → [`marketing/features/features.md`](../../marketing/features/features.md).

### Phase 4 — Erase (Eraser)
- Cut every word the two jobs don't need. Stop at words that carry a job
  (the visitor's "your", the condition on a privacy claim).
- **Check:** one-liners fit one line at 1280 px; descriptions ≤ 2 sentences.
  Mark **APPROVED** in `features.md`.

### Phase 5 — Pictures (designer)
- Build the one picture per feature from its spec in `features.md`, in the
  loop video's look (dark desktop, indigo gradient, real HUD at real size,
  text lands in one frame). Rebuildable with one command.
- **Check:** each picture shows its feature with the words covered up.

### Phase 6 — Place and sign off (builder, then Steve)
- Put the section on the main page, under the hero and loop video.
- **Check:** Steve reviews on desktop and phone against the two jobs; folder
  renamed `OPEN` → `DONE`.

## Out of scope
- AI cleanup as a headline feature (opt-in, a few seconds slow, not yet tested
  on real speech — see `features.md` → *Cut*).
- Settings tour, model picker, the Log, pricing, FAQ.
- The product name ("Voice Dictation" vs "Voice Dictator"): copy avoids it.

## Status tracking
- [x] Phase 1 — roadmap + jobs — DONE (2026-12-02, Steve).
- [x] Phase 2 — truth sheet — DONE (2026-12-02, Steve).
- [x] Phase 3 — pick + copy — DONE (2026-12-02, Steve). Four features:
  Anywhere · Hands-free · Private · History.
- [ ] Phase 4 — erase.
- [ ] Phase 5 — pictures.
- [ ] Phase 6 — place and sign off.
