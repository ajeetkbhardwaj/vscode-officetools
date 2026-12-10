# AGENTS.md — OfficeTools (VS Code extension)

> **Read me first if you are an AI agent or a new contributor.**
> This file is the single orientation document for this repository: what it is, what it
> does, how it is wired, how to build/test it, and where to change things. For exhaustive
> protocol tables and history, see [`tech-report-notebook.md`](./tech-report-notebook.md).

---

## 1. What this project is

**OfficeTools** (`officetools`) is a deliberately small VS Code extension with exactly
**two** custom editors:

| Format | View type | Interface | Behavior |
| --- | --- | --- | --- |
| PDF | `officetools.pdfViewer` | `CustomReadonlyEditorProvider` | Default editor for `*.pdf`, read-only pdf.js viewer |
| Markdown | `officetools.markdownEditor` | `CustomTextEditorProvider` | Default editor for `*.md` / `*.markdown` (file, vfs, remote), Vditor-based WYSIWYG/IR + preview |

**Non-goals (do not add without an explicit request):** other file formats (CSV/XLSX/DOCX/
PPTX/EPUB/SVG/images/PSD/XMind/Parquet/archives/fonts), AI features, MCP/agent tooling,
an HTTP client, Git history, or custom icon/color themes. This repo is a *focused* fork —
scope creep is the main risk.

**Compatibility invariant:** all contributed ids/settings use the private `officetools.*`
/ `office.*` namespace so the extension can coexist with `cweijan.vscode-office`.

---

## 2. Build, run, package, install

```bash
npm install                 # once
npm run compile             # tsc --noEmit type-check only (no emit)
npm run build               # esbuild: out/extension.js + out/extension.web.js,
                            #   copies template/ -> out/template, styles -> out/styles
npm run watch               # esbuild watch (dev)
npm run package             # npx @vscode/vsce package --no-dependencies -> officetools-<version>.vsix
```

- **Debug:** open the folder in VS Code, press `F5` ("Run Extension") for an Extension Host.
- **Install a local build:**
  ```bash
  code --install-extension officetools-0.0.1.vsix --force
  ```
- `npm run build` copies `template/` and `template/styles` into `out/`. Export code reads
  them from `out/` at runtime — do not assume the repo-root paths exist in a packaged build.
- `vscode:prepublish` runs `npm run build`, so `vsce package` always rebuilds.
- There is **no unit-test script** in `package.json` right now. Verify changes by building,
  launching the Extension Host, and exercising the feature (PDF viewer or Markdown editor,
  including export).

---

## 3. Repository map

```
package.json                 manifest: commands, keybindings, customEditors, settings
package.nls*.json            10 locales of contributed-string translations
build.ts                     esbuild config (desktop + web bundles)
src/
  extension.ts               desktop activate(): i18n, telemetry, FileUtil, providers
  extension.web.ts           web activate() (vscode.dev / github.dev); marks web host
  provider/
    officeViewerProvider.ts      PDF: CustomReadonlyEditorProvider
    markdownEditorProvider.ts    Markdown: CustomTextEditorProvider + host↔webview protocol
  service/
    markdownService.ts           export (pdf/docx/html), clipboard-image paste, editor switch
    viewerSettingsService.ts     shared per-workspace editor settings file
    telemetryService.ts          Application Insights wrapper (inactive in this build)
    officeViewType.ts            suffix → view-type helpers
    autoClearCacheStorage.ts     one-shot legacy webview storage migration
    markdown/
      markdown-pdf.js            Markdown → HTML (markdown-it) → export
      html-export.js             HTML / DOCX / PDF rendering (Puppeteer, html-to-docx)
      outline.js                 PDF bookmark/outline generation (pdf-lib)
      documentSync.ts            serialise + debounce webview → TextDocument writes
      blockScroll.ts             webview registry + pending fragment scroll
      linkedFile.ts              open-linked-file with error reporting
      holder.ts                  last active TextDocument
      wikilink/**                [[wiki link]] parse / resolve / open / search
      yamlProperties.js          front-matter properties pane
      ext/*.js                   markdown-it plugins (katex, mermaid, markmap, obsidian, front-matter)
    ai/
      customAIClient.ts          DORMANT: OpenAI/Anthropic/Gemini/Ollama streaming client
      aiOutputLanguage.ts        DORMANT: language instruction helper
  common/                        Handler (webview bridge), Global i18n, FileUtil, webview URIs…
  shims/                         Node built-in + package stubs used by the web build
resource/
  lib/vscode.js                  webview↔host postMessage bridge
  markdown/                      Vditor host page + OfficeTools glue
    index.html / index.js / index.css / util.js / lang.js
    imagePath.js / linkError.js / markmap.js
    dist/index.min.js            prebuilt Vditor bundle (do not hand-edit)
    dist/js/**                   vendored KaTeX, Mermaid, Markmap (+ d3), code themes, i18n
  pdf/**                         vendored pdf.js viewer build + OfficeTools css/js additions
template/
  template/template.html         mustache shell for exported HTML/PDF/DOCX
  styles/*.css                   export styles (markdown.css, markdown-pdf.css, arduino-light.css)
out/                             build output (git-ignored; never edit by hand)
.agents/                         local scratch notes — NOT part of the extension; ignore/never edit
```

