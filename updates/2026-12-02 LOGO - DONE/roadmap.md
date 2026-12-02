# Logo — roadmap

Goal: a modern logo for Voice Dictation. Voice in the middle, cursive (spoken) text coming in, typed text going out.
Each phase starts only when the one before is committed.

## Phase 1 — Pick the jobs (Columbo)
- Name at most two jobs the logo must do → `logo-jobs.md` (this folder).
- Note the loop-video colours and shapes to reuse.
- Done: `logo-jobs.md` committed.

## Phase 2 — Explore and pick one direction (Jony)
- 3–4 rough SVGs in `marketing/logo/explorations/` (`dir-a.svg`, `dir-b.svg`, …).
- Pick one. `marketing/logo/design.md`: the choice and why, one line per rejected direction, the exact spec
  (1024 viewBox, shapes, strokes, light/dark hex, 16–32 px variant, macOS icon rules).
- Done: explorations and `design.md` committed.

## Phase 3 — Erase to the minimum (Eraser)
- Cut everything the two jobs don't need. Check it reads at 16 px.
- Add an "Erased" section to `design.md`, update the spec, end with **APPROVED FOR BUILD**.
- Done: approved `design.md` committed.

## Phase 4 — Build, report, sign off (Rauno, then Columbo)
- From the approved spec only, in `marketing/logo/`: `logo.svg`, `logo-light.svg`, `logo-dark.svg`,
  `logo-small.svg`, `app-icon.svg`, PNGs 1024–16 (32 and 16 from `logo-small.svg`), `AppIcon.icns`,
  `scripts/export-logo.sh`, `README.md`.
- Columbo checks the result against the two jobs, writes the report in this folder and signs off.
- Done: all files committed, PNGs sharp at every size, folder renamed from `OPEN` to `DONE`.

## Out of scope (for now)
- Replacing the icon inside the app bundle and the loop video's end card. Do this after sign-off, as its own task.
- Wordmark / brand type, merch, social banners.
