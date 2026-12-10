# Animations — Entrance, Fragments, Counters, Morph

---

## Entrance animations (slide-level)

Add to `<!-- _class: … -->` or `::: name {.animate-in}`:

| Class | Effect | Best for |
| --- | --- | --- |
| `animate-in` | Auto-staggered fade+rise for **all direct children** | Default for section/lead |
| `animate-zoom` | Scale from 0.92 → 1 | Hero images, big numbers |
| `animate-left` | TranslateX -24px → 0 | Left-side content |
| `animate-right` | TranslateX +24px → 0 | Right-side content |
| `animate-blur` | Blur 6px → 0 | Subtle reveals |
| `animate-pop` | Scale 0.86 → 1 with bounce | Playful emphasis |

**Stagger timing**: Children animate with `--stagger` (70ms) delay per element. Max 8 children get explicit delays; more share the last delay.

```markdown
<!-- _class: section animate-in -->
## Title

::: stagger-list
- First (0ms)
- Second (70ms)
- Third (140ms)
:::
```

---

## Click-to-reveal fragments

### Inline (any element)

```markdown
<p data-fragment="1">First</p>
<div data-fragment="2" class="card">Second</div>
<li data-fragment="3">Third</li>
```

### Auto-numbered

```markdown
- Point one ^
- Point two ^
- Point three ^
```

### Explicit steps on containers

```markdown
::: row
::: card data-fragment="1"
### First
:::
::: card data-fragment="2"
### Second
:::
:::
```

### Animation trajectories (`data-anim`)

| Value | Effect |
| --- | --- |
| `zoom` | Scale 0.92 → 1 |
| `left` | TranslateX -24px → 0 |
| `right` | TranslateX +24px → 0 |
| `down` | TranslateY -16px → 0 |
| `blur` | Blur 6px → 0, scale 0.98 |
| `pop` | Scale 0.86 → 1, bounce easing |
| `flip` | Perspective rotateX 12° → 0 |

```markdown
<div data-fragment="2" data-anim="zoom">Reveals with zoom</div>
```

### Fragment CSS states

| State | Class | Meaning |
| --- | --- | --- |
| Hidden | `[data-fragment]:not(.fragment-visible)` | `opacity:0`, transformed |
| Revealed | `[data-fragment].fragment-visible` | `opacity:1`, no transform |
| Active step | `[data-fragment].fragment-active` | Highlight ring animation |

---

## Fragment counter

Bottom-right shows `current/total` fragments on the slide. Auto-hidden when no fragments.

Disable: `section { --hide-counter: true; }` (custom CSS).

---

## Counters (`data-count-to`)

Animate a number from 0 to target on slide entrance.

```html
<span class="kpi-value" data-count-to="120" data-suffix="ms">120ms</span>
<span class="kpi-value" data-count-to="99.95" data-suffix="%">99.95%</span>
```

| Attribute | Default | Description |
| --- | --- | --- |
| `data-count-to` | **required** | Target number (int or float) |
| `data-prefix` | `""` | Text before (e.g. `$`) |
| `data-suffix` | `""` | Text after (e.g. `ms`, `%`) |
| `data-duration` | `1.0` | Seconds |

---

## Progress meters

```html
<div class="meter"><div class="meter-fill" style="width:78%"></div></div>
```

- `.meter` — track (navy bg, rounded)
- `.meter-fill` — fill (accent bg, transition on load)

---

## Morphing (View Transitions)

Smoothly morph matching elements between adjacent slides.

```markdown
<!-- Slide A -->
::: formula-box
<div class="morph-target" data-morph-name="variety">
$$ I = \langle x^2 + y^2 - 1 \rangle $$
</div>
:::

---
<!-- Slide B -->
::: formula-box
<div class="morph-target" data-morph-name="variety">
$$ V(I) = \{(x,y) : x^2 + y^2 = 1\} $$
</div>
:::
```

**Rules**:
- Same `data-morph-name` on both slides
- Unique per slide (one pair per name)
- Works with any element (formula-box, card, image, text)
- Requires browser View Transitions API (Chromium-based)

---

## Slide-to-slide transitions (NOT FUNCTIONAL)

The theme CSS defines keyframes for these, but they are **not applied** by the current renderer:

| Name | Directive | Description |
| --- | --- | --- |
| `fade` | `transition: fade 0.5s` | Cross-fade |
| `rise` | `transition: rise 0.55s` | Direction-aware vertical |
| `veil` | `transition: veil 0.55s` | Clip-path reveal |
| `focus` | `transition: focus 0.6s` | Blur + scale |
| `zoom` | `transition: zoom 0.65s` | Scale cross-fade |
| `slide` | `transition: slide 0.5s` | Horizontal slide |
| `cover` | `transition: cover 0.5s` | Layer cover |
| `none` | `transition: none` | Instant |

These directives in front matter or per-slide comments become **presenter notes** only.

---

## Print / export behaviour

All animations and fragments are **forced to final state** in PDF and standalone HTML export:

- `[data-fragment]` → `opacity:1`, no transform
- `.animate-in > *` etc. → animations disabled
- `.meter-fill` → transition disabled
- `.morph-target` → view-transition-name cleared

This ensures exported output shows all content.

---

Next: [`presenting.md`](./presenting.md)