export const state = {
    tools: [],
    soonItems: [],
    categories: [],
    currentCategory: 'All Tools',
    toolsLoaded: false,
    pendingRoute: null,
    chatHistory: [],
    chatSending: false,
    hasRenderedOnce: false,

    // Lazy Scroll Pagination
    visibleCount: 12,
    batchSize: 12,
    isLoadingMore: false,

    // Tab System & Recent History
    openTabs: [],
    activeTabId: null,
    recentTools: []
};

export const LANG_ALIASES = {
    'c++': 'cpp', 'c#': 'csharp', 'js': 'javascript', 'ts': 'typescript',
    'py': 'python', 'rb': 'ruby', 'sh': 'bash', 'yml': 'yaml', 'html': 'xml'
};

export const SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;

export function getDroneUrl() {
    return window.__KITOX_CONFIG__ && typeof window.__KITOX_CONFIG__.droneUrl === 'string'
        ? window.__KITOX_CONFIG__.droneUrl.trim()
        : '';
}

export async function fetchDroneModel() {
    const droneUrl = getDroneUrl();
    if (!droneUrl) return null;

    const res = await fetch(droneUrl);
    if (!res.ok) throw new Error('GLB fetch failed');
    const buffer = await res.arrayBuffer();
    const lastSlash = droneUrl.lastIndexOf('/');
    const basePath = lastSlash !== -1 ? droneUrl.slice(0, lastSlash + 1) : '/';
    return { buffer, basePath };
}