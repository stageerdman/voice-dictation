# Feature visuals

One close-up per feature, built from the approved spec in [`../visuals.md`](../visuals.md).
macOS light mode on flat #F2F2F4. The only colours come from the app: red bars and the green checkmark.

| File | Size | What it shows |
|---|---|---|
| `anywhere_01_listening_2x.png` | 1600×1200 (4:3) | Empty message field with its caret, and the live pill (7 red bars) just below it |
| `anywhere_02_landed_2x.png` | 1600×1200 (4:3) | Pill gone; "Running five minutes late, start without me." at the caret |
| `anywhere_beat.mp4` / `.webm` | 1600×1200, 4 s, 60 fps | The beat: bars live, the pill fades out (2.0–2.15 s), then the whole sentence lands at once (2.2 s) |
| `private_01_landed_2x.png` | 1920×1080 (16:9) | Right end of the menu bar: the app's green checkmark beside macOS's Wi-Fi-off icon. Below it, one landed line: "Ask the doctor about the knee on Thursday." |
| `handsfree_01_listening_2x.png` | 1600×1200 (4:3) | Empty note with its caret, and the locked pill (grey `lock.fill` and red bars) just below it |
| `handsfree_02_landed_2x.png` | 1600×1200 (4:3) | Pill gone; a three-line paragraph that landed all at once |
| `handsfree_beat.mp4` / `.webm` | 1600×1200, 4 s, 60 fps | The beat: the pill fades out, then the paragraph appears in one go, never word by word |

Stills are "2x": show them at 800×600 (4:3) or 960×540 (16:9) CSS px. In each still the app parts are drawn
twice their real point size, so the 112×36 pt pill shows as 224×72 CSS px. No still shows the pill and the
landed text together. For the two beat features, the website can play the clip (muted, autoplay, loop,
playsinline) and use `_01` as its poster, or show `_02` on its own.

## How they are made

These pictures are **faithful reconstructions, not screen grabs**. The spec asks for close-ups on a flat
background with no window or desktop around them, which a real screenshot can't give. `kit/scene.html` draws
only the real parts and follows the app's source:

- The pill follows `Sources/VoiceDictation/App/RecordingHUD.swift`: a 112×36 capsule, 7 bars 3 pt wide with
  3 pt gaps and 20 pt max height, the same bar-height formula, and `lock.fill` at 10 pt semibold.
- The checkmark follows `Sources/VoiceDictation/App/MenuBarController.swift`: `checkmark`, `systemGreen`.
- The icons are the real SF Symbols, copied from `marketing/loop-video/assets/` (where `tools/symbols.swift` renders them).

The "Bridge" logo isn't used here. The spec allows colour only from the app and rules out app logos, and these
close-ups show the product working rather than the brand.

## Rebuild (one command)

```sh
npm install --prefix marketing/features/visuals/kit   # first time (plus: npx playwright install chromium)
npm run render --prefix marketing/features/visuals/kit
```

Use `npm run stills …` to render only the PNGs. Rendering is deterministic, and the clips need ffmpeg on your PATH.

## Standalone showcase (one file)

`marketing/features/showcase.standalone.html` is `showcase.html` with every picture and clip inlined as a
data URI (each clip as WebM + MP4 sources), so you can mail it or open it from any folder, offline, with
nothing next to it. Don't edit it; edit `showcase.html` and rebuild. Both `render` and `stills` rebuild it at
the end; to rebuild only the page and then prove it stands alone:

```sh
npm run standalone --prefix marketing/features/visuals/kit        # no dependencies
npm run check:standalone --prefix marketing/features/visuals/kit  # copies only that file to an empty temp folder,
                                                                  # fails on any failed/external request or unloaded
                                                                  # image/clip, and checks it is pixel-identical
```

The page uses the system font stack and no scripts, logos or external stylesheets, so pictures and clips are
all there is to inline; the builder would inline any of those too if they are added.
