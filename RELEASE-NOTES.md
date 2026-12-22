## What changed

- **Fixed: Check for updates works while Internet is off.** Internet (Settings → AI/Internet) starts off, and while it was off the update check was refused too, though the app says update checks still work.
- **Fixed: on Linux, Update installs the new version.** The downloaded AppImage was taken for an incomplete file and thrown away, so nothing was installed.
- **Big text:** text size is the window's real zoom now, so a narrow-window layout is picked for 150%/200% text as for a smaller window; the update line in the top row stays inside a narrow window; the "needs a tool" pop-up keeps its buttons in view (the box scrolls).
- **Phone and tablet:** on a small phone at big text file names get their own line, the Fine-tune names sit over their controls and **All to** wraps; on a wide tablet the options sit beside the list.
- **Clean-up:** the app's files no longer carry the private build's own look-check tool, nor two code notes that named another app of the author's.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections, and every setting stays off.
