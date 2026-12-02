# Storyboard — "Just say it." (28.0 s seamless loop)

**For:** Shutter (build + assemble) · **Owner:** Steve · **Roadmap:** `update v1.md`

## The one thing to remember
> **Hold a key, talk, and your words are typed wherever your cursor is.**

Headline: **Just say it.** Three beats, nothing else: **Anywhere** ·
**Hands-free** · **Private**. "Free" lands once, on the end card.

## Ground rules
- **Muted-first.** It will autoplay without sound. Every beat must read with
  the sound off: the moving red bars say "listening", the text landing says
  "done". Supers name the beat; they never explain it.
- **Show, don't fake.** Text appears **all at once, in one frame**, exactly the
  way the app pastes it. No typewriter effect, ever — instant insertion *is*
  the product.
- **The HUD is the hero.** It's tiny (112×36 pt). Push the camera in so a
  viewer can see the bars move; never redraw it bigger or "nicer" than it is.
- **No feature tour.** Settings, model picker, history, AI cleanup, log: cut.
- **Calm.** Few words, lots of space, one motion at a time.

## Format
| | |
|---|---|
| Master | 1920×1080, 60 fps, 28.000 s = **1680 frames** |
| Tempo grid | 120 BPM → 1 beat = 0.5 s = 30 frames; 28 s = 56 beats = 14 bars. All cuts land on a beat. |
| Look | macOS dark mode. Desktop: deep indigo gradient echoing the icon (#1A1C3D → #0B0B14). App windows at ~78 % of frame, centred, real macOS chrome and shadow. |
| Type | SF Pro Display. Supers 56 px Semibold, white, tracking -0.5, top-centre, 120 px from the top. Sub-lines 28 px Regular, white 60 %. One super on screen at a time. |
| Keycaps | Frosted dark keycaps (72 px, SF Pro Rounded glyphs ⌘ ⌃ ⌥ V), bottom-left, 80 px margins. Press = 4 px down + 10 % brighter. |
| Motion | Ease-out 150–250 ms for everything that enters; ease-in 150 ms for exits. Camera pushes max 1.0 → 1.18, never faster than 0.8 s. |
| Audio (optional) | Soft, minimal electronic bed at 120 BPM, cut to loop at bar 14. Real voice for the spoken lines, mixed under the music. The video must not depend on it. |

## Product visual spec (match the real app exactly)
From `Sources/VoiceDictation/App/RecordingHUD.swift`, `MenuBarController.swift`,
`scripts/make-icon.swift`.

- **Recording HUD:** borderless capsule **112×36 pt**, `.ultraThinMaterial`,
  0.5 pt white 8 % hairline, soft shadow. Sits **bottom-centre, 96 pt above the
  screen's bottom edge**. Never takes focus.
  - Listening: **7 red capsule bars**, 3 pt wide, 3 pt apart, max 20 pt tall,
    centre bars tallest, heights follow mic level (8 % floor so it's always
    alive), 80 ms ease-out.
  - Hands-free (locked): a **`lock.fill`** glyph, 10 pt semibold, secondary
    grey, 6 pt left of the bars.
  - Transcribing: the bars swap for an **`ellipsis`** (16 pt medium, secondary)
    with an iterative variable-colour shimmer.
  - It vanishes the instant the text is inserted.
- **Menu-bar glyph:** SF Symbol `waveform`, 16 pt medium, template white when
  idle → **red** while listening → dim grey while transcribing → **green
  `checkmark`** for ~0.6 s on success → back to white `waveform`.
- **Shortcuts:** push-to-talk **hold ⌘⌃** (Control + Command). Hands-free
  **tap ⌥⌘V** to start, tap again to stop and insert.
- **App icon:** macOS squircle, diagonal indigo gradient **#5B7CFF → #2E2CB8**,
  white **5-bar waveform** with a soft shadow. Name: **Voice Dictator**.

## Shot list

Times are `seconds (frames @60)`. Every scene keeps the menu bar visible at the
top of the frame so the glyph's state changes can be seen.

### S0 — Rest · 0.0–1.5 s (0–90)
- A chat window (generic, Messages-style), one incoming bubble at the top:
  *"Where are you? 👀"*. The compose field is empty; the **caret blinks**
  (1.0 s cycle: on 0.5 / off 0.5, **on at frame 0**).
- Menu bar: white `waveform` glyph, top right.
- Nothing moves except the caret. This is the loop's resting frame and the
  **poster frame**.

### S1 — Hold. Talk. Let go. · 1.5–6.5 s (90–390)
The core move, shown once, slowly, with the camera close.
| t | On screen |
|---|---|
| 1.5 | Keycaps **⌘ ⌃** fade in pressed. Super word **"Hold."** fades in. Camera starts a slow push (1.0 → 1.15) toward the lower half of the window. |
| 1.6 | HUD rises in at bottom-centre (12 px travel, 150 ms). Menu-bar glyph turns **red**. |
| 1.9–4.5 | Bars dance to the voice: *"Running ten minutes late — start without me."* Super adds **"Talk."** (now reads "Hold. Talk."). |
| 4.5 | Keycaps release and fade. Super adds **"Let go."** HUD bars → **ellipsis** shimmer. Glyph dims. |
| 4.8 | **The full sentence appears in the compose field in one frame.** HUD gone. Glyph → **green checkmark**. |
| 5.4 | Glyph back to white. A soft Return: the message sends as an outgoing bubble. |
| 6.0 | Super fades out. Camera eases back to 1.0. |

### S2 — Anywhere you type. · 6.5–11.5 s (390–690)
Three hard cuts on the beat, rhythm faster than S1. Each shot opens **already
listening** (HUD up, bars moving, glyph red, keycaps ⌘⌃ held) so only the
payoff shows. Super **"Anywhere you type."** holds across all three.
| t | Shot | Text that lands |
|---|---|---|
| 6.5–8.0 | Mail reply, caret in the body | *Sounds great — let's lock in Thursday at 3.* |
| 8.0–9.5 | Code editor, caret on an empty line | `// Retry once, then show the error to the user.` |
| 9.5–11.5 | Notes, new note, caret in the title | *Ideas for the offsite* |
In each: release at shot start + 0.7 s → ellipsis 0.2 s → text lands, check
flashes green. The Notes shot holds an extra beat so S3 continues in the same
window with no cut.

### S3 — Hands-free. · 11.5–18.5 s (690–1110)
Same Notes window, caret now in the body.
| t | On screen |
|---|---|
| 11.5 | Keycaps **⌥ ⌘ V** tap once (down 150 ms, up). Super: **"Tap ⌥⌘V. Talk as long as you like."** |
| 11.7 | HUD rises **with the `lock.fill` glyph**; glyph red. Keycaps fade out — nothing is being held. Camera slow push to 1.12 on the HUD. |
| 11.9–16.8 | Bars run for ~5 s of relaxed speech: *"Start with the customer, not the roadmap. Three sessions, one decision each. No slides before lunch — and everyone leaves with one thing they'll do on Monday."* The note body stays empty the whole time (it's listening, not typing). |
| 16.8 | Keycaps **⌥ ⌘ V** tap again. Ellipsis 0.3 s. |
| 17.2 | **The whole paragraph lands at once** (3–4 lines). Green check. Camera eases back. |
| 18.0 | Super fades out. |

### S4 — Private. · 18.5–23.5 s (1110–1410)
Same Notes window; a new line below the paragraph.
| t | On screen |
|---|---|
| 18.5 | Camera drifts up to the menu bar (push 1.18). The **Wi-Fi icon** switches to `wifi.slash`. |
| 19.3 | Super: **"Runs on your Mac. Even offline."** |
| 19.6 | Camera eases back. Keycaps ⌘⌃ pressed; HUD up; glyph red. Spoken: *"Works on a plane, too."* |
| 21.2 | Release → ellipsis → **the line lands**. Green check. |
| 21.8 | Sub-line under the super: *"Your voice never leaves it."* |
| 23.3 | Everything fades toward the end card. |

### S5 — End card · 23.5–26.8 s (1410–1608)
- Desktop gradient only. Centred: app icon (180 px), below it **Voice
  Dictator** (64 px Semibold), then **Just say it.** (36 px Regular, white
  70 %), then **Free for Mac** (24 px, white 50 %), 24 px gaps.
- Icon scales in 0.94 → 1.0 with the fade (250 ms); text follows 120 ms later,
  line by line. Then hold still. Let it breathe.

### S6 — The seam · 26.8–28.0 s (1608–1680)
The surprise: the logo turns back into the product.
| t | On screen |
|---|---|
| 26.8 | The words fade out (200 ms). The icon's squircle dissolves, leaving its **5 white bars**. |
| 27.1 | The 5 bars **converge into one thin vertical line** — caret width and height — and glide to the exact caret position of the S0 compose field. |
| 27.3 | The S0 chat window (incoming bubble, empty field, white menu-bar glyph) fades in behind it. |
| 27.5 | The line *is* the caret now: it blinks off at 27.5 and on at **28.0 = frame 0**. |
- **Seam convention: the (virtual) frame 1680 ≡ frame 0.** Frame 1679 is the
  last step *before* frame 0, never a duplicate of it — a duplicated frame
  shows as a 1/60 s hitch every loop. Check by rendering frame 1680 and diffing
  it against frame 0 (same window, caret position and blink state, glyph, no
  super).
- The S1 outgoing bubble must **not** be in the frame — S0 is the fresh state.

## Copy deck (every word in the video)
Supers: **Hold. Talk. Let go.** · **Anywhere you type.** · **Tap ⌥⌘V. Talk as
long as you like.** · **Runs on your Mac. Even offline.** / *Your voice never
leaves it.* · End card: **Voice Dictator** / **Just say it.** / **Free for
Mac**.

Inserted text (must be letter-perfect, with real punctuation — the app's own
output style):
1. Running ten minutes late — start without me.
2. Sounds great — let's lock in Thursday at 3.
3. `// Retry once, then show the error to the user.`
4. Ideas for the offsite
5. Start with the customer, not the roadmap. Three sessions, one decision each.
   No slides before lunch — and everyone leaves with one thing they'll do on
   Monday.
6. Works on a plane, too.

## Done means
- 28.000 s, 1680 frames, 1920×1080, 60 fps; loops 10× in a browser with no
  visible seam or hitch (virtual frame 1680 ≡ frame 0; no duplicated frame).
- Every super stays fully readable for at least 1.5 s.
- The HUD has **7** bars; only the logo has 5. Keep one fixed backdrop behind
  the HUD in each pushed-in shot (its material blurs what's behind it).
- Reads completely with the sound off.
- HUD, glyph states, shortcuts and icon match the spec above exactly.
- Zero typos; text is crisp at 100 % (no blurry upscaled screenshots).
- Deliverables per `update v1.md` Phase 5.
