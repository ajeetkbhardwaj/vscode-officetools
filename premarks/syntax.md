# Front Matter, Slides & Directives

## Front matter

Add a YAML block at the top of any `.md` file to make it a presentation:

```yaml
---
marp: true
theme: nordic          # one of 14 built-in themes (see themes.md)
paginate: true         # show page numbers (bottom-right)
header: 'Project update'   # top-left on every slide
footer: 'alex@example.com' # bottom-left on every slide
size: 16:9             # currently ignored — output is fixed 16:9
math: mathjax          # default; enables $$ and $ math
transition: fade 0.5s  # NOT functional (passed through but not applied)
---
```

**Keys honoured by the preprocessor**: `marp`, `theme`, `paginate`, `header`, `footer`, `size`, `class`, `lang`, `color`, `backgroundColor`.  
Other keys (e.g. `title`, `author`, `math`, `transition`) are passed through to Marp but only `title`/`author` affect output.

**Aliases for `marp: true`**: `presentation: true` or `deck: true` also mark the file as a deck.

---

## Slide splitting

A line containing only `---` (three or more hyphens, optional spaces) starts a new slide.

```markdown
---
marp: true
---

# Slide one

Content here.

---

# Slide two

More content.
```

The splitter is **fence-aware**: `---` inside a fenced code block (``` or ~~~) is ignored and stays in the code block.

---

## Per-slide directives

Place an HTML comment **as the first non-whitespace line of a slide** to style that slide:

```markdown
<!-- _class: lead animate-in -->
# Title slide

---
<!-- _class: split -->
<div class="stack">Left</div>
<div class="stack">Right</div>
```

| Directive | Purpose |
| --- | --- |
| `<!-- _class: class1 class2 ... -->` | Add CSS classes to the `<section>` element |
| `<!-- _id: my-id -->` | Set a stable `id` attribute on the slide (useful for deep links) |
| `<!-- _transition: fade 0.5s -->` | **Not functional** — becomes a speaker note |
| `<!-- transition: fade 0.5s -->` | **Not functional** — becomes a speaker note |
| `<!-- any other text -->` | Becomes a speaker note (shown in presenter overlay) |

**Behaviour**: Marp consumes `_class` and `_id`; unknown directives with leading `_` become presenter notes; plain comments `<!-- … -->` also become presenter notes.

---

## Speaker notes

Two equivalent forms:

```markdown
::: notes
This is a private note for the speaker.
:::

<!-- This is also a speaker note. -->
```

Both render as presenter notes in the preview/overlay. Notes are **not** shown in exported HTML/PDF.

---

## What Markdown works

| Feature | Support |
| --- | --- |
| Headings `#`–`######` | ✅ |
| Paragraphs, lists, blockquotes | ✅ |
| Tables (pipes) | ✅ — wrap in `::: table-wrap` for styling |
| Fenced code blocks with syntax highlighting | ✅ — use `::: code-window` for framed window |
| Inline `$math$` and display `$$math$$` | ✅ (MathJax) |
| Mermaid diagrams | ✅ — fenced ````mermaid```` |
| Markmap mindmaps | ✅ — fenced ````markmap```` |
| Images `![alt](path)` | ✅ — workspace-relative paths resolved |
| HTML passthrough | ✅ — `html: true` in Marp |
| Custom CSS classes via `::: name` | ✅ (see layouts.md) |

---

## Deck detection

A file is treated as a presentation when **any** of these is true:
- Front matter contains `marp: true`, `presentation: true`, or `deck: true`
- A `<!-- _class: … -->` comment exists
- A `:::` fenced div uses a known layout name (`columns`, `card`, `kpi-grid`, …)
- An `{{agenda}}`, `{{toc}}` or `{{outline}}` placeholder appears

---

Next: [`layouts.md`](./layouts.md)