/* =============== 0. BOOTSTRAP HTML =============== */
document.getElementById('app-root').innerHTML = window.APP_HTML;

/* =============== 1. I18N (English inline + BN/HI from external files) =============== */
const i18n = {
  en: {
    page_title: 'Xero Cute Studio — Free Browser Photo, Print & PDF Studio',
    brand_badge: '100% Free • Local Device', free_tag: 'FREE', label_language: 'Language',
    nav_home: 'Dashboard', cat_studio: 'Studio & Print Tools',
    nav_passport: 'Passport Photo Maker', nav_nid: 'ID Card Formatter',
    nav_scanner: 'Document Scanner', nav_cv: 'CV / Resume Maker',
    cat_utility: 'Utility Tools', nav_jobphoto: 'Job Photo & Signature',
    nav_compressor: 'Image Compressor', nav_pdf: 'PDF Tools',
    nav_bijoy: 'Bijoy ↔ Unicode', cat_shop: 'Shop & Device Storage',
    nav_shop: 'Shop Orders & Accounts', nav_settings: 'Settings & Storage',
    hero_pill: '100% Free Forever • Runs on Your Browser Device • Zero Online Storage',
    hero_title: 'Welcome to Xero Cute Studio',
    hero_desc: 'Create printable Passport photos, format ID cards, scan documents, resize job photos, convert PDFs, build CVs, and manage shop orders—all locally inside your browser.',
    hero_btn1: 'Create Passport Photo', hero_btn2: 'Open Shop Orders',
    stat_orders: 'Total Orders', stat_pending: 'Pending / Active',
    stat_paid: 'Total Collected', stat_due: 'Total Due',
    all_tools_heading: 'All Studio & Utility Tools',
    card_pp_desc: 'Arrange 4 to 30 copies on A4 with cut lines & background color replacement.',
    card_nid_desc: 'Place Front & Back of NID/ID cards in exact standard size on one A4 sheet.',
    card_scan_desc: 'Rotate, remove shadows, apply crisp B&W photocopy filters & save as PDF.',
    card_job_desc: 'Resize photos & signatures to exact pixel dimensions and max KB size.',
    card_pdf_desc: 'Convert images to PDF, merge multiple PDFs, or split specific pages.',
    card_bijoy_desc: 'Convert Bengali text between Unicode and Bijoy ANSI encoding.',
    card_cv_desc: 'Build a clean A4 printable resume with photo in real time.',
    card_comp_desc: 'Compress images and convert between JPG, PNG, and WebP formats.',
    card_shop_desc: 'Track customer jobs, payments, dues, and print receipts locally.',
    pp_title: 'Passport Photo Maker (A4 Print Sheet)',
    pp_subtitle: 'Upload a photo, adjust crop & lighting, and download or print an A4 sheet with cut marks.',
    pp_upload: '1. Select Photo', pp_size_lbl: 'Photo Size (mm)', pp_copies_lbl: 'Copies',
    pp_zoom: 'Zoom', pp_y: 'Vertical Position (Y)', pp_bright: 'Brightness', pp_contrast: 'Contrast',
    pp_border: 'Show cutting borders', pp_bg_replace: 'Replace solid background (Chroma)',
    pp_bg_color: 'Color:', color_blue: 'Blue', color_white: 'White', color_gray: 'Gray',
    pp_tol: 'Tolerance:', pp_empty: 'Upload a photo from the left panel',
    a4_preview_lbl: 'A4 Print Preview',
    btn_download_png: 'Download PNG', btn_download: 'Download', btn_print: 'Print',
    nid_title: 'ID Card / NID Formatter',
    nid_subtitle: 'Upload front and back images of any ID card to format them in real card size on one A4 sheet.',
    nid_front: '1. Front Side', nid_back: '2. Back Side', nid_layout: 'Layout',
    nid_side: 'Side by Side (Horizontal)', nid_stack: 'Top & Bottom (Vertical)',
    nid_contrast: 'Contrast & Clarity', nid_bw: 'B&W Photocopy Mode',
    nid_empty: 'Upload Front & Back ID card images',
    scan_title: 'Document Scanner & Cleaner',
    scan_subtitle: 'Rotate document photos, clean shadows, apply B&W scan filter, and export as PNG or PDF.',
    scan_upload: 'Upload Document Photo', btn_rot_left: 'Left', btn_rot_right: 'Right',
    scan_mode: 'Scan Filter Mode', scan_magic: 'Magic Color (Bright & Clean)',
    scan_bw: 'B&W Document Scan', scan_gray: 'Grayscale Photocopy', scan_orig: 'Original Image',
    scan_thresh: 'Threshold / Contrast', btn_save_png: 'Save PNG', btn_save_pdf: 'Save PDF',
    btn_print_now: 'Print Now', scan_empty: 'Upload a document photo to scan & clean',
    job_title: 'Job Application Photo & Signature Resizer',
    job_subtitle: 'Resize photos and signatures to exact pixel dimensions and strict KB file limits for online forms.',
    job_upload: 'Upload Photo or Signature', job_presets: 'Quick Presets',
    job_p1: 'Job Photo (300×300)', job_p2: 'Signature (300×80)', job_p3: 'Exam / Portal Photo (200×230)',
    lbl_width: 'Width (px)', lbl_height: 'Height (px)', lbl_maxkb: 'Max KB',
    btn_resize: 'Resize & Optimize', lbl_filesize: 'File Size:', lbl_dim: 'Dimensions:',
    btn_download_jpg: 'Download JPG', job_empty: 'Upload an image and click Resize',
    comp_title: 'Image Compressor & Format Converter',
    comp_subtitle: 'Reduce image file size and convert between JPG, WebP, and PNG locally.',
    comp_upload: 'Choose Image', comp_format: 'Output Format', comp_quality: 'Quality',
    comp_orig: 'Original Size:', comp_new: 'Compressed Size:', comp_reduced: 'reduced',
    pdf_title: 'PDF Tools (Client-Side)',
    pdf_subtitle: 'Convert images to PDF, merge multiple PDFs, and extract pages right in your browser.',
    pdf_i2p_title: '1. Image to PDF', pdf_i2p_desc: 'Select one or more images to create an A4 PDF.',
    pdf_i2p_btn: 'Create & Download PDF',
    pdf_merge_title: '2. Merge PDFs', pdf_merge_desc: 'Combine 2 or more PDF files into one single PDF.',
    pdf_merge_btn: 'Merge & Download',
    pdf_split_title: '3. Split PDF Pages', pdf_split_desc: 'Extract specific pages from a PDF file.',
    pdf_range_ph: 'e.g. 1-3 or 1,3,5', pdf_split_btn: 'Extract & Download', pdf_total_pages: 'Total pages:',
    bijoy_title: 'Bijoy ↔ Unicode Bengali Converter',
    bijoy_subtitle: 'Convert Bengali text between Unicode (Web/Mobile) and Bijoy ANSI (Photoshop/Word).',
    bijoy_uni_lbl: 'Unicode (Avro / Web / Mobile)', bijoy_ansi_lbl: 'Bijoy (SutonnyMJ ANSI)',
    bijoy_uni_ph: 'Type or paste Unicode Bengali here...', bijoy_ansi_ph: 'Paste Bijoy ANSI text here...',
    btn_clear: 'Clear', btn_copy: 'Copy', btn_to_bijoy: 'Convert to Bijoy', btn_to_uni: 'Convert to Unicode',
    cv_title: 'CV / Resume Maker',
    cv_subtitle: 'Fill in real details (saved locally in your browser) and print or save as A4 PDF.',
    btn_print_pdf: 'Print / Save PDF', cv_photo_lbl: 'Photo (Optional)',
    cv_ph_name: 'Full Name', cv_ph_title: 'Job Title / Profession', cv_ph_phone: 'Phone Number',
    cv_ph_email: 'Email Address', cv_ph_addr: 'Full Address', cv_ph_obj: 'Career Objective',
    cv_ph_edu: 'Education (One per line)', cv_ph_exp: 'Work Experience', cv_ph_skills: 'Skills',
    cv_ph_personal: "Personal Details (Father's Name, DOB, Nationality)",
    cv_empty_preview: 'Start typing on the left panel to build your live A4 CV.',
    cv_sec_obj: 'Career Objective', cv_sec_edu: 'Education', cv_sec_exp: 'Work Experience',
    cv_sec_skills: 'Skills', cv_sec_personal: 'Personal Details',
    shop_title: 'Shop Orders, Work Queue & Accounts',
    shop_subtitle: 'All order records are saved directly on your browser device storage.',
    btn_backup: 'Export Backup', btn_restore: 'Restore',
    ord_lbl_name: 'Customer Name *', ord_ph_name: 'Customer name',
    ord_lbl_phone: 'Phone', ord_ph_phone: 'Phone number',
    ord_lbl_service: 'Service / Job *', ord_ph_service: 'Passport photo, Print...',
    ord_lbl_total: 'Total Bill *', ord_lbl_paid: 'Paid / Advance', btn_add_order: 'Add Order',
    ord_search_ph: 'Search by name, phone, token or job...',
    st_all: 'All Status', st_pending: 'Pending', st_processing: 'Processing',
    st_ready: 'Ready', st_delivered: 'Delivered',
    th_token: 'Date & Token', th_customer: 'Customer', th_service: 'Job',
    th_billing: 'Bill / Paid / Due', th_status: 'Status', th_actions: 'Actions',
    ord_empty: 'No orders recorded on this device yet.',
    lbl_total: 'Total:', lbl_paid: 'Paid:', lbl_due: 'Due:', lbl_paid_full: 'Paid in Full',
    btn_mark_paid: 'Collect Due',
    rec_token: 'Token:', rec_date: 'Date:', rec_customer: 'Customer:',
    rec_service: 'Service:', rec_thanks: 'Thank you, visit again!',
    set_title: 'Settings & Browser Device Storage',
    set_subtitle: 'No cloud or online server is used. All data stays strictly inside your own browser device.',
    set_shop_heading: 'Shop Information (Shown on Receipts)',
    set_shop_name: 'Shop Name', set_shop_phone: 'Phone Number',
    set_currency: 'Currency Symbol', set_shop_addr: 'Address', btn_save_settings: 'Save Settings',
    storage_heading: 'Browser Device Storage', storage_local_badge: 'Local Only',
    storage_used: 'Storage Used on This Device:', storage_orders_count: 'Saved Shop Orders:',
    storage_cv_saved: 'CV Draft Saved:', btn_clear_device: 'Clear Device Data',
    yes_txt: 'Yes', no_txt: 'No',
    toast_loaded: 'Photo loaded!', toast_dl: 'Download started!',
    toast_err_img: 'Please upload an image first!',
    toast_err_pdf_lib: 'PDF library requires internet connection to load.',
    toast_err_pdf_min2: 'Select at least 2 PDF files to merge!',
    toast_err_pdf_one: 'Please upload a PDF file first!',
    toast_err_pdf_range: 'Enter valid page numbers (e.g. 1-2 or 1,3)',
    toast_pdf_done: 'PDF downloaded!', toast_bijoy_ok: 'Converted to Bijoy!',
    toast_uni_ok: 'Converted to Unicode!', toast_copied: 'Copied to clipboard!',
    toast_ord_add: 'Order added to local storage!', toast_ord_paid: 'Marked as fully paid!',
    toast_ord_del: 'Order deleted.', toast_backup: 'Backup JSON downloaded!',
    toast_restore: 'Data restored successfully!', toast_bad_file: 'Invalid backup file!',
    toast_set_saved: 'Settings saved on device!', toast_cleared: 'All local device data cleared.',
    confirm_del_ord: 'Delete this order?',
    confirm_clear_all: 'Clear all saved orders, CV draft, and shop settings from this browser device?'
  },
  bn: window.LANG_BN || {},
  hi: window.LANG_HI || {}
};

