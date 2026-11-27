(() => {
    if (globalThis.yoreadPage) return;
    const { splitText, batches, containsUntranslatedProse } = globalThis.yoreadTranslationRules;

    const ignored = [
        'script', 'style', 'noscript', 'template', 'pre', 'code', 'kbd', 'samp', 'var',
        'input', 'textarea', 'select', 'output', '[role="textbox"]',
        '[contenteditable]:not([contenteditable="false"])', 'svg', 'math', '[hidden]',
        '[inert]', '[aria-hidden="true"]', '[translate="no"]', '.notranslate',
    ].join(',');
    const onGitHub = location.hostname === 'github.com';
    const pageExclusions = onGitHub ? [
        ignored, '.blob-code', '.diff-text-inner', '.js-full-logs-container', '.cm-scroller', '.react-code-text',
        '.react-diff-view', '.highlight', '.terminal', '[role="log"]', '.monaco-editor', '.CodeMirror',
        '[data-hovercard-type="user"]', '[data-hovercard-type="repository"]', '.user-mention', '.author',
        '.branch-name', '.commit-ref', '.sha', 'relative-time', '.react-directory-filename-column',
        '[data-testid="file-name"]', '#ref-picker-repos-header-ref-selector',
    ].join(',') : ignored + ',button,label:has(input)';

    function technicalLabel(node) {
        const text = node.data.trim();
        return /^(?:https?:\/\/\S+|[0-9a-f]{7,40}|[\w./-]+\.(?:ya?ml|json|[cm]?[jt]sx?|md|toml|py|sh|zip))$/i.test(text);
    }
    const translated = new Map();
    let url = location.href;
    let consent = false;
    let pending = null;
    let job = null;
    let retry = null;
    let status = { state: 'idle' };

    function release(owns) {
        for (const [node, { original, rendered }] of translated) {
            if (!owns(node)) continue;
            if (node.isConnected && node.data === rendered) node.data = original;
            translated.delete(node);
        }
        if (status.translated !== undefined) status = { ...status, translated: translated.size };
    }
    globalThis.yoreadPage = { release };

    function revert() {
        release(() => true);
        pending = null;
        job = null;
        retry = null;
    }

    function syncPage() {
        if (url === location.href) return;
        revert();
        url = location.href;
        consent = false;
        status = { state: 'idle' };
    }

    globalThis.navigation?.addEventListener('currententrychange', syncPage);
    addEventListener('popstate', syncPage);
    addEventListener('hashchange', syncPage);
    addEventListener('pagehide', () => {
        revert();
        consent = false;
        status = { state: 'idle' };
    });

    function visible(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest(pageExclusions) || (onGitHub && technicalLabel(node))) return false;
        const github = globalThis.yoreadGitHub;
        if (github && (github.excludes?.(node) ?? github.owns(node))) return false;
        if (getComputedStyle(parent).visibility !== 'visible') return false;
        // Text under display: contents has no parent box but inherits the containing box's opacity.
        let box = parent;
        while (box && getComputedStyle(box).display === 'contents') box = box.parentElement;
        if (box?.checkVisibility?.({ checkOpacity: true }) === false) return false;
        const range = document.createRange();
        range.selectNodeContents(node);
        return Array.from(range.getClientRects()).some(rect => rect.width > 0 && rect.height > 0);
    }

    function candidates() {
        for (const [node, value] of translated) {
            if (!node.isConnected || node.data !== value.rendered) translated.delete(node);
        }
        if (!document.body) return [];
        const article = document.querySelector('main article, [role="main"] article') ??
            document.querySelector('main, [role="main"], article');
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const entries = [];
        const other = [];
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (!translated.has(node) && /[A-Za-z]{2}/.test(node.data) && visible(node)) {
                const list = article && !article.contains(node) ? other : entries;
                list.push({ node, original: node.data });
            }
        }
        return entries.concat(other);
    }

    const isCurrent = current => {
        syncPage();
        return job === current;
    };
    const applicable = ({ node, original }) => node.isConnected && node.data === original && visible(node);

    async function run(current) {
        let error;
        let applied = 0;
        const changed = new Set();
        const followUps = [];
        const retried = new Set();
        const queue = batches(current.entries);
        for (let batch = queue.next().value; batch; batch = followUps.pop() ?? queue.next().value) {
            if (!isCurrent(current)) return;
            const ready = batch.filter(({ entry }) => {
                if (changed.has(entry)) return false;
                if (applicable(entry)) return true;
                changed.add(entry);
                return false;
            });
            if (!ready.length) continue;
            let reply;
            try {
                reply = await chrome.runtime.sendMessage({
                    type: 'provider.translate', url,
                    texts: ready.map(({ part }) => part.source.trim()),
                });
            } catch {
                reply = { ok: false, code: 'network' };
            }
            if (!isCurrent(current)) return;
            if (!reply?.ok) {
                const code = reply?.code || 'service';
                if (code === 'response' && ready.length > 1) {
                    // A malformed response may affect only one part. Try smaller inputs in order.
                    const middle = Math.ceil(ready.length / 2);
                    followUps.push(ready.slice(middle), ready.slice(0, middle));
                    continue;
                }
                if (['unauthorized', 'missing-key', 'balance', 'rate-limit', 'page-changed'].includes(code)) {
                    error = code;
                    break;
                }
                error ||= code;
                continue;
            }
            const unfinished = [];
            ready.forEach((item, i) => {
                const { part } = item;
                const translation = reply.translations[i];
                if (containsUntranslatedProse(part.source, translation)) {
                    if (retried.has(part)) {
                        error ||= 'untranslated';
                    } else {
                        retried.add(part);
                        unfinished.push([item]);
                    }
                    return;
                }
                part.result = part.source.replace(part.source.trim(), () => translation);
            });
            followUps.push(...unfinished.reverse());
            for (const entry of new Set(ready.map(({ entry }) => entry))) {
                if (changed.has(entry) || !applicable(entry) || !entry.parts.every(part => part.result !== null)) continue;
                const rendered = entry.parts.map(part => part.result).join('');
                translated.set(entry.node, { original: entry.original, rendered });
                entry.node.data = rendered;
                applied++;
            }
            status = { ...status, translated: translated.size };
        }
        if (!isCurrent(current)) return;
        const failures = current.entries.filter(entry => !changed.has(entry) &&
            applicable(entry) && entry.parts.some(part => part.result === null));
        job = null;
        retry = failures.length ? failures : null;
        const count = current.prior + applied;
        status = {
            state: failures.length ? (count ? 'partial' : 'error') : (applied ? 'done' : 'empty'),
            translated: translated.size, failed: failures.length, error,
        };
    }

    function start(entries) {
        if (job) return status;
        if (!entries.length) return (status = { state: 'empty', translated: translated.size });
        const prior = translated.size;
        job = { entries: entries.map(entry => ({ ...entry, parts: entry.parts || splitText(entry.original) })), prior };
        retry = null;
        status = { state: 'working', translated: prior, total: prior + entries.length };
        const current = job;
        void run(current).catch(() => {
            if (!isCurrent(current)) return;
            job = null;
            retry = current.entries.filter(applicable);
            status = {
                state: translated.size ? 'partial' : 'error', translated: translated.size,
                failed: retry.length, error: 'service',
            };
        });
        return status;
    }

    function handle({ type, token }) {
        syncPage();
        switch (type) {
            case 'content.status':
                return status;
            case 'content.translate': {
                if (job) return status;
                if (retry) {
                    const failures = retry.filter(applicable);
                    retry = null;
                    if (failures.length) return start(failures);
                }
                const entries = candidates();
                if (!entries.length || consent) return start(entries);
                pending = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
                return { ...status, state: 'needs-consent', token: pending };
            }
            case 'content.confirm':
                if (!pending || pending !== token) return { ok: false, code: 'page-changed' };
                pending = null;
                consent = true;
                return start(candidates());
            case 'content.dismiss':
                if (token === pending) pending = null;
                return status;
            case 'content.restore':
                revert();
                return (status = { state: 'restored' });
            default:
                return { ok: false, code: 'unsupported' };
        }
    }

    chrome.runtime.onMessage.addListener((message, sender, respond) => {
        if (sender.id !== chrome.runtime.id || ![
            'content.status', 'content.translate', 'content.confirm', 'content.dismiss', 'content.restore',
        ].includes(message?.type)) return;
        respond({ ok: true, ...handle(message) });
    });
})();
