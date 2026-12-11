export const getHTML = () => `
<div id="toast-container" role="status" aria-live="polite"></div>

<!-- TOOL MODAL -->
<div id="tool-modal" role="dialog" aria-modal="true" aria-labelledby="modal-tool-title">
    <div class="modal-header">
        <div class="flex items-center gap-2 overflow-hidden flex-1">
            <button type="button" id="close-modal-btn" class="flex-shrink-0 border-none cursor-pointer bg-transparent p-2 text-gray-900" aria-label="Back">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <h3 id="modal-tool-title" class="text-lg font-bold text-gray-900 truncate">Tool</h3>
        </div>
    </div>
    <iframe id="tool-iframe" title="Tool content" sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock" referrerpolicy="no-referrer"></iframe>
</div>

<!-- MAIN CONTENT -->
<div id="mainContent" class="flex-grow flex flex-col">
    <header class="pt-12 pb-12 px-4 animate-enter">
        <canvas id="shader-canvas"></canvas>
        <div class="header-content container mx-auto max-w-4xl text-center">
            <h1 class="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight drop-shadow-lg">All X KIT</h1>
            <div class="relative w-full max-w-2xl mx-auto shadow-2xl rounded-full">
                <input type="text" id="search-input" placeholder="Search tools..." class="w-full py-4 pl-6 pr-24 rounded-full bg-white text-gray-900 text-base focus:outline-none" autocomplete="off">
                <button type="button" id="search-clear" class="absolute right-16 top-3.5 p-1 text-gray-400 bg-transparent border-none cursor-pointer hidden hover:text-gray-600">&times;</button>
                <button type="button" id="search-btn" class="absolute right-2 top-2 p-2 bg-black text-white rounded-full border-none cursor-pointer hover:bg-gray-800 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </button>
            </div>
        </div>
    </header>

    <main class="container mx-auto px-4 py-8 max-w-7xl flex-grow">
        <div id="category-tabs" class="category-tabs mb-8"></div>
        <section class="mb-12"><h2 class="section-heading">New</h2><div class="grid-section" id="new-tools"></div></section>
        <section class="mb-12"><h2 class="section-heading">Popular</h2><div class="grid-section" id="popular-tools"></div></section>
        <section class="mb-12"><h2 class="section-heading">All Tools</h2><div class="grid-section" id="all-tools"></div></section>
        <section class="mb-12"><h2 class="section-heading text-gray-400">Coming Soon</h2><div class="grid-section opacity-60" id="coming-soon-tools"></div></section>
    </main>
</div>
`;