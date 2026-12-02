# Logo — design

Serves the two jobs in `updates/2026-12-02 LOGO - OPEN/logo-jobs.md`:
1. Be found at a glance at 16–32 px (Job 1 wins when they clash).
2. Say "I speak, it types" in one second.

## Chosen: Direction A — "Bridge" (`explorations/dir-a.svg`)

Handwriting comes in on the left (two cursive loops), the voice sits in the middle (three bars), and it leaves on the right as a straight typed line ending in a caret. The cursive and typed strokes share one baseline, so you read one line of writing that goes in messy and comes out straight.

Why this one:
- **Job 2:** you read it left to right without any help: loops, voice, line, caret. That's the whole pitch.
- **Job 1:** the middle is three heavy bars, which still work when everything else is removed. The small icon is just those bars. You get one mark at every size, and the small icon is clearly the centre of the big one.
- **It fits with the app:** the bars are the same family as the SF Symbol `waveform` in the menu bar and the current 5-bar icon, and the caret is the caret the loop video already ends on.
- **Few parts:** 3 rectangles and 3 strokes, one colour, no shadow, no glow.

## Rejected

- **B — Orb** (`dir-b.svg`): a glowing orb says "AI assistant" (Siri-like), not dictation, and at 16 px it's just a white dot.
- **C — One stroke** (`dir-c.svg`): a thin line disappears at small sizes and leaves no bold core to keep, and the wave in the middle reads as a heartbeat (a health app).
- **D — Leaning bars** (`dir-d.svg`): slanted bars don't read as handwriting, so the "spoken text becomes typed text" story is lost. It's clever, but it needs explaining.

## What I removed
- **5 bars → 3 bars.** Five bars turn to mush below 32 px. Three bars keep the waveform read and leave room for the in/out strokes.
- **Drop shadow (`#1A1A4D` 22 %).** It serves neither job and blurs at small sizes.
- **Second colour for the text strokes.** Hierarchy comes from weight (bars 64, strokes 24), not colour.
- **More typed lines or words.** One line plus the caret already says "typed".

## Erased

Review by Eraser. I rendered the exploration and the spec at 256, 128, 64, 32 and 16 px (icon, light, dark) and cut against the two jobs.

**Cut**
- **The app-icon gradient (3 stops) → one flat colour, `#4A54E8`.** It serves neither job. At 16–64 px it looks the same as flat colour, and at 1024 it only adds decoration. With it gone there is one brand blue everywhere: the light mark and the icon background are the same colour.
- **The full glyph at 64 px → the small variant from 64 px down.** At 64 px the cursive loops are already a smudge (stroke 1.5 px, loop opening about 2 px). Also, 64 px is the `32pt@2x` slot in the iconset, so on a Retina screen it is shown at 32 pt, which is Job 1's size. So the rule is: **64, 32 and 16 use `logo-small.svg`**, for light, dark and app-icon alike.
- **Duplicate and history text in the spec.** Squircle backstory, and the "checked" notes that are now out of date, are replaced by the result of this review.

**Looked at and kept (each one is needed)**
- **Typed line + caret: both stay.** On its own the caret reads as a thin fourth voice bar (it is vertical and centred on y 512 like the bars). On its own the line reads as a dash or a minus. Together they read as "text, cursor". Removing either one makes the mark harder to read, not simpler.
- **Two cursive loops, not one.** One loop reads as a ribbon or the letter "e". Two is the fewest that read as handwriting. They carry the "cursive in" part of the brief.
- **Three bars.** Fewer bars stop reading as a waveform.
- **Round caps and round bar ends.** They come at no extra cost and match the SF `waveform` family. Square ends would add a second style.

**Step count of the mark (things the eye must parse at full size):** 6 shapes, 1 colour, 0 effects. This was 6 shapes, 4 colours (3 gradient stops + white) and 0 effects. At 16–64 px: 3 shapes on 1 flat tile.

---

## Spec

All coordinates are on a **1024 × 1024 viewBox**, origin top-left. Centre is (512, 512).
The mark's visible bounds (stroke edges included) are x 172–852, y 332–692. It is centred horizontally.

### Shapes (full logo, used at 128 px and up)

| # | Part | Element | Geometry | Paint |
|---|------|---------|----------|-------|
| 1 | Spoken (cursive) | `path` | `M184 556 C216 556 252 484 244 452 C238 428 212 432 208 468 C204 508 216 556 252 556 C284 556 320 484 312 452 C306 428 280 432 276 468 C272 508 284 556 324 556` | stroke, width **24**, `stroke-linecap="round"`, `stroke-linejoin="round"`, no fill |
| 2 | Voice bar, left | `rect` | x 368, y 412, w 64, h 200, rx 32 | fill |
| 3 | Voice bar, centre | `rect` | x 480, y 332, w 64, h 360, rx 32 | fill |
| 4 | Voice bar, right | `rect` | x 592, y 412, w 64, h 200, rx 32 | fill |
| 5 | Typed line | `path` | `M700 556 H788` | stroke, width **24**, round caps |
| 6 | Caret | `path` | `M840 456 V568` | stroke, width **24**, round caps |

