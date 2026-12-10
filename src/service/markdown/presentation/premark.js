const SLIDE_BREAK = /^\s*---\s*$/;
const FENCE = /^(```|~~~)/;
const FENCED_DIV = /^\s*:{3,}\s*(.*)$/;

const THEME_ALIASES = {
  light: 'nordic',
  minimal: 'nordic',
  dark: 'keynote',
  night: 'keynote',
  academic: 'theorem',
  math: 'theorem',
  technical: 'blueprint',
  engineering: 'blueprint',
  warm: 'atelier',
  swiss: 'swiss',
  corporate: 'executive',
  terminal: 'obsidian',
  editorial: 'monograph',
  beamer: 'beamer-madrid',
  metropolis: 'metropolis',
};

const LAYOUT_ALIASES = {
  columns: 'row',
  cols: 'row',
  splits: 'row',
  'two-column': 'row',
  col: 'stack',
  column: 'stack',
  slide: 'section',
  title: 'lead',
  cover: 'lead',
  hero: 'lead',
  center: 'centered',
  maths: 'theorem',
};

function stripQuotes(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function coerceScalar(value) {
  const raw = stripQuotes(value);
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (raw === 'null' || raw === '~') return null;
  if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
  return raw;
}

function parseFrontmatter(markdown) {
  const normalized = String(markdown || '').replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  if (lines[0]?.trim() !== '---') {
    return { frontmatter: {}, raw: '', body: normalized };
  }
  let end = 1;
  while (end < lines.length && lines[end].trim() !== '---') end++;
  if (end >= lines.length) {
    return { frontmatter: {}, raw: '', body: normalized };
  }

  const data = {};
  for (const line of lines.slice(1, end)) {
    const match = line.match(/^([A-Za-z0-9_.-]+)\s*:\s*(.*)$/);
    if (!match) continue;
    data[match[1]] = coerceScalar(match[2]);
  }

  return {
    frontmatter: data,
    raw: lines.slice(0, end + 1).join('\n'),
    body: lines.slice(end + 1).join('\n'),
  };
}

function splitSlides(body) {
  const lines = String(body || '').replace(/\r\n/g, '\n').split('\n');
  const slides = [];
  let buffer = [];
  let fenceChar = '';

  for (const line of lines) {
    const fenceMatch = line.trim().match(FENCE);
    if (fenceMatch) {
      if (!fenceChar) fenceChar = fenceMatch[1];
      else if (fenceChar === fenceMatch[1]) fenceChar = '';
    }
    if (!fenceChar && SLIDE_BREAK.test(line)) {
      slides.push(buffer.join('\n'));
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  slides.push(buffer.join('\n'));
  return slides.map((slide) => slide.replace(/^\n+|\n+$/g, '')).filter((slide, index, all) => {
    return slide.length > 0 || all.length === 1;
  });
}

function slideTitle(rawBody, index) {
  const withoutComments = rawBody.replace(/<!--[\s\S]*?-->/g, '');
  const heading = withoutComments.match(/^\s{0,3}#{1,3}\s+(.+)$/m);
  if (heading) {
    return heading[1]
      .replace(/`/g, '')
      .replace(/[*_]/g, '')
      .trim();
  }
  const bold = withoutComments.match(/\*\*([^*]+)\*\*/);
  if (bold) return bold[1].trim();
  return `Slide ${index + 1}`;
}

function slideClass(rawBody) {
  const match = rawBody.match(/<!--\s*_class\s*:\s*([^>]+?)\s*-->/);
  return match ? match[1].trim() : '';
}

function slideNotes(rawBody) {
  const notes = [];
  const blockRegex = /^:{3,}\s*notes\s*$([\s\S]*?)^:{3,}\s*$/gm;
  let match;
  while ((match = blockRegex.exec(rawBody)) !== null) {
    notes.push(match[1].trim());
  }
  return notes.join('\n\n').trim();
}

function parseClassSpec(spec) {
  const classes = [];
  let fragment = false;
  let anim = '';

  const attrMatch = spec.match(/\{([^}]*)\}/);
  const attrBody = attrMatch ? attrMatch[1] : '';
  const plain = spec.replace(/\{[^}]*\}/g, ' ');

  for (const token of plain.split(/\s+/)) {
    if (!token) continue;
    if (token === 'fragment' || token === 'step') {
      fragment = true;
      continue;
    }
    if (token.startsWith('anim:')) {
      anim = token.slice(5);
      continue;
    }
    const cls = LAYOUT_ALIASES[token] || token.replace(/^\./, '');
    if (cls) classes.push(cls);
  }

  for (const token of attrBody.split(/\s+/)) {
    if (!token) continue;
    if (token.startsWith('.')) {
      const cls = token.slice(1);
      classes.push(LAYOUT_ALIASES[cls] || cls);
    } else if (token.startsWith('anim=') || token.startsWith('anim:')) {
      anim = token.split(/[=:]/)[1] || '';
    }
  }

  return { classes, fragment, anim };
}

