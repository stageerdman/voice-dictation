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

---

## Spec

All coordinates are on a **1024 × 1024 viewBox**, origin top-left. Centre is (512, 512).
The mark's visible bounds (stroke edges included) are x 172–852, y 332–692. It's centred horizontally and sits inside the icon's 824 content square with 72 px of padding left and right.

### Shapes (full logo)

| # | Part | Element | Geometry | Paint |
|---|------|---------|----------|-------|
| 1 | Spoken (cursive) | `path` | `M184 556 C216 556 252 484 244 452 C238 428 212 432 208 468 C204 508 216 556 252 556 C284 556 320 484 312 452 C306 428 280 432 276 468 C272 508 284 556 324 556` | stroke, width **24**, `stroke-linecap="round"`, `stroke-linejoin="round"`, no fill |
| 2 | Voice bar, left | `rect` | x 368, y 412, w 64, h 200, rx 32 | fill |
| 3 | Voice bar, centre | `rect` | x 480, y 332, w 64, h 360, rx 32 | fill |
| 4 | Voice bar, right | `rect` | x 592, y 412, w 64, h 200, rx 32 | fill |
| 5 | Typed line | `path` | `M700 556 H788` | stroke, width **24**, round caps |
| 6 | Caret | `path` | `M840 456 V568` | stroke, width **24**, round caps |

Notes:
- The bars are 64 wide with a 48 gap, centres at x 400 / 512 / 624, all centred on y 512. Heights are 200 / 360 / 200.
- Shared baseline: y 556 (end of the cursive and the typed line). The cursive loop tops sit near y 440. The caret runs from y 444 to 580 (caps included).
- The gaps between the groups are equal: cursive edge 336 → bar 368 (32), and bar 656 → typed-line edge 688 (32).
- All six shapes use one colour (below). No gradients on the mark, no shadow, no opacity.

### Colours

| Use | Mark | Background |
|-----|------|------------|
| **Light** (`logo-light.svg`, on white or light pages) | `#4A54E8` (5.6 : 1 on white) | transparent |
| **Dark** (`logo-dark.svg`, on `#0B0B14` / `#1A1C3D`, e.g. the loop video) | `#FFFFFF` | transparent |
| **App icon** | `#FFFFFF` | gradient (below) |

`logo.svg` (master) = the light version.

Never use the state colours in the logo (`#FF453A` recording, `#30D158` done).

### Small variant (16–32 px) — `logo-small.svg`

The cursive, the typed line and the caret are dropped. Only the voice bars stay, made heavier and placed on the pixel grid (64 units = 1 px at 16 px, 32 units = 1 px at 32 px, so every edge lands on a whole pixel at both sizes).

| Part | Geometry |
|------|----------|
| Bar, left | `rect` x 256, y 384, w 128, h 256, rx 64 |
| Bar, centre | `rect` x 448, y 256, w 128, h 512, rx 64 |
| Bar, right | `rect` x 640, y 384, w 128, h 256, rx 64 |

At 16 px each bar is 2 px wide with 1 px gaps, and the heights are 4 / 8 / 4 px. The colours follow the same light, dark and app-icon table. The app icon at 16 and 32 px uses these bars inside the same squircle and gradient.

### macOS app icon — `app-icon.svg`

- **Canvas:** 1024 × 1024, transparent outside the shape.
- **Shape:** Big Sur-style rounded square. `rect` x 100, y 100, w 824, h 824, **rx 185** (824 px content, 100 px margin on every side). This is the same squircle as `scripts/make-icon.swift` and the loop-video end card.
- **Background:** linear gradient from top-left to bottom-right (`x1=0 y1=0 x2=1 y2=1` on the shape's bounding box):
  - 0 % `#5B7CFF`
  - 55 % `#4A54E8`
  - 100 % `#2E2CB8`
- **Glyph:** the full logo shapes 1–6 above, in `#FFFFFF`, at the same coordinates (they're already laid out for the 824 box). No shadow, no inner glow, no border.
- **Sizes:** 1024 / 512 / 256 / 128 / 64 use the full glyph. 32 / 16 use the small-variant bars on the same squircle and gradient.
- **One icon** for light and dark system appearance. A dark or tinted icon is out of scope for now.

### Reference SVG (full logo, light)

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

## Checked
- I rendered `dir-a.svg` at 512, 32 and 16 px. At 512 it reads left to right as intended. At 32 px the full glyph muddies (expected), which is why 32 and 16 use the small variant. The small variant is crisp at both 16 and 32 px: three distinct bars.

## Assumptions (guesses, to check)
- The two cursive loops read as "handwriting / speech" and not as a coil. Quick check: show the 512 px icon to 3 people and ask what it does.
- A 1024 square viewBox is fine for the website logo too. If the site needs a wide lockup, crop the viewBox to the mark bounds (x 172–852, y 332–692) and don't redraw anything.