---

## 4. Runtime architecture

```
VS Code Extension Host (Node)
├─ src/extension.ts
│   ├─ Global.init()                i18n from package.nls*.json
│   ├─ TelemetryService.init()      no-op unless configured
│   ├─ FileUtil.init()
│   ├─ MarkdownEditorProvider  ─┐   registers custom editors
│   └─ OfficeViewerProvider    ─┘
├─ MarkdownService                  export + clipboard-image helpers
└─ services/                        wiki links, viewer settings, document sync

Webview (sandboxed)
├─ Markdown: resource/markdown/index.html
│            → dist/index.min.js (Vditor) + index.js (glue) + lib/vscode.js (bridge)
└─ PDF:      resource/pdf/viewer.html
             → pdf.js + main.js (OfficeTools additions)
```

### 4.1 Why two provider kinds

- **PDF is read-only** (`CustomReadonlyEditorProvider`): binary, immutable, no text-document
  round-trip. The webview is handed bytes/URLs and renders with pdf.js.
- **Markdown is a real `TextDocument`** (`CustomTextEditorProvider`): the editor must play
  nicely with undo/redo, dirty state, other tabs, and external edits. The webview is a
  *view* of the `TextDocument`; `documentSync.ts` serialises writes.

### 4.2 Activation / entry points

- Desktop: `package.json#main` → `out/extension.js` (from `src/extension.ts`).
- Web: `package.json#browser` → `out/extension.web.js` (from `src/extension.web.ts`).
  `setExtensionHostContext()` flags web mode; Node-only export paths are unavailable there.
- `activationEvents` are intentionally **not** declared: VS Code ≥1.74 auto-generates them
  from `contributes.customEditors` / commands.

---

## 5. Webview ↔ host protocol

All messages go through `resource/lib/vscode.js` (wraps `acquireVsCodeApi().postMessage`).
Host side is `src/common/handler.ts` (`Handler`), which binds
`panel.webview.onDidReceiveMessage` and exposes `.on(event, cb)` / `.emit(event, payload)`.

> Invariant: only webview code calls `acquireVsCodeApi()`. Host code uses plain VS Code APIs.

### PDF channel

| Direction | Message | Notes |
| --- | --- | --- |
| webview → host | `init` | sent on `window.load` |
| host → webview | `open` | `{ ext, path, fileName }` or `{ ext, fileName, buffer }` or `{ error }` |
| webview → host | `editInVSCode` | reserved |
| webview → host | `developerTool` | toggle DevTools |
| webview → host | `openSponsor` / `openExternal` | external URLs |
| host → webview | `fileChange` | file watcher notifications |

> **Critical:** the PDF viewer renders nothing until it receives `open`. The `init → open`
> handshake is the most fragile part of the PDF path.

### Markdown channel

| Direction | Message | Notes |
| --- | --- | --- |
| webview → host | `init` | host replies with `open` |
| host → webview | `open` | `{ content, rootPath, workspaceBaseUrl, documentCacheId, pendingFragment, shouldRestoreFocus, config, viewerSettings }` |
| webview → host | `save` | debounced (~400 ms) write to the `TextDocument` |
| webview → host | `doSave` | immediate write + `workbench.action.files.save` |
| host → webview | `update` | external/agent edit pushed in |
| webview → host | `img` / `insertImage` | save pasted image; host replies `insertImageMarkdown` |
| host → webview | `insertImageMarkdown` | `![…](…)` |
| webview → host | `export` | `{ type: 'pdf'\|'docx'\|'html', withoutOutline? }` |
| webview → host | `command` | e.g. `office.markdown.paste` |
| webview → host | `openLink` | local / remote / `wiki:` URI |
| both | `openLinkError`, `gotoBlock`, `markdownConfig`, `viewerSettings`, `viewerSettingsSync` | links, config, settings sync |
| webview → host | `editorTheme`, `codeMirrorTheme`, `mermaidTheme`, `editMode` | persisted via `Global.updateConfig` |
| webview → host | `syncViewerSettings`, `editViewerSettings` | shared settings file |
| webview → host | `telemetry` | no-op while telemetry is disabled |
| webview → host | `editInVSCode`, `showInFolder`, `developerTool`, `openSponsor`, `openExternal` | standard actions |