let currentLang = localStorage.getItem('xerocute_lang') || 'en';
if (!i18n[currentLang]) currentLang = 'en';

function t(key) { return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || key; }

function changeLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  localStorage.setItem('xerocute_lang', lang);
  applyTranslations();
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.title = t('page_title');
  const dsel = document.getElementById('lang-select-desktop');
  const msel = document.getElementById('lang-select-mobile');
  if (dsel) dsel.value = currentLang;
  if (msel) msel.value = currentLang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  renderPassportSheet(); renderNidSheet(); renderScan(); renderCv();
  renderShopOrders(); updateHomeStats(); updateStorageInfo();
}

/* =============== 2. NAVIGATION + TOAST =============== */
function switchTab(tabId) {
  document.querySelectorAll('.tool-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.add('active');
  const navBtn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  if (navBtn) navBtn.classList.add('active');
  const sb = document.getElementById('sidebar');
  if (!sb.classList.contains('-translate-x-full') && window.innerWidth < 1024) toggleMobileMenu();
  if (tabId === 'settings') updateStorageInfo();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('sidebar').classList.toggle('-translate-x-full');
  document.getElementById('sidebar-backdrop').classList.toggle('hidden');
}

function showToast(msgKeyOrText, type = 'info', isRaw = false) {
  const box = document.getElementById('toast-box');
  if (!box) return;
  const colors = { success: 'bg-emerald-600 text-white', error: 'bg-rose-600 text-white', info: 'bg-slate-900 text-white' };
  const div = document.createElement('div');
  div.className = `px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium ${colors[type] || colors.info} transition-all duration-300`;
  div.textContent = isRaw ? msgKeyOrText : t(msgKeyOrText);
  box.appendChild(div);
  setTimeout(() => { div.style.opacity = '0'; setTimeout(() => div.remove(), 300); }, 3000);
}

function downloadCanvas(canvasId, filename) {
  const c = document.getElementById(canvasId);
  const a = document.createElement('a');
  a.download = filename; a.href = c.toDataURL('image/png'); a.click();
  showToast('toast_dl', 'success');
}

function printCanvas(canvasId) {
  const c = document.getElementById(canvasId);
  const box = document.getElementById('print-container');
  box.innerHTML = '';
  const img = new Image();
  img.onload = () => setTimeout(() => window.print(), 120);
  img.src = c.toDataURL('image/png');
  box.appendChild(img);
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function copyText(id) {
  const el = document.getElementById(id);
  el.select();
  navigator.clipboard.writeText(el.value).then(() => showToast('toast_copied', 'success'));
}

/* =============== 3. PASSPORT MAKER =============== */
let ppSourceImg = null;
document.getElementById('pp-file').addEventListener('change', async e => {
  if (!e.target.files[0]) return;
  ppSourceImg = await loadImageFromFile(e.target.files[0]);
  renderPassportSheet();
  showToast('toast_loaded', 'success');
});

document.getElementById('pp-bg-replace').addEventListener('change', e => {
  document.getElementById('pp-bg-options').classList.toggle('hidden', !e.target.checked);
  renderPassportSheet();
});

function setPpBg(hex) { document.getElementById('pp-bg-color').value = hex; renderPassportSheet(); }
function hexToRgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n>>16)&255, (n>>8)&255, n&255]; }

