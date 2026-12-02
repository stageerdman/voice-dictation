# Review v1: loop.mov ("Just say it.")

**Reviewer:** Steve · **Date:** 2026-12-02 · **Verdict:** Approved. Ships as is.

**File:** `marketing/loop-video/loop.mov` (on main: `/Users/stage/dev/voice-dictation/marketing/loop-video/loop.mov`)

## Specs (ffprobe on the shipped file)
H.264 High, 1920×1080, 60 fps, 1,680 frames, 28.000 s, 4.9 MB, silent.

## Against the storyboard
I pulled frames from the .mov itself (`node tools/check.js`) and looked at 22 of them, covering every beat:
0, 120, 200, 280, 296, 340, 420, 470, 560, 640, 860, 1010, 1100, 1130, 1180, 1210, 1290, 1330, 1480, 1640, 1665, 1679.

| Beat | Result |
|---|---|
| S0 rest / poster | Chat window, empty field, caret on, white waveform glyph. ✔ |
| S1 Hold. Talk. Let go. | ⌘⌃ keycaps, HUD with 7 red bars, glyph red. Then the ellipsis, then the sentence lands in one frame with a green check, and it sends as a blue bubble. Supers build word by word without moving. ✔ |
| S2 Anywhere you type. | Hard cuts on the beat: Mail → code editor → Notes, each with the text landing whole. ✔ |
| S3 Hands-free | ⌥⌘V keycaps, HUD with the lock glyph, empty body while it listens, the whole paragraph lands at once. ✔ |
| S4 Private | Push to the menu bar, Wi-Fi turns to wifi.slash, "Works on a plane, too." lands, then the sub-line "Your voice never leaves it." ✔ |
| S5 End card | Icon, Voice Dictator / Just say it. / Free for Mac. Calm, centred. ✔ |
| S6 Seam | The logo's bars collapse into a caret that glides into the chat field. Frame 1679 flows into frame 0. Shutter's render check: virtual frame 1680 is pixel-identical to frame 0. ✔ |

Copy: every super and every inserted line matches the copy deck letter for letter. No typos.

## Accepted deviations (all improvements)
- The caret stays solid through the seam instead of blinking off at 27.5 s, so it doesn't flicker at the join.
- During the S4 push-in the window edge and HUD are briefly cropped. This lasts under 0.5 s, inside a camera move, and reads as intentional.