To add a message: emit from the webview with a new `type`, handle it with
`handler.on('type', …)` in the provider, and (if needed) reply with `handler.emit('type', …)`.

---

## 6. Feature inventory (user perspective)

### 6.1 PDF viewer

- Opens `*.pdf` with no "open with" step (default editor).
- Navigation: first/prev/next/last, page box, thumbnails, document outline.
- Zoom: in/out, fit page/width, auto, actual size, custom scale dropdown.
- Layout: rotate CW/CCW, vertical/horizontal/wrapped scroll, single/odd/even spreads,
  presentation mode.
- Cursor: hand (pan) vs. select-text.
- Find: match case, whole word, highlight all, next/prev, result count.
- Panels: thumbnails, outline, attachments, layers, document properties (title/author/
  subject/keywords/dates/creator/producer/version/page size/linearized/file size/pages).
- Files: download, open, print.
- Theme: "theme adapt" (follow VS Code colors) and dark mode; both persist.
- Sidebar width/open state and zoom/scroll persist via `localStorage`.

### 6.2 Markdown editor

- Edit modes: `wysiwyg` (default) and `ir` (instant render); split/source preview available.
- Toolbar + context menu; keyboard shortcuts; session/scroll restore; viewer-settings sync.
- Themes: editor theme, CodeMirror (code-block) theme, Mermaid theme, Auto/light/dark.
- Rendering: KaTeX math, Mermaid diagrams, PlantUML, **Markmap mindmaps** (fenced
  ` ```markmap `), syntax highlighting.
- Markdown extensions: TOC, heading anchors, task lists/checkboxes, `==highlight==`,
  Obsidian callouts, wiki links (`[[note]]`), YAML front matter + properties pane.
- Images: workspace-absolute paths, configurable base path, paste-to-workspace, broken-link
  reporting.
- Paste (desktop, `Ctrl/Cmd+V`): "enhance paste" command inserts clipboard images/files.
- Localization: 10 `package.nls*.json` locales.

### 6.3 Export (Markdown → PDF / DOCX / HTML)

Pipeline (`src/service/markdown/markdown-pdf.js` → `html-export.js`):

1. `markdown-it` renders Markdown with plugins:
   `front-matter`, `obsidian`, `obsidian-callouts`, `mark`, `checkbox`, `anchor`, `toc`,
   `katex`, `plantuml`, `mermaid`, `markmap`.
2. `mergeHtml()` wraps the body in `template/template.html` (mustache) with export CSS.
3. If the document contains Mermaid / Markmap, the corresponding render scripts are
   appended to `<body>` (local vendored files for PDF/DOCX; CDN for standalone HTML).
4. `exportByType()`:
   - **HTML** — write the file as-is.
   - **DOCX** — Puppeteer renders to a temp page, Mermaid/Markmap/KaTeX are screenshotted to
     images, then `vscode-html-to-docx` converts.
   - **PDF** — write temp HTML, launch `puppeteer-core` (or `officetools.chromiumPath`),
     print to PDF, then add bookmarks via `outline.js` (pdf-lib).

**Chromium is required for PDF/DOCX export.** If launch fails, set
`officetools.chromiumPath`; on root/Linux add `officetools.puppeteerArgs`
(e.g. `["--no-sandbox"]`).

---

## 7. Settings (all under `officetools.*`)

| Setting | Default | Purpose |
| --- | --- | --- |
| `preventMacOptionKey` | `true` | Ignore macOS Option-key input in the editor |
| `editorTheme` | `Auto` | Editor theme (Auto/Light/Solarized/Warm Light/Dim Light/One Dark/Github Dark/Nord/Monokai/Dracula) |
| `codeMirrorTheme` | `Auto` | Code-block syntax theme |
| `mermaidTheme` | `Auto` | Mermaid theme; Auto follows editor theme |
| `editMode` | `wysiwyg` | `wysiwyg` or `ir` |
| `restoreViewState` | `true` | Restore caret focus on open (scroll always restored) |
| `workspacePathAsImageBasePath` | `false` | Treat workspace path as image base |
| `pasteImageToWorkspacePath` | `false` | Save pasted images into the workspace |
| `pasterImgPath` | `image/${fileName}/${now}.${ext}` | Paste-image path template (`workspaceDir`, `fileName`, `now`, `date`, `uuid`, `ext`) |
| `chromiumPath` | — | Chromium executable for PDF export |
| `puppeteerArgs` | `[]` | Extra Chromium args |
| `pdfMarginTop` | `25` | Default top margin for printed PDF |
| `enableTelemetry` | `false` | Telemetry (inactive: no endpoint shipped) |

Adding a setting: add the JSON schema entry in `package.json#contributes.configuration`
(and translations in each `package.nls*.json`), read it with `Global.getConfig(...)` or
`vscode.workspace.getConfiguration('officetools')`, and — for editor-time settings — push
it to the webview via the `open` payload and/or `markdownConfig` messages.

---

## 8. Extension points & recipes

### Add a markdown-it plugin for export / preview parity

1. Create `src/service/markdown/ext/markdown-it-<name>.js` exporting a default plugin `(md) => {…}`.
   See `markdown-it-mermaid.js` (fence override) and `markdown-it-markmap.js` (template div).
2. Register it in `src/service/markdown/markdown-pdf.js` with `.use(...)`.
3. If it renders client-side, vendor its runtime under `resource/markdown/dist/js/<name>/`
   (PDF/DOCX need local files) and append a `<script>` in `convertMarkdown()`. Use a CDN
   URL only for the standalone **HTML** export.
4. If DOCX needs it as an image, handle it in `html-export.js`
   (`waitFor<Name>` + `replace<Name>WithImages`, mirroring Mermaid/Markmap).

### Add an in-editor renderer (like Markmap)

- Put an ES module in `resource/markdown/` (e.g. `markmap.js`), export a setup function.
- Import and call it from `index.js` inside Vditor's `after()`; call any `schedule()` from
  the `markdownConfig` handler on theme changes.
- Observe the `#vditor` subtree with a debounced `MutationObserver` rather than fighting
  Vditor's own rendering. Inject nodes as siblings of the code block, marked
  `contenteditable="false"`, and re-apply after Vditor re-renders.

### Add a host-side command

1. Declare it in `package.json#contributes.commands` (+ `menus`/`keybindings` as needed).
2. Register in `src/extension.ts` via `registerCommand`.
3. Add i18n titles to every `package.nls*.json`.

---

## 9. Conventions & gotchas

- **Never hand-edit** `resource/markdown/dist/index.min.js` (prebuilt Vditor) or
  `resource/pdf/**` (vendored pdf.js). Change the glue files (`index.js`, `main.js`,
  `index.css`, `viewer_adjust.css`) or vendor/upgrade deliberately.
- **Vditor exposes no `customRenders` hook.** In-editor additions must observe the DOM
  (see `markmap.js`). Do not assume plugin APIs exist.
- **PDF handshake:** webview does nothing until `open` arrives; keep `init → open` intact.
- **Debounce writes:** Markdown webview→document writes must go through `documentSync.ts`
  to avoid fighting undo and creating dirty loops.
- **Web build:** anything requiring Node (`fs`, `child_process`, `puppeteer-core`,
  `chrome-finder`, `file-type`) must be behind the `shims/` stubs or desktop-only guards;
  otherwise `out/extension.web.js` breaks.
- **i18n:** every user-visible contributed string needs an entry in all 10
  `package.nls*.json`; keep the JSON valid.
- **No comments in code** unless strictly necessary (repo style).
- **Scratch dir:** `.agents/` is local noise and is excluded from the VSIX — ignore it.
- **`.vscodeignore`** excludes `src/`, `template/`, `node_modules/`, `.agents/`, `backend/`;
  `out/` is what ships. If you add a runtime asset, make sure it is copied to `out/` or
  lives under `resource/`, and is not accidentally ignored.

---

## 10. Current state (as of this writing)

- PDF viewer and Markdown editor are functional.
- **Markmap** was added: vendored `d3`, `markmap-lib`, `markmap-view` under
  `resource/markdown/dist/js/markmap/`, editor glue in `resource/markdown/markmap.js`,
  export plugin in `src/service/markdown/ext/markdown-it-markmap.js`, and script injection
  in `markdown-pdf.js` / `html-export.js`.
- **AI UI was removed** (toolbar "AI Polish", context menu, streaming wiring, i18n keys).
  `src/service/ai/*` remains as a dormant client; it is not wired to the UI.
- **OCR was removed** from this repository. Do not reintroduce OCR or a backend service
  without an explicit request.
- `activationEvents` and the `test`/`test:webview` scripts were removed; use
  `npm run build` + Extension Host for verification.

---

## 11. Where to go deeper

| Need | File |
| --- | --- |
| Full protocol tables, PDF control ids, manifest summary | `tech-report-notebook.md` |
| Developer workflow, conventions, release steps | `CONTRIBUTING.md` |
| User-facing quick start | `README.md` |
| Third-party licenses/attribution | `THIRD_PARTY_NOTICES.md` |
| Webview bridge implementation | `resource/lib/vscode.js`, `src/common/handler.ts` |
| Export pipeline | `src/service/markdown/markdown-pdf.js`, `src/service/markdown/html-export.js` |
| Markdown host logic | `src/provider/markdownEditorProvider.ts` |
| PDF host logic | `src/provider/officeViewerProvider.ts` |
| Webview glue (Markdown) | `resource/markdown/index.js`, `resource/markdown/util.js` |
| Webview glue (PDF) | `resource/pdf/main.js` |
