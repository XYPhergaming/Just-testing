export const state = {
    toolsAll: [],
    currentToolId: null,
    currentCategory: 'All Tools',
    lastFocusedBeforeModal: null,
    searchTimer: null,
    lastTabsSig: '',
    loadSeq: 0
};

export const SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;
export const KNOWN_CATEGORIES = ['All Tools','Finance Tools','PDF Tools','Image Tools','Converters','Generators','Utilities'];

export const LOADING_HTML = '<!DOCTYPE html><html><body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;color:#666"><p>Loading...</p></body></html>';
export const EMPTY_HTML = '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:1rem;color:#666"><p>This tool has no content.</p></body></html>';
export const ERROR_HTML = '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:1rem;color:#991b1b"><p>Failed to load tool.</p></body></html>';