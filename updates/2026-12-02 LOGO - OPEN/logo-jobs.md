# The two jobs the logo must do

Anything in the logo that serves neither job gets cut.

1. **Be found at a glance at 16–32 px** — in the Dock, the menu bar and Launchpad.
   Why: people look for the icon dozens of times a day, mid-task, and spend well under a second on it. If it blurs into the other icons at small sizes, the logo has failed.

2. **Say "I speak, it types" in one second** — on the website and in the loop video.
   Why: a first-time visitor decides in a moment whether this is "the dictation app." The left-to-right path (voice → typed text) is the whole pitch.

Priority when they clash: **Job 1 wins.** The small variant may drop the in/out text strokes and keep only the voice mark. Job 2 lives in the full-size logo.

## Assumptions
- The menu-bar glyph stays the app's own SF Symbol `waveform` (it changes state: red while recording, a check when done). The logo does not replace it, but should look like it belongs with it.
- The current app icon (5-bar waveform) is a starting point, not a constraint.

## Reuse from the loop video (`marketing/loop-video/`, `scripts/make-icon.swift`)

Colours
- Icon gradient, diagonal top-left → bottom-right: `#5B7CFF` → `#4A54E8` (55 %) → `#2E2CB8`.
- Glyph: white `#FFFFFF`. Soft shadow `#1A1A4D` at 22 % (keep it or drop it).
- Dark background: `#1A1C3D` → `#0B0B14`, glow `rgba(70,72,170,0.20)`.
- Typed caret: `#EDEDF0`. Recording red: `#FF453A`. Done green: `#30D158` (state colours: don't use them in the logo).

Shapes
- Rounded bars with fully round ends (width 60, gap 52, heights 190 / 330 / 470 / 330 / 190 on 1024), symmetric around the centre.
- A thin, round-ended vertical **caret** (the "typed" sign). At the end of the video, the 5 bars merge into one caret, so bar → caret already means "voice becomes text."
- macOS squircle: 824 px content on a 1024 canvas, corner radius about 185.
- Type: SF Pro Display, semibold, tight tracking. SF Pro Rounded is used for the keycaps.
