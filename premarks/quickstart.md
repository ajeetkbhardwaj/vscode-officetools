# Quickstart

## 1. Create a deck

Command Palette → **New Presentation from Template** (`office.markdown.newPresentation`),
or press nothing and just write the file yourself.

A new file is written next to your workspace root and opened in the OfficeTools
Markdown editor.

## 2. The minimum valid deck

```markdown
---
marp: true
---

# Slide one

---

# Slide two
```

- `marp: true` marks the file as a presentation.
- A line containing only `---` starts a new slide.
- Everything else is normal Markdown.

> `presentation: true` and `deck: true` are accepted aliases for `marp: true`.
> If you skip front matter entirely, the deck is still detected when you use
> `<!-- _class: … -->`, a `:::` container, or an `{{agenda}}` placeholder.

## 3. Pick a theme

```yaml
---
marp: true
theme: nordic        # or: dark, academic, blueprint, terminal …
paginate: true
header: 'Platform Review'
footer: 'alex@example.com · Q4'
---
```

Full list and aliases in [`themes.md`](./themes.md).

## 4. Preview the presentation

| Action | How |
| --- | --- |
| Toolbar ▶ Preview button | Right-hand side of the editor toolbar |
| Shortcut | `⌘⌥P` (macOS) · `Ctrl+Alt+P` (Windows/Linux) |
| Context menu | Right-click in the editor → **Preview Presentation** |
| Command Palette | **Preview Presentation** |
| Editor title bar | Preview icon (only while a Markdown editor is focused) |

The preview opens as a side panel showing all slides, with live updates as you edit.

## 5. Export

Preview panel ▶ **Export PDF** / **Export HTML**, or Command Palette →
**Export Presentation (PDF / HTML)**.

Details in [`export.md`](./export.md).

---

## Anatomy of a well-formed deck

```markdown
---
marp: true
theme: keynote
paginate: true
title: Spatial Canvas 2.0
author: Alex Rivera
---

<!-- _class: lead animate-in -->
<!-- Use HTML comments above the first heading for slide-level styling -->

<span class="eyebrow">Product Launch</span>

# Spatial Canvas 2.0

One-line promise goes here.

::: notes
Hold 3 seconds before advancing.
:::

---

<!-- _class: section -->

## Why now

- Point one
- Point two ^            ← trailing ^ makes this line a click-to-reveal fragment
```

### Rules of thumb

1. **One idea per slide.** Use `---` liberally; the PDF is one page per slide.
2. **Use `_class` on the first line of each slide** so layouts are predictable.
3. **Keep headings unique** — `{{agenda}}` builds itself from them.
4. **Notes belong in `::: notes`** blocks or `<!-- … -->` comments.
5. **`---` inside fenced code is safe.** The splitter is fence-aware (` ``` ` and
   `~~~`), so a horizontal rule written inside a code block stays in the block and
   does not create a new slide.

---

Next: [`syntax.md`](./syntax.md).