function renderPassportSheet() {
  const canvas = document.getElementById('pp-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const A4_W = 1240, A4_H = 1754;
  canvas.width = A4_W; canvas.height = A4_H;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, A4_W, A4_H);

  if (!ppSourceImg) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 26px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('pp_empty'), A4_W / 2, A4_H / 2);
    return;
  }

  const sizeVal = document.getElementById('pp-size').value;
  const copies = parseInt(document.getElementById('pp-copies').value);
  const zoom = parseInt(document.getElementById('pp-zoom').value) / 100;
  const offsetY = parseInt(document.getElementById('pp-y').value);
  const bright = document.getElementById('pp-bright').value;
  const contrast = document.getElementById('pp-contrast').value;
  const hasBorder = document.getElementById('pp-border').checked;
  const replaceBg = document.getElementById('pp-bg-replace').checked;

  document.getElementById('pp-zoom-val').textContent = Math.round(zoom * 100) + '%';
  document.getElementById('pp-y-val').textContent = offsetY;
  document.getElementById('pp-bright-val').textContent = bright + '%';
  document.getElementById('pp-contrast-val').textContent = contrast + '%';

  const [mmW, mmH] = sizeVal.split('x').map(Number);
  const pW = Math.round(mmW * 5.9);
  const pH = Math.round(mmH * 5.9);

  const single = document.createElement('canvas');
  single.width = pW; single.height = pH;
  const sCtx = single.getContext('2d');
  sCtx.fillStyle = '#fff'; sCtx.fillRect(0, 0, pW, pH);
  sCtx.filter = `brightness(${bright}%) contrast(${contrast}%)`;

  const imgRatio = ppSourceImg.width / ppSourceImg.height;
  const boxRatio = pW / pH;
  let drawW, drawH;
  if (imgRatio > boxRatio) { drawH = pH * zoom; drawW = drawH * imgRatio; }
  else { drawW = pW * zoom; drawH = drawW / imgRatio; }
  const dx = (pW - drawW) / 2;
  const dy = (pH - drawH) / 2 + offsetY;
  sCtx.drawImage(ppSourceImg, dx, dy, drawW, drawH);
  sCtx.filter = 'none';

  if (replaceBg) {
    const imgData = sCtx.getImageData(0, 0, pW, pH);
    const d = imgData.data;
    const refR = d[0], refG = d[1], refB = d[2];
    const tol = parseInt(document.getElementById('pp-bg-tol').value) * 2.2;
    const [newR, newG, newB] = hexToRgb(document.getElementById('pp-bg-color').value);
    for (let i = 0; i < d.length; i += 4) {
      const dist = Math.hypot(d[i]-refR, d[i+1]-refG, d[i+2]-refB);
      if (dist < tol) { d[i]=newR; d[i+1]=newG; d[i+2]=newB; }
    }
    sCtx.putImageData(imgData, 0, 0);
  }

  const gap = 20, marginX = 45, marginY = 45;
  const cols = Math.max(1, Math.floor((A4_W - marginX * 2 + gap) / (pW + gap)));
  for (let i = 0; i < copies; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = marginX + col * (pW + gap);
    const y = marginY + row * (pH + gap);
    if (y + pH > A4_H - 20) break;
    ctx.drawImage(single, x, y);
    if (hasBorder) { ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, pW, pH); }
  }
}

