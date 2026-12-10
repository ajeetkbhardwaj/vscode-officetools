import { randomBytes } from 'crypto';
import { parse } from 'path';
import * as vscode from 'vscode';
import { Output } from '@/common/Output';
import { exportPresentation, renderPresentation, slidesMarkup, STATIC_MODE_CSS } from './presentation';
import { Holder } from './holder';
import { MarkdownService } from '../markdownService';

const DEBOUNCE_MS = 350;
const TYPE = 'officetools.presentationPreview';

let panel: vscode.WebviewPanel | undefined;
let boundUri: vscode.Uri | undefined;
let changeSubscription: vscode.Disposable | undefined;
let renderTimer: NodeJS.Timeout | undefined;
let extensionContext: vscode.ExtensionContext | undefined;

function shellHtml(webview: vscode.Webview): string {
    const nonce = randomBytes(16).toString('hex');
    const styleNonce = randomBytes(16).toString('hex');
    const cspSource = webview.cspSource;
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${cspSource} https://fonts.googleapis.com 'nonce-${styleNonce}'; font-src https://fonts.gstatic.com; script-src ${cspSource} 'nonce-${nonce}';" />
<style nonce="${styleNonce}">
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; height: 100%; }
  body {
    display: flex; flex-direction: column;
    background: var(--vscode-editor-background, #1e1e1e);
    color: var(--vscode-foreground, #cccccc);
    font-family: var(--vscode-font-family, system-ui, sans-serif);
    font-size: var(--vscode-font-size, 13px);
  }
  .pv-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 6px 12px; flex: 0 0 auto;
    background: var(--vscode-editorWidget-background, #252526);
    border-bottom: 1px solid var(--vscode-widget-border, #454545);
  }
  .pv-title { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
  #pv-name { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #pv-meta { color: var(--vscode-descriptionForeground, #999); white-space: nowrap; }
  #pv-page {
    font-family: var(--vscode-editor-font-family, monospace); font-size: 11px;
    color: var(--vscode-descriptionForeground, #999);
    border: 1px solid var(--vscode-widget-border, #454545); border-radius: 4px; padding: 1px 6px;
  }
  .pv-actions { display: flex; gap: 6px; flex: 0 0 auto; }
  .pv-actions button {
    background: var(--vscode-button-secondaryBackground, #3a3d41);
    color: var(--vscode-button-secondaryForeground, #ffffff);
    border: 1px solid transparent; border-radius: 2px;
    padding: 3px 10px; cursor: pointer;
    font-family: inherit; font-size: 12px;
  }
  .pv-actions button:hover { background: var(--vscode-button-secondaryHoverBackground, #45494e); }
  .pv-actions button[aria-pressed="true"] {
    background: var(--vscode-button-background, #0e639c);
    color: var(--vscode-button-foreground, #ffffff);
  }
  #pv-scroll { flex: 1 1 auto; overflow: auto; position: relative; padding: 16px; }
  .pm-doc {
    display: flex; flex-direction: column; gap: 16px;
    align-items: center; width: 100%;
  }
  .pm-slide-wrap {
    position: relative;
    width: min(960px, 100%);
    aspect-ratio: 16 / 9;
    background: #fff; border-radius: 8px; overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,.12);
  }
  .pm-slide-wrap.is-dark { background: #1a1a2e; color: #e6edf3; }
  .pm-slide-wrap > .marpit { width: 100%; height: 100%; }
  .pm-slide-wrap svg[data-marpit-svg] { width: 100%; height: 100%; display: block; }
  .pm-slide-wrap::after {
    content: attr(data-index);
    position: absolute; left: 12px; bottom: 10px;
    font: 600 11px/1 var(--vscode-editor-font-family, monospace);
    color: rgba(0,0,0,.4);
    background: rgba(255,255,255,.9); padding: 4px 8px; border-radius: 4px;
    opacity: 0; transition: opacity .15s;
  }
  .pm-slide-wrap.is-dark::after { color: rgba(255,255,255,.6); background: rgba(0,0,0,.7); }
  .pm-slide-wrap:hover::after { opacity: 1; }
  .pm-slide-wrap::before {
    content: attr(data-label);
    position: absolute; right: 12px; top: 10px; z-index: 2;
    font: 600 11px/1 var(--vscode-editor-font-family, monospace);
    color: rgba(0,0,0,.5); background: rgba(255,255,255,.9);
    padding: 4px 8px; border-radius: 4px; display: none;
  }
  .pm-slide-wrap.is-dark::before { color: rgba(255,255,255,.7); background: rgba(0,0,0,.7); }
  body.show-notes .pm-slide-wrap::before { display: block; }
  .pv-note {
    width: min(960px, 92%); margin: -18px auto 0;
    background: var(--vscode-editorWidget-background, #252526);
    border: 1px solid var(--vscode-widget-border, #454545);
    border-radius: 8px; padding: 12px 16px;
    color: var(--vscode-descriptionForeground, #999);
    white-space: pre-wrap; font-size: 12px; line-height: 1.5;
    display: none;
  }
  body.show-notes .pv-note { display: block; }
  .pv-empty {
    margin: auto; text-align: center; color: var(--vscode-descriptionForeground, #999);
    max-width: 460px; line-height: 1.6;
  }
  .pv-empty strong { color: var(--vscode-foreground, #ccc); }
</style>
<style id="pv-deck-css" nonce="${styleNonce}"></style>
</head>
<body>
<header class="pv-bar">
  <div class="pv-title">
    <span id="pv-name">Presentation preview</span>
    <span id="pv-meta"></span>
    <span id="pv-page">–</span>
  </div>
  <div class="pv-actions">
    <button id="pv-notes" aria-pressed="false" title="Show speaker notes">Notes</button>
    <button data-export="pdf" title="Export one PDF page per slide">Export PDF</button>
    <button data-export="html" title="Export a standalone HTML deck">Export HTML</button>
  </div>
</header>
<div id="pv-scroll">
  <div id="pv-doc" class="pm-doc"></div>
  <div id="pv-empty" class="pv-empty" hidden>
    <strong>No slides yet.</strong><br />
    Add <code>marp: true</code> to the front matter, or use
    <em>Insert slide layout</em> to add a slide.
  </div>
</div>
<script nonce="${nonce}">
(function () {
  var vscode = acquireVsCodeApi();
  var doc = document.getElementById('pv-doc');
  var empty = document.getElementById('pv-empty');
  var deckCss = document.getElementById('pv-deck-css');
  var nameEl = document.getElementById('pv-name');
  var metaEl = document.getElementById('pv-meta');
  var pageEl = document.getElementById('pv-page');
  var notes = [];
  var observer = null;

  function labelSlides() {
    var wraps = doc.querySelectorAll('.pm-slide-wrap');
    wraps.forEach(function (wrap, i) {
      wrap.setAttribute('data-index', String(i + 1) + '/' + wraps.length);
      wrap.setAttribute('data-label', 'Notes');
    });
    if (observer) observer.disconnect();
    if (!wraps.length) { pageEl.textContent = '–'; return; }
    pageEl.textContent = '1/' + wraps.length;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Number(entry.target.getAttribute('data-index')) || 1;
          pageEl.textContent = idx + '/' + wraps.length;
        }
      });
    }, { root: document.getElementById('pv-scroll'), threshold: 0.5 });
    wraps.forEach(function (wrap) { observer.observe(wrap); });
  }

  function attachNotes() {
    doc.querySelectorAll('.pv-note').forEach(function (n) { n.remove(); });
    if (!document.body.classList.contains('show-notes')) return;
    var wraps = doc.querySelectorAll('.pm-slide-wrap');
    wraps.forEach(function (wrap, i) {
      var text = (notes[i] || []).join('\\n\\n').trim();
      if (!text) return;
      var el = document.createElement('div');
      el.className = 'pv-note';
      el.textContent = text;
      wrap.insertAdjacentElement('afterend', el);
    });
  }

  window.addEventListener('message', function (event) {
    var msg = event.data || {};
    if (msg.type === 'render') {
      deckCss.textContent = msg.css || '';
      doc.innerHTML = msg.slidesHtml || '';
      notes = msg.notes || [];
      nameEl.textContent = msg.title || 'Presentation preview';
      metaEl.textContent = msg.slideCount
        ? msg.slideCount + ' slides' + (msg.themeName ? ' · ' + msg.themeName : '')
        : '';
      empty.hidden = !!(msg.slideCount > 0);
      labelSlides();
      attachNotes();
      document.getElementById('pv-scroll').scrollTop = 0;
    }
  });

  document.getElementById('pv-notes').addEventListener('click', function () {
    var on = document.body.classList.toggle('show-notes');
    this.setAttribute('aria-pressed', on ? 'true' : 'false');
    attachNotes();
  });

  document.querySelectorAll('[data-export]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      vscode.postMessage({ type: 'export', format: btn.getAttribute('data-export') });
    });
  });
})();
</script>
</body>
</html>`;
}

function renderNow(document: vscode.TextDocument): void {
    if (!panel) {
        return;
    }
    const markdown = document.getText();
    const rendered = renderPresentation(markdown);
    panel.webview.postMessage({
        type: 'render',
        title: rendered.title || parse(document.uri.fsPath).name,
        themeName: rendered.themeName,
        slideCount: rendered.slideCount || 0,
        css: `${rendered.css || ''}\n${STATIC_MODE_CSS}`,
        slidesHtml: slidesMarkup(rendered),
        notes: rendered.notes || [],
    });
}

function scheduleRender(document: vscode.TextDocument): void {
    if (renderTimer) {
        clearTimeout(renderTimer);
    }
    renderTimer = setTimeout(() => {
        renderTimer = undefined;
        renderNow(document);
    }, DEBOUNCE_MS);
}

function watchDocument(document: vscode.TextDocument): void {
    changeSubscription?.dispose();
    boundUri = document.uri;
    changeSubscription = vscode.workspace.onDidChangeTextDocument((event) => {
        if (event.document.uri.toString() !== boundUri?.toString()) {
            return;
        }
        if (event.contentChanges.length === 0) {
            return;
        }
        scheduleRender(event.document);
    });
}

async function runExport(format: string): Promise<void> {
    if (!boundUri) {
        return;
    }
    const document = vscode.workspace.textDocuments.find(
        (candidate) => candidate.uri.toString() === boundUri?.toString(),
    );
    if (!document) {
        vscode.window.showErrorMessage('The presentation document is no longer open.');
        return;
    }
    const type = format === 'html' ? 'html' : 'pdf';
    try {
        const config = new MarkdownService(extensionContext!).getConfig({ type });
        const target = await exportPresentation(boundUri, document.getText(), type, config);
        vscode.window.showInformationMessage(`Presentation exported: ${parse(target).base}`);
    } catch (error) {
        Output.log(error);
        vscode.window.showErrorMessage(
            `Presentation export failed: ${(error as Error)?.message || error}`,
        );
    }
}

export function openPresentationPreview(context: vscode.ExtensionContext): void {
    extensionContext = context;
    const document = Holder.activeDocument;
    if (!document) {
        vscode.window.showInformationMessage(
            'Open a Markdown file in the OfficeTools editor to preview a presentation.',
        );
        return;
    }

    if (panel) {
        panel.reveal(vscode.ViewColumn.Beside, true);
        watchDocument(document);
        renderNow(document);
        return;
    }

    panel = vscode.window.createWebviewPanel(
        TYPE,
        'Presentation preview',
        vscode.ViewColumn.Beside,
        {
            enableScripts: true,
            retainContextWhenHidden: true,
            localResourceRoots: [],
        },
    );
    panel.webview.html = shellHtml(panel.webview);
    panel.webview.onDidReceiveMessage((message) => {
        if (message?.type === 'export') {
            void runExport(String(message.format || 'pdf'));
        }
    });
    panel.onDidDispose(() => {
        changeSubscription?.dispose();
        changeSubscription = undefined;
        boundUri = undefined;
        panel = undefined;
    });
    panel.onDidChangeViewState((event) => {
        if (event.webviewPanel.visible && boundUri) {
            const document = vscode.workspace.textDocuments.find(
                (candidate) => candidate.uri.toString() === boundUri?.toString(),
            );
            if (document) {
                renderNow(document);
            }
        }
    });

    watchDocument(document);
    renderNow(document);
}

export function closePresentationPreview(): void {
    panel?.dispose();
}
