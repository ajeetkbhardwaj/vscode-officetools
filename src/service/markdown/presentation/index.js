const { renderDeck, buildStandaloneHtml, slidesMarkup, STATIC_MODE_CSS } = require('./renderer');
const { exportPresentation } = require('./export');
const { prepareMarkdown, parseFrontmatter, splitSlides, THEME_ALIASES } = require('./premark');
const { THEMES, THEME_MAP } = require('./themes');

function renderPresentation(markdown, options = {}) {
  return renderDeck(markdown, options);
}

function isPresentationDocument(markdown) {
  const prepared = prepareMarkdown(markdown);
  return prepared.isDeck;
}

module.exports = {
  renderPresentation,
  renderDeck,
  buildStandaloneHtml,
  slidesMarkup,
  STATIC_MODE_CSS,
  exportPresentation,
  isPresentationDocument,
  prepareMarkdown,
  parseFrontmatter,
  splitSlides,
  THEMES,
  THEME_MAP,
  THEME_ALIASES,
};