All six shapes use one colour (below). No gradient, no shadow, no opacity.

### Colours

| File | Mark | Background |
|------|------|------------|
| `logo-light.svg` (light pages) | `#4A54E8` | transparent |
| `logo-dark.svg` (on `#0B0B14` / `#1A1C3D`, e.g. the loop video) | `#FFFFFF` | transparent |
| `app-icon.svg` | `#FFFFFF` | flat `#4A54E8` |

`logo.svg` (master) = the light version. These are the only two colours. Never use the state colours (`#FF453A`, `#30D158`).

### Small variant (64, 32 and 16 px): `logo-small.svg`

Only the voice bars, made heavier and placed on the pixel grid (every edge lands on a whole pixel at 16, 32 and 64 px).

| Part | Geometry |
|------|----------|
| Bar, left | `rect` x 256, y 384, w 128, h 256, rx 64 |
| Bar, centre | `rect` x 448, y 256, w 128, h 512, rx 64 |
| Bar, right | `rect` x 640, y 384, w 128, h 256, rx 64 |

At 16 px: bars 2 px wide, 1 px gaps, heights 4 / 8 / 4 px. Colours follow the table above. `logo-small.svg` itself is the light version. Dark and app-icon at 64/32/16 px use the same bars with the dark or app-icon colours (app icon: the same tile below, with these bars in place of the full glyph).

### macOS app icon: `app-icon.svg`

- **Canvas:** 1024 × 1024, transparent outside the tile.
- **Tile:** `rect` x 100, y 100, w 824, h 824, **rx 185**, fill `#4A54E8`.
- **Glyph:** full logo shapes 1–6 in `#FFFFFF`, at the same coordinates. No shadow, glow or border.
- **Sizes:** 1024 / 512 / 256 / 128 use the full glyph. 64 / 32 / 16 use the small-variant bars on the same tile.
- One icon for light and dark system appearance.

### Reference SVGs

Full logo, light (`logo.svg` / `logo-light.svg`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <g fill="#4A54E8">
    <rect x="368" y="412" width="64" height="200" rx="32"/>
    <rect x="480" y="332" width="64" height="360" rx="32"/>
    <rect x="592" y="412" width="64" height="200" rx="32"/>
  </g>
  <g fill="none" stroke="#4A54E8" stroke-width="24" stroke-linecap="round" stroke-linejoin="round">
    <path d="M184 556 C216 556 252 484 244 452 C238 428 212 432 208 468 C204 508 216 556 252 556 C284 556 320 484 312 452 C306 428 280 432 276 468 C272 508 284 556 324 556"/>
    <path d="M700 556 H788"/>
    <path d="M840 456 V568"/>
  </g>
</svg>
```

App icon (`app-icon.svg`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <rect x="100" y="100" width="824" height="824" rx="185" fill="#4A54E8"/>
  <g fill="#FFFFFF">
    <rect x="368" y="412" width="64" height="200" rx="32"/>
    <rect x="480" y="332" width="64" height="360" rx="32"/>
    <rect x="592" y="412" width="64" height="200" rx="32"/>
  </g>
  <g fill="none" stroke="#FFFFFF" stroke-width="24" stroke-linecap="round" stroke-linejoin="round">
    <path d="M184 556 C216 556 252 484 244 452 C238 428 212 432 208 468 C204 508 216 556 252 556 C284 556 320 484 312 452 C306 428 280 432 276 468 C272 508 284 556 324 556"/>
    <path d="M700 556 H788"/>
    <path d="M840 456 V568"/>
  </g>
</svg>
```

Small variant, light (`logo-small.svg`):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <g fill="#4A54E8">
    <rect x="256" y="384" width="128" height="256" rx="64"/>
    <rect x="448" y="256" width="128" height="512" rx="64"/>
    <rect x="640" y="384" width="128" height="256" rx="64"/>
  </g>
</svg>
```

## Checked (Eraser, rendered with resvg)
- **128 px and up, full glyph:** reads left to right as loops, bars, line, caret, on light, dark and the flat tile.
- **64 px, full glyph:** the loops smudge, so this size moved to the small variant.
- **64 / 32 / 16 px, small variant:** three separate bars, crisp on the tile and on transparent. At 16 px the round ends soften the bar corners by one pixel, but the three bars stay clearly apart.
- **Flat vs gradient tile:** no visible difference at 16–64 px.

## Assumptions (guesses, to check)
- The two cursive loops read as handwriting and not as a coil. Quick check: show the 512 px icon to 3 people and ask what it does.
- If the site needs a wide lockup, crop the viewBox to the mark bounds (x 172–852, y 332–692). Don't redraw.

APPROVED FOR BUILD
