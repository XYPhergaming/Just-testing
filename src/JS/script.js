import { getHTML } from './design/html.js';
import { state, SAFE_ID } from './design/model.js';
import * as ui from './design/ui_ux.js';

let BACKEND_API = "";

async function loadBackendUrl() {
  if (window.__KITOX_CONFIG__ && typeof window.__KITOX_CONFIG__.apiUrl === 'string') {
    BACKEND_API = window.__KITOX_CONFIG__.apiUrl.trim();
    return;
  }
  try {
    const res = await fetch('/api/backend', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      window.__KITOX_CONFIG__ = data;
      if (data && typeof data.apiUrl === 'string') {
        BACKEND_API = data.apiUrl.trim();
        return;
      }
    }
  } catch (e) {
    console.error('Failed to load backend configuration.');
  }
  BACKEND_API = "";
}

async function apiFetch(path, opts = {}) {
  if (!BACKEND_API) {
    throw new Error('BACKEND_API is not configured in Vercel Environment');
  }
  const headers = { ...(opts.headers || {}) };
  if (opts.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(BACKEND_API + path, {
    cache: 'no-store',
    ...opts,
    headers
  });
  let payload = null;
  try { payload = await res.json(); } catch { throw new Error('Invalid server response'); }
  if (!res.ok || !payload || payload.success === false) {
    throw new Error(payload?.error || ('HTTP ' + res.status));
  }
  return payload;
}

const sanitizeToolHtml = (rawHtml) => {
  return String(rawHtml)
    .replace(/<link\b[^>]*href\s*=\s*["']\/?assets\/CSS\/(?:style|chat)\.css["'][^>]*>/gi, '')
    .replace(/<script\b[^>]*src\s*=\s*["']\/?assets\/JS\/[^"']+["'][^>]*>\s*<\/script>/gi, '');
};

const markToolRecent = (toolId) => {
  if (!SAFE_ID.test(toolId)) return;
  state.recentTools = [toolId, ...state.recentTools.filter(id => id !== toolId)].slice(0, 50);
  try {
    localStorage.setItem('kitox_recent_tools', JSON.stringify(state.recentTools));
  } catch (_) {}
};

const getCurrentRoute = () => {
  let p = window.location.pathname;
  if (p.endsWith('/') && p !== '/') p = p.slice(0, -1);
  return p || '/';
};

const navigateTo = (path) => {
  if (getCurrentRoute() === path) return;
  try { history.pushState({}, '', path); } catch (_) {}
};

const showHomeView = () => {
  const chatView = document.getElementById('chatView');
  const mainContent = document.getElementById('mainContent');
  const drone = document.getElementById('chat-3d-container');
  const toolView = document.getElementById('toolView');

  if (chatView) chatView.style.display = 'none';
  if (toolView) toolView.style.display = 'none';
  if (mainContent) mainContent.style.display = 'flex';
  if (drone) drone.style.display = 'flex';
};

const showChatView = () => {
  const chatView = document.getElementById('chatView');
  const mainContent = document.getElementById('mainContent');
  const toolView = document.getElementById('toolView');
  const drone = document.getElementById('chat-3d-container');
  const chatSend = document.getElementById('chatSend');
  const chatScroll = document.getElementById('chatScroll');

  if (mainContent) mainContent.style.display = 'none';
  if (toolView) toolView.style.display = 'none';
  if (chatView) chatView.style.display = 'flex';
  if (drone) drone.style.display = 'none';

  if (chatSend) chatSend.disabled = state.chatSending;
  ui.renderChatUI();

  if (chatScroll) {
    chatScroll.scrollTop = chatScroll.scrollHeight;
  }

  setTimeout(() => {
    const input = document.getElementById('chatInput');
    if (input) input.focus();
  }, 50);
};

const loadAndRender = async () => {
  try {
    const res = await apiFetch('/tools');
    const data = res.data || {};
    const toolsList = Array.isArray(data.tools) ? data.tools : [];
    const categoriesList = Array.isArray(data.categories) ? data.categories : [];

    state.tools = toolsList.filter(t => !t.isComingSoon);
    state.soonItems = toolsList.filter(t => t.isComingSoon);
    state.categories = categoriesList.map(c => ({ name: c }));
    state.toolsLoaded = true;
    ui.buildCategoryTabs();
    ui.renderAll();

    if (state.pendingRoute) {
      const tool = state.tools.find(t => t.id === state.pendingRoute);
      state.pendingRoute = null;
      if (tool) {
        openToolTab(tool, false);
      } else {
        try { history.replaceState({}, '', '/'); } catch (_) {}
        showHomeView();
      }
    }
  } catch (e) {
    console.error(e);
    state.toolsLoaded = true;
    ui.renderAll();
    if (state.pendingRoute) {
      state.pendingRoute = null;
      try { history.replaceState({}, '', '/'); } catch (_) {}
      showHomeView();
    }
  }
};

const openToolTab = async (tool, pushHistory = true) => {
  if (!tool || tool.isComingSoon || !SAFE_ID.test(tool.id)) return;

  const existing = state.openTabs.find(t => t.id === tool.id);
  if (!existing) {
    state.openTabs.push({ id: tool.id, title: tool.title || 'Untitled' });
  }
  state.activeTabId = tool.id;
  markToolRecent(tool.id);

  const drone = document.getElementById('chat-3d-container');
  const mainContent = document.getElementById('mainContent');
  const chatView = document.getElementById('chatView');
  if (drone) drone.style.display = 'none';
  if (chatView) chatView.style.display = 'none';
  if (mainContent) mainContent.style.display = 'none';

  ui.renderTabs();
  if (pushHistory) navigateTo('/' + encodeURIComponent(tool.id));

  const container = document.getElementById('iframeContainer');
  if (!container) return;
  let iframe = document.getElementById('iframe_' + tool.id);

  if (!iframe) {
    ui.setToolLoading(true);

    iframe = document.createElement('iframe');
    iframe.id = 'iframe_' + tool.id;
    iframe.className = 'tool-iframe';
    iframe.setAttribute(
      'sandbox',
      'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock'
    );
    iframe.style.display = 'none';
    iframe.dataset.loaded = '0';

    iframe.onload = () => {
      iframe.dataset.loaded = '1';
      if (state.activeTabId === tool.id) {
        ui.setToolLoading(false);
      }
    };

    container.appendChild(iframe);

    Array.from(container.children).forEach(child => {
      child.style.display = child.id === iframe.id ? 'block' : 'none';
    });

    try {
      const res = await apiFetch('/tools/' + encodeURIComponent(tool.id));
      const toolData = res.data || {};
      if (toolData.url) {
        iframe.src = toolData.url;
      } else if (toolData.htmlContent) {
        iframe.srcdoc = sanitizeToolHtml(toolData.htmlContent);
      } else {
        iframe.srcdoc = '<!DOCTYPE html><html><body style="display:flex;justify-content:center;align-items:center;height:100vh;color:#6b7280;font-family:sans-serif;"><p>Tool unavailable.</p></body></html>';
      }
    } catch (err) {
      iframe.srcdoc = '<!DOCTYPE html><html><body style="display:flex;justify-content:center;align-items:center;height:100vh;color:#991b1b;font-family:sans-serif;"><p>Failed to load.</p></body></html>';
    }
  } else {
    Array.from(container.children).forEach(child => {
      child.style.display = child.id === iframe.id ? 'block' : 'none';
    });
    ui.setToolLoading(iframe.dataset.loaded !== '1');
  }
};

const switchTab = (id, pushHistory = true) => {
  if (!SAFE_ID.test(id)) return;
  state.activeTabId = id;
  markToolRecent(id);

  const drone = document.getElementById('chat-3d-container');
  const mainContent = document.getElementById('mainContent');
  const chatView = document.getElementById('chatView');
  if (drone) drone.style.display = 'none';
  if (chatView) chatView.style.display = 'none';
  if (mainContent) mainContent.style.display = 'none';

  ui.renderTabs();
  if (pushHistory) navigateTo('/' + encodeURIComponent(id));

  const container = document.getElementById('iframeContainer');
  if (container) {
    Array.from(container.children).forEach(child => {
      const isActive = child.id === 'iframe_' + id;
      child.style.display = isActive ? 'block' : 'none';
      if (isActive) {
        ui.setToolLoading(child.dataset.loaded !== '1');
      }
    });
  }
};

const closeTab = (id) => {
  state.openTabs = state.openTabs.filter(t => t.id !== id);
  if (state.activeTabId === id) {
    state.activeTabId = state.openTabs.length > 0 ? state.openTabs[state.openTabs.length - 1].id : null;
  }

  const iframe = document.getElementById('iframe_' + id);
  if (iframe) iframe.remove();

  ui.renderTabs();
  if (state.activeTabId) {
    switchTab(state.activeTabId, true);
  } else {
    ui.setToolLoading(false);
    showHomeView();
    navigateTo('/');
  }
};

const handleRoute = () => {
  const path = getCurrentRoute();

  if (path === '/' || path === '') {
    showHomeView();
    return;
  }
  if (path === '/chat') {
    showChatView();
    return;
  }

  let toolId = path.slice(1);
  try { toolId = decodeURIComponent(toolId); } catch (_) {}

  if (!state.toolsLoaded) {
    state.pendingRoute = toolId;
    showHomeView();
    return;
  }

  const tool = state.tools.find(t => t.id === toolId);
  if (tool) {
    openToolTab(tool, false);
  } else {
    try { history.replaceState({}, '', '/'); } catch (_) {}
    showHomeView();
  }
};

const saveChatHistory = () => {
  try {
    localStorage.setItem('kitox_chat_history', JSON.stringify(state.chatHistory));
  } catch (_) {}
};

const sendChatMessage = async () => {
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatScroll = document.getElementById('chatScroll');
  if (state.chatSending || !chatInput) return;

  const text = chatInput.value.trim();
  if (!text) return;

  state.chatSending = true;
  chatInput.value = '';
  if (chatSend) chatSend.disabled = true;

  state.chatHistory.push({ text, isUser: true });
  ui.addChatBubble(text, true);
  saveChatHistory();

  if (chatScroll) chatScroll.scrollTop = chatScroll.scrollHeight;
  ui.addLoaderBubble('cl_active');

  try {
    const payload = {
      messages: state.chatHistory.slice(-10).map((m) => ({
        role: m.isUser ? 'user' : 'assistant',
        content: m.text
      }))
    };

    const res = await apiFetch('/chat', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    ui.removeBubble('cl_active');
    const reply = res?.data?.content ?? 'No response received.';
    state.chatHistory.push({ text: reply, isUser: false });
    ui.addChatBubble(reply, false);
    saveChatHistory();
  } catch (err) {
    ui.removeBubble('cl_active');
    ui.addChatBubble('Error: ' + (err.message || 'Something went wrong.'), false);
  } finally {
    state.chatSending = false;
    if (chatSend) chatSend.disabled = false;
    if (chatScroll) chatScroll.scrollTop = chatScroll.scrollHeight;
    if (chatInput && getCurrentRoute() === '/chat') chatInput.focus();
  }
};

const setupKeyboardShortcuts = () => {
  window.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;

    const key = e.key.toLowerCase();
    const drawer = document.getElementById('drawer');
    const toolView = document.getElementById('toolView');
    const chatView = document.getElementById('chatView');

    if (key === 's') {
      e.preventDefault();
      if (drawer && drawer.classList.contains('active')) {
        const dInput = document.getElementById('drawerSearchInput');
        if (dInput) {
          dInput.focus();
          dInput.select();
        }
      } else if (toolView && toolView.style.display === 'flex') {
        ui.toggleDrawer(true);
      } else {
        showHomeView();
        navigateTo('/');
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
      return;
    }

    if (key === 'c') {
      const selText = window.getSelection ? window.getSelection().toString() : '';
      const activeEl = document.activeElement;
      const hasInputSelection = activeEl &&
        (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA') &&
        activeEl.selectionStart !== activeEl.selectionEnd;

      if (selText.length > 0 || hasInputSelection) {
        return;
      }

      e.preventDefault();
      ui.toggleDrawer(false);
      navigateTo('/chat');
      handleRoute();
      return;
    }

    if (key === 'e') {
      e.preventDefault();
      if (drawer && drawer.classList.contains('active')) {
        ui.toggleDrawer(false);
      } else if (chatView && chatView.style.display === 'flex') {
        showHomeView();
        navigateTo('/');
      } else if (toolView && toolView.style.display === 'flex') {
        if (state.activeTabId) {
          closeTab(state.activeTabId);
        } else {
          ui.setToolLoading(false);
          showHomeView();
          navigateTo('/');
        }
      }
    }
  });
};

async function boot() {
  document.getElementById('app').innerHTML = getHTML();

  try {
    const savedChat = localStorage.getItem('kitox_chat_history');
    if (savedChat) {
      const parsed = JSON.parse(savedChat);
      if (Array.isArray(parsed)) state.chatHistory = parsed;
    }
  } catch (e) {
    console.error('Failed to parse chat history');
  }

  try {
    const savedRecent = localStorage.getItem('kitox_recent_tools');
    if (savedRecent) {
      const parsedRecent = JSON.parse(savedRecent);
      if (Array.isArray(parsedRecent)) {
        state.recentTools = parsedRecent.filter(id => typeof id === 'string' && SAFE_ID.test(id));
      }
    }
  } catch (_) {}

  ui.initShader();
  ui.initInfiniteScroll();
  setupKeyboardShortcuts();

  ui.init3DChatModel((path) => {
    navigateTo(path);
    handleRoute();
  });

  loadBackendUrl().then(() => loadAndRender());

  handleRoute();

  window.addEventListener('open-tool', (e) => openToolTab(e.detail, true));
  window.addEventListener('switch-tab', (e) => switchTab(e.detail, true));
  window.addEventListener('close-tab', (e) => closeTab(e.detail));
  window.addEventListener('close-drawer', () => ui.toggleDrawer(false));
  window.addEventListener('popstate', () => handleRoute());

  document.getElementById('tabAddBtn').onclick = () => ui.toggleDrawer(true);

  const exitAllTools = () => {
    state.openTabs = [];
    state.activeTabId = null;
    ui.setToolLoading(false);
    const container = document.getElementById('iframeContainer');
    if (container) container.innerHTML = '';
    showHomeView();
    navigateTo('/');
  };

  document.getElementById('tabBackBtn').onclick = () => {
    if (state.openTabs.length > 1) {
      ui.showConfirm('Exit', 'Are you sure you want to exit?', exitAllTools);
    } else {
      exitAllTools();
    }
  };

  document.getElementById('drawerCloseBtn').onclick = () => ui.toggleDrawer(false);
  document.getElementById('drawerOverlay').onclick = (e) => {
    if (e.target.id === 'drawerOverlay') ui.toggleDrawer(false);
  };
  document.getElementById('drawerSearchInput').addEventListener('input', (e) => {
    ui.renderDrawer(e.target.value);
  });

  document.getElementById('chat-back').onclick = () => {
    showHomeView();
    navigateTo('/');
  };

  document.getElementById('chatSend').onclick = sendChatMessage;
  document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  });

  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');

  searchInput.addEventListener('input', () => {
    searchClear.classList.toggle('hidden', !searchInput.value);
    ui.renderAll();
  });
  searchClear.onclick = () => {
    searchInput.value = '';
    searchClear.classList.add('hidden');
    ui.renderAll();
    searchInput.focus();
  };

  document.getElementById('chatMessages').addEventListener('click', (e) => {
    if (e.target.classList.contains('copy-btn')) {
      const btn = e.target;
      const code = decodeURIComponent(btn.getAttribute('data-code') || '');
      if (!navigator.clipboard) {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
        return;
      }
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }).catch(() => {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      });
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}