/* =============== 4. NID FORMATTER =============== */
let nidFrontImg = null, nidBackImg = null;
document.getElementById('nid-front').addEventListener('change', async e => {
  if (e.target.files[0]) { nidFrontImg = await loadImageFromFile(e.target.files[0]); renderNidSheet(); }
});
document.getElementById('nid-back').addEventListener('change', async e => {
  if (e.target.files[0]) { nidBackImg = await loadImageFromFile(e.target.files[0]); renderNidSheet(); }
});

function renderNidSheet() {
  const canvas = document.getElementById('nid-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const A4_W = 1240, A4_H = 1754;
  canvas.width = A4_W; canvas.height = A4_H;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, A4_W, A4_H);

  if (!nidFrontImg && !nidBackImg) {
    ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 26px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('nid_empty'), A4_W / 2, A4_H / 2);
    return;
  }

  const cardW = Math.round(85.6 * 5.9);
  const cardH = Math.round(53.98 * 5.9);
  const layout = document.getElementById('nid-layout').value;
  const contrast = parseInt(document.getElementById('nid-contrast').value) / 100;
  const bw = document.getElementById('nid-bw').checked;

  const drawCard = (img, x, y) => {
    if (!img) return;
    const tmp = document.createElement('canvas');
    tmp.width = cardW; tmp.height = cardH;
    const tc = tmp.getContext('2d');
    tc.filter = bw ? `grayscale(1) contrast(${contrast * 100}%)` : `contrast(${contrast * 100}%)`;
    const iR = img.width / img.height, bR = cardW / cardH;
    let dw, dh;
    if (iR > bR) { dh = cardH; dw = dh * iR; } else { dw = cardW; dh = dw / iR; }
    tc.drawImage(img, (cardW - dw) / 2, (cardH - dh) / 2, dw, dh);
    ctx.drawImage(tmp, x, y);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, cardW, cardH);
  };

  const gap = 60;
  if (layout === 'side') {
    const totalW = cardW * 2 + gap;
    const sx = (A4_W - totalW) / 2, sy = (A4_H - cardH) / 2;
    drawCard(nidFrontImg, sx, sy);
    drawCard(nidBackImg, sx + cardW + gap, sy);
  } else {
    const totalH = cardH * 2 + gap;
    const sx = (A4_W - cardW) / 2, sy = (A4_H - totalH) / 2;
    drawCard(nidFrontImg, sx, sy);
    drawCard(nidBackImg, sx, sy + cardH + gap);
  }
}

/* =============== 5. SCANNER =============== */
let scanImg = null, scanRotation = 0;
document.getElementById('scan-file').addEventListener('change', async e => {
  if (!e.target.files[0]) return;
  scanImg = await loadImageFromFile(e.target.files[0]);
  scanRotation = 0;
  renderScan();
});
function rotateScan(deg) {
  if (!scanImg) return showToast('toast_err_img', 'error');
  scanRotation = (scanRotation + deg + 360) % 360;
  renderScan();
}
function renderScan() {
  const canvas = document.getElementById('scan-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!scanImg) {
    canvas.width = 800; canvas.height = 600;
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 800, 600);
    ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 22px "Inter", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t('scan_empty'), 400, 300);
    return;
  }
  const rotated = scanRotation % 180 !== 0;
  const w = rotated ? scanImg.height : scanImg.width;
  const h = rotated ? scanImg.width : scanImg.height;
  canvas.width = w; canvas.height = h;
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(scanRotation * Math.PI / 180);
  ctx.drawImage(scanImg, -scanImg.width / 2, -scanImg.height / 2);
  ctx.restore();

  const mode = document.getElementById('scan-mode').value;
  const thresh = parseInt(document.getElementById('scan-thresh').value);
  if (mode === 'original') return;

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i+1], b = d[i+2];
    const gray = 0.299*r + 0.587*g + 0.114*b;
    if (mode === 'bw') {
      const v = gray > thresh ? 255 : 0;
      d[i] = d[i+1] = d[i+2] = v;
    } else if (mode === 'gray') {
      const v = Math.min(255, Math.max(0, (gray - 128) * (thresh/140) + 128));
      d[i] = d[i+1] = d[i+2] = v;
    } else if (mode === 'enhance') {
      const f = thresh / 140;
      const nr = Math.min(255, Math.max(0, (r - 128) * f + 148));
      const ng = Math.min(255, Math.max(0, (g - 128) * f + 148));
      const nb = Math.min(255, Math.max(0, (b - 128) * f + 148));
      const ngray = 0.299*nr + 0.587*ng + 0.114*nb;
      if (ngray > 200) { d[i]=d[i+1]=d[i+2]=255; }
      else { d[i]=nr; d[i+1]=ng; d[i+2]=nb; }
    }
  }
  ctx.putImageData(imgData, 0, 0);
}
async function downloadScanAsPdf() {
  if (typeof PDFLib === 'undefined') return showToast('toast_err_pdf_lib', 'error');
  const c = document.getElementById('scan-canvas');
  if (!c.width) return showToast('toast_err_img', 'error');
  const { PDFDocument } = PDFLib;
  const pdf = await PDFDocument.create();
  const pngBytes = await (await fetch(c.toDataURL('image/png'))).arrayBuffer();
  const png = await pdf.embedPng(pngBytes);
  const page = pdf.addPage([595.28, 841.89]);
  const scale = Math.min(595.28 / png.width, 841.89 / png.height);
  const w = png.width * scale, h = png.height * scale;
  page.drawImage(png, { x: (595.28-w)/2, y: (841.89-h)/2, width: w, height: h });
  const bytes = await pdf.save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  a.download = 'scanned.pdf'; a.click();
  showToast('toast_pdf_done', 'success');
}

