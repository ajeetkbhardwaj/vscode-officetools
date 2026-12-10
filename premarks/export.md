# Export — Standalone HTML & PDF

Open the export dialog:
- Preview panel ▶ **Export PDF** / **Export HTML**
- Command Palette → **Export Presentation (PDF / HTML)**

---

## Standalone HTML (`*.slides.html`)

- Single self-contained file — works offline
- Includes theme CSS, fonts (Google Fonts CDN), Mermaid (CDN), Markmap (CDN)
- Slides rendered as SVG in a vertical scroll
- Speaker notes embedded (press `S` in browser to toggle)
- Opens in any browser — no server needed

**Output name**: `<filename>.slides.html` next to the source `.md`.

---

## PDF (`*.pdf`)

- One PDF page per slide (1280×720 pt = 16:9)
- Pages merged into a single PDF via `pdf-lib`
- Bookmarks/outline generated from slide headings (level 1–3)
- Fonts embedded (Inter, JetBrains Mono, theme fonts)
- Print CSS ensures:
  - All fragments visible
  - Animations disabled
  - Morph transitions disabled
  - Colours exact (`print-color-adjust: exact`)

**Output name**: `<filename>.pdf` next to the source `.md`.

---

## Chromium requirement

PDF export uses `puppeteer-core` to render each slide in headless Chromium.

**If export fails**:
1. Install Chromium/Chrome/Edge/Brave
2. Or set `officetools.chromiumPath` to the executable:
   ```json
   "officetools.chromiumPath": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
   ```
3. On Linux/root, you may need:
   ```json
   "officetools.puppeteerArgs": ["--no-sandbox", "--disable-setuid-sandbox"]
   ```

**Supported channels**: `chrome`, `chromium`, `msedge`, `brave`, `vivaldi`, `opera`.

---

## Export settings

| Setting | Default | Description |
| --- | --- | --- |
| `officetools.chromiumPath` | auto-detect | Path to Chromium executable |
| `officetools.puppeteerArgs` | `[]` | Extra launch flags |
| `officetools.pdfMarginTop` | `25` | Top margin (mm) for PDF print |

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| "No Chromium found" | Install Chrome or set `chromiumPath` |
| "Timeout rendering slide" | Increase timeout via `puppeteerArgs`, simplify Mermaid/Markmap |
| Fonts missing in PDF | Ensure theme fonts load (network access for Google Fonts) |
| Outline missing | Headings must be level 1–3 (`#`, `##`, `###`) |
| Mermaid not rendered | Check `mermaid.min.js` vendored path; network for HTML export |

---

## Programmatic export (extension API)

```ts
await vscode.commands.executeCommand('office.markdown.exportPresentation');
// Prompts for PDF / HTML, exports active editor
```

---

Next: [`building-blocks.md`](./building-blocks.md)