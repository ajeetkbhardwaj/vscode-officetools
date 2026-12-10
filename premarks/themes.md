# Themes — 14 Built-in Themes + Aliases

Every theme is a full CSS file (colours, fonts, spacing) registered with Marp. Switch with front matter `theme: name` or the **Theme** dropdown in the preview panel.

---

## Theme catalogue

| ID | Name | Best for | Fonts | Dark? |
| --- | --- | --- | --- | --- |
| `anime` | Anime Slides | Motion-heavy, math, STEM | Inter + JetBrains Mono | Auto |
| `nordic` | Nordic Minimal | General purpose, clean | Inter + JetBrains Mono | Auto |
| `keynote` | Keynote Style | Product launches, bold visuals | DM Sans + JetBrains Mono | Auto |
| `blueprint` | Blueprint | Engineering, architecture, specs | JetBrains Mono + Outfit | Auto |
| `atelier` | Atelier | Design, creative, warm tones | JetBrains Mono + Plus Jakarta | Auto |
| `theorem` | Theorem | Academic math, proofs, papers | Plus Jakarta + JetBrains Mono | Auto |
| `swiss` | Swiss Grid | Editorial, typography-first | Outfit + JetBrains Mono | Auto |
| `executive` | Executive | Business reviews, metrics, KPIs | DM Sans + JetBrains Mono | Auto |
| `obsidian` | Obsidian | Dark-first, technical, code-heavy | JetBrains Mono + Plus Jakarta | Auto |
| `monograph` | Monograph | Long-form reading, humanities | Source Serif 4 + JetBrains Mono | Auto |
| `beamer-madrid` | Beamer Madrid | LaTeX Beamer Madrid port | JetBrains Mono + Playfair | Auto |
| `metropolis` | Metropolis | LaTeX Beamer Metropolis port | JetBrains Mono + Plus Jakarta | Auto |
| `editorial-split` | Editorial Split | Case studies, split layouts | DM Sans + Plus Jakarta | Auto |
| `botanical-esg` | Botanical ESG | Sustainability, nature, reports | Manrope + JetBrains Mono | Auto |

**Auto dark mode**: All themes include `@media (prefers-color-scheme: dark)` and `@media (prefers-contrast: high)` overrides — no config needed.

---

## Aliases (use in front matter)

| Alias → Resolves to |
| --- |
| `light`, `minimal` → `nordic` |
| `dark`, `night` → `keynote` |
| `academic`, `math` → `theorem` |
| `technical`, `engineering` → `blueprint` |
| `warm` → `atelier` |
| `corporate` → `executive` |
| `terminal` → `obsidian` |
| `editorial` → `monograph` |
| `beamer` → `beamer-madrid` |
| `metropolis` → `metropolis` |

**Example**:
```yaml
theme: dark          # → keynote
theme: academic      # → theorem
theme: beamer        # → beamer-madrid
```

---

## Colour variables (per theme)

Each theme defines these CSS variables on `:root` (light) and inside `@media (prefers-color-scheme: dark)`:

| Variable | Purpose |
| --- | --- |
| `--bg` | Page background |
| `--panel` | Card / panel background |
| `--ink` | Primary text |
| `--muted` | Secondary text |
| `--line` | Borders, dividers |
| `--navy` | Deep accent (headings, hero bg) |
| `--accent` | Primary brand colour |
| `--accent-soft` | Accent at 10% opacity |
| `--teal` | Success / secondary colour |
| `--teal-soft` | Teal at 10% opacity |
| `--shadow` | Box shadow base |
| `--shadow-strong` | Elevated shadow |
| `--panel-soft` | Slightly elevated panel |
| `--safe-width` | Max content width (1280px) |

Override in front matter (inline only; block scalar `style: |` not yet supported):

```yaml
style: ":root { --accent: #1e40af; --pad-x: 80px; }"
```

---

## Spacing / timing variables (global)

These are defined once in theme.css and used by all themes:

| Variable | Default | Controls |
| --- | --- | --- |
| `--pad-x` | `60px` | Horizontal slide padding |
| `--pad-y` | `48px` | Vertical slide padding |
| `--gap` | `20px` | Grid / flex gap |
| `--tight-gap` | `12px` | Compact gap |
| `--ease` | `cubic-bezier(.2,.6,.2,1)` | Standard easing |
| `--ease-out` | `cubic-bezier(0,0,.2,1)` | Entrance easing |
| `--dur-fast` | `0.3s` | Eyebrow / badge animation |
| `--dur-base` | `0.45s` | Standard entrance |
| `--dur-slow` | `0.6s` | Card / formula entrance |
| `--stagger` | `0.07s` | Sibling delay |

---

## Font imports

Each theme loads its own Google Fonts via `@import`. The base anime theme uses **Inter** + **JetBrains Mono**. Other themes load their own font stacks (DM Sans, Outfit, Plus Jakarta Sans, Source Serif 4, Playfair Display, Manrope).

---

## Choosing a theme

| Need | Recommended |
| --- | --- |
| General / first deck | `nordic` (or alias `light`) |
| Dark-room presenting | `keynote` (alias `dark`) or `obsidian` |
| Math / academic paper | `theorem` (alias `academic`) |
| Engineering / specs | `blueprint` (alias `technical`) |
| Design review / portfolio | `swiss`, `editorial-split`, `atelier` |
| Business / metrics | `executive` (alias `corporate`) |
| LaTeX Beamer users | `beamer-madrid` or `metropolis` |
| Sustainability / ESG | `botanical-esg` |

---

## Previewing themes

1. Open the **Preview Presentation** panel (toolbar ▶ or `⌘⌥P`).
2. Click the **Theme** dropdown — live preview updates instantly.
3. Or edit front matter `theme: name` and the editor re-renders.

---

Next: [`animations.md`](./animations.md)