/* =============== 6. JOB PHOTO =============== */
let jobImg = null;
document.getElementById('job-file').addEventListener('change', async e => {
  if (e.target.files[0]) jobImg = await loadImageFromFile(e.target.files[0]);
});
function setJobPreset(w, h, kb) {
  document.getElementById('job-w').value = w;
  document.getElementById('job-h').value = h;
  document.getElementById('job-kb').value = kb;
  if (jobImg) processJobPhoto();
}
async function processJobPhoto() {
  if (!jobImg) return showToast('toast_err_img', 'error');
  const targetW = parseInt(document.getElementById('job-w').value);
  const targetH = parseInt(document.getElementById('job-h').value);
  const maxKB = parseInt(document.getElementById('job-kb').value);
  const canvas = document.createElement('canvas');
  canvas.width = targetW; canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, targetW, targetH);
  const iR = jobImg.width / jobImg.height, bR = targetW / targetH;
  let dw, dh;
  if (iR > bR) { dh = targetH; dw = dh * iR; } else { dw = targetW; dh = dw / iR; }
  ctx.drawImage(jobImg, (targetW-dw)/2, (targetH-dh)/2, dw, dh);

  let quality = 0.92;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (dataUrl.length / 1.37 > maxKB * 1024 && quality > 0.1) {
    quality -= 0.05;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  const actualKB = Math.round((dataUrl.length - 'data:image/jpeg;base64,'.length) * 3/4 / 1024);

  document.getElementById('job-preview-img').src = dataUrl;
  document.getElementById('job-preview-img').style.maxWidth = Math.min(targetW, 300) + 'px';
  document.getElementById('job-final-kb').textContent = actualKB + ' KB';
  document.getElementById('job-final-dim').textContent = targetW + '×' + targetH;
  document.getElementById('job-download-link').href = dataUrl;
  document.getElementById('job-preview-box').classList.remove('hidden');
  document.getElementById('job-empty-msg').classList.add('hidden');
}

/* =============== 7. COMPRESSOR =============== */
let compImg = null, compOrigSize = 0;
document.getElementById('comp-file').addEventListener('change', async e => {
  if (!e.target.files[0]) return;
  const f = e.target.files[0];
  compOrigSize = f.size;
  document.getElementById('comp-orig-size').textContent = Math.round(f.size / 1024) + ' KB';
  compImg = await loadImageFromFile(f);
  compressImage();
});
function compressImage() {
  if (!compImg) return;
  const fmt = document.getElementById('comp-format').value;
  const q = parseInt(document.getElementById('comp-quality').value) / 100;
  document.getElementById('comp-q-val').textContent = Math.round(q * 100) + '%';
  const c = document.createElement('canvas');
  c.width = compImg.width; c.height = compImg.height;
  const ctx = c.getContext('2d');
  if (fmt === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
  ctx.drawImage(compImg, 0, 0);
  const dataUrl = c.toDataURL(fmt, q);
  const bytes = Math.round((dataUrl.length - dataUrl.indexOf(',') - 1) * 3/4);
  document.getElementById('comp-new-size').textContent = Math.round(bytes / 1024) + ' KB';
  const saved = compOrigSize > 0 ? Math.round((1 - bytes / compOrigSize) * 100) : 0;
  document.getElementById('comp-saved').textContent = Math.max(0, saved) + '%';
  const ext = fmt.split('/')[1].replace('jpeg', 'jpg');
  const dl = document.getElementById('comp-dl');
  dl.href = dataUrl; dl.download = 'compressed.' + ext;
  document.getElementById('comp-result').classList.remove('hidden');
}

/* =============== 8. PDF TOOLS =============== */
async function imagesToPdf() {
  if (typeof PDFLib === 'undefined') return showToast('toast_err_pdf_lib', 'error');
  const files = document.getElementById('pdf-img-files').files;
  if (!files.length) return showToast('toast_err_img', 'error');
  const { PDFDocument } = PDFLib;
  const pdf = await PDFDocument.create();
  for (const f of files) {
    const bytes = await f.arrayBuffer();
    let img;
    try { img = f.type === 'image/png' ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes); }
    catch { const tmp = await loadImageFromFile(f);
      const c = document.createElement('canvas'); c.width = tmp.width; c.height = tmp.height;
      c.getContext('2d').drawImage(tmp, 0, 0);
      const png = await (await fetch(c.toDataURL('image/png'))).arrayBuffer();
      img = await pdf.embedPng(png); }
    const page = pdf.addPage([595.28, 841.89]);
    const scale = Math.min(595.28 / img.width, 841.89 / img.height);
    const w = img.width * scale, h = img.height * scale;
    page.drawImage(img, { x: (595.28 - w) / 2, y: (841.89 - h) / 2, width: w, height: h });
  }
  const out = await pdf.save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
  a.download = 'images.pdf'; a.click();
  showToast('toast_pdf_done', 'success');
}
async function mergePdfs() {
  if (typeof PDFLib === 'undefined') return showToast('toast_err_pdf_lib', 'error');
  const files = document.getElementById('pdf-merge-files').files;
  if (files.length < 2) return showToast('toast_err_pdf_min2', 'error');
  const { PDFDocument } = PDFLib;
  const merged = await PDFDocument.create();
  for (const f of files) {
    const src = await PDFDocument.load(await f.arrayBuffer());
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach(p => merged.addPage(p));
  }
  const out = await merged.save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
  a.download = 'merged.pdf'; a.click();
  showToast('toast_pdf_done', 'success');
}
let splitPdfDoc = null;
async function inspectSplitPdf() {
  if (typeof PDFLib === 'undefined') return;
  const f = document.getElementById('pdf-split-file').files[0];
  if (!f) return;
  splitPdfDoc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
  const info = document.getElementById('pdf-split-info');
  info.textContent = t('pdf_total_pages') + ' ' + splitPdfDoc.getPageCount();
  info.classList.remove('hidden');
}
async function splitPdf() {
  if (!splitPdfDoc) return showToast('toast_err_pdf_one', 'error');
  const range = document.getElementById('pdf-split-range').value.trim();
  if (!range) return showToast('toast_err_pdf_range', 'error');
  const pages = [];
  range.split(',').forEach(part => {
    part = part.trim();
    if (part.includes('-')) {
      const [a, b] = part.split('-').map(Number);
      for (let i = a; i <= b; i++) pages.push(i - 1);
    } else { const n = parseInt(part); if (!isNaN(n)) pages.push(n - 1); }
  });
  const total = splitPdfDoc.getPageCount();
  const valid = pages.filter(p => p >= 0 && p < total);
  if (!valid.length) return showToast('toast_err_pdf_range', 'error');
  const out = await PDFLib.PDFDocument.create();
  const copied = await out.copyPages(splitPdfDoc, valid);
  copied.forEach(p => out.addPage(p));
  const bytes = await out.save();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  a.download = 'split.pdf'; a.click();
  showToast('toast_pdf_done', 'success');
}

