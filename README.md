# Open Window Navigator

A better alt-tab for Firefox. Open Window Navigator gives you a side-panel grid of all your open Firefox windows — each labeled by the title of its first tab — so you can jump straight to the one you want with a click or a keyboard shortcut, instead of cycling through them.

## Features

- **Window grid** — every open window shown as a tile, labeled by its first tab's title.
- **One-click focus** — click a tile to bring that window to the front.
- **Keyboard shortcut** — `Alt+Shift+3` (`Cmd+Shift+3` on macOS) opens the navigator from anywhere.
- **Color-coded categories** — windows whose titles match configured keywords get a consistent color and sort order, so your recurring windows always land in the same place.
- **Auto-refresh** — the grid updates as you open and close windows.

## Install

Firefox only installs signed extensions, so grab the signed build from the
[**Releases**](../../releases) page:

1. Download the latest `.xpi` from Releases.
2. Open it in Firefox (drag it onto a Firefox window, or `File → Open File`).
3. Confirm the install prompt.

The keyboard shortcut `Alt+Shift+3` / `Cmd+Shift+3` opens the navigator. You can
also click the toolbar button.

## Customizing categories

The keyword categories and their colors are defined in the `specialWindows` array
near the top of [`popup.js`](popup.js). Edit that array to match your own window
naming — each entry is a `{ keyword, color, position }`: any window whose first-tab
title contains `keyword` is tinted `color` and sorted by `position`.

## Development

It's a plain [WebExtension](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)
(Manifest V2) — no build step.

**Temporary install (for hacking):**

1. `about:debugging` → **This Firefox** → **Load Temporary Add-on…**
2. Select `manifest.json` from a clone of this repo.

Temporary add-ons are cleared when Firefox restarts.

**Packaging:** zip the source files at the archive root:

```
zip -r open-window-navigator.zip manifest.json background.js popup.html popup.js settings.html settings.js icon.png
```

Then upload to [addons.mozilla.org](https://addons.mozilla.org/developers/) to get a signed `.xpi`.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension manifest (Manifest V2) |
| `background.js` | Opens/focuses the navigator window; listens for the keyboard command |
| `popup.html` / `popup.js` | The navigator grid UI and logic |
| `settings.html` / `settings.js` | Settings page (grid dimensions) |
| `icon.png` | Toolbar icon |

## License

[MIT](LICENSE)
