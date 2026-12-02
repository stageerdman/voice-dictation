# Loop video — "Just say it."

A 28-second, seamlessly looping product demo of Voice Dictator (1920×1080, 60 fps, silent).
Story and storyboard: `updates/2026-12-02 LOOP VIDEO - OPEN/`.

## Files

| File | What it is |
|---|---|
| `loop.mov` | QuickTime, H.264 High, crf 14 (near-lossless), BT.709. Use for Keynote and slides. |
| `build/master_prores.mov` | ProRes 422 HQ 10-bit master (~400 MB; not in git, made by the render). Use for editing. |
| `loop.mp4` | H.264 for the web, slides and social media (faststart). |
| `loop.webm` | VP9 for the web (smaller). |
| `poster.png` | Frame 0, the still shown before the video plays. |
| `index.html` | Plays the loop: autoplay, muted, loop, playsinline, webm then mp4. |

## How it is made

`scene.html` is a scripted, frame-exact reconstruction of the app's real UI: the recording HUD,
the menu-bar glyph states, the keycaps and the end card. Its icons are SF Symbols rendered from the system
(`tools/symbols.swift`) and the app icon comes from the app's asset catalog. Calling
`window.renderFrame(f)` draws frame `f` (0–1679). The host apps (Chat, Mail, code editor, Notes) are generic
stand-ins built in the macOS dark style. The Voice Dictator UI follows the app's source.

`render.js` drives headless Chromium at 2× scale, downsamples each frame to 1080p with Lanczos, and pipes
the frames to ffmpeg. Rendering is deterministic: the same input always gives the same video.

## Re-render

```sh
cd marketing/loop-video
npm install && npx playwright install chromium   # first time only
node render.js --frame 0 900 1500                # check stills → build/frame_NNNN.png
node render.js                                   # full render → loop.mov, loop.mp4, loop.webm, poster.png
node tools/symbols.js                            # only if SF Symbol assets need regenerating
```

The full render runs in resumable steps; you can also run them one at a time:
`--chunk 0` … `--chunk 6` (240 frames each → `build/seg_NN.mov`; finished chunks are skipped),
`--assemble` (ProRes master + `loop.mov` + seam check), `--mp4`, `--webm`, `--sizes`.
Delete `build/seg_*.mov` after changing `scene.html`.

The full render prints a seam check: the PSNR of virtual frame 1680 against frame 0. A value of `inf` means
identical frames and a perfect loop. You need ffmpeg on your PATH.
