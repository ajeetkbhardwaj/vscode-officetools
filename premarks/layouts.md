# Layouts — `:::` Sugar, Aliases & Attributes

The preprocessor expands `::: name … :::` fenced divs into theme CSS classes. This is the recommended way to build slides — short, readable, Git-friendly.

---

## Basic syntax

```markdown
::: layout-name
Content goes here.
:::
```

Nesting is supported — inner `:::` blocks become children of the outer block.

```markdown
::: row
::: stack
### Left column
- Point one
:::
::: stack
### Right column
- Point two
:::
:::
```

---

## Layout aliases (canonical → alias)

| Canonical name | Aliases | Theme class produced |
| --- | --- | --- |
| `columns` | `cols`, `splits`, `two-column` | `row` |
| `col` | `column` | `stack` |
| `slide` | — | `section` |
| `title` | `cover`, `hero` | `lead` |
| `center` | — | `centered` |
| `maths` | — | `theorem` |

**Example** — these are equivalent:

```markdown
::: columns
::: col
Left
:::
::: col
Right
:::
:::

::: row
::: stack
Left
:::
::: stack
Right
:::
:::
```

---

## Full layout catalog

| Name | Theme class | Description |
| --- | --- | --- |
| `columns` / `cols` / `splits` / `two-column` | `row` | 2-column grid (1fr 1fr) |
| `col` / `column` | `stack` | Vertical flex column (used inside `row`) |
| `row-3` | `row-3` | 3-column grid |
| `split` | `split` | 2-column equal split (alias for `row`) |
| `split-40-60` | `split-40-60` | 40/60 split (text + visual) |
| `split-60-40` | `split-60-40` | 60/40 split |
| `centered` / `center` | `centered` | Centred content |
| `lead` / `title` / `cover` / `hero` | `lead` | Hero title slide |
| `section` / `slide` | `section` | Chapter divider |
| `quote` | `quote` | Large centred blockquote |
| `closing` | `closing` | Dark gradient finale |
| `bento` | `bento-grid` | Mixed-size masonry grid |
| `card` | `card` | Elevated panel |
| `card-accent` | `card card-accent` | Accent-bordered card |
| `kpi` | `kpi-grid` | Row of KPI cards |
| `kpi-card` | `kpi-card` | Single metric card |
| `timeline` | `timeline` | Numbered steps |
| `timeline-step` | `timeline-step` | Single step |
| `grid-2x2` | `grid-2x2` | 2×2 matrix |
| `compare-grid` | `compare-grid` | Before/after comparison |
| `compare-card` | `compare-card` | Single comparison side |
| `swot-grid` | `swot-grid` | 4-quadrant SWOT |
| `swot-card` | `swot-card` | Single SWOT quadrant |
| `pricing-grid` | `pricing-grid` | Three pricing tiers |
| `pricing-card` | `pricing-card` | Single tier |
| `card-list` | `card-list` | Row of cards with stagger |
| `media` | `media` | Image + text side by side |
| `media-reverse` | `media reverse` | Swapped sides |
| `table-wrap` | `table-wrap` | Styled scrollable table |
| `formula-box` | `formula-box` | Framed math container |
| `callout` | `callout` | Highlighted message box |
| `callout-info` | `callout info` | Info tint (blue) |
| `callout-ok` | `callout ok` | Success tint (teal) |
| `callout-warn` | `callout warn` | Warning tint (red) |
| `beamer-block` | `beamer-block` | Theorem-style block |
| `beamer-alert` | `beamer-alert` | Red-titled alert block |
| `beamer-example` | `beamer-example` | Teal-titled example block |
| `exercise-box` | `exercise-box` | Practice problem box |
| `retro-col` | `retro-col` | Retrospective column |
| `retro-good` | `retro-col good` | Went well (green top) |
| `retro-warn` | `retro-col warn` | To improve (red top) |
| `retro-act` | `retro-col act` | Action item (navy top) |
| `bib-list` | `bib-list` | Numbered bibliography |
| `bib-item` | `bib-item` | Single reference |
| `bib-key` | `bib-key` | Reference key `[1]` |
| `code-window` | `code-window` | Framed code with title bar |
| `figure` | (inside `media`) | Image wrapper |
| `figure-caption` | `figure-caption` | Caption under figure |
| `agenda-list` | `agenda-list` | Auto-agenda container |
| `agenda-item` | `agenda-item` | Auto-agenda item |
| `agenda-num` | `agenda-num` | Auto-agenda number |
| `stagger-list` | `stagger-list` | Animated `<ul>` |

---

## Attributes (`{.class …}`)

Add CSS classes, fragments, or animations to any `:::` block:

```markdown
::: columns {.compact .fill}
::: col {.span-2}   ← bento: span 2 columns
Content
:::
:::
```

| Attribute | Effect |
| --- | --- |
| `.compact` | Tight spacing (`--tight-gap`) |
| `.spacious` | Loose spacing (`--gap` × 1.5) |
| `.fill` | Stretch to fill height |
| `.reverse` | Swap media sides / RTL direction |
| `.span-2` | (bento) span 2 columns |
| `.row-span-2` | (bento) span 2 rows |
| `.featured` | Highlight card |
| `fragment` / `step` | Click-to-reveal (`data-fragment="auto"`) |
| `anim:zoom` | Reveal animation (`data-anim="zoom"`) |
| `anim:left` | Reveal from left |
| `anim:right` | Reveal from right |
| `anim:down` | Reveal from below |
| `anim:blur` | Blur-in |
| `anim:pop` | Pop-in |
| `anim:flip` | 3D flip |

**Multiple**: `{.compact .span-2 fragment anim:zoom}`

---

## Placeholders

| Placeholder | Expands to |
| --- | --- |
| `{{agenda}}` | Two-column grid of all non-lead/closing slide headings |
| `{{toc}}` | Same as `{{agenda}}` |
| `{{outline}}` | Same as `{{agenda}}` |

**Usage**:

```markdown
::: agenda
{{agenda}}
:::
```

Skips slides with `lead`, `closing`, `standout`, `section` classes.

---

## Trailing `^` fragments

Append `^` to any list item, paragraph, or heading to make it a click-to-reveal fragment:

```markdown
- First point appears immediately ^
- Second point on next click ^
- Third point on next click ^
```

Expanded to:

```html
<li data-fragment="auto">First point appears immediately</li>
<li data-fragment="auto">Second point on next click</li>
<li data-fragment="auto">Third point on next click</li>
```

---

## `::: notes` block

```markdown
::: notes
Speaker-only text. Supports multiple paragraphs.

Even Markdown **works** here.
:::
```

Expanded to `<!--\nSpeaker-only text...\n-->` — becomes a presenter note.

---

Next: [`class-reference.md`](./class-reference.md)