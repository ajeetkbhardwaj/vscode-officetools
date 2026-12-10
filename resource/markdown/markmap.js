const SCRIPTS = [
    './dist/js/markmap/d3.min.js',
    './dist/js/markmap/markmap-lib.min.js',
    './dist/js/markmap/markmap-view.min.js',
];

let loadPromise = null;

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const selector = `script[data-office-markmap="${src}"]`;
        const existing = document.querySelector(selector);
        if (existing) {
            if (existing.dataset.loaded === 'true') {
                resolve();
                return;
            }
            existing.addEventListener('load', () => resolve());
            existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)));
            return;
        }
        const script = document.createElement('script');
        script.src = new URL(src, import.meta.url).href;
        script.dataset.officeMarkmap = src;
        script.onload = () => {
            script.dataset.loaded = 'true';
            resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(script);
    });
}

function ensureLoaded() {
    if (window.markmap && window.markmap.Markmap && window.markmap.Transformer) {
        return Promise.resolve();
    }
    if (!loadPromise) {
        loadPromise = (async () => {
            for (const src of SCRIPTS) {
                await loadScript(src);
            }
        })();
    }
    return loadPromise;
}

function hashString(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = (hash * 31 + value.charCodeAt(i)) | 0;
    }
    return `${hash}:${value.length}`;
}

function isDarkTheme() {
    const probe = document.getElementById('vditor') || document.body;
    const background = getComputedStyle(probe).backgroundColor || '';
    const match = background.match(/(\d+),\s*(\d+),\s*(\d+)/);
    if (!match) {
        return document.body.classList.contains('office-dark');
    }
    const luminance = 0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3]);
    return luminance < 128;
}

function renderBlock(codeEl) {
    const code = (codeEl.textContent || '').replace(/\u200b/g, '');
    const host = codeEl.closest('pre') || codeEl;

    if (!code.trim()) {
        const stale = host.nextElementSibling;
        if (stale && stale.classList.contains('office-markmap')) {
            stale.remove();
        }
        return;
    }

    let container = host.nextElementSibling;
    if (!container || !container.classList.contains('office-markmap')) {
        container = document.createElement('div');
        container.className = 'office-markmap';
        container.setAttribute('contenteditable', 'false');
        host.insertAdjacentElement('afterend', container);
    }

    const key = `${hashString(code)}:${isDarkTheme() ? 'dark' : 'light'}`;
    if (container.dataset.key === key) {
        return;
    }
    container.dataset.key = key;
    container.textContent = '';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'office-markmap__svg');
    container.appendChild(svg);

    try {
        const transformer = new window.markmap.Transformer();
        const { root } = transformer.transform(code);
        const markmap = window.markmap.Markmap.create(svg, {
            autoFit: true,
            duration: 0,
            maxWidth: 220,
            spacingVertical: 6,
        }, root);
        markmap.fit();
    } catch (error) {
        container.textContent = `Markmap error: ${error && error.message ? error.message : error}`;
    }
}

/**
 * Render ```markmap fenced code blocks inside the Vditor root as interactive mindmaps.
 * The assets are lazy-loaded on first use so documents without markmap stay light.
 */
export function setupMarkmap(root) {
    if (!root) {
        return { schedule() { } };
    }

    let timer;
    const scan = () => {
        const blocks = root.querySelectorAll('code.language-markmap');
        if (blocks.length === 0) {
            return;
        }
        ensureLoaded()
            .then(() => {
                root.querySelectorAll('code.language-markmap').forEach(renderBlock);
            })
            .catch((error) => {
                console.error('[officetools] markmap assets failed to load', error);
            });
    };
    const schedule = () => {
        clearTimeout(timer);
        timer = setTimeout(scan, 250);
    };

    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    schedule();

    return { schedule };
}
