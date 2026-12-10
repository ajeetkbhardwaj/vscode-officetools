# Premark — Markdown Presentation Writing Guide

OfficeTools turns a normal `.md` file into a full presentation. This folder is the
complete skill reference: every syntax rule, layout, class, theme, animation, export
path and command available in the extension.

- **Render engine:** [`@marp-team/marp-core`](https://marp.app/) (SVG slides, scoped CSS)
- **Editor:** Vditor (WYSIWYG / IR) — presentations are ordinary Markdown, so they diff
  and review cleanly in Git.
- **Availability:** desktop only (`officetools.markdownEditor`), not on web.

---

## Read in this order

| # | File | What it covers |
| --- | --- | --- |
| 1 | [`quickstart.md`](./quickstart.md) | First deck in 60 seconds |
| 2 | [`syntax.md`](./syntax.md) | Front matter, slide splitting, directives, speaker notes |
| 3 | [`layouts.md`](./layouts.md) | `:::` sugar, aliases, attributes, `{{agenda}}`, `^` fragments |
| 4 | [`class-reference.md`](./class-reference.md) | Every CSS class the themes provide |
| 5 | [`themes.md`](./themes.md) | All 14 themes, aliases, colour/font tokens |
| 6 | [`animations.md`](./animations.md) | `animate-*`, `data-anim`, fragments, counters, meters |
| 7 | [`presenting.md`](./presenting.md) | Presenter overlay controls and shortcuts |
| 8 | [`export.md`](./export.md) | Standalone HTML + one-page-per-slide PDF |
| 9 | [`building-blocks.md`](./building-blocks.md) | 54 insertable layouts, 24 full templates |
| 10 | [`reference.md`](./reference.md) | Commands, keybindings, settings, troubleshooting |

---

## The 30-second version

```markdown
---
marp: true
theme: nordic
paginate: true
---

<!-- _class: lead -->

# Scaling the Platform

Engineering review · 2026

---

<!-- _class: section -->

## What changed

::: columns
::: col
### Before
- Manual releases
:::
::: col
### After
- Automated pipeline
:::
:::

::: notes
Mention the 3-week migration window here.
:::
```

Press `⌘⌥P` (macOS) / `Ctrl+Alt+P` (Windows) to open the preview panel.

---

## Two ways to author

1. **Plain Markdown + sugar** — write `::: columns`, `::: card`, `{{agenda}}`.
   The preprocessor expands these into theme classes before rendering. This is the
   recommended style: short, readable, Git-friendly.
2. **Raw HTML** — `html: true` is enabled, so you can emit theme classes directly
   (`<div class="bento-grid">…</div>`). Required for exotic one-offs such as
   `data-count-to` meters and `span-2` bento cells.

Both styles can be mixed in the same deck.

---

## Scope

This guide documents only what OfficeTools actually ships. Features from the
upstream premarks reference project that were **not** ported are called out in
[`reference.md`](./reference.md#not-ported) so you do not reach for them.
