# LOOP VIDEO — Voice Dictator product demo loop

**Status:** OPEN · created 2026-12-02 · plan v1 · feature `f-loop-video`

## Goal
A professional product demo loop, **28 seconds**, that plays forever without a
visible seam. Someone who sees it once — muted, on a landing page or in a
tweet — should understand the whole product and want it:

> **Just say it.** Hold a key, talk, and your words are typed wherever your
> cursor is. On your Mac, offline, free.

The storyboard is in [`storyboard.md`](storyboard.md). Durable decisions are in
[`wiki.md`](wiki.md).

## Why people will love it (the story)
Typing is the bottleneck between thinking and saying it. Voice Dictator removes
it without asking you to change anything: no new app to open, no window to
paste from, no account, no upload. Three things make it astonishing:

1. **It types where you already are.** Hold ⌘⌃, speak, let go — the words land
   at the cursor in any app (mail, chat, code, notes). A tiny capsule with live
   red bars is the only UI you ever see.
2. **Long thoughts, hands free.** Tap ⌥⌘V once and talk as long as you like; tap
   again and the whole paragraph drops in.
3. **Private by design.** Transcription runs on the Mac (Parakeet / Whisper on
   Apple Silicon). Works with Wi-Fi off. The audio is deleted the moment it's
   text. And it's free.

Everything else (model picker, input-device setting, AI cleanup, history, log)
is real and good, but it is **cut from the loop**. One idea per beat.

## Phased roadmap

### Phase 1 — Story & storyboard (Steve) ✅
- Read the code and INIT update; pick the message, three points, headline.
- Write the shot-by-shot storyboard with timing, on-screen moments and the loop
  seam.
- **Done:** `storyboard.md` + this roadmap committed, handed to Shutter.

### Phase 2 — Build the shots (Shutter)
- Produce every scene at 1920×1080, 60 fps, using the **real product visuals**:
  the HUD capsule, menu-bar glyph states and app icon exactly as specified in
  `storyboard.md` → *Product visual spec* (taken from `RecordingHUD.swift`,
  `MenuBarController.swift`, `scripts/make-icon.swift`).
- Real screen capture of the running app is preferred; a pixel-faithful scripted
  recreation (HTML/Canvas/Swift render) is acceptable if capture can't hit the
  timing. Either way, typed text must appear exactly as the app inserts it
  (one paste, all at once — never a fake typewriter effect).
- **Done:** each scene renders cleanly in isolation at its target length.

### Phase 3 — Assemble, type, motion, seam (Shutter)
- Cut scenes on the timing grid, add the three supers and the end card, keycap
  overlays, and the match-cut seam (last frame ≡ first frame).
- Must read fully **muted** (autoplay); optional music bed loops on the same
  seam.
- **Done:** a 28.0 s master that loops in a browser `<video loop>` with no jump,
  flash, pop or duplicated frame on 10 consecutive loops (frame 1680 ≡ frame 0).

### Phase 4 — Review & polish (Steve)
- Frame-by-frame review against the storyboard: timing, typos, type
  consistency, retina sharpness, colour, the seam. Send back with notes until
  it's great.
- **Done:** Steve signs off.

### Phase 5 — Deliver
- Master `loop.mov` (ProRes 422 HQ, no audio track), `loop.mp4` (H.264, ≤ 8 MB), `loop.webm` (VP9), `poster.png` (= frame 0), plus
  a one-file `index.html` preview that autoplays muted and loops.
- **Done:** files committed; preview opens and loops on first click.

## Status tracking
- [x] Phase 1 — story & storyboard — DONE (2026-12-02, Steve).
- [x] Phase 2 — build the shots — DONE (2026-12-02, Shutter): scripted frame-exact scene `marketing/loop-video/scene.html`.
- [x] Phase 3 — assemble & seam — DONE (2026-12-02, Shutter): `render.js`, seam check frame 1680 vs 0.
- [ ] Phase 4 — review & polish — Steve.
- [x] Phase 5 — deliver — DONE (2026-12-02, Shutter): `marketing/loop-video/loop.mov` (+ mp4, webm, poster, index.html).
