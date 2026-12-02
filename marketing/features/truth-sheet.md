# Truth sheet — what the app really does

Every claim in [`features.md`](features.md) must point to a row here.
Checked against the code on 2026-12-02. "Default" = a fresh install, no settings changed.

| # | Fact | True when | Proof |
|---|---|---|---|
| T1 | Text is inserted at the cursor in the app you're using (paste at the caret). | Always (needs the Accessibility permission). | `Sources/VoiceDictation/Insertion/TextInserter.swift` |
| T2 | Your clipboard is put back as it was after the paste. | Always. | `TextInserter.swift` (snapshot → paste → restore) |
| T3 | Push-to-talk: hold ⌘⌃, speak, let go. | Default shortcut; can be changed in Settings. | `Hotkey/HotkeyMonitor.swift`, `Settings/Settings.swift` |
| T4 | Hands-free: tap ⌥⌘V to start, tap again to stop and insert. No keys held. | Default shortcut; can be changed in Settings. | `Pipeline/DictationController.swift` (locked mode), `App/RecordingHUD.swift` (lock glyph) |
| T5 | Speech is turned into text on the Mac itself (Parakeet, Apple Silicon). | Default model. Not when the user picks Groq Cloud. | `Settings/Settings.swift` (`.parakeet` default), `sidecar/transcribe_server.py` |
| T6 | Works with no internet. | Default model, after its one-time download. Not with Groq Cloud or Claude CLI cleanup. | same as T5 |
| T7 | The audio recording is deleted after every take, success or not. Only text is kept. | Always. | `DictationController.swift` → `defer { deleteAudio(...) }` |
| T8 | Every take is saved to History — even when the paste fails. Copy or re-insert later. | Always. | `DictationController.swift` (`history.add` before the error path), `History/HistoryStore.swift` |
| T9 | History is searchable and grouped by day. | Always. | INIT `update v1.md` Phase 3 |
| T10 | Optional cloud speech (Groq). Sends the audio to Groq. | Only with a Groq key and the user picks it. | `Transcription/GroqTranscriber.swift` |
| T11 | Optional AI cleanup (Claude CLI = sends text to Anthropic; or local LLM). Adds ~2–8 s. | Off by default. | `Settings/Settings.swift` (`CleanupMode.none` default), INIT `wiki.md` |
| T12 | Free, no account. | Always for the app. Groq needs the user's own key. | INIT `update v1.md` scope |

## Words we may NOT use
- **"Private" / "never leaves your Mac"** without the condition — false in Groq mode (T10) and with Claude cleanup (T11).
- **"Instant" as a number** ("in 0.2 s") — never measured end to end. "The moment you let go" describes what the
  user sees and is fine; a figure is not.
- **"Fixes your grammar / removes ums"** — that's cleanup (T11): off by default, slow, not yet tested on real speech.
- **"Any language"** — English-first today.
- **"Every app"** — paste can fail in a few places (secure fields, some games). Use "any app you type in" / "anywhere you type", and T8 covers the miss.
