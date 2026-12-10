# Class Reference — Every Theme CSS Class

This is the complete list of CSS classes provided by the bundled theme (`resource/markdown/presentation/theme.css`). Use them via `::: name` sugar, `<!-- _class: … -->`, or raw HTML.

---

## Section layouts

| Class | Purpose |
| --- | --- |
| `lead` | Title slide — centered, gradient background, large type |
| `section` | Chapter divider — accent underline, large heading |
| `split` | Two equal columns (grid 1fr 1fr) |
| `centered` | Centred content |
| `quote` | Large centred blockquote style |
| `closing` | Dark gradient finale slide |
| `standout` | Full-bleed accent background, white text |
| `split-hero` | Hero split — left text, right cards (hides header/footer) |
| `split-40-60` | 40/60 split (grid 1fr 1.45fr) |
| `split-60-40` | 60/40 split |
| `bento` | Masonry grid — 3 columns, auto-rows, gap 14px |
| `timeline-slide` | Full-height flex column for timeline |
| `agenda` | Flex column — used by auto-agenda |

---

## Grid / flex containers

| Class | Columns | Gap | Notes |
| --- | --- | --- | --- |
| `row` | 2 (1fr 1fr) | `--gap` | Default 2-col |
| `row-3` | 3 (1fr×3) | `--gap` | |
| `grid-2x2` | 2×2 (minmax 0 1fr) | `--gap` | Matrix layouts |
| `bento-grid` | 3 (auto) | 14px | Masonry — use `.span-2`, `.row-span-2` on children |
| `card-list` | auto-fit ≥280px | `--gap` | Card row with stagger entrance |
| `kpi-grid` | auto-fit ≥220px | `--gap` | KPI metric cards |
| `compare-grid` | 2 (1fr 1fr) | `--gap` | Before/after |
| `swot-grid` | 2 (1fr 1fr) | `--gap` | SWOT quadrants |
| `pricing-grid` | 3 (minmax 260px) | `--gap` | Pricing tiers |
| `timeline` | 1 (vertical) | -- | Numbered steps |
| `media` | 2 (1fr 1fr) | `--gap` | Image + text |
| `agenda-list` | 2 (1fr 1fr) | 12px/24px | Auto-agenda |

---

## Flex children

| Class | Behaviour |
| --- | --- |
| `stack` | Vertical flex column, `gap: var(--gap)` |
| `hero-left` | Left pane in `split-hero` |
| `hero-right` | Right pane in `split-hero` |

---

## Card / panel components

| Class | Description |
| --- | --- |
| `card` | Elevated panel, hover lift, border |
| `card-accent` | Card with accent top border |
| `card-teal` | Card with teal top border |
| `callout` | Highlighted message box |
| `callout.info` | Blue tint (info) |
| `callout.ok` | Teal tint (success) |
| `callout.warn` | Red tint (warning) |
| `formula-box` | Framed math container, navy bg |
| `table-wrap` | Scrollable styled table wrapper |
| `code-window` | Framed code block with title bar |
| `code-bar` | Title bar inside `code-window` |
| `exercise-box` | Practice box (accent bg, mono meta) |
| `beamer-block` | Theorem-style block (navy title) |
| `beamer-alert` | Alert block (red title) |
| `beamer-example` | Example block (teal title) |
| `beamer-block-title` | Title bar inside beamer blocks |
| `beamer-block-body` | Content inside beamer blocks |
| `retro-col` | Retrospective column (border top) |
| `retro-col.good` | Green top border |
| `retro-col.warn` | Red top border |
| `retro-col.act` | Navy top border, soft bg |
| `compare-card` | Single side of comparison |
| `swot-card` | Single SWOT quadrant |
| `pricing-card` | Single pricing tier |
| `pricing-card.featured` | Highlighted middle tier |
| `stat-hero` | Big number hero (navy bg, centered) |
| `kpi-card` | Single metric card |

---

## KPI / metric internals

