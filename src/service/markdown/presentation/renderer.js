const { Marp } = require('@marp-team/marp-core');
const { THEMES, THEME_MAP } = require('./themes');
const { prepareMarkdown } = require('./premark');

const THEME_IDS = THEMES.map((theme) => theme.id);
const DEFAULT_THEME = THEME_MAP.has('nordic') ? 'nordic' : THEME_IDS[0];

let marpInstance = null;

function getMarp() {
  if (marpInstance) return marpInstance;
  marpInstance = new Marp({
    html: true,
    inlineSVG: true,
    math: 'mathjax',
    emoji: { shortcode: false },
  });
  for (const theme of THEMES) {
    marpInstance.themeSet.add(theme.css);
  }
  const fallback = marpInstance.themeSet.get(DEFAULT_THEME) || marpInstance.themeSet
    .get(THEME_IDS[0]);
  if (fallback) marpInstance.themeSet.default = fallback;
  return marpInstance;
}

function summarizeTheme(theme) {
  return {
    id: theme.id,
    name: theme.name,
    tagline: theme.tagline,
    bestFor: theme.bestFor,
    fonts: theme.fonts,
    isDark: Boolean(theme.isDark),
    swatches: theme.swatches,
  };
}

function renderDeck(markdown, options = {}) {
  const prepared = prepareMarkdown(markdown, {
    defaultTheme: options.defaultTheme || DEFAULT_THEME,
    validThemes: THEME_IDS,
    themeId: options.themeId,
  });

  const marp = getMarp();
  const output = marp.render(prepared.document, { htmlAsArray: true });
  const html = Array.isArray(output.html) ? output.html : [String(output.html || '')];

  return {
    themeId: prepared.themeId,
    themeName: (THEME_MAP.get(prepared.themeId) || {}).name || prepared.themeId,
    theme: summarizeTheme(THEME_MAP.get(prepared.themeId) || THEMES[0]),
    themes: THEMES.map(summarizeTheme),
    title: prepared.title,
    author: prepared.author,
    isDeck: prepared.isDeck,
    slideCount: html.length,
    slides: html.map((svg, index) => ({ index, html: svg })),
    css: output.css || '',
    notes: Array.isArray(output.comments) ? output.comments : [],
  };
}

const STATIC_MODE_CSS = `
section [data-fragment], section [data-fragment]:not(.fragment-visible) {
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
  clip-path: none !important;
  animation: none !important;
  transition: none !important;
}
section .fragment-counter { display: none !important; }
section .animate-in > *, section .animate-zoom > *, section .animate-left > *,
section .animate-right > *, section .animate-blur > *, section .animate-pop > *,
section .stagger-list > li, section .card, section .kpi-card, section .timeline-step,
section .callout, section .meter-fill, section .formula-box, section .table-wrap,
section blockquote, section .eyebrow, section .morph-target {
  animation: none !important;
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
  clip-path: none !important;
}
section .meter-fill { transition: none !important; }
section .morph-target { view-transition-name: none !important; }
`;

function slidesMarkup(rendered, options = {}) {
  const onlyIndex = Number.isInteger(options.slideIndex) ? options.slideIndex : null;
  const slides = onlyIndex == null
    ? rendered.slides
    : [rendered.slides[onlyIndex] || rendered.slides[0]].filter(Boolean);
  const embed = options.embed ? 'true' : 'false';
  const single = onlyIndex == null ? 'false' : 'true';
  return `<div class="pm-doc" data-embed="${embed}" data-single="${single}">
${slides
  .map((slide, index) => {
    const slideIndex = onlyIndex == null ? index : onlyIndex;
    return `<section class="pm-slide-wrap" data-index="${slideIndex}"><div class="marpit">${slide.html}</div></section>`;
  })
  .join('\n')}
</div>`;
}

function buildStandaloneHtml(rendered, options = {}) {
  const title = options.title || rendered.title || 'Presentation';
  const onlyIndex = Number.isInteger(options.slideIndex) ? options.slideIndex : null;
  const notes = JSON.stringify(rendered.notes || []);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #0b0d12; color: #e2e8f0; }
  body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  .pm-doc { display: flex; flex-direction: column; gap: 28px; align-items: center; padding: 28px 16px; }
  .pm-slide-wrap { width: min(1280px, 96vw); aspect-ratio: 16 / 9; background: #111; border-radius: 14px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
  .pm-slide-wrap > .marpit { width: 100%; height: 100%; }
  .pm-slide-wrap svg[data-marpit-svg] { width: 100%; height: 100%; display: block; }
  ${rendered.css}
  ${STATIC_MODE_CSS}
  @media print {
    @page { size: 1280px 720px; margin: 0; }
    html, body { background: #fff; }
    .pm-doc { display: block; padding: 0; gap: 0; }
    .pm-slide-wrap { width: 1280px; height: 720px; aspect-ratio: auto; border-radius: 0; box-shadow: none; page-break-after: always; break-after: page; page-break-inside: avoid; break-inside: avoid; overflow: hidden; }
    .pm-slide-wrap:last-child { page-break-after: auto; break-after: auto; }
    .pm-doc[data-single="true"] .pm-slide-wrap { page-break-after: auto; break-after: auto; }
  }
</style>
</head>
<body>
${slidesMarkup(rendered, { slideIndex: onlyIndex, embed: options.embed })}
${options.script === false ? '' : `<script>window.__PM_NOTES__ = ${notes};</script>`}
</body>
</html>`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = {
  renderDeck,
  buildStandaloneHtml,
  slidesMarkup,
  STATIC_MODE_CSS,
  getMarp,
  THEME_IDS,
  DEFAULT_THEME,
};
