# Reference — Commands, Settings, Limits & File Map

---

## Commands

| Command | Title | Keybinding | When |
|---|---|---|---|
| `office.markdown.previewPresentation` | Preview Presentation | `⌘⌥P` / `Ctrl+Alt+P` | Markdown custom editor active |
| `office.markdown.newPresentation` | New Presentation from Template | — | — |
| `office.markdown.insertSlide` | Insert Slide Layout or Template | — | Markdown custom editor active |
| `office.markdown.exportPresentation` | Export Presentation (PDF / HTML) | — | Markdown custom editor active |
| `office.markdown.switch` | Switch Markdown Editor | `⌃⌥E` / `Ctrl+Alt+E` | Markdown editor |
| `office.markdown.paste` | Enhance Paste in Markdown | `⌘V` / `Ctrl+V` | Markdown editor, text focus |

---

## Settings (`officetools.*` namespace)

| Setting | Default | Scope | Description |
|---|---|---|---|
| `preventMacOptionKey` | `true` | Workspace | Ignore Option key in editor |
| `editorTheme` | `Auto` | Workspace | Editor UI theme |
| `codeMirrorTheme` | `Auto` | Workspace | Code block theme |
| `mermaidTheme` | `Auto` | Workspace | Mermaid diagram theme |
| `editMode` | `wysiwyg` | Workspace | `wysiwyg` or `ir` |
| `restoreViewState` | `true` | Workspace | Restore caret focus on open |
| `workspacePathAsImageBasePath` | `false` | Workspace | Workspace-relative image paths |
| `pasteImageToWorkspacePath` | `false` | Workspace | Save pasted images to workspace |
| `pasterImgPath` | `image/${fileName}/${now}.${ext}` | Workspace | Paste image path template |
| `chromiumPath` | *auto* | Workspace | Chromium executable for PDF export |
| `puppeteerArgs` | `[]` | Workspace | Extra Chromium launch flags |
| `pdfMarginTop` | `25` | Workspace | PDF top margin (mm) |
| `enableTelemetry` | `false` | Workspace | Telemetry (inactive) |

---

## File map (presentation-related)

```
src/
  service/markdown/presentation/
    index.js              # Public API: renderPresentation, slidesMarkup, STATIC_MODE_CSS, exportPresentation, themes, templates, snippets
    renderer.js           # Marp wrapper, renderDeck(), buildStandaloneHtml(), slidesMarkup()
    premark.js            # Front matter parse, ::: sugar, placeholders, ^ fragments, ::: notes
    export.js             # PDF (per-slide + merge) + HTML export
    themes.js             # 14 theme CSS + aliases
    templates.js          # 24 full-deck templates (markdown + metadata)
    snippets.js           # 54 slide snippets (categorized)
  presentationPreview.ts  # Host webview panel for preview
  presentationCommands.ts # Commands: preview, new, insert, export
provider/
  markdownEditorProvider.ts # Webview handlers: presentationRender, presentationExport
resource/markdown/
  index.html              # Editor shell (loads Vditor)
  index.js                # Editor init, binds handlers
  util.js                 # Toolbar + context menu (insert-slide, preview)
  index.css               # Editor styles + web-hiding rules
  presentation/           # Theme assets
    theme.css             # 31 KB — all component/animation/fragment styles
    covers/*.jpg          # 5 cover images
    showcase.md           # 18-slide feature demo
```

---

## Troubleshooting

| Issue | Cause | Fix |
|---|---|---|
| Preview panel empty | Not a deck (no `marp: true`, no `_class`, no `:::`) | Add `marp: true` to front matter or use a snippet |
| Fragments invisible in preview | CSS hides `[data-fragment]` by default | Preview panel injects `STATIC_MODE_CSS` to reveal all |
| Fragments invisible in PDF/HTML | Same — export uses static CSS | Already handled |
| Mermaid not rendering in PDF | Vendored `mermaid.min.js` not found | Runs from `resource/markdown/dist/js/mermaid/` |
| Chromium not found | `puppeteer-core` needs browser | Set `officetools.chromiumPath` or install Chrome |
| Theme not changing | Cached CSS | Toggle preview or edit front matter `theme:` |
| `{{agenda}}` empty | No headings, or all slides are `lead`/`closing`/`section`/`standout` | Add headings to non-section slides |

---

## Known limits / Not ported

These features exist in the upstream premarks reference (`.abin/premarks/`) but are **not** in this port:

| Feature | Status |
|---|---|
| PPTX export | Removed by design (HTML + PDF only) |
| `transition:` directives | Parsed but become presenter notes; keyframes exist in CSS but not applied |
| `style: |` block scalar front matter | Not parsed — use inline `style: "..."` (also not forwarded to Marp) |
| `size:` front matter | Accepted but ignored — output fixed 16:9 |
| Morphing (`data-morph-name`) | CSS keyframes exist; View Transitions JS not wired in preview |
| `data-count-to` counters in preview | CSS exists; JS animation runs only on page load in browser |
| Slide-to-slide transitions (`fade`, `rise`, `veil`, etc.) | Keyframes defined in theme.css; not triggered |
| Web (vscode.dev) presentation preview | Desktop-only — uses `vscode.window.createWebviewPanel` |
| AI Polish / OCR | Removed from this fork |

---

## Version history

| Version | Changes |
|---|---|
| `0.0.2` | Presentation preview panel, template/snippet insert, 54 snippets, 24 templates, static export CSS, removed PPTX/overlay presenter |
| `0.0.1` | Initial PDF viewer + Markdown editor |

---

## Contributing

See `CONTRIBUTING.md` for build, test, and release workflow.  
All user-visible strings in `package.nls*.json` (10 locales).  
No comments in code unless strictly necessary.

---

## Licenses

Third-party vendors in `resource/markdown/dist/` and `resource/pdf/` — see `THIRD_PARTY_NOTICES.md`.

---

End of Premark skills documentation.