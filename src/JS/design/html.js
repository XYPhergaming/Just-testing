export const getHTML = () => `
<!-- MAIN CONTENT -->
<div id="mainContent" class="flex-grow flex flex-col overflow-hidden relative">
  
  <!-- FROZEN HEADER -->
  <header id="appHeader" class="pt-8 pb-8 px-4 md:pt-12 md:pb-12 animate-enter flex-shrink-0 relative z-10">
    <canvas id="shader-canvas"></canvas>
    <div class="header-content container mx-auto max-w-4xl text-center">
      <h1 class="text-4xl md:text-7xl font-extrabold mb-6 md:mb-8 tracking-tight drop-shadow-lg">KITOX</h1>
      
      <div id="search-wrapper" class="relative w-full max-w-2xl mx-auto shadow-2xl rounded-full">
        <input type="text" id="search-input" placeholder="Search developer tools..." class="w-full py-3 md:py-4 pl-5 md:pl-6 pr-12 rounded-full bg-white text-gray-900 text-sm md:text-base focus:outline-none" autocomplete="off">
        <button type="button" id="search-clear" class="absolute right-2 top-1.5 md:top-2 p-2 bg-black text-white rounded-full border-none cursor-pointer hover:bg-gray-800 transition-colors hidden" aria-label="Clear search">
          <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
  </header>

  <!-- FROZEN CATEGORIES -->
  <div id="frozen-categories" class="flex-shrink-0 z-10 border-b border-gray-200" style="background: var(--bg-body);">
    <div class="container mx-auto px-4 py-3 max-w-7xl">
      <div id="category-tabs" class="category-tabs"></div>
    </div>
  </div>

  <!-- SCROLLABLE TOOLS LIST -->
  <main class="flex-grow flex flex-col overflow-hidden relative" style="min-height:0;">
    <div id="homeView" class="flex-grow overflow-y-auto">
      <div class="container mx-auto px-4 py-6 max-w-7xl">
        <section class="mb-10"><h2 class="section-heading">New</h2><div class="grid-section" id="new-tools"><div class="skeleton-card"></div><div class="skeleton-card"></div></div></section>
        <section class="mb-10">
          <h2 class="section-heading">All Tools</h2>
          <div class="grid-section" id="all-tools"><div class="skeleton-card"></div><div class="skeleton-card"></div></div>
          <div id="all-tools-sentinel" class="h-2 w-full"></div>
        </section>
        <section class="mb-10"><h2 class="section-heading text-gray-400">Coming Soon</h2><div class="grid-section opacity-60" id="coming-soon-tools"><div class="skeleton-card"></div><div class="skeleton-card"></div></div></section>
      </div>
    </div>
  </main>
</div>

<!-- TOOL VIEW (TABS) -->
<div id="toolView" style="display:none; z-index: 100; position: fixed; inset: 0; background: #fff; flex-direction: column;">
  <div id="tabBarContainer">
    <button type="button" id="tabBackBtn" title="Back">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/></svg>
    </button>
    <div id="tabBarList"></div>
    <button type="button" id="tabAddBtn" title="Open Tool">+</button>
  </div>
  <div class="tool-stage">
    <div id="iframeContainer"></div>
    <div id="toolLoader" class="tool-loader-overlay">
      <div class="tool-spinner"></div>
      <span>Loading tool...</span>
    </div>
  </div>
</div>

<!-- CHAT VIEW -->
<div id="chatView" style="display:none;">
  <div class="chat-page-header">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button type="button" id="chat-back" class="chat-back-btn" aria-label="Back to home">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="chat-page-title text-lg font-bold">Kito AI</span>
      </div>
    </div>
  </div>
  <div id="chatScroll"><div id="chatMessages"></div></div>
  <div class="chat-input-area">
    <div class="chat-input-wrapper">
      <input type="text" id="chatInput" class="chat-input" placeholder="Ask anything...">
      <button type="button" id="chatSend" class="chat-send">Send</button>
    </div>
  </div>
</div>

<!-- DRAWER FOR SEARCHING TOOLS -->
<div id="drawerOverlay">
  <div id="drawer">
    <div class="drawer-header">
      <h3 class="font-bold text-gray-800">Open Tool</h3>
      <button type="button" id="drawerCloseBtn" class="text-gray-500 hover:text-red-500 text-2xl">✘</button>
    </div>
    <div class="drawer-search">
      <input type="text" id="drawerSearchInput" placeholder="Search tool to open...">
    </div>
    <div class="drawer-results" id="drawerResults"></div>
  </div>
</div>

<!-- CUSTOM UI MODAL -->
<div id="customModal" class="custom-modal-overlay" style="display:none;">
  <div class="custom-modal">
    <h3 id="modalTitle" class="custom-modal-title">Confirm</h3>
    <p id="modalMessage" class="custom-modal-message">Are you sure?</p>
    <div class="custom-modal-actions">
      <button type="button" id="modalCancel" class="custom-modal-btn cancel">Cancel</button>
      <button type="button" id="modalConfirm" class="custom-modal-btn confirm">OK</button>
    </div>
  </div>
</div>

<div id="chat-3d-container" title="Ask AI"></div>
`;