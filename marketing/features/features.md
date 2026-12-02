# Core features — the showcase under the hero

**Status:** DRAFT for Phase 4 (erase) · 2026-12-02 · Steve · feature `f-3-5-core-features-showcase`
**Roadmap:** [`updates/2026-12-02 CORE FEATURES - OPEN/update v1.md`](../../updates/2026-12-02%20CORE%20FEATURES%20-%20OPEN/update%20v1.md)
**Facts:** every claim points to a row in [`truth-sheet.md`](truth-sheet.md) (T1–T12).

Main line above this section (approved, don't touch):
> **Just say it. Your Mac types it.**
> In any app, right where your cursor is. Free and private.

The four features below are four angles of that one line. Read them in order: **where** it types, **how long**
you can talk, **where your voice goes**, and **what happens if something goes wrong**. The order is the story.

---

## 1 · Anywhere

### If you can type there, you can say it.

Hold ⌘⌃, talk, let go. Your words appear right at your cursor, in Mail, Slack, a code editor or a note,
and your clipboard is left just as it was.

**Why it wows:** no app to switch to, no box to paste from. The text box you're already in *is* the microphone.
**Proof:** T1, T2, T3.

**The one picture — "Three apps, one gesture."**
Three slim window slices stacked on the dark indigo desktop: a Mail reply, a code editor line, a Notes title.
Each has its sentence *just landed*, caret blinking at the end of it (the loop video's lines:
"Sounds great — let's lock in Thursday at 3." · `// Retry once, then show the error to the user.` ·
"Ideas for the offsite"). Below the stack, one pair of frosted keycaps **⌘ ⌃**. Nothing else.
The viewer sees one gesture and three places it worked.

---

## 2 · Hands-free

### Tap once. Talk as long as you like.

Tap ⌥⌘V and let go of the keyboard. Think out loud, walk around the room, then tap again and the whole
paragraph lands at once.

**Why it wows:** it turns a shortcut into a conversation. Long thoughts, no hand cramp, no waiting for each word.
**Proof:** T4.

**The one picture — "Hands off."**
A Notes window with a full four-line paragraph just landed (the loop video's "Start with the customer, not the
roadmap…"). At bottom-centre, the real recording HUD at true size, pushed in so it reads: **lock glyph + 7 red
bars**. No keycaps on screen. The empty space where the keys would be is the point.

---

## 3 · Private

### Runs on your Mac. Even offline.

By default, your speech becomes text on your Mac itself, so it works on a plane with Wi-Fi off. The recording
is deleted after every take. Only the words are kept.

**Why it wows:** turn off the Wi-Fi and it still works. That one moment says "private" better than any promise.
**Proof:** T5, T6, T7.
**Must stay true:** this is the default (on-device) mode. The optional cloud speech mode (Groq) and the Claude
cleanup send data out. They are off unless the user turns them on. If the page ever needs a footnote, use:
*"Optional cloud modes, off by default, send your words to the provider you choose."*
Never write "never leaves your Mac" without "by default" next to it. Offline works after the one-time
download of the speech model (T6), so don't say "out of the box".

**The one picture — "Wi-Fi off. Still typing."**
A close crop of the menu bar's right side: the **Wi-Fi icon struck through** (`wifi.slash`) next to the app's
green **checkmark** glyph. Just below, in a note, the line that just landed: *"Works on a plane, too."*
Two icons and one sentence tell the whole story.

---

## 4 · History — the quiet closer

### Never lose a word.

Every take is saved as text in History, even if it couldn't be pasted. Search it, copy it, or put it back with
one click.

**Why it wows:** the worst thing about talking to a computer is saying something good and losing it. Here that
can't happen.
**Proof:** T7, T8, T9.

**The one picture — "Saved anyway."**
The History window, cropped to three rows under a *Today* header. The middle row carries the small
**"Not inserted"** badge, with the pointer resting on its **Re-insert** button. The other two rows are normal.
The badge is the story: even the miss is safe.

---

## Voice check
- Same rhythm as the main line: short sentences, full stops, no exclamation marks.
- No "AI", "model", "transcription", "dictation", "Parakeet", "Whisper".
- Shortcuts are shown as the defaults (⌘⌃, ⌥⌘V). Both can be changed in Settings. The page doesn't need to say so.
- The product name doesn't appear (Voice Dictation vs Voice Dictator is still open).

## Cut (and why)
- **AI cleanup ("say it messy, get it clean").** The best wow on paper, but it's off by default, adds 2–8 seconds,
  needs the network in Claude mode, and hasn't been tested on real speech yet. Promoting it would break job 2.
  Bring it back once it's fast and proven.
- **Choose your model / cloud speed.** A setting, not a benefit. It also muddies "private".
- **Custom shortcuts, launch at login, the Log.** Real and useful, but they don't make the main line more exciting.
- **"Fast" as a feature of its own.** It's in every picture (text lands in one frame). Without a measured number
  it isn't a claim we can make on its own.

## Open for the next phases
- Phase 4 (Eraser): one-liners are already short. Check the descriptions, especially #3's middle sentence.
- Phase 5 (pictures): build all four in the loop video's look, reuse its assets (`marketing/loop-video/assets/`:
  `wifi_slash.png`, `checkmark.png`, `lock_fill.png`, `waveform.png`). Real HUD size, no typewriter effect.
- The hero sub-line says "Free and private." It's true by default (T6, T12). Feature #3 carries the condition, so
  the hero doesn't need a footnote.