| Class | Purpose |
| --- | --- |
| `kpi-label` | Metric name (small, muted) |
| `kpi-value` | Main number — add `data-count-to="123"` for counter |
| `kpi-delta` | Change indicator — `.up` (green) or `.down` (red) |
| `meter` | Progress bar track |
| `meter-fill` | Progress bar fill — set `style="width:78%"` |
| `stat-num` | Hero number (clamped font) |
| `stat-caption` | Hero sub-label |

---

## Timeline / agenda / bibliography

| Class | Purpose |
| --- | --- |
| `timeline-step` | Single step in timeline |
| `timeline-num` | Step number (mono, accent) |
| `agenda-list` | Auto-agenda grid container |
| `agenda-item` | Single agenda entry |
| `agenda-num` | Agenda number (mono, accent) |
| `bib-list` | Bibliography list (grid 44px 1fr) |
| `bib-item` | Single bibliography entry |
| `bib-key` | Citation key `[1]` |

---

## Media / figures

| Class | Purpose |
| --- | --- |
| `media` | 50/50 image + text |
| `media.reverse` | Swapped sides (RTL) |
| `figure` | Image wrapper inside media |
| `figure-caption` | Centered caption under figure |

---

## Typography helpers

| Class | Effect |
| --- | --- |
| `eyebrow` | Small caps tag above heading |
| `kicker` | Medium tag below heading |
| `pill` | Rounded inline badge |
| `metric` | Large inline number |
| `subtitle` | Sub-heading style |
| `title-banner` | Full-width banner on lead slides |

---

## Modifiers (add to any container)

| Class | Effect |
| --- | --- |
| `compact` | `--tight-gap` spacing |
| `spacious` | 1.5× gap |
| `fill` | Stretch to fill container height |
| `reverse` | RTL direction (media) |
| `span-2` | (bento) span 2 columns |
| `row-span-2` | (bento) span 2 rows |
| `featured` | Highlight card (accent border) |

---

## Entrance animations (on `<section>` or container)

| Class | Effect |
| --- | --- |
| `animate-in` | Auto-staggered fade+rise for direct children |
| `animate-zoom` | Zoom-in |
| `animate-left` | Slide from left |
| `animate-right` | Slide from right |
| `animate-blur` | Blur-in |
| `animate-pop` | Pop-in (overshoot) |

---

## Fragment / reveal (on any element)

| Attribute / class | Effect |
| --- | --- |
| `data-fragment="N"` | Click-to-reveal at step N (auto if omitted) |
| `data-fragment` (no value) | Auto-assigned step |
| `data-anim="zoom\|left\|right\|down\|blur\|pop\|flip"` | Reveal animation |
| `.fragment-visible` | Added by runtime when revealed |
| `.fragment-active` | Added on current step (highlight) |
| `.fragment-counter` | Bottom-right step counter (auto) |

---

## Counters / meters

| Attribute | Purpose |
| --- | --- |
| `data-count-to="N"` | Animate number from 0 to N |
| `data-prefix="$"` | Prefix for counter |
| `data-suffix="%"` | Suffix for counter |
| `data-duration="1.2"` | Animation seconds |

---

## Morphing (View Transitions)

| Attribute | Purpose |
| --- | --- |
| `data-morph-name="id"` | Match element across slides for morph |

---

## Print / PDF safety (auto-applied in export)

| Class | Effect |
| --- | --- |
| `.animate-in > *` etc. | Animations disabled, opacity=1 |
| `[data-fragment]` | Forced visible |
| `.morph-target` | View transition disabled |
| `.meter-fill` | Transition disabled |

---

## Status colour modifiers

| Class | Colour |
| --- | --- |
| `.good` / `.ok` | Teal (success) |
| `.warn` / `.alert` | Red (warning) |
| `.info` | Blue (info) |
| `.up` | Green (positive delta) |
| `.down` | Red (negative delta) |

---

## Highlight.js code tokens (auto-applied)

`.hl-comment`, `.hl-function`, `.hl-keyword`, `.hl-number`, `.hl-operator`, `.hl-string`, `.hl-type`, `.hl-variable`

---

Next: [`themes.md`](./themes.md)