/* =============== 9. BIJOY ↔ UNICODE (Compact mapping) =============== */
const BIJOY_TO_UNI = {
  'Av': 'আ','A': 'আ','B': 'ই','C': 'ঈ','D': 'উ','E': 'ঊ','F': 'ঋ',
  'G': 'এ','H': 'ঐ','I': 'ও','J': 'ঔ','K': 'ক','L': 'খ','M': 'গ','N': 'ঘ','O': 'ঙ',
  'P': 'চ','Q': 'ছ','R': 'জ','S': 'ঝ','T': 'ঞ','U': 'ট','V': 'ঠ','W': 'ড','X': 'ঢ','Y': 'ণ',
  'Z': 'ত','_': 'থ','`': 'দ','a': 'ধ','b': 'ন','c': 'প','d': 'ফ','e': 'ব','f': 'ভ','g': 'ম',
  'h': 'য','i': 'র','j': 'ল','k': 'শ','l': 'ষ','m': 'স','n': 'হ','o': 'ড়','p': 'ঢ়','q': 'য়',
  'r': 'ৎ','s': 'ং','t': 'ঃ','u': 'ঁ','v': 'অ','w': 'া','x': 'ি','y': 'ী','z': 'ু',
  '{': 'ূ','|': 'ৃ','}': 'ে','~': 'ৈ','\u0080': 'ো','\u0081': 'ৌ','\u0082': '্',
  '\u0083': '০','\u0084': '১','\u0085': '২','\u0086': '৩','\u0087': '৪','\u0088': '৫',
  '\u0089': '৬','\u008A': '৭','\u008B': '৮','\u008C': '৯','\u008D': '।'
};
function convertUnicodeToBijoy() {
  const src = document.getElementById('unicode-box').value;
  const out = src.split('').map(ch => {
    const found = Object.entries(BIJOY_TO_UNI).find(([b, u]) => u === ch);
    return found ? found[0] : ch;
  }).join('');
  document.getElementById('bijoy-box').value = out;
  showToast('toast_bijoy_ok', 'success');
}
function convertBijoyToUnicode() {
  const src = document.getElementById('bijoy-box').value;
  const out = src.split('').map(ch => BIJOY_TO_UNI[ch] || ch).join('');
  document.getElementById('unicode-box').value = out;
  showToast('toast_uni_ok', 'success');
}

