# User jobs — which features earn a place in the showcase

**By:** Columbo (Minimalist UX Pro) · 2026-12-02 · inputs: [`features.md`](features.md), [`truth-sheet.md`](truth-sheet.md)
**Who reads this:** Jony (pictures) and Eraser (copy) get only *Kept* and *Picture moment*.

## Summary

The visitor has just read "Just say it. Your Mac types it." and has three doubts before they download:
**"Will it work where I type?"**, **"Where does my voice go?"** and **"Do I have to hold keys the whole time?"**
Three features answer those, in that order: **Anywhere, Private, Hands-free**. **History** is cut from the
showcase: it's true and useful, but a visitor rarely thinks about it before installing, and a fourth card
weakens the three that matter. Each kept feature gets one picture moment with one activity.

Assumption (marked): "frequency" = how often the visitor will live this job once they use the app;
"likelihood" = how likely the doubt is on the visitor's mind while reading the page. When unsure, I scored lower.

## Behavior table

| Feature | Main job the visitor "hires" it for | Likelihood | Why | Frequency | Why | Doubt it answers |
|---|---|---|---|---|---|---|
| **Anywhere** | Talk straight into the text box I'm already in, without copy-paste. | 9 | Every dictation tool so far made people paste from a separate window; this is the first thing they check. | 10 | It happens on every single take. | "Will it work in Slack / Mail / my editor, or only in its own box?" |
| **Private** | Talk freely, even about work or personal things, without my voice going to a server. | 8 | Voice feels more personal than text; "where does the audio go?" is a top worry with any voice tool. | 6 | Felt at install and in sensitive moments, not on every take (lowered: the benefit is invisible when it works). | "Is my voice uploaded somewhere? Do I need internet?" |
| **Hands-free** | Say a long thought (an email, a plan) without holding keys down. | 6 | Most visitors picture short bursts first; long talks come after they trust it. | 5 | A few times a day for heavy users; short push-to-talk is the daily norm. | "Do I have to keep two keys pressed while I think?" |
| **History** | Get back words that didn't land, or find something I said earlier. | 4 | Before install, few visitors imagine the paste failing; the worry appears later. | 3 | Paste failures are rare (T8); searching old takes is occasional. | "What if it doesn't paste? Do I lose what I said?" |

Sorted by combined score: Anywhere 19 · Private 14 · Hands-free 11 · History 7.

## Kept (in page order)

1. **Anywhere** — the main line's promise made visible: words land at your cursor in the app you're in. → **T1, T2, T3**
2. **Private** — answers the biggest fear about any voice tool, and backs the hero's "private", with "by default". → **T5, T6, T7**
3. **Hands-free** — the one thing that makes long thoughts easy; it shows this isn't only for short bursts. → **T4**

No renames, no merges. The names already say the job in one word.

## Cut (and why)

- **History** (T8, T9) — lowest on both scores. It answers a doubt visitors don't have yet. A fourth card
  dilutes three strong answers. Its safety fact (T8) stays the answer to the "every app" risk below if anyone asks.
  *For later:* a one-line footnote or FAQ — "Every take is saved, even if it couldn't be pasted."
- Already cut by Steve and still cut: AI cleanup (T11), model choice (T10), custom shortcuts, "fast" on its own.

## Picture moment per kept feature

At most two beats each. Nothing else in the frame. The pill disappears as the text lands (`RecordingHUD` hides on insert), so they never appear together.

- **Anywhere**: red-bar pill over one Slack message field, then the pill is gone and the sentence sits at the caret.
- **Private**: the sentence has landed. In the menu bar, the app's green checkmark sits next to macOS's own Wi-Fi-off icon.
- **Hands-free**: the locked pill (lock glyph + red bars) over a note, no keys pressed, then the whole paragraph lands at once.

## Watch out (claims that could break trust)

- **"Private" without "by default"** — false with Groq (T10) or Claude cleanup (T11). Always pair them.
- **"Never leaves your Mac"** — same rule; only with "by default".
- **"Works offline out of the box"** — false: it needs the one-time model download first (T6).
- **"Every app" / "any app"** — paste can fail in secure fields and some games. Use "anywhere you type" (T1).
  Since History is cut, the page has no visible safety net; keep the Anywhere wording modest.
- **Speed numbers** ("in 0.2 s", "instant") — never measured (truth sheet). Pictures show text landing, no timer.
- **Hands-free picture** — the paragraph must land *at once* when you stop, not word by word (T4); no typewriter effect.
- **Private picture** — the checkmark must be the app's real glyph, not a generic "secure" shield or lock.
  The Wi-Fi-off icon is the Mac's own, not the app's. Never draw it inside the pill.
- **Pill and landed text in one frame**: the app never shows both at once. Don't fake it.

## Open questions

- Is History worth a line under the three cards (not a card)? Columbo's call after Eraser's pass.
- Do real visitors care more about offline (plane) or about "not uploaded"? Untested; I assumed "not uploaded".
