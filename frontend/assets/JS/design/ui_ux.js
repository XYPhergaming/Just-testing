import { state, KNOWN_CATEGORIES, LOADING_HTML, EMPTY_HTML, ERROR_HTML } from './model.js';

const $ = (id) => document.getElementById(id);

const el = (tag, props, ...children) => {
    const node = document.createElement(tag);
    if (props) for (const k in props) {
        const v = props[k];
        if (k === 'className') node.className = v;
        else if (k === 'textContent') node.textContent = v;
        else if (k === 'dataset') Object.assign(node.dataset, v);
        else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
        else node.setAttribute(k, v);
    }
    for (const c of children.flat()) {
        if (c == null || c === false) continue;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
};

export const showToast = (msg, type = 'info') => {
    const container = $('toast-container');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast' + (type === 'success' ? ' toast-success' : type === 'error' ? ' toast-error' : '');
    t.textContent = String(msg).slice(0, 200);
    container.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
};

export const renderTools = {
    skeleton: () => {
        const sk = '<div class="skeleton"></div>';
        ['new-tools','popular-tools','all-tools','coming-soon-tools'].forEach(id => {
            const c = $(id);
            if (c) c.innerHTML = sk.repeat(4);
        });
    },
    error: (msg) => {
        ['new-tools','popular-tools','all-tools','coming-soon-tools'].forEach(id => {
            const c = $(id);
            if (c) c.innerHTML = '<div class="text-sm text-gray-400 col-span-full text-center py-8">' + String(msg || 'Failed to load') + '</div>';
        });
    },
    grid: (list, containerId) => {
        const container = $(containerId);
        if (!container) return;
        container.innerHTML = '';

        if (!list || !list.length) {
            container.appendChild(el('div', { className: 'text-sm text-gray-400 col-span-full text-center py-8', textContent: 'No tools found' }));
            return;
        }

        list.forEach((t, i) => {
            const title = el('h3', { className: 'tool-title', textContent: t.title || 'Untitled' });
            const tag = el('div', { className: 'card-category-tag', textContent: t.category || 'Uncategorized' });
            const wrap = el('div', { className: 'flex-grow' }, title);

            const isDisabled = !!t.isComingSoon;
            const card = el('div', {
                className: 'tool-card animate-enter',
                role: 'button',
                tabindex: isDisabled ? '-1' : '0',
                'aria-label': 'Open ' + (t.title || 'tool'),
                'aria-disabled': isDisabled ? 'true' : 'false',
                style: { animationDelay: (i * 0.05) + 's', opacity: isDisabled ? '0.5' : '1' },
                dataset: { toolId: t.id }
            }, wrap, tag);

            if (!isDisabled) {
                card.addEventListener('click', () => window.dispatchEvent(new CustomEvent('open-tool', { detail: t })));
                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-tool', { detail: t })); }
                });
            }
            container.appendChild(card);
        });
    },
    tabs: () => {
        const container = $('category-tabs');
        if (!container) return;

        const sig = state.toolsAll.map(t => [t.id, t.category || ''].join('|')).join(';') + '||' + state.currentCategory;
        if (sig === state.lastTabsSig) return;
        state.lastTabsSig = sig;

        container.innerHTML = '';
        const counts = { 'All Tools': state.toolsAll.filter(t => !t.isComingSoon).length };
        state.toolsAll.filter(t => !t.isComingSoon).forEach(t => {
            const c = t.category || 'Uncategorized';
            counts[c] = (counts[c] || 0) + 1;
        });

        const cats = [...new Set([...KNOWN_CATEGORIES, ...Object.keys(counts)])];
        cats.forEach(c => {
            const isActive = c === state.currentCategory;
            const btn = el('button', {
                type: 'button',
                className: 'category-tab' + (isActive ? ' active' : ''),
                dataset: { category: c },
                textContent: c
            });
            btn.addEventListener('click', () => window.dispatchEvent(new CustomEvent('change-category', { detail: c })));
            container.appendChild(btn);
        });
    }
};

export const openToolUI = async (t, apiFetch) => {
    if (!state.currentToolId) state.lastFocusedBeforeModal = document.activeElement;
    state.currentToolId = t.id;

    $('modal-tool-title').textContent = t.title || 'Tool';
    $('tool-iframe').title = (t.title || 'Tool') + ' content';
    $('tool-iframe').srcdoc = LOADING_HTML;
    $('tool-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => { try { $('close-modal-btn').focus(); } catch {} }, 50);

    const myId = t.id;
    try {
        const res = await apiFetch('/tools/' + encodeURIComponent(myId));
        if (state.currentToolId !== myId) return;
        const content = (res.data && res.data.htmlContent) || '';
        $('tool-iframe').srcdoc = content || EMPTY_HTML;
    } catch (e) {
        if (state.currentToolId !== myId) return;
        $('tool-iframe').srcdoc = ERROR_HTML;
        return;
    }

    const vkey = 'viewed_' + myId;
    let counted = false;
    try { counted = !!sessionStorage.getItem(vkey); } catch {}
    if (!counted) {
        try { sessionStorage.setItem(vkey, '1'); } catch {}
        apiFetch('/tools/' + encodeURIComponent(myId) + '/view', { method: 'POST' }).catch(() => {});
    }
};

export const closeToolUI = () => {
    state.currentToolId = null;
    $('tool-modal').classList.remove('active');
    document.body.style.overflow = '';
    $('tool-iframe').removeAttribute('srcdoc');
    if (state.lastFocusedBeforeModal && state.lastFocusedBeforeModal.focus) {
        try { state.lastFocusedBeforeModal.focus(); } catch {}
    }
    state.lastFocusedBeforeModal = null;
};

export const initUI = ({ onSearch, onCategoryChange, onOpenTool, onCloseTool }) => {
    $('search-input').addEventListener('input', () => {
        $('search-clear').classList.toggle('hidden', !$('search-input').value);
        onSearch();
    });

    $('search-clear').onclick = () => {
        $('search-input').value = '';
        $('search-clear').classList.add('hidden');
        onSearch();
        $('search-input').focus();
    };

    $('search-btn').onclick = () => {
        onSearch();
    };

    $('close-modal-btn').onclick = onCloseTool;

    window.addEventListener('open-tool', (e) => onOpenTool(e.detail));
    window.addEventListener('change-category', (e) => onCategoryChange(e.detail));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && $('tool-modal').classList.contains('active')) {
            onCloseTool();
        }
    });
};