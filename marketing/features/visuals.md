# Visuals — one close-up per kept feature

**Style:** macOS light mode on flat grey (#F2F2F4), SF Pro at system sizes. Colour only from the app: red bars, green checkmark. No device frame, cursor arrow or captions.
**Real parts only** (`App/RecordingHUD.swift`, `App/MenuBarController.swift`): pill = 112×36 pt frosted capsule, 7 red bars; hands-free adds a grey `lock.fill`; success = green `checkmark` in the menu bar. The pill hides when text lands — never both in one frame.

## Anywhere
- **Moment:** your sentence lands where you're already typing.
- **Frame (4:3):** (1) a one-line message field with its caret, (2) the pill with live bars just below it; after the beat, (3) the landed sentence: "Running five minutes late, start without me."
- **Motion:** one beat — the pill fades out, the whole sentence appears at the caret.
- **Not in it:** app logos, message list, keys, timer.

## Private
- **Moment:** the words landed with Wi-Fi off.
- **Frame (16:9):** (1) the app's green checkmark beside (2) macOS's own Wi-Fi-off icon, at the right end of the menu bar; (3) below, one landed line: "Ask the doctor about the knee on Thursday."
- **Motion:** none.
- **Not in it:** shields, padlocks, the pill, other menu-bar icons, the words "offline" or "private".

## Hands-free
- **Moment:** a long thought, no keys held, lands whole.
- **Frame (4:3):** (1) a plain note with its caret, (2) the locked pill just below it; after the beat, (3) a landed three-line paragraph.
- **Motion:** one beat — the pill fades out, the paragraph appears whole, never word by word.
- **Not in it:** keyboard or key glyphs, timer.

Cut from Jony's draft: blinking carets (a second motion), the "…" transcribing state (a second beat), "empty grey between" (it's just the background), duplicate Frame/Elements lines.

Approved by Eraser
