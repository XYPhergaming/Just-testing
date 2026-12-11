import { getHTML } from './design/html.js';
import { state, SAFE_ID } from './design/model.js';
import { initUI, renderTools, openToolUI, closeToolUI, showToast } from './design/ui_ux.js';

// Priority: window env (injected from server) > process env (build-time) > default
const BACKEND_API = window.ENV_BACKEND_API || "/api";

async function apiFetch(path, opts = {}) {
    const res = await fetch(BACKEND_API + path, {
        ...opts,
        headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) }
    });
    let payload = null;
    try { payload = await res.json(); } catch { throw new Error('Invalid server response'); }
    if (!res.ok || !payload || payload.success === false) {
        throw new Error(payload?.error || ('HTTP ' + res.status));
    }
    return payload;
}

const getIdFromUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    let id = urlParams.get('tool');

    if (!id) {
        const pathname = window.location.pathname.replace(/^\/|\/$/g, '');
        if (pathname && pathname !== 'index.html' && !pathname.startsWith('frontend/') && pathname !== 'api') {
            id = pathname;
        }
    }
    return (id && SAFE_ID.test(id)) ? id : null;
};

const loadAndRender = async () => {
    const seq = ++state.loadSeq;
    renderTools.skeleton();

    const params = new URLSearchParams();
    if (state.currentCategory && state.currentCategory !== 'All Tools') params.set('category', state.currentCategory);
    const term = document.getElementById('search-input').value.trim();
    if (term) params.set('search', term);

    try {
        const qs = params.toString();
        const res = await apiFetch('/tools' + (qs ? ('?' + qs) : ''));
        if (seq !== state.loadSeq) return;

        state.toolsAll = res.data.tools || [];
        const sections = res.data.sections || {};

        renderTools.tabs();
        renderTools.grid(sections.new || [], 'new-tools');
        renderTools.grid(sections.popular || [], 'popular-tools');
        renderTools.grid(sections.all || [], 'all-tools');
        renderTools.grid(sections.comingSoon || [], 'coming-soon-tools');

        const urlId = getIdFromUrl();
        if (urlId) {
            const tool = state.toolsAll.find(x => x.id === urlId && !x.isComingSoon);
            if (tool && state.currentToolId !== tool.id) {
                openToolUI(tool, apiFetch);
            }
        }
    } catch (e) {
        console.error(e);
        renderTools.error('Failed to load tools');
        showToast('Failed to load tools', 'error');
    }
};

function boot() {
    document.getElementById('app').innerHTML = getHTML();

    initUI({
        onSearch: () => {
            clearTimeout(state.searchTimer);
            state.searchTimer = setTimeout(loadAndRender, 200);
        },
        onCategoryChange: (cat) => {
            state.currentCategory = cat;
            loadAndRender();
        },
        onOpenTool: (tool) => openToolUI(tool, apiFetch),
        onCloseTool: () => closeToolUI()
    });

    loadAndRender();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
} else {
    boot();
}