function expandFencedDivs(body) {
  const lines = String(body || '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const stack = [];
  let fenceChar = '';

  for (const line of lines) {
    const fenceMatch = line.trim().match(FENCE);
    if (fenceMatch) {
      if (!fenceChar) fenceChar = fenceMatch[1];
      else if (fenceChar === fenceMatch[1]) fenceChar = '';
      out.push(line);
      continue;
    }
    if (fenceChar) {
      out.push(line);
      continue;
    }

    const divMatch = line.match(FENCED_DIV);
    if (!divMatch) {
      out.push(line);
      continue;
    }

    const spec = divMatch[1].trim();
    if (!spec || spec === 'end') {
      if (stack.length > 0) {
        stack.pop();
        out.push('');
        out.push('</div>');
        out.push('');
      }
      continue;
    }

    const { classes, fragment, anim } = parseClassSpec(spec);
    const attrs = [];
    if (fragment) attrs.push('data-fragment');
    if (anim) attrs.push(`data-anim="${anim}"`);
    const classAttr = classes.length > 0 ? ` class="${classes.join(' ')}"` : '';
    const attrText = attrs.length > 0 ? ` ${attrs.join(' ')}` : '';
    out.push('');
    out.push(`<div${classAttr}${attrText}>`);
    out.push('');
    stack.push(spec);
  }

  while (stack.length > 0) {
    stack.pop();
    out.push('');
    out.push('</div>');
  }

  return out.join('\n');
}

function expandNotes(body) {
  const notes = [];
  const replaced = body.replace(/^:{3,}\s*notes\s*$([\s\S]*?)^:{3,}[ \t]*$/gm, (_, inner) => {
    const text = inner.replace(/^\n+|\n+$/g, '');
    if (!text) return '';
    notes.push(text);
    return `\n\n<!--\n${text.replace(/-->/g, '-- >')}\n-->\n\n`;
  });
  return { body: replaced, notes };
}

function summarizeHeadings(slides) {
  const entries = [];
  slides.forEach((slide, index) => {
    const className = slideClass(slide);
    if (/\b(lead|closing)\b/.test(className)) return;
    const title = slideTitle(slide, index);
    if (/^Slide \d+$/.test(title)) return;
    entries.push({ title, className });
  });
  return entries;
}

function buildAgenda(slides) {
  const entries = summarizeHeadings(slides);
  if (entries.length === 0) return '';
  const rows = entries
    .map((entry, index) => {
      const num = String(index + 1).padStart(2, '0');
      return `<div class="agenda-item"><span class="agenda-num">${num}</span><span>${escapeHtml(entry.title)}</span></div>`;
    })
    .join('\n');
  return `<div class="agenda-list">\n${rows}\n</div>`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function expandPlaceholders(body) {
  if (!/\{\{\s*(agenda|toc|outline)\s*\}\}/i.test(body)) return body;
  const slides = splitSlides(body);
  const agenda = buildAgenda(slides);
  return body.replace(/\{\{\s*(agenda|toc|outline)\s*\}\}/gi, agenda);
}

function expandTrailingFragments(body) {
  return body
    .split('\n')
    .map((line) => {
      const match = line.match(/^(\s*(?:[-*+]|\d+\.)\s+)(.+?)\s+\^\s*$/);
      if (!match) return line;
      return `${match[1]}<span data-fragment>${match[2]}</span>`;
    })
    .join('\n');
}

function prepareMarkdown(markdown, options = {}) {
  const parsed = parseFrontmatter(markdown);
  const { body: withoutNotes, notes } = expandNotes(parsed.body);
  const expanded = expandTrailingFragments(
    expandFencedDivs(expandPlaceholders(withoutNotes)),
  );

  const frontmatter = parsed.frontmatter || {};
  const requestedTheme = typeof frontmatter.theme === 'string' ? frontmatter.theme.trim() : '';
  let themeId = THEME_ALIASES[requestedTheme] || requestedTheme || options.defaultTheme || 'nordic';
  if (options.themeId && typeof options.themeId === 'string') {
    themeId = THEME_ALIASES[options.themeId] || options.themeId;
  }
  if (Array.isArray(options.validThemes) && !options.validThemes.includes(themeId)) {
    themeId = options.defaultTheme || 'nordic';
  }

  const directiveKeys = ['paginate', 'header', 'footer', 'size', 'class', 'lang', 'color', 'backgroundColor'];
  const directives = [`marp: true`, `theme: ${themeId}`];
  for (const key of directiveKeys) {
    if (frontmatter[key] !== undefined && frontmatter[key] !== null && frontmatter[key] !== '') {
      directives.push(`${key}: ${frontmatter[key]}`);
    }
  }

  const document = `---\n${directives.join('\n')}\n---\n\n${expanded.trim()}\n`;

  return {
    document,
    frontmatter,
    themeId,
    notes,
    isDeck:
      frontmatter.marp === true ||
      frontmatter.presentation === true ||
      frontmatter.deck === true ||
      /<!--\s*_class\s*:/.test(parsed.body) ||
      /^:{3,}\s*(columns|row|card|kpi|bento|agenda|timeline|split)/m.test(parsed.body) ||
      /\{\{\s*(agenda|toc|outline)\s*\}\}/i.test(parsed.body),
    title:
      typeof frontmatter.title === 'string' && frontmatter.title
        ? frontmatter.title
        : 'Presentation',
    author: typeof frontmatter.author === 'string' ? frontmatter.author : '',
    rawBody: parsed.body,
  };
}

module.exports = {
  parseFrontmatter,
  splitSlides,
  slideTitle,
  slideClass,
  slideNotes,
  expandFencedDivs,
  expandPlaceholders,
  prepareMarkdown,
  escapeHtml,
  THEME_ALIASES,
};
