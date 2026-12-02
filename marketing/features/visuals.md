# Visuals — one close-up per kept feature

**Shared style:** real macOS light mode, wallpaper replaced by flat light grey (#F2F2F4); SF Pro at system sizes only; the only colours are the app's own: system red bars, system green checkmark. Everything else grey. No device frame, no cursor arrow, no captions inside the picture.
**Real parts only** (`App/RecordingHUD.swift`, `App/MenuBarController.swift`): pill = 112×36 pt frosted capsule, 7 red bars, bottom-centre of the screen; hands-free adds a grey `lock.fill`; success = green `checkmark` in the menu bar. The pill hides when text lands — never both in one frame.

## Anywhere
- **The moment:** you talk into the chat box you're already in, and the sentence lands at your caret.
- **Frame:** 4:3 close-up of the bottom of a chat window: the message field, the pill just below it.
- **Elements:** (1) one-line message field with a blinking caret, (2) the pill with live red bars, (3) the landed sentence: "Running five minutes late, start without me."
- **Motion:** one beat: the pill fades out and the whole sentence appears at the caret at once.
- **Left out on purpose:** app logos and brand chrome (generic chat field), message list, the keys, the "…" transcribing state, any timer.

## Private
- **The moment:** the words have landed with Wi-Fi off — the Mac did it alone.
- **Frame:** 16:9 close-up: the right end of the menu bar on top, one note line below it, empty grey between.
- **Elements:** (1) the app's green checkmark, (2) macOS's own Wi-Fi-off icon right beside it, (3) the landed line: "Ask the doctor about the knee on Thursday."
- **Motion:** still.
- **Left out on purpose:** shields, padlocks, clouds with a slash (the app shows none), the pill, clock and other menu-bar icons, the words "offline" or "private" in the frame.

## Hands-free
- **The moment:** you talk through a long thought with no keys held, and the whole paragraph lands at once.
- **Frame:** 4:3 close-up of the lower half of a plain note, the pill just below it.
- **Elements:** (1) the note with a blinking caret, (2) the locked pill: grey lock + red bars, (3) a landed paragraph of three to four lines.
- **Motion:** one beat: the pill fades out and the paragraph appears whole — never word by word.
- **Left out on purpose:** the keyboard and any key glyphs (no keys is the point), a recording timer, a typewriter effect, the "…" transcribing state.
