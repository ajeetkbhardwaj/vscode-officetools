# Preview Presentation — Controls & Shortcuts

Open the preview panel:
- Toolbar ▶ **Preview** button
- Editor title bar ▶ **Preview** icon
- Command Palette → **Preview Presentation**
- Shortcut: `⌘⌥P` (macOS) / `Ctrl+Alt+P` (Win/Linux)

The preview opens in a side panel (ViewColumn.Beside) and updates live as you edit.

---

## Toolbar

| Button | Action |
| --- | --- |
| **Export PDF** | One page per slide, merged |
| **Export HTML** | Standalone self-contained deck |
| **Notes** | Toggle speaker notes under each slide |

---

## Keyboard shortcuts (preview panel focused)

| Key | Action |
| --- | --- |
| `→` / `Space` / `PageDown` / `↓` | Next slide |
| `←` / `Backspace` / `PageUp` / `↑` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
| `O` / `G` | Toggle overview (grid of all slides) |
| `S` / `P` | Toggle speaker notes |
| `F` | Fullscreen |
| `B` | Blackout (blank screen) |
| `Esc` | Close overview / fullscreen / blackout |
| `Shift+Click` | Previous slide |

---

## Slide indicator

Bottom-centre shows `current / total` (e.g. `3 / 12`). Hover a slide in overview to see its number.

---

## Speaker notes

Notes appear **below each slide** when toggled. Sources:
- `::: notes ... :::` blocks
- `<!-- comment -->` lines
- `<!-- _transition: … -->` and `<!-- transition: … -->` (become notes)

---

## Live update

The preview re-renders automatically (~350ms debounce) when you save or type in the editor. Scroll position is preserved.

---

## Multi-deck workflow

Each Markdown file gets its own preview panel. Switch tabs in the editor — the corresponding preview panel updates.

---

Next: [`export.md`](./export.md)