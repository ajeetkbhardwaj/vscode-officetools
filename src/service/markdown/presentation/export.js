const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { renderDeck, buildStandaloneHtml } = require('./renderer');

function resolveVendoredMermaidPath() {
  let dir = __dirname;
  for (let i = 0; i < 6; i++) {
    const candidate = path.join(dir, 'resource', 'markdown', 'dist', 'js', 'mermaid', 'mermaid.min.js');
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // keep walking up
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return '';
}

const MERMAID_BOOT = `<script>
(function () {
  function renderMermaid() {
    if (!window.mermaid) return;
    var nodes = Array.prototype.slice.call(
      document.querySelectorAll('pre > code.language-mermaid, pre > code.lang-mermaid')
    );
    if (!nodes.length) return;
    nodes.forEach(function (code) {
      var pre = code.closest('pre');
      if (!pre) return;
      var holder = document.createElement('div');
      holder.className = 'mermaid';
      holder.textContent = code.textContent || '';
      pre.replaceWith(holder);
    });
    try {
      window.mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
      window.mermaid.run({ querySelector: '.mermaid' });
    } catch (error) {
      console.error('mermaid render failed', error);
    }
  }
  if (document.readyState === 'complete') renderMermaid();
  else window.addEventListener('load', renderMermaid);
})();
</script>`;

const MERMAID_CDN = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js';

function resolveTarget(uri, suffix, ext) {
  const parsed = path.parse(uri.fsPath);
  const base = suffix ? `${parsed.name}.${suffix}.${ext}` : `${parsed.name}.${ext}`;
  return path.join(parsed.dir, base);
}

async function exportPresentation(uri, markdown, type, config = {}) {
  const rendered = renderDeck(markdown);
  if (!rendered.slides.length) {
    throw new Error('No slides to export.');
  }

  if (type === 'html') {
    const html = buildStandaloneHtml(rendered, {
      title: rendered.title,
      embed: true,
      script: false,
    }).replace('</body>', () => `<script src="${MERMAID_CDN}"></script>${MERMAID_BOOT}\n</body>`);
    const target = resolveTarget(uri, 'slides', 'html');
    fs.writeFileSync(target, html, 'utf8');
    return target;
  }

  if (type === 'pdf') {
    const target = resolveTarget(uri, '', 'pdf');
    await printPdf(rendered, target, config);
    return target;
  }

  throw new Error(`Unsupported presentation export type: ${type}`);
}

async function printPdf(rendered, targetPath, config = {}) {
  const puppeteer = require('puppeteer-core');
  const { PDFDocument } = require('pdf-lib');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'officetools-slides-'));
  const mermaidPath = resolveVendoredMermaidPath();
  let mermaidTag = '';
  if (mermaidPath) {
    const copy = path.join(tmpDir, 'mermaid.min.js');
    fs.copyFileSync(mermaidPath, copy);
    mermaidTag = `<script src="${pathToFileURL(copy).href}"></script>${MERMAID_BOOT}`;
  }

  const executablePath = config.executablePath || undefined;
  const args = ['--allow-file-access-from-files', ...(config.puppeteerArgs || [])];
  const browser = await puppeteer.launch({ headless: true, executablePath, args });
  const merged = await PDFDocument.create();

  try {
    const page = await browser.newPage();
    for (let index = 0; index < rendered.slides.length; index++) {
      const html = buildStandaloneHtml(rendered, {
        title: rendered.title,
        embed: true,
        script: false,
        slideIndex: index,
      }).replace('</body>', () => `${mermaidTag}\n</body>`);
      const slideFile = path.join(tmpDir, `slide-${index}.html`);
      fs.writeFileSync(slideFile, html, 'utf8');

      await page.goto(pathToFileURL(slideFile).href, { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      });
      await page.waitForFunction(() => {
        const nodes = Array.from(document.querySelectorAll('.mermaid'));
        return nodes.length === 0 || nodes.every((node) => node.querySelector('svg'));
      }, { timeout: 8000 }).catch(() => undefined);

      const slidePdf = await page.pdf({
        width: '1280px',
        height: '720px',
        printBackground: true,
        pageRanges: '1',
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
      });
      const source = await PDFDocument.load(Buffer.from(slidePdf));
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach((pdfPage) => merged.addPage(pdfPage));
    }

    const bytes = await merged.save();
    fs.writeFileSync(targetPath, Buffer.from(bytes));
  } finally {
    await browser.close().catch(() => undefined);
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

module.exports = {
  exportPresentation,
  printPdf,
  MERMAID_BOOT,
};
