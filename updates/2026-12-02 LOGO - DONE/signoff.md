# Logo — sign-off (Columbo)

Checked the built files in `marketing/logo/` against the two jobs in `logo-jobs.md`.

**Job 1: found at a glance at 16–32 px.** Passes. `app-icon-16.png` and `app-icon-32.png` show three separate white bars on the flat blue tile. That's the same family as the menu-bar `waveform`, so it looks like it belongs.

**Job 2: "I speak, it types" in one second.** Passes at 128 px and up. You read it left to right: loops, bars, line, caret.

**Build.** `npm run export --prefix marketing/logo` rebuilds every PNG and `AppIcon.icns`, and the output is byte-identical to the committed files. The SVGs match the spec in `design.md`.

**Still open (assumption):** do the two loops read as handwriting rather than a coil? Show the 512 px icon to 3 people and ask what the app does.

**Next, as its own task:** put `AppIcon.icns` into the app bundle and the logo into the loop video's end card.

Signed off 2026-12-02.
