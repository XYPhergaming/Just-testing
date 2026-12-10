window.APP_HTML = `
  <div id="toast-box" class="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none"></div>
  <div id="print-container"></div>

  <div class="min-h-screen flex flex-col lg:flex-row">

    <!-- MOBILE HEADER -->
    <header class="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-lg shadow">
          <i class="fa-solid fa-wand-magic-sparkles"></i>
        </div>
        <div>
          <h1 class="font-bold text-base leading-tight text-slate-900">Xero Cute Studio</h1>
          <p class="text-[11px] text-emerald-600 font-medium" data-i18n="brand_badge">100% Free • Local Device</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <select id="lang-select-mobile" onchange="changeLanguage(this.value)" class="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-xs font-semibold text-slate-700">
          <option value="en">EN</option><option value="bn">বাংলা</option><option value="hi">हिन्दी</option>
        </select>
        <button onclick="toggleMobileMenu()" class="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">
          <i class="fa-solid fa-bars text-xl"></i>
        </button>
      </div>
    </header>

    <div id="sidebar-backdrop" onclick="toggleMobileMenu()" class="fixed inset-0 bg-slate-900/50 z-30 hidden lg:hidden"></div>

    <!-- SIDEBAR -->
    <aside id="sidebar" class="fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-slate-200 flex flex-col transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
      <div class="p-5 border-b border-slate-100 flex items-center justify-between">
        <div class="flex items-center gap-3 cursor-pointer" onclick="switchTab('home')">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-500 text-white flex items-center justify-center text-xl shadow-md">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div>
            <h1 class="font-bold text-lg text-slate-900 leading-none">Xero Cute Studio</h1>
            <span class="text-[11px] text-emerald-600 font-semibold" data-i18n="brand_badge">100% Free • Local Device</span>
          </div>
        </div>
        <button onclick="toggleMobileMenu()" class="lg:hidden text-slate-400 hover:text-slate-600">
          <i class="fa-solid fa-xmark text-xl"></i>
        </button>
      </div>

      <div class="px-4 py-2.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
        <span class="text-xs font-semibold text-slate-600"><i class="fa-solid fa-globe mr-1.5 text-brand-600"></i><span data-i18n="label_language">Language</span></span>
        <select id="lang-select-desktop" onchange="changeLanguage(this.value)" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 cursor-pointer">
          <option value="en">English</option><option value="bn">বাংলা (Bangla)</option><option value="hi">हिन्दी (Hindi)</option>
        </select>
      </div>

      <nav class="flex-1 overflow-y-auto p-3 space-y-1">
        <button onclick="switchTab('home')" data-tab="home" class="nav-item active w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
          <i class="fa-solid fa-house w-5 text-center"></i> <span data-i18n="nav_home">Dashboard</span>
        </button>
        <div class="pt-3 pb-1 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400" data-i18n="cat_studio">Studio & Print Tools</div>
        <button onclick="switchTab('passport')" data-tab="passport" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-id-badge w-5 text-center"></i> <span data-i18n="nav_passport">Passport Photo Maker</span></button>
        <button onclick="switchTab('nid')" data-tab="nid" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-address-card w-5 text-center"></i> <span data-i18n="nav_nid">ID Card Formatter</span></button>
        <button onclick="switchTab('scanner')" data-tab="scanner" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-file-invoice w-5 text-center"></i> <span data-i18n="nav_scanner">Document Scanner</span></button>
        <button onclick="switchTab('cv')" data-tab="cv" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-user-tie w-5 text-center"></i> <span data-i18n="nav_cv">CV / Resume Maker</span></button>
        <div class="pt-3 pb-1 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400" data-i18n="cat_utility">Utility Tools</div>
        <button onclick="switchTab('jobphoto')" data-tab="jobphoto" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-crop-simple w-5 text-center"></i> <span data-i18n="nav_jobphoto">Job Photo & Signature</span></button>
        <button onclick="switchTab('compressor')" data-tab="compressor" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-compress w-5 text-center"></i> <span data-i18n="nav_compressor">Image Compressor</span></button>
        <button onclick="switchTab('pdf')" data-tab="pdf" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-file-pdf w-5 text-center"></i> <span data-i18n="nav_pdf">PDF Tools</span></button>
        <button onclick="switchTab('bijoy')" data-tab="bijoy" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-language w-5 text-center"></i> <span data-i18n="nav_bijoy">Bijoy ↔ Unicode</span></button>
        <div class="pt-3 pb-1 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400" data-i18n="cat_shop">Shop & Device Storage</div>
        <button onclick="switchTab('shop')" data-tab="shop" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-cash-register w-5 text-center"></i> <span data-i18n="nav_shop">Shop Orders & Accounts</span></button>
        <button onclick="switchTab('settings')" data-tab="settings" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"><i class="fa-solid fa-hard-drive w-5 text-center"></i> <span data-i18n="nav_settings">Settings & Storage</span></button>
      </nav>

      <div class="p-3 border-t border-slate-100 bg-slate-50/70">
        <div class="flex items-center justify-between text-xs text-slate-500">
          <span class="truncate max-w-[170px]"><strong id="sidebar-shop-name" class="text-slate-700">Xero Cute Studio</strong></span>
          <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold" data-i18n="free_tag">FREE</span>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">

      <!-- HOME -->
      <section id="tab-home" class="tool-section active space-y-6">
        <div class="bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-500 rounded-2xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
          <div class="relative z-10 max-w-2xl">
            <span class="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-sm mb-3" data-i18n="hero_pill">100% Free Forever</span>
            <h2 class="text-2xl md:text-3xl font-bold mb-2" data-i18n="hero_title">Welcome to Xero Cute Studio</h2>
            <p class="text-indigo-100 text-sm md:text-base mb-5" data-i18n="hero_desc">Create printable passport photos, format ID cards, scan documents, resize job photos, convert PDFs, build CVs, and manage shop orders locally in your browser.</p>
            <div class="flex flex-wrap gap-3">
              <button onclick="switchTab('passport')" class="px-4 py-2.5 bg-white text-brand-700 rounded-xl font-bold text-sm hover:bg-indigo-50 transition shadow"><i class="fa-solid fa-id-badge mr-1.5"></i> <span data-i18n="hero_btn1">Create Passport Photo</span></button>
              <button onclick="switchTab('shop')" class="px-4 py-2.5 bg-brand-900/40 border border-white/30 text-white rounded-xl font-semibold text-sm hover:bg-brand-900/60 transition"><i class="fa-solid fa-cash-register mr-1.5"></i> <span data-i18n="hero_btn2">Open Shop Orders</span></button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><p class="text-xs text-slate-500 font-medium" data-i18n="stat_orders">Total Orders</p><h3 id="home-stat-orders" class="text-2xl font-bold text-slate-900 mt-1">0</h3></div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><p class="text-xs text-slate-500 font-medium" data-i18n="stat_pending">Pending / Active</p><h3 id="home-stat-pending" class="text-2xl font-bold text-amber-600 mt-1">0</h3></div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><p class="text-xs text-slate-500 font-medium" data-i18n="stat_paid">Total Collected</p><h3 id="home-stat-paid" class="text-2xl font-bold text-emerald-600 mt-1">0</h3></div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><p class="text-xs text-slate-500 font-medium" data-i18n="stat_due">Total Due</p><h3 id="home-stat-due" class="text-2xl font-bold text-rose-600 mt-1">0</h3></div>
        </div>

        <div>
          <h3 class="text-lg font-bold text-slate-800 mb-4" data-i18n="all_tools_heading">All Studio & Utility Tools</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div onclick="switchTab('passport')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-indigo-50 text-brand-600 flex items-center justify-center text-xl mb-3 group-hover:bg-brand-600 group-hover:text-white transition"><i class="fa-solid fa-id-badge"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_passport">Passport Photo Maker</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_pp_desc">Arrange copies on A4.</p></div>
            <div onclick="switchTab('nid')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-3 group-hover:bg-emerald-600 group-hover:text-white transition"><i class="fa-solid fa-address-card"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_nid">ID Card Formatter</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_nid_desc">Place Front & Back on A4.</p></div>
            <div onclick="switchTab('scanner')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl mb-3 group-hover:bg-amber-600 group-hover:text-white transition"><i class="fa-solid fa-file-invoice"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_scanner">Document Scanner</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_scan_desc">Rotate, clean, save as PDF.</p></div>
            <div onclick="switchTab('jobphoto')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl mb-3 group-hover:bg-sky-600 group-hover:text-white transition"><i class="fa-solid fa-crop-simple"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_jobphoto">Job Photo & Signature</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_job_desc">Resize to exact pixel & KB size.</p></div>
            <div onclick="switchTab('pdf')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-xl mb-3 group-hover:bg-rose-600 group-hover:text-white transition"><i class="fa-solid fa-file-pdf"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_pdf">PDF Tools</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_pdf_desc">Image to PDF, merge, split.</p></div>
            <div onclick="switchTab('bijoy')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl mb-3 group-hover:bg-purple-600 group-hover:text-white transition"><i class="fa-solid fa-language"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_bijoy">Bijoy ↔ Unicode</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_bijoy_desc">Convert Bengali text.</p></div>
            <div onclick="switchTab('cv')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl mb-3 group-hover:bg-teal-600 group-hover:text-white transition"><i class="fa-solid fa-user-tie"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_cv">CV / Resume Maker</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_cv_desc">Build a clean A4 resume.</p></div>
            <div onclick="switchTab('compressor')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl mb-3 group-hover:bg-orange-600 group-hover:text-white transition"><i class="fa-solid fa-compress"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_compressor">Image Compressor</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_comp_desc">Compress & convert.</p></div>
            <div onclick="switchTab('shop')" class="cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition group"><div class="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center text-xl mb-3 group-hover:bg-slate-800 group-hover:text-white transition"><i class="fa-solid fa-cash-register"></i></div><h4 class="font-bold text-slate-900" data-i18n="nav_shop">Shop Orders & Accounts</h4><p class="text-xs text-slate-500 mt-1" data-i18n="card_shop_desc">Track jobs & payments.</p></div>
          </div>
        </div>
      </section>

      <!-- PASSPORT -->
      <section id="tab-passport" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="pp_title">Passport Photo Maker (A4 Print Sheet)</h2><p class="text-sm text-slate-500" data-i18n="pp_subtitle">Upload, adjust, download or print A4.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 space-y-4 h-fit">
            <div><label class="block text-sm font-bold text-slate-700 mb-2" data-i18n="pp_upload">1. Select Photo</label><input type="file" id="pp-file" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 cursor-pointer" /></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="pp_size_lbl">Photo Size (mm)</label>
                <select id="pp-size" onchange="renderPassportSheet()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                  <option value="35x45">35×45 mm (India/Global)</option><option value="40x50">40×50 mm (Bangladesh)</option><option value="25x30">25×30 mm (Stamp)</option>
                </select></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="pp_copies_lbl">Copies</label>
                <select id="pp-copies" onchange="renderPassportSheet()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                  <option value="4">4</option><option value="8">8</option><option value="12" selected>12</option><option value="16">16</option><option value="20">20</option><option value="24">24</option><option value="30">30</option>
                </select></div>
            </div>
            <div class="space-y-3 pt-2 border-t border-slate-100">
              <div><div class="flex justify-between text-xs font-semibold text-slate-600 mb-1"><span data-i18n="pp_zoom">Zoom</span><span id="pp-zoom-val">100%</span></div><input type="range" id="pp-zoom" min="80" max="200" value="100" oninput="renderPassportSheet()" class="w-full accent-brand-600" /></div>
              <div><div class="flex justify-between text-xs font-semibold text-slate-600 mb-1"><span data-i18n="pp_y">Vertical Position (Y)</span><span id="pp-y-val">0</span></div><input type="range" id="pp-y" min="-100" max="100" value="0" oninput="renderPassportSheet()" class="w-full accent-brand-600" /></div>
              <div><div class="flex justify-between text-xs font-semibold text-slate-600 mb-1"><span data-i18n="pp_bright">Brightness</span><span id="pp-bright-val">100%</span></div><input type="range" id="pp-bright" min="60" max="150" value="100" oninput="renderPassportSheet()" class="w-full accent-brand-600" /></div>
              <div><div class="flex justify-between text-xs font-semibold text-slate-600 mb-1"><span data-i18n="pp_contrast">Contrast</span><span id="pp-contrast-val">100%</span></div><input type="range" id="pp-contrast" min="70" max="150" value="100" oninput="renderPassportSheet()" class="w-full accent-brand-600" /></div>
            </div>
            <div class="pt-2 border-t border-slate-100 space-y-2">
              <label class="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="checkbox" id="pp-border" checked onchange="renderPassportSheet()" class="rounded text-brand-600" /><span data-i18n="pp_border">Show cutting borders</span></label>
              <label class="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="checkbox" id="pp-bg-replace" onchange="renderPassportSheet()" class="rounded text-brand-600" /><span data-i18n="pp_bg_replace">Replace solid background (Chroma)</span></label>
              <div id="pp-bg-options" class="hidden pl-6 space-y-2">
                <div class="flex items-center gap-2 flex-wrap"><span class="text-xs text-slate-600" data-i18n="pp_bg_color">Color:</span><input type="color" id="pp-bg-color" value="#3b82f6" onchange="renderPassportSheet()" class="w-8 h-7 rounded border cursor-pointer" />
                  <button onclick="setPpBg('#3b82f6')" class="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700" data-i18n="color_blue">Blue</button>
                  <button onclick="setPpBg('#ffffff')" class="px-2 py-1 text-xs rounded bg-slate-100 text-slate-700" data-i18n="color_white">White</button>
                  <button onclick="setPpBg('#e2e8f0')" class="px-2 py-1 text-xs rounded bg-slate-200 text-slate-700" data-i18n="color_gray">Gray</button>
                </div>
                <div><span class="text-xs text-slate-600" data-i18n="pp_tol">Tolerance:</span><input type="range" id="pp-bg-tol" min="10" max="90" value="35" oninput="renderPassportSheet()" class="w-full accent-brand-600" /></div>
              </div>
            </div>
            <div class="pt-3 flex gap-2">
              <button onclick="downloadCanvas('pp-canvas', 'passport-a4.png')" class="flex-1 py-2.5 px-4 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 transition"><i class="fa-solid fa-download mr-1"></i> <span data-i18n="btn_download_png">Download PNG</span></button>
              <button onclick="printCanvas('pp-canvas')" class="py-2.5 px-4 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition"><i class="fa-solid fa-print mr-1"></i> <span data-i18n="btn_print">Print</span></button>
            </div>
          </div>
          <div class="lg:col-span-8 bg-slate-200/70 p-4 rounded-2xl border border-slate-300 flex flex-col items-center justify-center min-h-[450px]">
            <p class="text-xs text-slate-500 mb-2" data-i18n="a4_preview_lbl">A4 Print Preview</p>
            <canvas id="pp-canvas" class="bg-white shadow-lg max-w-full max-h-[650px] object-contain border border-slate-300"></canvas>
          </div>
        </div>
      </section>

      <!-- NID -->
      <section id="tab-nid" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="nid_title">ID Card / NID Formatter</h2><p class="text-sm text-slate-500" data-i18n="nid_subtitle">Upload front and back on A4.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 space-y-4 h-fit">
            <div><label class="block text-sm font-bold text-slate-700 mb-1.5" data-i18n="nid_front">1. Front Side</label><input type="file" id="nid-front" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:font-semibold file:bg-brand-50 file:text-brand-700 cursor-pointer" /></div>
            <div><label class="block text-sm font-bold text-slate-700 mb-1.5" data-i18n="nid_back">2. Back Side</label><input type="file" id="nid-back" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:font-semibold file:bg-brand-50 file:text-brand-700 cursor-pointer" /></div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="nid_layout">Layout</label>
              <select id="nid-layout" onchange="renderNidSheet()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="side" data-i18n="nid_side">Side by Side (Horizontal)</option>
                <option value="stack" data-i18n="nid_stack">Top & Bottom (Vertical)</option>
              </select></div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="nid_contrast">Contrast & Clarity</label><input type="range" id="nid-contrast" min="80" max="170" value="110" oninput="renderNidSheet()" class="w-full accent-brand-600" /></div>
            <label class="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"><input type="checkbox" id="nid-bw" onchange="renderNidSheet()" class="rounded text-brand-600" /><span data-i18n="nid_bw">B&W Photocopy Mode</span></label>
            <div class="pt-2 flex gap-2">
              <button onclick="downloadCanvas('nid-canvas', 'id-card-a4.png')" class="flex-1 py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700"><i class="fa-solid fa-download mr-1"></i> <span data-i18n="btn_download">Download</span></button>
              <button onclick="printCanvas('nid-canvas')" class="py-2.5 px-4 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700"><i class="fa-solid fa-print mr-1"></i> <span data-i18n="btn_print">Print</span></button>
            </div>
          </div>
          <div class="lg:col-span-8 bg-slate-200/70 p-4 rounded-2xl border border-slate-300 flex flex-col items-center justify-center min-h-[450px]">
            <canvas id="nid-canvas" class="bg-white shadow-lg max-w-full max-h-[650px] object-contain border border-slate-300"></canvas>
          </div>
        </div>
      </section>

      <!-- SCANNER -->
      <section id="tab-scanner" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="scan_title">Document Scanner & Cleaner</h2><p class="text-sm text-slate-500" data-i18n="scan_subtitle">Rotate, clean, save as PNG or PDF.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 space-y-4 h-fit">
            <div><label class="block text-sm font-bold text-slate-700 mb-1.5" data-i18n="scan_upload">Upload Document Photo</label><input type="file" id="scan-file" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:font-semibold file:bg-brand-50 file:text-brand-700 cursor-pointer" /></div>
            <div class="flex gap-2">
              <button onclick="rotateScan(-90)" class="flex-1 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-semibold"><i class="fa-solid fa-rotate-left mr-1"></i> <span data-i18n="btn_rot_left">Left</span></button>
              <button onclick="rotateScan(90)" class="flex-1 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-semibold"><i class="fa-solid fa-rotate-right mr-1"></i> <span data-i18n="btn_rot_right">Right</span></button>
            </div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="scan_mode">Scan Filter Mode</label>
              <select id="scan-mode" onchange="renderScan()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="enhance" data-i18n="scan_magic">Magic Color</option>
                <option value="bw" data-i18n="scan_bw">B&W Document Scan</option>
                <option value="gray" data-i18n="scan_gray">Grayscale Photocopy</option>
                <option value="original" data-i18n="scan_orig">Original Image</option>
              </select></div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="scan_thresh">Threshold / Contrast</label><input type="range" id="scan-thresh" min="80" max="200" value="140" oninput="renderScan()" class="w-full accent-brand-600" /></div>
            <div class="pt-2 grid grid-cols-2 gap-2">
              <button onclick="downloadCanvas('scan-canvas', 'scanned-doc.png')" class="py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700"><i class="fa-solid fa-image mr-1"></i> <span data-i18n="btn_save_png">Save PNG</span></button>
              <button onclick="downloadScanAsPdf()" class="py-2.5 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700"><i class="fa-solid fa-file-pdf mr-1"></i> <span data-i18n="btn_save_pdf">Save PDF</span></button>
              <button onclick="printCanvas('scan-canvas')" class="col-span-2 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700"><i class="fa-solid fa-print mr-1"></i> <span data-i18n="btn_print_now">Print Now</span></button>
            </div>
          </div>
          <div class="lg:col-span-8 bg-slate-200/70 p-4 rounded-2xl border border-slate-300 flex items-center justify-center min-h-[450px]">
            <canvas id="scan-canvas" class="bg-white shadow-lg max-w-full max-h-[650px] object-contain border border-slate-300"></canvas>
          </div>
        </div>
      </section>

      <!-- JOB PHOTO -->
      <section id="tab-jobphoto" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="job_title">Job Photo & Signature Resizer</h2><p class="text-sm text-slate-500" data-i18n="job_subtitle">Resize to exact pixel & KB limits.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <div><label class="block text-sm font-bold text-slate-700 mb-1.5" data-i18n="job_upload">Upload Photo or Signature</label><input type="file" id="job-file" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:font-semibold file:bg-brand-50 file:text-brand-700 cursor-pointer" /></div>
            <div><label class="block text-xs font-semibold text-slate-600 mb-1.5" data-i18n="job_presets">Quick Presets</label>
              <div class="grid grid-cols-2 gap-2">
                <button onclick="setJobPreset(300, 300, 100)" class="p-2.5 text-left rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-xs"><strong class="block text-slate-800" data-i18n="job_p1">Job Photo (300×300)</strong><span class="text-slate-500">300×300px (Max 100KB)</span></button>
                <button onclick="setJobPreset(300, 80, 60)" class="p-2.5 text-left rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-xs"><strong class="block text-slate-800" data-i18n="job_p2">Signature (300×80)</strong><span class="text-slate-500">300×80px (Max 60KB)</span></button>
                <button onclick="setJobPreset(200, 230, 50)" class="p-2.5 text-left rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-xs col-span-2"><strong class="block text-slate-800" data-i18n="job_p3">Exam / Portal Photo (200×230)</strong><span class="text-slate-500">200×230px (Max 50KB)</span></button>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2">
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="lbl_width">Width (px)</label><input type="number" id="job-w" value="300" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="lbl_height">Height (px)</label><input type="number" id="job-h" value="300" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="lbl_maxkb">Max KB</label><input type="number" id="job-kb" value="100" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
            </div>
            <button onclick="processJobPhoto()" class="w-full py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 transition"><i class="fa-solid fa-wand-magic-sparkles mr-1"></i> <span data-i18n="btn_resize">Resize & Optimize</span></button>
          </div>
          <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 flex flex-col items-center justify-center min-h-[320px]">
            <div id="job-preview-box" class="text-center space-y-3 hidden">
              <img id="job-preview-img" class="mx-auto border-2 border-dashed border-slate-300 rounded-lg shadow-sm" />
              <div class="text-sm text-slate-600"><span data-i18n="lbl_filesize">File Size:</span> <strong id="job-final-kb" class="text-emerald-600">0 KB</strong> | <span data-i18n="lbl_dim">Dimensions:</span> <strong id="job-final-dim">0×0</strong></div>
              <a id="job-download-link" download="resized-job-image.jpg" class="inline-block px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700"><i class="fa-solid fa-download mr-1"></i> <span data-i18n="btn_download_jpg">Download JPG</span></a>
            </div>
            <p id="job-empty-msg" class="text-sm text-slate-400" data-i18n="job_empty">Upload an image and click Resize</p>
          </div>
        </div>
      </section>

      <!-- COMPRESSOR -->
      <section id="tab-compressor" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="comp_title">Image Compressor & Format Converter</h2><p class="text-sm text-slate-500" data-i18n="comp_subtitle">Reduce image size & convert formats.</p></div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 max-w-3xl space-y-5">
          <div><label class="block text-sm font-bold text-slate-700 mb-1.5" data-i18n="comp_upload">Choose Image</label><input type="file" id="comp-file" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-brand-50 file:text-brand-700 cursor-pointer" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="comp_format">Output Format</label>
              <select id="comp-format" onchange="compressImage()" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
                <option value="image/jpeg">JPG / JPEG</option><option value="image/webp">WebP (Smallest)</option><option value="image/png">PNG</option>
              </select></div>
            <div><div class="flex justify-between text-xs font-semibold text-slate-600 mb-1"><span data-i18n="comp_quality">Quality</span><span id="comp-q-val">75%</span></div><input type="range" id="comp-quality" min="10" max="100" value="75" oninput="compressImage()" class="w-full accent-brand-600" /></div>
          </div>
          <div id="comp-result" class="hidden p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div class="text-sm space-y-1">
              <p><span data-i18n="comp_orig">Original Size:</span> <strong id="comp-orig-size">0 KB</strong></p>
              <p><span data-i18n="comp_new">Compressed Size:</span> <strong id="comp-new-size" class="text-emerald-600">0 KB</strong> (<span id="comp-saved">0%</span> <span data-i18n="comp_reduced">reduced</span>)</p>
            </div>
            <a id="comp-dl" download="compressed.jpg" class="px-5 py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700"><i class="fa-solid fa-download mr-1"></i> <span data-i18n="btn_download">Download</span></a>
          </div>
        </div>
      </section>

      <!-- PDF -->
      <section id="tab-pdf" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="pdf_title">PDF Tools (Client-Side)</h2><p class="text-sm text-slate-500" data-i18n="pdf_subtitle">Image to PDF, merge PDFs, split pages.</p></div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
            <div>
              <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-lg mb-3"><i class="fa-solid fa-images"></i></div>
              <h3 class="font-bold text-slate-900" data-i18n="pdf_i2p_title">1. Image to PDF</h3>
              <p class="text-xs text-slate-500 mt-1 mb-3" data-i18n="pdf_i2p_desc">Select images to create an A4 PDF.</p>
              <input type="file" id="pdf-img-files" accept="image/*" multiple class="block w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-rose-50 file:text-rose-700" />
            </div>
            <button onclick="imagesToPdf()" class="w-full py-2.5 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700" data-i18n="pdf_i2p_btn">Create & Download PDF</button>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
            <div>
              <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg mb-3"><i class="fa-solid fa-object-group"></i></div>
              <h3 class="font-bold text-slate-900" data-i18n="pdf_merge_title">2. Merge PDFs</h3>
              <p class="text-xs text-slate-500 mt-1 mb-3" data-i18n="pdf_merge_desc">Combine 2+ PDFs into one.</p>
              <input type="file" id="pdf-merge-files" accept="application/pdf" multiple class="block w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700" />
            </div>
            <button onclick="mergePdfs()" class="w-full py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700" data-i18n="pdf_merge_btn">Merge & Download</button>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
            <div>
              <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg mb-3"><i class="fa-solid fa-scissors"></i></div>
              <h3 class="font-bold text-slate-900" data-i18n="pdf_split_title">3. Split PDF Pages</h3>
              <p class="text-xs text-slate-500 mt-1 mb-3" data-i18n="pdf_split_desc">Extract specific pages from a PDF.</p>
              <input type="file" id="pdf-split-file" accept="application/pdf" onchange="inspectSplitPdf()" class="block w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-700 mb-2" />
              <p id="pdf-split-info" class="text-xs font-semibold text-emerald-700 mb-2 hidden"></p>
              <input type="text" id="pdf-split-range" data-i18n-placeholder="pdf_range_ph" placeholder="e.g. 1-3 or 1,3,5" class="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-sm" />
            </div>
            <button onclick="splitPdf()" class="w-full py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700" data-i18n="pdf_split_btn">Extract & Download</button>
          </div>
        </div>
      </section>

      <!-- BIJOY -->
      <section id="tab-bijoy" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="bijoy_title">Bijoy ↔ Unicode Bengali Converter</h2><p class="text-sm text-slate-500" data-i18n="bijoy_subtitle">Convert Bengali text between Unicode and Bijoy ANSI.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <label class="font-bold text-sm text-slate-800" data-i18n="bijoy_uni_lbl">Unicode (Avro / Web / Mobile)</label>
              <div class="flex gap-1.5">
                <button onclick="document.getElementById('unicode-box').value=''" class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold" data-i18n="btn_clear">Clear</button>
                <button onclick="copyText('unicode-box')" class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold" data-i18n="btn_copy">Copy</button>
              </div>
            </div>
            <textarea id="unicode-box" rows="8" data-i18n-placeholder="bijoy_uni_ph" placeholder="Type or paste Unicode Bengali here..." class="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-brand-500 outline-none"></textarea>
            <button onclick="convertUnicodeToBijoy()" class="w-full py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700"><span data-i18n="btn_to_bijoy">Convert to Bijoy</span> <i class="fa-solid fa-arrow-right ml-1"></i></button>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <label class="font-bold text-sm text-slate-800" data-i18n="bijoy_ansi_lbl">Bijoy (SutonnyMJ ANSI)</label>
              <div class="flex gap-1.5">
                <button onclick="document.getElementById('bijoy-box').value=''" class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold" data-i18n="btn_clear">Clear</button>
                <button onclick="copyText('bijoy-box')" class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold" data-i18n="btn_copy">Copy</button>
              </div>
            </div>
            <textarea id="bijoy-box" rows="8" data-i18n-placeholder="bijoy_ansi_ph" placeholder="Paste Bijoy ANSI text here..." class="w-full rounded-xl border border-slate-300 p-3 text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none"></textarea>
            <button onclick="convertBijoyToUnicode()" class="w-full py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700"><i class="fa-solid fa-arrow-left mr-1"></i> <span data-i18n="btn_to_uni">Convert to Unicode</span></button>
          </div>
        </div>
      </section>

      <!-- CV -->
      <section id="tab-cv" class="tool-section space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="cv_title">CV / Resume Maker</h2><p class="text-sm text-slate-500" data-i18n="cv_subtitle">Fill details and print as A4 PDF.</p></div>
          <div class="flex gap-2">
            <button onclick="clearCvForm()" class="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200"><i class="fa-solid fa-eraser mr-1"></i> <span data-i18n="btn_clear">Clear</span></button>
            <button onclick="printCv()" class="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 shadow"><i class="fa-solid fa-print mr-1.5"></i> <span data-i18n="btn_print_pdf">Print / Save PDF</span></button>
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 space-y-3 h-fit">
            <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="cv_photo_lbl">Photo (Optional)</label><input type="file" id="cv-photo" accept="image/*" class="block w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700" /></div>
            <input type="text" id="cv-name" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_name" placeholder="Full Name" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            <input type="text" id="cv-jobtitle" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_title" placeholder="Job Title / Profession" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            <div class="grid grid-cols-2 gap-2">
              <input type="text" id="cv-phone" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_phone" placeholder="Phone" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              <input type="email" id="cv-email" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_email" placeholder="Email" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <input type="text" id="cv-address" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_addr" placeholder="Address" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            <textarea id="cv-obj" rows="2" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_obj" placeholder="Career Objective" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"></textarea>
            <textarea id="cv-edu" rows="3" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_edu" placeholder="Education" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"></textarea>
            <textarea id="cv-exp" rows="2" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_exp" placeholder="Work Experience" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"></textarea>
            <textarea id="cv-skills" rows="2" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_skills" placeholder="Skills" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"></textarea>
            <textarea id="cv-personal" rows="3" oninput="saveAndRenderCv()" data-i18n-placeholder="cv_ph_personal" placeholder="Personal Details" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"></textarea>
          </div>
          <div class="lg:col-span-7 bg-slate-200/70 p-4 rounded-2xl border border-slate-300 overflow-auto">
            <div id="cv-preview-sheet" class="bg-white p-8 shadow-md mx-auto max-w-[720px] min-h-[820px] text-slate-800"></div>
          </div>
        </div>
      </section>

      <!-- SHOP -->
      <section id="tab-shop" class="tool-section space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="shop_title">Shop Orders & Accounts</h2><p class="text-sm text-slate-500" data-i18n="shop_subtitle">Saved locally in your browser.</p></div>
          <div class="flex gap-2">
            <button onclick="exportShopData()" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"><i class="fa-solid fa-file-export mr-1"></i> <span data-i18n="btn_backup">Export Backup</span></button>
            <label class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-file-import mr-1"></i> <span data-i18n="btn_restore">Restore</span><input type="file" accept=".json" onchange="importShopData(event)" class="hidden" /></label>
          </div>
        </div>
        <form onsubmit="addShopOrder(event)" class="bg-white p-5 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
          <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="ord_lbl_name">Customer Name *</label><input type="text" id="ord-name" required data-i18n-placeholder="ord_ph_name" placeholder="Customer name" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="ord_lbl_phone">Phone</label><input type="text" id="ord-phone" data-i18n-placeholder="ord_ph_phone" placeholder="Phone" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="ord_lbl_service">Service / Job *</label><input type="text" id="ord-service" required data-i18n-placeholder="ord_ph_service" placeholder="Passport photo, Print..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="ord_lbl_total">Total Bill *</label><input type="number" id="ord-total" required min="0" step="any" placeholder="0" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
          <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="ord_lbl_paid">Paid / Advance</label><input type="number" id="ord-paid" value="0" min="0" step="any" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
          <button type="submit" class="py-2.5 px-4 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700"><i class="fa-solid fa-plus mr-1"></i> <span data-i18n="btn_add_order">Add Order</span></button>
        </form>
        <div class="flex flex-wrap gap-3 items-center justify-between">
          <input type="text" id="ord-search" oninput="renderShopOrders()" data-i18n-placeholder="ord_search_ph" placeholder="Search..." class="w-full sm:w-72 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm" />
          <select id="ord-filter" onchange="renderShopOrders()" class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all" data-i18n="st_all">All Status</option><option value="pending" data-i18n="st_pending">Pending</option><option value="processing" data-i18n="st_processing">Processing</option><option value="ready" data-i18n="st_ready">Ready</option><option value="delivered" data-i18n="st_delivered">Delivered</option>
          </select>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs uppercase">
              <tr>
                <th class="p-3.5" data-i18n="th_token">Date & Token</th>
                <th class="p-3.5" data-i18n="th_customer">Customer</th>
                <th class="p-3.5" data-i18n="th_service">Job</th>
                <th class="p-3.5" data-i18n="th_billing">Bill / Paid / Due</th>
                <th class="p-3.5" data-i18n="th_status">Status</th>
                <th class="p-3.5 text-right" data-i18n="th_actions">Actions</th>
              </tr>
            </thead>
            <tbody id="shop-orders-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </section>

      <!-- SETTINGS -->
      <section id="tab-settings" class="tool-section space-y-6">
        <div><h2 class="text-2xl font-bold text-slate-900" data-i18n="set_title">Settings & Browser Device Storage</h2><p class="text-sm text-slate-500" data-i18n="set_subtitle">All data stays inside your browser device.</p></div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 class="font-bold text-slate-800" data-i18n="set_shop_heading">Shop Information (Shown on Receipts)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="set_shop_name">Shop Name</label><input type="text" id="set-shop-name" placeholder="Xero Cute Studio" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="set_shop_phone">Phone Number</label><input type="text" id="set-shop-phone" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="set_currency">Currency Symbol</label>
                <select id="set-currency" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"><option value="₹">₹ (INR)</option><option value="৳">৳ (BDT)</option><option value="$">$ (USD)</option></select></div>
              <div><label class="block text-xs font-semibold text-slate-600 mb-1" data-i18n="set_shop_addr">Address</label><input type="text" id="set-shop-addr" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" /></div>
            </div>
            <button onclick="saveShopSettings()" class="px-5 py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700" data-i18n="btn_save_settings">Save Settings</button>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <div class="flex items-center justify-between"><h3 class="font-bold text-slate-800" data-i18n="storage_heading">Browser Device Storage</h3><span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold" data-i18n="storage_local_badge">Local Only</span></div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div class="flex justify-between"><span class="text-slate-600" data-i18n="storage_used">Storage Used:</span><strong id="storage-used-kb" class="text-brand-700">0 KB</strong></div>
              <div class="flex justify-between"><span class="text-slate-600" data-i18n="storage_orders_count">Saved Orders:</span><strong id="storage-orders-count">0</strong></div>
              <div class="flex justify-between"><span class="text-slate-600" data-i18n="storage_cv_saved">CV Draft Saved:</span><strong id="storage-cv-status">-</strong></div>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <button onclick="exportShopData()" class="px-4 py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 rounded-xl text-xs font-bold"><i class="fa-solid fa-download mr-1"></i> <span data-i18n="btn_backup">Export Backup</span></button>
              <label class="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-upload mr-1"></i> <span data-i18n="btn_restore">Restore</span><input type="file" accept=".json" onchange="importShopData(event)" class="hidden" /></label>
              <button onclick="clearAllDeviceStorage()" class="px-4 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-bold"><i class="fa-solid fa-trash mr-1"></i> <span data-i18n="btn_clear_device">Clear Device Data</span></button>
            </div>
          </div>
        </div>
      </section>

    </main>
  </div>
`;