/* =============== 10. CV MAKER =============== */
let cvPhotoData = null;
document.getElementById('cv-photo').addEventListener('change', async e => {
  if (!e.target.files[0]) return;
  const img = await loadImageFromFile(e.target.files[0]);
  const c = document.createElement('canvas');
  c.width = 200; c.height = 200;
  const ctx = c.getContext('2d');
  const s = Math.min(img.width, img.height);
  ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 200, 200);
  cvPhotoData = c.toDataURL('image/jpeg');
  saveAndRenderCv();
});
function getCvData() {
  return {
    name: document.getElementById('cv-name').value,
    jobtitle: document.getElementById('cv-jobtitle').value,
    phone: document.getElementById('cv-phone').value,
    email: document.getElementById('cv-email').value,
    address: document.getElementById('cv-address').value,
    obj: document.getElementById('cv-obj').value,
    edu: document.getElementById('cv-edu').value,
    exp: document.getElementById('cv-exp').value,
    skills: document.getElementById('cv-skills').value,
    personal: document.getElementById('cv-personal').value,
    photo: cvPhotoData
  };
}
function saveAndRenderCv() {
  const data = getCvData();
  localStorage.setItem('xerocute_cv', JSON.stringify(data));
  renderCv();
}
function loadCvIntoForm() {
  const saved = localStorage.getItem('xerocute_cv');
  if (!saved) return;
  const d = JSON.parse(saved);
  ['name','jobtitle','phone','email','address','obj','edu','exp','skills','personal'].forEach(k => {
    const el = document.getElementById('cv-' + k);
    if (el && d[k]) el.value = d[k];
  });
  cvPhotoData = d.photo || null;
}
function renderCv() {
  const sheet = document.getElementById('cv-preview-sheet');
  if (!sheet) return;
  const d = getCvData();
  if (!d.name && !d.jobtitle && !d.obj && !d.edu && !d.exp) {
    sheet.innerHTML = `<p class="text-slate-400 text-center mt-32">${t('cv_empty_preview')}</p>`;
    return;
  }
  const photoHtml = d.photo ? `<img src="${d.photo}" class="w-24 h-24 rounded-full object-cover border-2 border-slate-200" />` : '';
  sheet.innerHTML = `
    <div class="flex items-start gap-4 mb-6 border-b-2 border-slate-800 pb-4">
      ${photoHtml}
      <div class="flex-1">
        <h1 class="text-2xl font-bold">${d.name || ''}</h1>
        <p class="text-slate-600 text-sm">${d.jobtitle || ''}</p>
        <p class="text-xs text-slate-500 mt-1">${[d.phone, d.email, d.address].filter(Boolean).join(' • ')}</p>
      </div>
    </div>
    ${d.obj ? `<h2 class="font-bold border-b border-slate-300 pb-1 mb-2">${t('cv_sec_obj')}</h2><p class="text-sm mb-4 whitespace-pre-wrap">${d.obj}</p>` : ''}
    ${d.edu ? `<h2 class="font-bold border-b border-slate-300 pb-1 mb-2">${t('cv_sec_edu')}</h2><p class="text-sm mb-4 whitespace-pre-wrap">${d.edu}</p>` : ''}
    ${d.exp ? `<h2 class="font-bold border-b border-slate-300 pb-1 mb-2">${t('cv_sec_exp')}</h2><p class="text-sm mb-4 whitespace-pre-wrap">${d.exp}</p>` : ''}
    ${d.skills ? `<h2 class="font-bold border-b border-slate-300 pb-1 mb-2">${t('cv_sec_skills')}</h2><p class="text-sm mb-4 whitespace-pre-wrap">${d.skills}</p>` : ''}
    ${d.personal ? `<h2 class="font-bold border-b border-slate-300 pb-1 mb-2">${t('cv_sec_personal')}</h2><p class="text-sm mb-4 whitespace-pre-wrap">${d.personal}</p>` : ''}
  `;
}
function clearCvForm() {
  ['cv-name','cv-jobtitle','cv-phone','cv-email','cv-address','cv-obj','cv-edu','cv-exp','cv-skills','cv-personal'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  cvPhotoData = null;
  localStorage.removeItem('xerocute_cv');
  renderCv();
}
function printCv() {
  const sheet = document.getElementById('cv-preview-sheet');
  const box = document.getElementById('print-container');
  box.innerHTML = `<div style="max-width:720px;margin:auto;padding:40px;font-family:Inter,sans-serif">${sheet.innerHTML}</div>`;
  window.print();
}

/* =============== 11. SHOP =============== */
function getShopOrders() { return JSON.parse(localStorage.getItem('xerocute_orders') || '[]'); }
function saveShopOrders(o) {
  localStorage.setItem('xerocute_orders', JSON.stringify(o));
  renderShopOrders(); updateHomeStats(); updateStorageInfo();
}
function getCurrency() {
  const s = JSON.parse(localStorage.getItem('xerocute_settings') || '{}');
  return s.currency || '₹';
}
function addShopOrder(e) {
  e.preventDefault();
  const orders = getShopOrders();
  const order = {
    id: Date.now(),
    token: 'T' + String(orders.length + 1).padStart(4, '0'),
    date: new Date().toISOString(),
    name: document.getElementById('ord-name').value,
    phone: document.getElementById('ord-phone').value,
    service: document.getElementById('ord-service').value,
    total: parseFloat(document.getElementById('ord-total').value) || 0,
    paid: parseFloat(document.getElementById('ord-paid').value) || 0,
    status: 'pending'
  };
  orders.push(order);
  saveShopOrders(orders);
  e.target.reset();
  document.getElementById('ord-paid').value = 0;
  showToast('toast_ord_add', 'success');
}
function renderShopOrders() {
  const tbody = document.getElementById('shop-orders-tbody');
  if (!tbody) return;
  const orders = getShopOrders();
  const search = (document.getElementById('ord-search').value || '').toLowerCase();
  const filter = document.getElementById('ord-filter').value;
  const currency = getCurrency();
  const filtered = orders.filter(o => {
    const matches = (o.name + ' ' + o.phone + ' ' + o.token + ' ' + o.service).toLowerCase().includes(search);
    return matches && (filter === 'all' || o.status === filter);
  });
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-6 text-center text-slate-400 text-sm">${t('ord_empty')}</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.slice().reverse().map(o => {
    const due = Math.max(0, o.total - o.paid);
    return `<tr class="hover:bg-slate-50">
      <td class="p-3.5 text-xs"><div class="font-semibold">${new Date(o.date).toLocaleDateString()}</div><div class="text-slate-400">#${o.token}</div></td>
      <td class="p-3.5"><div class="font-semibold">${o.name}</div><div class="text-xs text-slate-500">${o.phone || ''}</div></td>
      <td class="p-3.5 text-sm">${o.service}</td>
      <td class="p-3.5 text-xs">
        <div>${t('lbl_total')} ${currency}${o.total.toFixed(2)}</div>
        <div class="text-emerald-600">${t('lbl_paid')} ${currency}${o.paid.toFixed(2)}</div>
        <div class="${due > 0 ? 'text-rose-600' : 'text-slate-400'}">${t('lbl_due')} ${currency}${due.toFixed(2)}</div>
      </td>
      <td class="p-3.5">
        <select onchange="updateOrderStatus(${o.id}, this.value)" class="text-xs rounded-lg border border-slate-200 px-2 py-1">
          ${['pending','processing','ready','delivered'].map(s => `<option value="${s}" ${o.status===s?'selected':''}>${t('st_'+s)}</option>`).join('')}
        </select>
      </td>
      <td class="p-3.5 text-right space-x-1 whitespace-nowrap">
        ${due > 0 ? `<button onclick="collectDue(${o.id})" class="text-xs px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100"><i class="fa-solid fa-check"></i> ${t('btn_mark_paid')}</button>` : `<span class="text-xs text-emerald-600 font-semibold">${t('lbl_paid_full')}</span>`}
        <button onclick="printReceipt(${o.id})" class="text-xs px-2 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200"><i class="fa-solid fa-print"></i></button>
        <button onclick="deleteOrder(${o.id})" class="text-xs px-2 py-1 rounded bg-rose-50 text-rose-700 hover:bg-rose-100"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}
function updateOrderStatus(id, status) {
  const orders = getShopOrders();
  const o = orders.find(x => x.id === id);
  if (o) { o.status = status; saveShopOrders(orders); }
}
function collectDue(id) {
  const orders = getShopOrders();
  const o = orders.find(x => x.id === id);
  if (o) { o.paid = o.total; saveShopOrders(orders); showToast('toast_ord_paid', 'success'); }
}
function deleteOrder(id) {
  if (!confirm(t('confirm_del_ord'))) return;
  saveShopOrders(getShopOrders().filter(x => x.id !== id));
  showToast('toast_ord_del', 'info');
}
function printReceipt(id) {
  const o = getShopOrders().find(x => x.id === id);
  if (!o) return;
  const s = JSON.parse(localStorage.getItem('xerocute_settings') || '{}');
  const cur = s.currency || '₹', shopName = s.name || 'Xero Cute Studio';
  const box = document.getElementById('print-container');
  box.innerHTML = `<div style="max-width:400px;margin:auto;padding:20px;font-family:Inter,sans-serif">
    <h2 style="text-align:center;font-size:20px;margin-bottom:4px">${shopName}</h2>
    <p style="text-align:center;font-size:11px;color:#666;margin-bottom:2px">${s.address || ''}</p>
    <p style="text-align:center;font-size:11px;color:#666;margin-bottom:12px">${s.phone || ''}</p>
    <hr style="border:none;border-top:1px dashed #999;margin:10px 0">
    <p style="font-size:12px">${t('rec_token')} #${o.token} | ${t('rec_date')} ${new Date(o.date).toLocaleDateString()}</p>
    <p style="font-size:12px">${t('rec_customer')} ${o.name}</p>
    <p style="font-size:12px">${t('rec_service')} ${o.service}</p>
    <hr style="border:none;border-top:1px dashed #999;margin:10px 0">
    <p style="font-size:13px">${t('lbl_total')} ${cur}${o.total.toFixed(2)}</p>
    <p style="font-size:13px">${t('lbl_paid')} ${cur}${o.paid.toFixed(2)}</p>
    <p style="font-size:13px;font-weight:bold">${t('lbl_due')} ${cur}${(o.total-o.paid).toFixed(2)}</p>
    <hr style="border:none;border-top:1px dashed #999;margin:10px 0">
    <p style="text-align:center;font-size:11px;color:#666;margin-top:12px">${t('rec_thanks')}</p>
  </div>`;
  window.print();
}

/* =============== 12. SETTINGS & STORAGE =============== */
function getSettings() {
  return JSON.parse(localStorage.getItem('xerocute_settings') || '{"name":"Xero Cute Studio","phone":"","currency":"₹","address":""}');
}
function loadSettings() {
  const s = getSettings();
  document.getElementById('set-shop-name').value = s.name || '';
  document.getElementById('set-shop-phone').value = s.phone || '';
  document.getElementById('set-currency').value = s.currency || '₹';
  document.getElementById('set-shop-addr').value = s.address || '';
  document.getElementById('sidebar-shop-name').textContent = s.name || 'Xero Cute Studio';
}
function saveShopSettings() {
  const s = {
    name: document.getElementById('set-shop-name').value || 'Xero Cute Studio',
    phone: document.getElementById('set-shop-phone').value,
    currency: document.getElementById('set-currency').value,
    address: document.getElementById('set-shop-addr').value
  };
  localStorage.setItem('xerocute_settings', JSON.stringify(s));
  document.getElementById('sidebar-shop-name').textContent = s.name;
  showToast('toast_set_saved', 'success');
}
function exportShopData() {
  const data = { orders: getShopOrders(), settings: getSettings(), cv: localStorage.getItem('xerocute_cv') };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'xerocute-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  showToast('toast_backup', 'success');
}
function importShopData(e) {
  const f = e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.orders) localStorage.setItem('xerocute_orders', JSON.stringify(data.orders));
      if (data.settings) localStorage.setItem('xerocute_settings', JSON.stringify(data.settings));
      if (data.cv) localStorage.setItem('xerocute_cv', data.cv);
      loadSettings(); loadCvIntoForm();
      renderShopOrders(); updateHomeStats(); updateStorageInfo(); renderCv();
      showToast('toast_restore', 'success');
    } catch { showToast('toast_bad_file', 'error'); }
  };
  reader.readAsText(f);
}
function clearAllDeviceStorage() {
  if (!confirm(t('confirm_clear_all'))) return;
  ['xerocute_orders','xerocute_settings','xerocute_cv'].forEach(k => localStorage.removeItem(k));
  showToast('toast_cleared', 'success');
  renderShopOrders(); updateHomeStats(); updateStorageInfo(); renderCv();
}
function updateHomeStats() {
  const orders = getShopOrders();
  const cur = getCurrency();
  const oCount = document.getElementById('home-stat-orders');
  if (!oCount) return;
  oCount.textContent = orders.length;
  document.getElementById('home-stat-pending').textContent = orders.filter(o => o.status !== 'delivered').length;
  const paid = orders.reduce((s, o) => s + (o.paid || 0), 0);
  const due = orders.reduce((s, o) => s + Math.max(0, (o.total || 0) - (o.paid || 0)), 0);
  document.getElementById('home-stat-paid').textContent = cur + paid.toFixed(0);
  document.getElementById('home-stat-due').textContent = cur + due.toFixed(0);
}
function updateStorageInfo() {
  const used = document.getElementById('storage-used-kb');
  if (!used) return;
  let total = 0;
  for (let k in localStorage) {
    if (k.startsWith('xerocute_')) total += (localStorage[k] || '').length;
  }
  used.textContent = (total / 1024).toFixed(1) + ' KB';
  document.getElementById('storage-orders-count').textContent = getShopOrders().length;
  document.getElementById('storage-cv-status').textContent = localStorage.getItem('xerocute_cv') ? t('yes_txt') : t('no_txt');
}

/* =============== 13. INIT =============== */
(function init() {
  loadSettings();
  loadCvIntoForm();
  applyTranslations();          // will re-render everything
  updateHomeStats();
  updateStorageInfo();
  renderCv();
  renderShopOrders();
  renderPassportSheet();
  renderNidSheet();
  renderScan();
})();
