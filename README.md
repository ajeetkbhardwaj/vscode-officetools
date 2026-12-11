# OfficeTools — PDF & Markdown for VS Code

<p align="center">
  <img src="image/logo.png" alt="OfficeTools logo" width="128" />
</p>

**OfficeTools** is a lean VS Code extension that adds exactly two things to your editor — and
does both of them well:

1. **PDF** — a fast, full-featured PDF viewer built on [pdf.js](https://mozilla.github.io/pdf.js/),
   registered as the *default* editor for `*.pdf` files.
2. **Markdown** — a rich WYSIWYG / instant-render Markdown editor and preview built on
   [Vditor](https://github.com/Vanessa219/vditor), registered as the *default* editor for
   `*.md` / `*.markdown` files — with KaTeX math, Mermaid & PlantUML diagrams, Markmap
   mindmaps, Obsidian callouts, wiki links, and one-click export to **PDF / DOCX / HTML**.
3. **Presentation in Markdown** — Marp-style slide decks authored in Markdown with
   ` ```markdown ` front matter, reusable slide layouts and full‑deck templates, live preview,
   and one‑click export to PDF or standalone HTML.

---

## Table of contents

- [Features](#features)
  - [PDF viewer](#pdf-viewer)
  - [Markdown editor](#markdown-editor)
  - [Presentation in Markdown](#presentation-in-markdown)
  - [Export to PDF / DOCX / HTML](#export-to-pdf--docx--html)
- [Requirements](#requirements)
- [Setup &amp; installation](#setup--installation)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Exporting &amp; troubleshooting](#exporting--troubleshooting)
- [How it works (architecture)](#how-it-works-architecture)
- [Project structure](#project-structure)
- [Scope &amp; compatibility](#scope--compatibility)
- [Documentation](#documentation)
- [Credits &amp; license](#credits--license)

---

## Presentation in Markdown

Marp-style Markdown presentations are fully supported. Add `marp: true` (and optionally
`theme`, `size`, `transition`, `header`, `footer`, etc.) at the top of any Markdown file:

````markdown
---
marp: true
theme: nordic
size: 16:9
paginate: true
header: 'Presentation Title'
footer: 'Your Name · Date'
transition: fade 0.45s
---

<!-- _class: lead -->

# Presentation Title

A clear subtitle explaining what this deck covers

--

## Agenda

- Point 1
- Point 2
- Point 3

--

# Slide 4

Content of slide 4

<!-- _class: inverse -->

...
````

Slide **layouts** can be inserted quickly with the **Insert Slide** command
(`office.markdown.insertSlide`). It offers predefined layouts (cover, section divider,
agenda, outline) and full‑deck templates from the built‑in library.

The **Preview Presentation** command (`office.markdown.previewPresentation`) renders the
slides in the editor side pane, and **Export Presentation** (`office.markdown.exportPresentation`)
writes a PDF (one slide per page, merged into a single deck) or a standalone HTML file
(with Mermaid from CDN).

---

## Features

### PDF viewer

Open any `*.pdf` — it renders immediately in the built-in viewer, no "Open With…" step.

| Group       | What you get                                                                                                                                                                                   |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Navigation  | First / previous / next / last page, page-number box, thumbnails sidebar, document outline sidebar                                                                                             |
| Zoom        | Zoom in/out, fit page, fit width, automatic, actual size,**custom scale dropdown**                                                                                                       |
| Page layout | Rotate CW/CCW, vertical / horizontal / wrapped scrolling, single / odd / even spreads, presentation mode                                                                                       |
| Cursor      | Hand (pan) tool vs. select-text tool                                                                                                                                                           |
| Find        | In-document search with match-case, whole-word, highlight-all, next/previous, live result count                                                                                                |
| Panels      | Thumbnails, outline, attachments, layers,**document properties** (title, author, subject, keywords, dates, creator, producer, PDF version, page size, linearized, file size, page count) |
| Files       | Download, open file, print                                                                                                                                                                     |
| Theme       | **Theme adapt** (follows VS Code colors) and a dedicated PDF **dark mode** — both persist                                                                                         |
| Memory      | Sidebar width/open state, zoom, and scroll position persist per file via`localStorage`                                                                                                       |

### Markdown editor

- **Two edit modes:** `wysiwyg` (what-you-see-is-what-you-get, default) and `ir`
  (instant render); switch anytime, with split/source preview available.
- **Toolbar + context menu** with common formatting actions, plus keyboard shortcuts.
- **Themes:** editor theme, CodeMirror (code-block) theme, and Mermaid theme —
  each can follow VS Code automatically or be pinned to a specific look.
- **Rendering:**
  - KaTeX math (`$…$` and `$$…$$`)
  - Mermaid diagrams (` ```mermaid `)
  - PlantUML (` ```plantuml `)
  - **Markmap mindmaps** (` ```markmap `) — rendered interactively in the editor and in exports
  - Syntax highlighting for fenced code blocks
- **Markdown extensions:**
  - Table of contents (`[toc]`) and heading anchors
  - Task lists / checkboxes (`- [ ]`, `- [x]`)
  - `==highlight==`
  - Obsidian-style callouts (`> [!note]`, `> [!warning]`, …)
  - Wiki links (`[[note]]`) with workspace-wide resolution and opening
  - YAML front matter, with an editable properties pane
- **Images:** workspace-absolute paths, configurable base path, broken-link reporting,
  and paste-into-workspace with a configurable path template.
- **Enhance paste** (desktop): `Ctrl/Cmd+V` can insert clipboard *images* and *files*
  directly into the document.
- **Session restore:** scroll position (and optionally caret focus) is restored when a
  file is reopened.
- **Shared viewer settings:** optional per-workspace settings file shared across machines.
- **Localization:** English, German, Spanish, French, Japanese, Korean, Portuguese (Brazil),
  Russian, Chinese (Simplified & Traditional).

### Export to PDF / DOCX / HTML

One click in the Markdown editor menu exports the current document:

| Target         | How it works                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **PDF**  | Rendered with headless Chromium; headings become real PDF**bookmarks/outline**; KaTeX, Mermaid, PlantUML and Markmap render inside the PDF |
| **DOCX** | Dynamic content (KaTeX, Mermaid, Markmap) is captured as images, then converted with`html-to-docx`                                             |
| **HTML** | A standalone, styled HTML file — diagrams load from CDN                                                                                         |

---

## Requirements

- **VS Code** `1.94` or newer (desktop, vscode.dev / github.dev for the web build).
- **Chromium** for Markdown→PDF/DOCX *export only* (viewing PDFs needs nothing extra):
  any local Chrome/Chromium/Edge works — see
  [`officetools.chromiumPath`](#configuration) if auto-detection fails.

## Setup & installation

### From a packaged VSIX

```bash
code --install-extension officetools-0.0.1.vsix --force
```

### Build from source

```bash
git clone <this-repo> vscode-officetools
cd vscode-officetools
npm install

npm run compile      # TypeScript type-check only (tsc --noEmit)
npm run build        # esbuild → out/extension.js + out/extension.web.js (+ templates/styles)
npm run package      # → officetools-<version>.vsix
```

### Develop / debug

```bash
npm run watch        # esbuild in watch mode
```

…then open the folder in VS Code and press **`F5`** ("Run Extension") to launch an
Extension Development Host with the extension loaded.

> **Note:** there is no unit-test script; verify changes in the Extension Development Host
> (PDF viewer, Markdown editor, and all three export targets).

## Getting started

1. **Open a PDF** — just click any `*.pdf` file. Use the toolbar for navigation, zoom,
   layout, find, and panels; toggle *theme adapt* / *dark mode* from the toolbar.
2. **Open a Markdown file** — just click any `*.md` / `*.markdown` file. The editor opens
   in WYSIWYG mode by default; switch to IR, split preview, or source from the toolbar.
3. **Render a mindmap** — type:

   ````markdown
   ```markmap
   # OfficeTools
   ## PDF viewer
   - pdf.js
   - find & outline
   ## Markdown editor
   - WYSIWYG / IR
   - Mermaid, KaTeX, Markmap
   ```
   ````
4. **Export** — open the editor menu and pick *Export to PDF / DOCX / HTML*.
5. **Commands** (Command Palette):

   | Command                    | Title                     | Keybinding                                       |
   | -------------------------- | ------------------------- | ------------------------------------------------ |
   | `office.markdown.switch` | Switch Markdown editor    | `Ctrl+Alt+E` (macOS `Ctrl+Cmd+E`)            |
   | `office.markdown.paste`  | Enhance paste in Markdown | `Ctrl+V` / `Cmd+V` (desktop, Markdown focus) |

## Configuration

All settings live under the `officetools.*` namespace.

### Markdown

| Setting                                      | Default                             | Description                                                                                                                                        |
| -------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `officetools.preventMacOptionKey`          | `true`                            | Prevent macOS Option-key input issues in the editor                                                                                                |
| `officetools.editorTheme`                  | `Auto`                            | Editor theme: Auto, Light, Solarized, Warm Light, Dim Light, One Dark, Github Dark, Nord, Monokai, Dracula                                         |
| `officetools.codeMirrorTheme`              | `Auto`                            | Code-block theme: Auto, Github, Solarized Light, Material Light, Quiet Light, One Light, Dracula, Monokai, One Dark, Solarized Dark, Material Dark |
| `officetools.mermaidTheme`                 | `Auto`                            | Mermaid theme: Auto, Light, Forest, Ocean, Sunset, Dark, Dracula, Monokai, Nord                                                                    |
| `officetools.editMode`                     | `wysiwyg`                         | Default edit mode:`wysiwyg` or `ir`                                                                                                            |
| `officetools.restoreViewState`             | `true`                            | Restore caret focus on open (scroll is always restored)                                                                                            |
| `officetools.workspacePathAsImageBasePath` | `false`                           | Use the workspace path as the image base path                                                                                                      |
| `officetools.pasteImageToWorkspacePath`    | `false`                           | Save pasted images into the workspace and insert links                                                                                             |
| `officetools.pasterImgPath`                | `image/${fileName}/${now}.${ext}` | Paste-image path template. Variables:`workspaceDir`, `fileName`, `now`, `date` (YYYYMMDD), `uuid`, `ext`                               |

### Markdown PDF (export)

| Setting                       | Default           | Description                                                                                                    |
| ----------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------- |
| `officetools.chromiumPath`  | *(auto-detect)* | Path to a Chromium/Chrome/Edge executable used for PDF/DOCX export                                             |
| `officetools.puppeteerArgs` | `[]`            | Extra Chromium launch args, e.g.`["--no-sandbox", "--disable-setuid-sandbox"]` when running as root on Linux |
| `officetools.pdfMarginTop`  | `25`            | Default top margin (px) for printed PDF                                                                        |

### Telemetry

| Setting                         | Default   | Description                                                         |
| ------------------------------- | --------- | ------------------------------------------------------------------- |
| `officetools.enableTelemetry` | `false` | Inactive — OfficeTools ships**without** a telemetry endpoint |

## Exporting & troubleshooting

**Export fails with a Chromium error** → set the browser path:

```jsonc
// settings.json
{
  "officetools.chromiumPath": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
}
```

**Running as root / CI on Linux** → add sandbox-disabling args:

```jsonc
{ "officetools.puppeteerArgs": ["--no-sandbox", "--disable-setuid-sandbox"] }
```

**Broken images in exports** → images are resolved relative to the Markdown file; use
absolute workspace paths or enable `officetools.workspacePathAsImageBasePath`.

## How it works (architecture)

OfficeTools registers two **custom editors**. The Extension Host holds the file logic;
each editor runs in a sandboxed webview, and they talk over a small `postMessage` bridge
(`resource/lib/vscode.js` ↔ `src/common/handler.ts`).

```mermaid
flowchart LR
    subgraph Host["VS Code Extension Host (Node)"]
        EXT["src/extension.ts\nactivate()"]
        EXT --> MD["MarkdownEditorProvider\nCustomTextEditorProvider"]
        EXT --> PDF["OfficeViewerProvider\nCustomReadonlyEditorProvider"]
        EXT --> SVC["Services\nexport · wiki links · settings sync"]
    end

    subgraph WV["Sandboxed webviews"]
        MW["Markdown webview\nVditor (WYSIWYG / IR)"]
        PW["PDF webview\npdf.js viewer"]
    end

    MD <-. "postMessage bridge\ninit / open / save / update" .-> MW
    PDF <-. "postMessage bridge\ninit / open / fileChange" .-> PW
    SVC -.-> MD
```

The Markdown **export pipeline**:

```mermaid
flowchart TD
    A["Markdown file"] --> B["markdown-it + plugins\nfront-matter · obsidian · callouts\nmark · checkbox · anchor · toc\nkatex · plantuml · mermaid · markmap"]
    B --> C["Mustache template\n+ export CSS"]
    C --> D{"Mermaid / Markmap\nin document?"}
    D -- yes --> E["Inject render scripts\nlocal for PDF/DOCX · CDN for HTML"]
    D -- no --> F
    E --> F{"Export type?"}
    F -- HTML --> G["Write .html"]
    F -- DOCX --> H["Puppeteer render\nKaTeX/Mermaid/Markmap → images\n→ vscode-html-to-docx"]
    F -- PDF --> I["Puppeteer print to PDF\n→ pdf-lib bookmarks/outline"]
```

## Project structure

```
├─ package.json                  manifest: editors, commands, keybindings, settings
├─ package.nls*.json             10 localization files
├─ build.ts                      esbuild config (desktop + web bundles)
├─ src/
│  ├─ extension.ts               desktop entry (registers providers)
│  ├─ extension.web.ts           web entry (vscode.dev / github.dev)
│  ├─ provider/
│  │  ├─ officeViewerProvider.ts     PDF custom editor (read-only)
│  │  └─ markdownEditorProvider.ts   Markdown custom editor + host↔webview protocol
│  ├─ service/
│  │  ├─ markdownService.ts          export (pdf/docx/html), clipboard image paste
│  │  ├─ markdown/                   export pipeline, wikilinks, document sync, plugins
│  │  ├─ viewerSettingsService.ts    shared per-workspace editor settings
│  │  └─ ai/                         dormant (unwired) AI client — see AGENTS.md
│  ├─ common/                        Handler bridge, i18n, file utils
│  └─ shims/                         Node stubs for the web build
├─ resource/
│  ├─ lib/vscode.js              webview↔host message bridge
│  ├─ markdown/                  Vditor host page + OfficeTools glue (+ vendored KaTeX/Mermaid/Markmap)
│  └─ pdf/                       vendored pdf.js viewer + OfficeTools additions
├─ template/                     mustache shell + CSS for PDF/DOCX/HTML export
└─ out/                          build output (git-ignored)
```

## Scope & compatibility

- **Private namespaces** (`officetools.*` view types, `office.*` commands,
  `officetools.*` settings) mean OfficeTools can be installed **alongside**
  `cweijan.vscode-office` without collisions.
- **Intentionally removed** vs upstream: agent/MCP machinery, CSV/XLSX, DOCX/PPTX viewers,
  EPUB, SVG/image/PSD/XMind/Parquet/archive/font viewers, HTTP client, YAML/XML support,
  Git history, icon/color themes, and OCR.
- Works on **desktop** and **web** (vscode.dev / github.dev). PDF/DOCX *export* requires
  the desktop host (Chromium).

## Documentation

| Document                                                | Audience                                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`AGENTS.md`](./AGENTS.md)                             | AI agents & new contributors — scope, architecture, protocol, recipes    |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md)                 | Developer workflow, conventions, release steps                            |
| [`tech-report-notebook.md`](./tech-report-notebook.md) | Deep technical reference (protocol tables, PDF control ids, decision log) |
| [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)   | Vendored libraries & licenses                                             |

## Credits & license

The PDF viewer and Markdown editor are vendored/adapted from the MIT-licensed
[cweijan/vscode-office](https://github.com/cweijan/vscode-office); Markdown rendering is
powered by [markdown-it](https://github.com/markdown-it/markdown-it) and friends. See
[`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for the full list.

Released under the [MIT License](./LICENSE).
