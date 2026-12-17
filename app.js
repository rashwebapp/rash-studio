/* ============================================================================
   RASH WEBAPP STUDIO — FRONTEND SPA ENGINE (VANILLA JS + GAS REST API)
   ============================================================================ */

// 1. KONFIGURASI BACKEND GOOGLE APPS SCRIPT
// Ganti string di bawah ini dengan URL Web App (/exec) hasil deploy Code.gs Anda.
const DEFAULT_GAS_API_URL = 'https://script.google.com/macros/s/AKfycbwFFDwW8KXF70piEgsPIAyMRDlNjMG8l5RXFQzaOHyUraTzwAs517c0U-HuVVk_KfU/exec';
const WA_OFFICIAL_NUMBER = '6285174273313';
const LYNK_OFFICIAL_URL = 'https://lynk.id/rashstudio';

function getGasApiUrl() {
  const override = localStorage.getItem('rash_gas_url_override');
  if (override && override.startsWith('https://script.google.com/')) return override;
  return DEFAULT_GAS_API_URL;
}

function isLiveBackendConfigured() {
  const url = getGasApiUrl();
  return Boolean(url && !url.includes('GANTI_DENGAN') && url.startsWith('https://'));
}

// ============================================================================
// 2. STATE APLIKASI & DATA PRATINJAU LOKAL (SAAT BACKEND BELUM DIPASANG)
// ============================================================================

const LOCAL_SEED_DATA = {
  settings: {
    studio_name: 'RASH WEBAPP STUDIO',
    studio_slogan: 'Ubah Ide Bisnis Jadi Aplikasi Siap Pakai.',
    studio_status: 'Slot Tersedia',
    studio_capacity_note: 'Tersedia 3 slot proyek custom & terima beres minggu ini',
    wa_number: '085174273313',
    lynk_url: 'https://lynk.id/rashstudio',
    hero_video_url: 'https://www.youtube.com/embed/M7lc1UVf-VE',
    hero_video_title: 'Demo Ekosistem WebApp & POS Tanpa Biaya Bulanan'
  },
  catalog: [
    {
      id: 'CAT-01',
      title: 'E-Kasir POS',
      category: 'Aplikasi Custom',
      tagline: 'Kasir cepat UMKM dengan cetak struk thermal 58/80mm & nota WhatsApp.',
      features: ['Cetak struk Bluetooth & nota WA', 'Database Google Sheets real-time', 'Laporan omzet harian otomatis'],
      price: 399000,
      promoPrice: 249000,
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'Terlaris'
    },
    {
      id: 'CAT-02',
      title: 'Resto Pro',
      category: 'Aplikasi Custom',
      tagline: 'Ekosistem resto lengkap: QR Menu meja, Kasir POS, Layar Dapur & Owner.',
      features: ['Scan QR pesan mandiri di meja', 'Sinkronisasi layar kasir & dapur', 'Dashboard laba & stok bahan'],
      price: 399000,
      promoPrice: 249000,
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'All-in-One'
    },
    {
      id: 'CAT-03',
      title: 'ILaundry POS',
      category: 'Aplikasi Custom',
      tagline: 'Aplikasi kasir laundry kiloan/satuan dengan pelacakan status cucian.',
      features: ['Hitung otomatis kiloan & express', 'Kirim struk & info selesai via WA', 'Rekap piutang & kas harian'],
      price: 399000,
      promoPrice: 249000,
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'Siap Pakai'
    },
    {
      id: 'CAT-04',
      title: 'Paket Landing Page',
      category: 'Landing Page',
      tagline: 'Halaman profil bisnis elegan mobile-first dengan tombol order langsung ke WA.',
      features: ['Desain eksklusif & cepat dibuka', 'Form order otomatis ke WhatsApp', 'Gratis deploy GitHub Pages / Vercel'],
      price: 199000,
      promoPrice: 99000,
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'Hemat Rp0 Server'
    }
  ],
  portfolio: [
    {
      id: 'PORT-01',
      title: 'Zam Water 2.0 Sentul',
      category: 'Aplikasi Custom',
      tagline: 'Sistem distribusi air minum, kasir kurir, dan kontrol stok galon real-time.',
      features: ['Monitoring pengiriman kurir lapangan', 'Kontrol pinjam-kembali galon', 'Rekap setoran harian otomatis'],
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'Live Project'
    },
    {
      id: 'PORT-02',
      title: 'Kinetic Studio Web',
      category: 'Website',
      tagline: 'Website profil studio kreatif dengan katalog paket dan reservasi jadwal online.',
      features: ['Mode terang & gelap elegan', 'Reservasi jadwal terhubung Sheets', 'Optimasi SEO & kecepatan tinggi'],
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'Website'
    },
    {
      id: 'PORT-03',
      title: 'Rekan Niaga Sejiwa HR',
      category: 'Aplikasi Custom',
      tagline: 'Portal absensi staf, pengajuan cuti, dan rekap payroll berbasis Google Drive.',
      features: ['Login multi-role Admin & Staf', 'Absensi lokasi & upload bukti', 'Export slip rekap bulanan'],
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'SIM HRD'
    },
    {
      id: 'PORT-04',
      title: 'Kopi Senja Express',
      category: 'Landing Page',
      tagline: 'Landing page kedai kopi dengan katalog menu digital & pemesanan cepat WA.',
      features: ['Katalog menu swipeable di HP', 'Checkout keranjang langsung ke WA', 'Loading instan di jaringan 4G'],
      demoUrl: 'https://lynk.id/rashstudio',
      videoUrl: 'https://www.youtube.com/embed/M7lc1UVf-VE',
      badge: 'UMKM F&B'
    }
  ],
  pricingModules: [
    { id: 'MOD-BASE', category: 'Fondasi', name: 'Paket Inti WebApp + Google Sheets', description: 'Setup database Sheets, REST API Code.gs, UI Mobile-First & deploy gratis.', price: 350000, estDays: 3, isDefault: true },
    { id: 'MOD-AUTH', category: 'Keamanan', name: 'Login Multi-Role & OTP Email', description: 'Sistem akun Admin/Staf/User dengan verifikasi OTP Email gratis.', price: 250000, estDays: 2, isDefault: false },
    { id: 'MOD-POS', category: 'Transaksi', name: 'Modul Kasir POS & Struk Thermal', description: 'Keranjang belanja, diskon, cetak printer thermal 58/80mm & nota WA.', price: 350000, estDays: 2, isDefault: false },
    { id: 'MOD-QR', category: 'Transaksi', name: 'Sistem Pemesanan Scan QR Meja/Outlet', description: 'Pelanggan scan QR, pilih menu sendiri, pesanan masuk ke kasir.', price: 300000, estDays: 2, isDefault: false },
    { id: 'MOD-BOOK', category: 'Operasional', name: 'Sistem Booking / Jadwal & Kuota', description: 'Kalender slot waktu/kamar agar tidak bentrok + status pembayaran.', price: 300000, estDays: 2, isDefault: false },
    { id: 'MOD-DASH', category: 'Analitik', name: 'Dashboard Owner & Grafik Laba', description: 'Ringkasan omzet, grafik tren penjualan, dan export laporan CSV/PDF.', price: 250000, estDays: 2, isDefault: false },
    { id: 'MOD-DRIVE', category: 'Dokumen', name: 'Upload Bukti/Foto ke Google Drive', description: 'Unggah struk transfer, KTP, atau foto produk otomatis rapi di Drive.', price: 150000, estDays: 1, isDefault: false },
    { id: 'MOD-PWA', category: 'Mobile', name: 'PWA Installable (Ikon di Layar HP)', description: 'Aplikasi bisa di-install layaknya aplikasi Play Store tanpa biaya toko.', price: 150000, estDays: 1, isDefault: false }
  ]
};

const APP_STATE = {
  publicData: JSON.parse(JSON.stringify(LOCAL_SEED_DATA)),
  selectedModules: new Set(['MOD-BASE']),
  portfolioFilter: 'Semua',
  pendingOtpEmail: '',
  otpCooldownTimer: null,
  currentOrderDraft: null,
  lastLookupOrder: null,
  adminData: null,
  adminActiveTab: 'orders',
  session: loadSession()
};

// ============================================================================
// 3. HELPER UMUM, KEAMANAN DOM & API FETCH
// ============================================================================

function esc_(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRp(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}

function showToast(msg, type) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const bgClass = type === 'error'
    ? 'bg-rose-600 text-white'
    : (type === 'warn' ? 'bg-amber-500 text-[#092627]' : 'bg-[#0F3D3E] text-[#F7F6F2] border border-[#C5A059]');
  el.className = 'pointer-events-auto rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl transition-all ' + bgClass;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 3600);
}

async function apiGet(params) {
  const base = getGasApiUrl();
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(base + (base.includes('?') ? '&' : '?') + qs, { method: 'GET' });
  return res.json();
}

async function apiPost(payload) {
  const base = getGasApiUrl();
  // Menggunakan text/plain agar bebas CORS preflight di Google Apps Script
  const res = await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

function loadSession() {
  try {
    const raw = localStorage.getItem('rash_session_v1');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveSession(sessionObj) {
  APP_STATE.session = sessionObj;
  if (sessionObj) {
    localStorage.setItem('rash_session_v1', JSON.stringify(sessionObj));
  } else {
    localStorage.removeItem('rash_session_v1');
  }
  updateAuthNavbar();
}

function logoutUser() {
  saveSession(null);
  showToast('Anda telah keluar dari akun.');
  navigateTo('home');
}

// ============================================================================
// 4. INISIALISASI, SPLASH SCREEN, REFERRAL 30 HARI & STALE-WHILE-REVALIDATE
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  captureReferral30Days();
  initSplashScreen();
  registerServiceWorker();
  hydrateFromCacheAndFetch();
  updateAuthNavbar();

  if (!isLiveBackendConfigured()) {
    document.getElementById('preview-banner').classList.remove('hidden');
  }
});

function initTheme() {
  const saved = localStorage.getItem('rash_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;
  document.documentElement.classList.toggle('dark', isDark);
  document.getElementById('theme-icon').textContent = isDark ? '☀️' : '🌙';
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('rash_theme', isDark ? 'dark' : 'light');
  document.getElementById('theme-icon').textContent = isDark ? '☀️' : '🌙';
}

function initSplashScreen() {
  const splash = document.getElementById('splash-screen');
  if (sessionStorage.getItem('rash_splash_seen')) {
    splash.classList.add('splash-hidden');
    return;
  }
  sessionStorage.setItem('rash_splash_seen', '1');
  setTimeout(() => {
    splash.classList.add('splash-hidden');
  }, 1350);
}

function captureReferral30Days() {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');
  if (ref && ref.trim()) {
    const cleanRef = ref.trim().toUpperCase();
    const expires = Date.now() + 30 * 24 * 60 * 60 * 1000;
    localStorage.setItem('rash_ref_code', cleanRef);
    localStorage.setItem('rash_ref_expires', String(expires));
  }
}

function getActiveReferralCode() {
  const code = localStorage.getItem('rash_ref_code');
  const exp = Number(localStorage.getItem('rash_ref_expires') || 0);
  if (!code || (exp && Date.now() > exp)) {
    localStorage.removeItem('rash_ref_code');
    localStorage.removeItem('rash_ref_expires');
    return '';
  }
  return code;
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
}

async function hydrateFromCacheAndFetch() {
  // 1. Stale: tampilkan data lokal/cache segera (0ms)
  try {
    const cached = localStorage.getItem('rash_public_cache_v1');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.catalog) {
        APP_STATE.publicData = parsed;
      }
    }
  } catch (e) {}
  renderAllPublicViews();

  // 2. Revalidate: tarik data segar di latar belakang jika backend GAS aktif
  if (!isLiveBackendConfigured()) return;
  try {
    const fresh = await apiGet({ action: 'boot' });
    if (fresh && fresh.success) {
      APP_STATE.publicData = fresh;
      localStorage.setItem('rash_public_cache_v1', JSON.stringify(fresh));
      renderAllPublicViews();
    }
  } catch (err) {
    console.warn('Gagal sinkronisasi backend GAS:', err.message);
  }
}

// ============================================================================
// 5. NAVIGASI SPA & AUTH ROUTER
// ============================================================================

function navigateTo(viewName) {
  document.querySelectorAll('.spa-view').forEach((el) => el.classList.add('hidden'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-link').forEach((btn) => {
    const active = btn.dataset.nav === viewName;
    btn.classList.toggle('bg-[#C5A059]/20', active);
    btn.classList.toggle('text-[#C5A059]', active);
  });

  if (viewName === 'affiliate') {
    renderAffiliateView();
  } else if (viewName === 'admin') {
    if (!APP_STATE.session || APP_STATE.session.user.role !== 'superadmin') {
      showToast('Silakan login sebagai Super Admin terlebih dahulu.', 'warn');
      navigateTo('auth');
      return;
    }
    loadAdminData();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToEl(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function updateAuthNavbar() {
  const btn = document.getElementById('nav-auth-btn');
  if (!APP_STATE.session) {
    btn.innerHTML = '<span>Masuk / Daftar</span>';
    return;
  }
  const role = APP_STATE.session.user.role;
  const label = role === 'superadmin' ? 'Panel Admin' : (role === 'client' ? 'Order Saya' : 'Dashboard Mitra');
  btn.innerHTML = '<span>' + esc_(label) + '</span>';
}

function handleNavAuthClick() {
  if (!APP_STATE.session) {
    navigateTo('auth');
    return;
  }
  const role = APP_STATE.session.user.role;
  if (role === 'superadmin') navigateTo('admin');
  else if (role === 'client') navigateTo('client');
  else navigateTo('affiliate');
}

// ============================================================================
// 6. RENDER HALAMAN UTAMA, KATALOG, PORTOFOLIO & KALKULATOR
// ============================================================================

function renderAllPublicViews() {
  const data = APP_STATE.publicData;
  const settings = data.settings || {};

  // Status Kapasitas Studio
  const statusText = settings.studio_status || 'Slot Tersedia';
  const isFull = statusText.toLowerCase().includes('penuh');
  const dotColor = isFull ? 'bg-rose-500' : 'bg-emerald-500';
  document.getElementById('nav-capacity-badge').innerHTML =
    `<span class="w-2 h-2 rounded-full ${dotColor} animate-pulse"></span><span>${esc_(statusText)}</span>`;
  document.getElementById('hero-status-dot').className = `w-2.5 h-2.5 rounded-full ${dotColor}`;
  document.getElementById('hero-capacity-text').textContent = `Status Studio: ${statusText}`;
  document.getElementById('hero-video-title').textContent = settings.hero_video_title || 'Lihat Demo Ekosistem RASH Studio';

  // Sync default modules di kalkulator
  const mods = data.pricingModules || [];
  if (APP_STATE.selectedModules.size === 0 && mods.length > 0) {
    mods.filter((m) => m.isDefault).forEach((m) => APP_STATE.selectedModules.add(m.id));
    if (APP_STATE.selectedModules.size === 0) APP_STATE.selectedModules.add(mods[0].id);
  }

  renderCatalog();
  renderCalculatorModules();
  updateAffiliateSimulator();
  renderPortfolio();
}

function renderCatalog() {
  const container = document.getElementById('catalog-grid');
  const items = APP_STATE.publicData.catalog || [];
  const activeRef = getActiveReferralCode();

  container.innerHTML = items.map((item) => {
    const finalPrice = Number(item.promoPrice || item.price || 0);
    const hasPromo = item.promoPrice && item.price && Number(item.promoPrice) < Number(item.price);
    const features = (item.features || []).slice(0, 3);
    const waText = encodeURIComponent(
      `Halo Admin RASH Studio, saya tertarik paket *${item.title}* (${formatRp(finalPrice)}).` +
      (activeRef ? ` Kode Referral: *${activeRef}*.` : '') +
      ` Mohon info live demo & langkah pemesanannya.`
    );

    return `
      <article class="swipe-item rash-card rounded-3xl p-5 flex flex-col justify-between gap-4">
        <div class="space-y-3">
          ${item.thumbnailUrl
            ? `<img src="${esc_(item.thumbnailUrl)}" loading="lazy" alt="${esc_(item.title)}" class="w-full h-36 object-cover rounded-2xl border border-[#C5A059]/30" />`
            : `<div class="w-full h-32 rounded-2xl bg-gradient-to-br from-[#0F3D3E] to-[#092627] border border-[#C5A059]/30 p-4 flex flex-col justify-between text-[#F7F6F2]">
                 <span class="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#C5A059] text-[#092627]">${esc_(item.badge || 'Template')}</span>
                 <div class="font-extrabold text-lg leading-tight">${esc_(item.title)}</div>
               </div>`
          }
          <div>
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-extrabold text-base">${esc_(item.title)}</h4>
              ${item.thumbnailUrl && item.badge ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#C5A059]/20 text-[#C5A059]">${esc_(item.badge)}</span>` : ''}
            </div>
            <p class="text-xs opacity-80 mt-1 line-clamp-2">${esc_(item.tagline)}</p>
          </div>
          <ul class="text-xs space-y-1 opacity-90">
            ${features.map((f) => `<li class="truncate">• ${esc_(f)}</li>`).join('')}
          </ul>
        </div>
        <div class="space-y-3 pt-2 border-t border-[#C5A059]/20">
          <div class="flex items-baseline gap-2">
            <span class="text-lg font-extrabold text-[#C5A059]">${formatRp(finalPrice)}</span>
            ${hasPromo ? `<span class="text-xs line-through opacity-55">${formatRp(item.price)}</span>` : ''}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="openVideoModal('${esc_(item.title)}', '${esc_(item.videoUrl || item.demoUrl)}')" class="btn-outline-gold rounded-xl text-xs font-bold px-2">Live Demo</button>
            <button onclick="openTemplateOrderModal('${esc_(item.id)}')" class="btn-gold rounded-xl text-xs px-2">Pesan</button>
          </div>
          <a href="https://wa.me/${WA_OFFICIAL_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="block text-center text-[11px] font-semibold underline opacity-80 hover:text-[#C5A059]">
            Chat Langsung via WA ↗
          </a>
        </div>
      </article>
    `;
  }).join('');
}

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const all = APP_STATE.publicData.portfolio || [];
  const filtered = APP_STATE.portfolioFilter === 'Semua'
    ? all
    : all.filter((p) => p.category === APP_STATE.portfolioFilter);

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="col-span-full text-center py-10 opacity-75 text-sm">Belum ada portofolio pada kategori ini.</div>';
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <article class="rash-card rounded-3xl p-5 flex flex-col justify-between gap-4">
      <div class="space-y-3">
        ${p.thumbnailUrl
          ? `<img src="${esc_(p.thumbnailUrl)}" loading="lazy" alt="${esc_(p.title)}" class="w-full h-44 object-cover rounded-2xl border border-[#C5A059]/40" />`
          : `<div class="w-full h-40 rounded-2xl bg-gradient-to-tr from-[#092627] via-[#0F3D3E] to-[#1A5A5B] border border-[#C5A059]/40 p-4 flex flex-col justify-between text-[#F7F6F2]">
               <span class="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#C5A059] text-[#092627]">${esc_(p.category)}</span>
               <div class="font-display text-xl font-bold">${esc_(p.title)}</div>
             </div>`
        }
        <div>
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-extrabold text-base">${esc_(p.title)}</h4>
            <span class="text-[11px] font-bold text-[#C5A059]">${esc_(p.badge || p.category)}</span>
          </div>
          <p class="text-xs opacity-80 mt-1 line-clamp-2">${esc_(p.tagline)}</p>
        </div>
        <ul class="text-xs space-y-1 opacity-90">
          ${(p.features || []).slice(0, 3).map((f) => `<li class="truncate">✓ ${esc_(f)}</li>`).join('')}
        </ul>
      </div>
      <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[#C5A059]/20">
        <a href="${esc_(p.demoUrl || LYNK_OFFICIAL_URL)}" target="_blank" rel="noopener" class="btn-outline-gold rounded-xl text-xs font-bold flex items-center justify-center">Live Web ↗</a>
        <button onclick="openVideoModal('${esc_(p.title)}', '${esc_(p.videoUrl)}')" class="btn-gold rounded-xl text-xs">Video Preview</button>
      </div>
    </article>
  `).join('');
}

function filterPortfolio(cat) {
  APP_STATE.portfolioFilter = cat;
  document.querySelectorAll('.port-filter-btn').forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.className = 'port-filter-btn px-4 py-2 rounded-xl text-xs font-bold min-h-[44px] ' +
      (active ? 'bg-[#C5A059] text-[#092627]' : 'rash-card');
  });
  renderPortfolio();
}

// ============================================================================
// 7. KALKULATOR DUAL-MODE (CUSTOM PRICE & SIMULASI AFILIATOR)
// ============================================================================

function switchCalcMode(mode) {
  const isCustom = mode === 'custom';
  document.getElementById('calc-panel-custom').classList.toggle('hidden', !isCustom);
  document.getElementById('calc-panel-affiliate').classList.toggle('hidden', isCustom);

  document.getElementById('calc-tab-custom').className =
    'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ' + (isCustom ? 'bg-[#C5A059] text-[#092627]' : 'opacity-80');
  document.getElementById('calc-tab-affiliate').className =
    'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ' + (!isCustom ? 'bg-[#C5A059] text-[#092627]' : 'opacity-80');
}

function renderCalculatorModules() {
  const list = document.getElementById('custom-modules-list');
  const mods = APP_STATE.publicData.pricingModules || [];
  list.innerHTML = mods.map((m) => {
    const checked = APP_STATE.selectedModules.has(m.id);
    return `
      <label class="flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${checked ? 'border-[#C5A059] bg-[#C5A059]/10' : 'border-[#C5A059]/25 hover:border-[#C5A059]/60'}">
        <div class="flex items-start gap-3">
          <input type="checkbox" class="mt-1 w-5 h-5 accent-[#C5A059]" ${checked ? 'checked' : ''} onchange="toggleCalcModule('${esc_(m.id)}')" />
          <div>
            <div class="text-sm font-bold">${esc_(m.name)}</div>
            <div class="text-xs opacity-75">${esc_(m.description)}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-xs sm:text-sm font-extrabold text-[#C5A059]">${formatRp(m.price)}</div>
          <div class="text-[10px] opacity-70">+${Number(m.estDays || 1)} hr</div>
        </div>
      </label>
    `;
  }).join('');
  recalculateCustomTotal();
}

function toggleCalcModule(id) {
  if (APP_STATE.selectedModules.has(id)) {
    if (APP_STATE.selectedModules.size === 1) {
      showToast('Minimal 1 modul fitur harus dipilih.', 'warn');
      renderCalculatorModules();
      return;
    }
    APP_STATE.selectedModules.delete(id);
  } else {
    APP_STATE.selectedModules.add(id);
  }
  renderCalculatorModules();
}

function recalculateCustomTotal() {
  const mods = APP_STATE.publicData.pricingModules || [];
  let total = 0;
  let days = 0;
  mods.forEach((m) => {
    if (APP_STATE.selectedModules.has(m.id)) {
      total += Number(m.price || 0);
      days += Number(m.estDays || 1);
    }
  });
  document.getElementById('calc-total-price').textContent = formatRp(total);
  document.getElementById('calc-dp-price').textContent = formatRp(Math.round(total * 0.5));
  document.getElementById('calc-est-days').textContent = days + ' Hari Kerja';
}

function updateAffiliateSimulator() {
  const clients = Number(document.getElementById('sim-clients-slider').value || 1);
  const avgValue = Number(document.getElementById('sim-value-slider').value || 500000);
  document.getElementById('sim-clients-val').textContent = clients + ' Klien';
  document.getElementById('sim-value-val').textContent = formatRp(avgValue);

  let rate = 0.10;
  let tierLabel = 'Starter (10%)';
  if (clients > 15) { rate = 0.20; tierLabel = 'VIP Ambassador (20%)'; }
  else if (clients > 10) { rate = 0.175; tierLabel = 'VIP Ambassador (17,5%)'; }
  else if (clients >= 6) { rate = 0.15; tierLabel = 'Pro Partner (15%)'; }
  else if (clients >= 3) { rate = 0.125; tierLabel = 'Partner (12,5%)'; }

  const comm = Math.round(clients * avgValue * rate);
  document.getElementById('sim-tier-badge').textContent = tierLabel;
  document.getElementById('sim-total-comm').textContent = formatRp(comm);
}

// ============================================================================
// 8. VIDEO SHOWCASE & MODALS PEMESANAN
// ============================================================================

function toEmbedVideoUrl(url) {
  const u = String(url || '').trim();
  if (!u) return '';
  if (u.includes('youtube.com/watch?v=')) {
    const id = u.split('v=')[1].split('&')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  if (u.includes('youtu.be/')) {
    const id = u.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  return u;
}

function activateHeroVideo() {
  const rawUrl = (APP_STATE.publicData.settings || {}).hero_video_url || 'https://www.youtube.com/embed/M7lc1UVf-VE';
  const embed = toEmbedVideoUrl(rawUrl);
  const wrapper = document.getElementById('hero-video-wrapper');
  wrapper.onclick = null;
  if (embed.endsWith('.mp4')) {
    wrapper.innerHTML = `<video src="${esc_(embed)}" controls autoplay class="w-full h-full object-cover"></video>`;
  } else {
    wrapper.innerHTML = `<iframe src="${esc_(embed)}" class="w-full h-full" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
}

function openVideoModal(title, url) {
  const embed = toEmbedVideoUrl(url);
  if (!embed || embed.includes('lynk.id')) {
    window.open(url || LYNK_OFFICIAL_URL, '_blank', 'noopener');
    return;
  }
  document.getElementById('video-modal-title').textContent = title;
  const body = document.getElementById('video-modal-body');
  if (embed.endsWith('.mp4')) {
    body.innerHTML = `<video src="${esc_(embed)}" controls autoplay class="w-full h-full"></video>`;
  } else {
    body.innerHTML = `<iframe src="${esc_(embed)}" class="w-full h-full" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
  document.getElementById('video-modal').classList.remove('hidden');
}

function closeVideoModal() {
  document.getElementById('video-modal').classList.add('hidden');
  document.getElementById('video-modal-body').innerHTML = '';
}

function openWaConsult() {
  const ref = getActiveReferralCode();
  const msg = encodeURIComponent(
    `Halo RASH Studio, saya ingin konsultasi pembuatan aplikasi untuk usaha saya.` +
    (ref ? ` (Ref: ${ref})` : '')
  );
  window.open(`https://wa.me/${WA_OFFICIAL_NUMBER}?text=${msg}`, '_blank', 'noopener');
}

function openTemplateOrderModal(catalogId) {
  const item = (APP_STATE.publicData.catalog || []).find((c) => c.id === catalogId);
  if (!item) return;
  const price = Number(item.promoPrice || item.price || 0);
  APP_STATE.currentOrderDraft = {
    orderType: 'Template',
    catalogId: item.id,
    serviceTitle: item.title,
    totalPrice: price,
    paymentLabel: 'Lunas 100% di muka'
  };
  openOrderModalUI();
}

function openCustomOrderModal() {
  const mods = (APP_STATE.publicData.pricingModules || []).filter((m) => APP_STATE.selectedModules.has(m.id));
  const total = mods.reduce((acc, m) => acc + Number(m.price || 0), 0);
  APP_STATE.currentOrderDraft = {
    orderType: 'Custom',
    moduleIds: mods.map((m) => m.id),
    serviceTitle: `Custom WebApp (${mods.map((m) => m.name).slice(0, 2).join(' + ')}${mods.length > 2 ? ' +' + (mods.length - 2) : ''})`,
    totalPrice: total,
    paymentLabel: `DP 50% (${formatRp(Math.round(total * 0.5))})`
  };
  openOrderModalUI();
}

function openOrderModalUI() {
  const d = APP_STATE.currentOrderDraft;
  document.getElementById('order-modal-title').textContent = 'Pesan: ' + d.serviceTitle;
  document.getElementById('order-modal-summary').innerHTML = `
    <div><strong>Jenis:</strong> ${esc_(d.orderType)}</div>
    <div><strong>Total Biaya:</strong> ${formatRp(d.totalPrice)}</div>
    <div><strong>Skema Bayar:</strong> ${esc_(d.paymentLabel)}</div>
  `;
  document.getElementById('ord-ref').value = getActiveReferralCode();
  document.getElementById('order-modal').classList.remove('hidden');
}

function closeOrderModal() {
  document.getElementById('order-modal').classList.add('hidden');
}

async function submitOrderModal(e) {
  e.preventDefault();
  const d = APP_STATE.currentOrderDraft;
  const payload = {
    action: 'createOrder',
    orderType: d.orderType,
    catalogId: d.catalogId || '',
    moduleIds: d.moduleIds || [],
    serviceTitle: d.serviceTitle,
    clientName: document.getElementById('ord-name').value.trim(),
    clientWa: document.getElementById('ord-wa').value.trim(),
    clientEmail: document.getElementById('ord-email').value.trim(),
    referralCode: document.getElementById('ord-ref').value.trim().toUpperCase(),
    notes: document.getElementById('ord-notes').value.trim()
  };

  let orderId = 'ORD-DEMO-' + Math.floor(1000 + Math.random() * 9000);
  if (isLiveBackendConfigured()) {
    try {
      const res = await apiPost(payload);
      if (!res.success) {
        showToast(res.message || 'Gagal mencatat pesanan.', 'error');
        return;
      }
      orderId = res.orderId;
      showToast(res.message);
    } catch (err) {
      showToast('Gagal terhubung ke server: ' + err.message, 'error');
      return;
    }
  } else {
    showToast('Pratinjau Lokal: Order disimulasikan (' + orderId + ').');
  }

  closeOrderModal();
  const waText = encodeURIComponent(
    `Halo Admin RASH Studio, saya *${payload.clientName}* sudah mengisi form order:\n` +
    `• No. Order: *${orderId}*\n` +
    `• Layanan: *${d.serviceTitle}*\n` +
    `• Total: *${formatRp(d.totalPrice)}* (${d.paymentLabel})\n` +
    (payload.referralCode ? `• Referral: *${payload.referralCode}*\n` : '') +
    `Mohon arahan pembayaran & proses selanjutnya.`
  );
  window.open(`https://wa.me/${WA_OFFICIAL_NUMBER}?text=${waText}`, '_blank', 'noopener');
}

// ============================================================================
// 9. PORTAL KLIEN (MAGIC LOOKUP & INVOICE CETAK)
// ============================================================================

async function submitMagicLookup(e) {
  e.preventDefault();
  const orderId = document.getElementById('lookup-order-id').value.trim().toUpperCase();
  const contact = document.getElementById('lookup-contact').value.trim();

  let order = null;
  if (isLiveBackendConfigured()) {
    try {
      const res = await apiGet({ action: 'lookupOrder', orderId, contact });
      if (!res.success) {
        showToast(res.message || 'Pesanan tidak ditemukan.', 'error');
        return;
      }
      order = res.order;
    } catch (err) {
      showToast('Gagal mengecek pesanan: ' + err.message, 'error');
      return;
    }
  } else {
    if (orderId === 'ORD-2612-001' && contact.includes('081234567890')) {
      order = {
        orderId: 'ORD-2612-001',
        clientName: 'Budi Santoso (Contoh Pratinjau)',
        orderType: 'Custom',
        serviceTitle: 'Custom WebApp Kasir & Booking',
        totalPrice: 950000,
        paymentScheme: 'DP 50%',
        paidAmount: 475000,
        remainingAmount: 475000,
        paymentStatus: 'DP 50% Lunas',
        projectProgress: 'Pengembangan',
        revisionUsed: 1,
        revisionMax: 3,
        warrantyDays: 60,
        warrantyUntil: '',
        deliveryUrl: '',
        createdAt: new Date().toISOString()
      };
    } else {
      showToast('Di mode pratinjau lokal, gunakan contoh ORD-2612-001 & 081234567890.', 'warn');
      return;
    }
  }

  APP_STATE.lastLookupOrder = order;
  renderMagicLookupResult(order);
}

function renderMagicLookupResult(o) {
  const steps = ['Menunggu Pembayaran', 'Desain UI/UX', 'Pengembangan', 'Revisi', 'Selesai'];
  const currentIdx = Math.max(0, steps.indexOf(o.projectProgress));
  const revPct = Math.min(100, Math.round((o.revisionUsed / (o.revisionMax || 1)) * 100));

  const container = document.getElementById('client-lookup-result');
  container.classList.remove('hidden');
  container.innerHTML = `
    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5A059]/25 pb-4">
      <div>
        <div class="text-xs font-bold text-[#C5A059]">${esc_(o.orderId)} &bull; ${esc_(o.orderType)}</div>
        <h3 class="text-xl font-extrabold">${esc_(o.serviceTitle)}</h3>
        <div class="text-xs opacity-80">Klien: ${esc_(o.clientName)}</div>
      </div>
      <button onclick="openInvoiceModal()" class="btn-outline-gold px-4 rounded-xl text-xs font-bold">Lihat / Cetak Invoice</button>
    </div>

    <!-- Stepper 5 Tahap -->
    <div class="space-y-2">
      <div class="text-xs font-bold">Progres Pengerjaan: <span class="text-[#C5A059]">${esc_(o.projectProgress)}</span></div>
      <div class="grid grid-cols-5 gap-1.5 text-center">
        ${steps.map((s, idx) => `
          <div class="space-y-1">
            <div class="h-2 rounded-full ${idx <= currentIdx ? 'bg-[#C5A059]' : 'bg-[#C5A059]/20'}"></div>
            <div class="text-[10px] leading-tight ${idx <= currentIdx ? 'font-bold' : 'opacity-50'}">${esc_(s)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="grid sm:grid-cols-3 gap-4 text-xs">
      <div class="rash-card-alt rounded-2xl p-4 space-y-1">
        <div class="opacity-75">Status Pembayaran</div>
        <div class="text-sm font-extrabold text-[#C5A059]">${esc_(o.paymentStatus)}</div>
        <div>Sudah Bayar: <strong>${formatRp(o.paidAmount)}</strong></div>
        <div>Sisa Tagihan: <strong>${formatRp(o.remainingAmount)}</strong></div>
      </div>
      <div class="rash-card-alt rounded-2xl p-4 space-y-2">
        <div class="opacity-75">Kuota Revisi</div>
        <div class="text-sm font-extrabold">${o.revisionUsed} / ${o.revisionMax} Terpakai</div>
        <div class="w-full h-2 rounded-full bg-[#C5A059]/20 overflow-hidden">
          <div class="h-full bg-[#C5A059]" style="width:${revPct}%"></div>
        </div>
      </div>
      <div class="rash-card-alt rounded-2xl p-4 space-y-1">
        <div class="opacity-75">Masa Garansi Maintenance</div>
        <div class="text-sm font-extrabold">${o.warrantyDays} Hari</div>
        <div>${o.warrantyUntil ? 'Aktif s/d ' + new Date(o.warrantyUntil).toLocaleDateString('id-ID') : 'Mulai aktif saat proyek Selesai'}</div>
      </div>
    </div>

    ${o.deliveryUrl ? `
      <div class="rounded-2xl p-4 bg-emerald-500/15 border border-emerald-500/40 flex flex-wrap items-center justify-between gap-3">
        <div class="text-xs"><strong>Aplikasi Siap Digunakan!</strong> Akses link serah terima Anda di sini:</div>
        <a href="${esc_(o.deliveryUrl)}" target="_blank" rel="noopener" class="btn-gold px-4 rounded-xl text-xs inline-flex items-center">Buka Aplikasi ↗</a>
      </div>
    ` : ''}
  `;
}

function openInvoiceModal() {
  const o = APP_STATE.lastLookupOrder;
  if (!o) return;
  document.getElementById('invoice-print-area').innerHTML = `
    <div class="flex items-center justify-between border-b-2 border-[#C5A059] pb-4">
      <div class="flex items-center gap-3">
        <img src="./assets/rash-logo.jpg" alt="Logo RASH" class="w-12 h-12 rounded-full border border-[#C5A059]" />
        <div>
          <div class="font-extrabold text-base">RASH WEBAPP STUDIO</div>
          <div class="text-[11px] opacity-75">WA: 085174273313 &bull; https://lynk.id/rashstudio</div>
        </div>
      </div>
      <div class="text-right">
        <div class="text-xs font-bold uppercase text-[#C5A059]">INVOICE RESMI</div>
        <div class="text-sm font-extrabold">${esc_(o.orderId)}</div>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3 text-xs">
      <div><span class="opacity-70">Ditagihkan Kepada:</span><br/><strong>${esc_(o.clientName)}</strong></div>
      <div class="text-right"><span class="opacity-70">Tanggal Order:</span><br/><strong>${new Date(o.createdAt).toLocaleDateString('id-ID')}</strong></div>
    </div>
    <div class="border rounded-2xl p-4 text-xs space-y-2 border-[#C5A059]/30">
      <div class="flex justify-between font-bold border-b pb-2 border-[#C5A059]/20">
        <span>Layanan (${esc_(o.orderType)})</span>
        <span>Total</span>
      </div>
      <div class="flex justify-between">
        <span>${esc_(o.serviceTitle)}</span>
        <strong>${formatRp(o.totalPrice)}</strong>
      </div>
      <div class="flex justify-between pt-2 border-t border-[#C5A059]/20">
        <span>Sudah Dibayarkan (${esc_(o.paymentStatus)})</span>
        <strong>${formatRp(o.paidAmount)}</strong>
      </div>
      <div class="flex justify-between text-sm font-extrabold text-[#C5A059]">
        <span>Sisa Tagihan</span>
        <span>${formatRp(o.remainingAmount)}</span>
      </div>
    </div>
    <div class="text-[11px] opacity-75">
      Ketentuan: ${o.orderType === 'Template' ? 'Template Lunas 100%, maks. 2x revisi minor (7 hari), garansi 30 hari.' : 'Custom DP 50% + Pelunasan 50%, maks. 3x revisi scope awal, garansi 60 hari.'}
    </div>
  `;
  document.getElementById('invoice-modal').classList.remove('hidden');
}

// ============================================================================
// 10. AUTENTIKASI (LOGIN 1 PINTU & REGISTRASI OTP EMAIL 6 DIGIT)
// ============================================================================

function openAuthTab(tab) {
  navigateTo('auth');
  const isLogin = tab === 'login';
  document.getElementById('form-login').classList.toggle('hidden', !isLogin);
  document.getElementById('form-register').classList.toggle('hidden', isLogin);
  document.getElementById('form-otp').classList.add('hidden');
  document.getElementById('form-forgot').classList.add('hidden');
  document.getElementById('form-reset-confirm').classList.add('hidden');

  document.getElementById('auth-tab-login').className = 'py-2.5 rounded-xl ' + (isLogin ? 'bg-[#C5A059] text-[#092627]' : 'opacity-80');
  document.getElementById('auth-tab-register').className = 'py-2.5 rounded-xl ' + (!isLogin ? 'bg-[#C5A059] text-[#092627]' : 'opacity-80');
}

async function submitLogin(e) {
  e.preventDefault();
  if (!isLiveBackendConfigured()) {
    showToast('Hubungkan URL Google Apps Script terlebih dahulu untuk login live.', 'warn');
    return;
  }
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  try {
    const res = await apiPost({ action: 'login', email, password });
    if (!res.success) {
      if (res.code === 'PENDING_OTP') {
        showOtpStep(res.email);
      }
      showToast(res.message || 'Login gagal.', 'error');
      return;
    }
    saveSession({ token: res.session_token, user: res.user });
    showToast('Selamat datang, ' + res.user.name + '!');
    if (res.redirectTarget === 'admin') navigateTo('admin');
    else if (res.redirectTarget === 'client-portal') navigateTo('client');
    else navigateTo('affiliate');
  } catch (err) {
    showToast('Error koneksi: ' + err.message, 'error');
  }
}

async function submitRegister(e) {
  e.preventDefault();
  if (!isLiveBackendConfigured()) {
    showToast('Hubungkan URL Google Apps Script terlebih dahulu untuk mengirim OTP Email.', 'warn');
    return;
  }
  const payload = {
    action: 'register',
    name: document.getElementById('reg-name').value.trim(),
    email: document.getElementById('reg-email').value.trim(),
    wa: document.getElementById('reg-wa').value.trim(),
    password: document.getElementById('reg-password').value
  };

  try {
    const res = await apiPost(payload);
    if (!res.success) {
      showToast(res.message || 'Registrasi gagal.', 'error');
      return;
    }
    showToast(res.message);
    showOtpStep(res.email);
    startOtpCooldown();
  } catch (err) {
    showToast('Error koneksi: ' + err.message, 'error');
  }
}

function showOtpStep(email) {
  APP_STATE.pendingOtpEmail = email;
  document.getElementById('form-login').classList.add('hidden');
  document.getElementById('form-register').classList.add('hidden');
  document.getElementById('form-forgot').classList.add('hidden');
  document.getElementById('form-reset-confirm').classList.add('hidden');
  document.getElementById('form-otp').classList.remove('hidden');
  document.getElementById('otp-email-label').textContent = `Masukkan 6 digit kode OTP yang dikirim ke ${email} (berlaku 5 menit).`;
}

function showForgotPasswordStep() {
  document.getElementById('form-login').classList.add('hidden');
  document.getElementById('form-register').classList.add('hidden');
  document.getElementById('form-otp').classList.add('hidden');
  document.getElementById('form-reset-confirm').classList.add('hidden');
  document.getElementById('form-forgot').classList.remove('hidden');
}

async function submitRequestResetOtp(e) {
  e.preventDefault();
  if (!isLiveBackendConfigured()) {
    showToast('Hubungkan URL Google Apps Script terlebih dahulu untuk reset via OTP.', 'warn');
    return;
  }
  const email = document.getElementById('forgot-email').value.trim();
  try {
    const res = await apiPost({ action: 'requestResetOtp', email });
    if (!res.success) {
      showToast(res.message, 'error');
      return;
    }
    APP_STATE.pendingOtpEmail = res.email || email;
    document.getElementById('form-forgot').classList.add('hidden');
    document.getElementById('form-reset-confirm').classList.remove('hidden');
    document.getElementById('reset-email-label').textContent = `Masukkan 6 digit kode OTP yang dikirim ke ${APP_STATE.pendingOtpEmail} (berlaku 5 menit).`;
    showToast(res.message);
    startResetCooldown();
  } catch (err) {
    showToast('Gagal mengirim OTP reset: ' + err.message, 'error');
  }
}

function startResetCooldown() {
  const btn = document.getElementById('btn-resend-reset-otp');
  let sec = 60;
  btn.disabled = true;
  clearInterval(APP_STATE.otpCooldownTimer);
  APP_STATE.otpCooldownTimer = setInterval(() => {
    sec--;
    if (sec <= 0) {
      clearInterval(APP_STATE.otpCooldownTimer);
      btn.disabled = false;
      btn.textContent = 'Kirim Ulang OTP';
    } else {
      btn.textContent = `Kirim Ulang OTP (${sec}d)`;
    }
  }, 1000);
}

async function handleResendResetOtp() {
  if (!APP_STATE.pendingOtpEmail) return;
  try {
    const res = await apiPost({ action: 'requestResetOtp', email: APP_STATE.pendingOtpEmail });
    if (!res.success) {
      showToast(res.message, 'warn');
      return;
    }
    showToast(res.message);
    startResetCooldown();
  } catch (err) {
    showToast('Gagal kirim ulang OTP: ' + err.message, 'error');
  }
}

async function submitConfirmResetPassword(e) {
  e.preventDefault();
  const otp = document.getElementById('reset-otp-input').value.trim();
  const newPassword = document.getElementById('reset-new-password').value;
  const confirmPassword = document.getElementById('reset-confirm-password').value;

  if (newPassword !== confirmPassword) {
    showToast('Konfirmasi password baru tidak sama.', 'error');
    return;
  }
  try {
    const res = await apiPost({
      action: 'confirmResetPassword',
      email: APP_STATE.pendingOtpEmail,
      otp,
      newPassword
    });
    if (!res.success) {
      showToast(res.message, 'error');
      return;
    }
    showToast(res.message);
    e.target.reset();
    openAuthTab('login');
  } catch (err) {
    showToast('Gagal menyimpan password baru: ' + err.message, 'error');
  }
}

async function submitChangePassword(e, prefix) {
  e.preventDefault();
  if (!APP_STATE.session || !isLiveBackendConfigured()) {
    showToast('Silakan login dengan backend live untuk mengganti password.', 'warn');
    return;
  }
  const oldPassword = document.getElementById(`${prefix}-old-pass`).value;
  const newPassword = document.getElementById(`${prefix}-new-pass`).value;
  const confirmPassword = document.getElementById(`${prefix}-confirm-pass`).value;

  if (newPassword !== confirmPassword) {
    showToast('Konfirmasi password baru tidak cocok.', 'error');
    return;
  }
  try {
    const res = await apiPost({
      action: 'changePassword',
      session_token: APP_STATE.session.token,
      oldPassword,
      newPassword
    });
    if (!res.success) {
      showToast(res.message, 'error');
      return;
    }
    showToast(res.message);
    e.target.reset();
  } catch (err) {
    showToast('Gagal mengubah password: ' + err.message, 'error');
  }
}

function startOtpCooldown() {
  const btn = document.getElementById('btn-resend-otp');
  let sec = 60;
  btn.disabled = true;
  clearInterval(APP_STATE.otpCooldownTimer);
  APP_STATE.otpCooldownTimer = setInterval(() => {
    sec--;
    if (sec <= 0) {
      clearInterval(APP_STATE.otpCooldownTimer);
      btn.disabled = false;
      btn.textContent = 'Kirim Ulang OTP';
    } else {
      btn.textContent = `Kirim Ulang OTP (${sec}d)`;
    }
  }, 1000);
}

async function handleResendOtp() {
  if (!APP_STATE.pendingOtpEmail) return;
  try {
    const res = await apiPost({ action: 'resendOtp', email: APP_STATE.pendingOtpEmail });
    if (!res.success) {
      showToast(res.message, 'warn');
      return;
    }
    showToast(res.message);
    startOtpCooldown();
  } catch (err) {
    showToast('Gagal kirim ulang OTP: ' + err.message, 'error');
  }
}

async function submitVerifyOtp(e) {
  e.preventDefault();
  const otp = document.getElementById('otp-code-input').value.trim();
  try {
    const res = await apiPost({ action: 'verifyOtp', email: APP_STATE.pendingOtpEmail, otp });
    if (!res.success) {
      showToast(res.message, 'error');
      return;
    }
    saveSession({ token: res.session_token, user: res.user });
    showToast(res.message);
    navigateTo('affiliate');
  } catch (err) {
    showToast('Gagal verifikasi OTP: ' + err.message, 'error');
  }
}

// ============================================================================
// 11. DASHBOARD AFILIATOR (PRE-MEMBER -> ACTIVE, LEAD LOCK, WITHDRAW)
// ============================================================================

async function renderAffiliateView() {
  const pub = document.getElementById('affiliate-public-info');
  const dash = document.getElementById('affiliate-dashboard-panel');

  if (!APP_STATE.session) {
    pub.classList.remove('hidden');
    dash.classList.add('hidden');
    return;
  }

  pub.classList.add('hidden');
  dash.classList.remove('hidden');

  if (!isLiveBackendConfigured()) return;
  try {
    const res = await apiPost({ action: 'getAffiliateDashboard', session_token: APP_STATE.session.token });
    if (!res.success) {
      if (res.code === 'UNAUTHORIZED') logoutUser();
      else showToast(res.message, 'error');
      return;
    }

    const p = res.profile;
    document.getElementById('aff-dash-name').textContent = p.name;
    document.getElementById('aff-status-badge').textContent = p.status;
    document.getElementById('aff-tier-badge').textContent = `${p.tier} (${p.currentRatePercent}%)`;
    document.getElementById('aff-ref-code').textContent = p.referralCode;
    document.getElementById('aff-comm-ready').textContent = formatRp(p.commissionReady);
    document.getElementById('aff-comm-pending').textContent = formatRp(p.commissionPending);
    document.getElementById('aff-comm-withdrawn').textContent = formatRp(p.commissionWithdrawn);

    const pct = p.nextTarget > 0 ? Math.min(100, Math.round((p.totalClients / p.nextTarget) * 100)) : 100;
    document.getElementById('aff-tier-progress-text').textContent = `${p.totalClients}/${p.nextTarget} Klien`;
    document.getElementById('aff-tier-progress-bar').style.width = Math.max(8, pct) + '%';
    document.getElementById('aff-next-tier-label').textContent = 'Target berikutnya: ' + p.nextTier;

    document.getElementById('aff-premember-alert').classList.toggle('hidden', p.canWithdraw);
    const btnWd = document.getElementById('btn-withdraw');
    btnWd.disabled = !p.canWithdraw;
    btnWd.classList.toggle('opacity-50', !p.canWithdraw);
    if (p.bankInfo) document.getElementById('wd-bank').value = p.bankInfo;

    const refUrl = `${window.location.origin}${window.location.pathname}?ref=${p.referralCode}`;
    document.getElementById('marketing-kit-text').value =
      `Bikin Aplikasi Kasir, Sistem Booking, atau Landing Page untuk usaha Anda — Rp0 biaya server bulanan! Cek portofolio & hitung estimasinya di sini: ${refUrl} (Atau sebut kode referral: ${p.referralCode})`;

    // Render Lead Locks
    const locksBox = document.getElementById('aff-locks-list');
    locksBox.innerHTML = res.leadLocks.length === 0
      ? '<div class="opacity-70">Belum ada prospek dikunci.</div>'
      : res.leadLocks.map((l) => `
          <div class="rash-card-alt rounded-xl p-2.5 flex justify-between items-center gap-2">
            <div>
              <strong>${esc_(l.prospectName)}</strong> (${esc_(l.prospectWa)})<br/>
              <span class="opacity-75">${esc_(l.serviceInterest)}</span>
            </div>
            <span class="px-2 py-0.5 rounded-full font-bold ${l.lockStatus === 'Locked' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-[#C5A059]/20 text-[#C5A059]'}">
              ${esc_(l.lockStatus)} ${l.lockStatus === 'Locked' ? `(${l.remainingDays}h)` : ''}
            </span>
          </div>
        `).join('');

    // Render Payouts
    const payBox = document.getElementById('aff-payouts-list');
    payBox.innerHTML = res.payouts.length === 0
      ? '<div class="opacity-70">Belum ada riwayat pencairan.</div>'
      : res.payouts.map((pay) => `
          <div class="rash-card-alt rounded-xl p-2.5 flex justify-between items-center">
            <div><strong>${formatRp(pay.amount)}</strong><br/><span class="opacity-75">${esc_(pay.bankInfo)}</span></div>
            <div class="text-right">
              <span class="font-bold text-[#C5A059]">${esc_(pay.status)}</span>
              ${pay.proofUrl ? `<br/><a href="${esc_(pay.proofUrl)}" target="_blank" class="underline">Bukti Transfer</a>` : ''}
            </div>
          </div>
        `).join('');
  } catch (err) {
    showToast('Gagal memuat dashboard afiliator: ' + err.message, 'error');
  }
}

function copyReferralLink() {
  const code = document.getElementById('aff-ref-code').textContent;
  const link = `${window.location.origin}${window.location.pathname}?ref=${code}`;
  navigator.clipboard.writeText(link).then(() => showToast('Link referral disalin: ' + link));
}

function copyMarketingKit() {
  const txt = document.getElementById('marketing-kit-text').value;
  navigator.clipboard.writeText(txt).then(() => showToast('Teks promosi disalin!'));
}

async function submitLeadLock(e) {
  e.preventDefault();
  const res = await apiPost({
    action: 'createLeadLock',
    session_token: APP_STATE.session.token,
    prospectName: document.getElementById('lock-name').value.trim(),
    prospectWa: document.getElementById('lock-wa').value.trim(),
    serviceInterest: document.getElementById('lock-interest').value
  });
  if (!res.success) {
    showToast(res.message, 'error');
    return;
  }
  showToast(res.message);
  e.target.reset();
  renderAffiliateView();
}

async function submitWithdraw(e) {
  e.preventDefault();
  const res = await apiPost({
    action: 'requestPayout',
    session_token: APP_STATE.session.token,
    bankInfo: document.getElementById('wd-bank').value.trim(),
    amount: Number(document.getElementById('wd-amount').value)
  });
  if (!res.success) {
    showToast(res.message, 'error');
    return;
  }
  showToast(res.message);
  renderAffiliateView();
}

// ============================================================================
// 12. CONTROL PANEL SUPER ADMIN (FULL CRUD)
// ============================================================================

async function loadAdminData() {
  const box = document.getElementById('admin-tab-content');
  box.innerHTML = '<div class="py-8 text-center text-sm opacity-75">Memuat data pusat kendali...</div>';
  try {
    const res = await apiPost({ action: 'adminGetAll', session_token: APP_STATE.session.token });
    if (!res.success) {
      showToast(res.message, 'error');
      if (res.code === 'UNAUTHORIZED') logoutUser();
      return;
    }
    APP_STATE.adminData = res.data;
    renderAdminTab();
  } catch (err) {
    box.innerHTML = `<div class="text-rose-500 text-sm">Gagal memuat data admin: ${esc_(err.message)}</div>`;
  }
}

function switchAdminTab(tab) {
  APP_STATE.adminActiveTab = tab;
  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    const active = btn.dataset.admintab === tab;
    btn.className = 'admin-tab-btn px-4 py-2.5 rounded-xl text-xs font-bold min-h-[44px] ' +
      (active ? 'bg-[#C5A059] text-[#092627]' : 'rash-card');
  });
  renderAdminTab();
}

function renderAdminTab() {
  const data = APP_STATE.adminData;
  if (!data) return;
  const box = document.getElementById('admin-tab-content');
  const tab = APP_STATE.adminActiveTab;

  if (tab === 'orders') {
    box.innerHTML = `
      <div class="space-y-4">
        <h3 class="font-extrabold text-base">Daftar Pesanan &amp; Verifikasi Pembayaran</h3>
        <div class="space-y-3">
          ${data.orders.map((o) => `
            <div class="rash-card-alt rounded-2xl p-4 space-y-3 text-xs">
              <div class="flex flex-wrap justify-between gap-2">
                <div>
                  <strong class="text-sm text-[#C5A059]">${esc_(o.Order_ID)}</strong> &bull; <strong>${esc_(o.Client_Name)}</strong> (${esc_(o.Client_WA)})<br/>
                  <span>${esc_(o.Service_Title)} (${esc_(o.Order_Type)}) &bull; Total: <strong>${formatRp(o.Total_Price)}</strong></span>
                  ${o.Referral_Code ? `<span class="ml-2 px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#C5A059] font-bold">Ref: ${esc_(o.Referral_Code)}</span>` : ''}
                </div>
                <div class="text-right">
                  <span class="font-bold">${esc_(o.Payment_Status)}</span><br/>
                  <span>Progres: <strong>${esc_(o.Project_Progress)}</strong> &bull; Revisi: ${o.Revision_Used}/${o.Revision_Max}</span>
                </div>
              </div>
              <div class="flex flex-wrap gap-2 items-center">
                <button onclick="adminVerifyOrderPayment('${esc_(o.Order_ID)}', 'DP 50% Lunas')" class="px-3 py-1.5 rounded-lg bg-amber-500 text-[#092627] font-bold">Verifikasi DP 50%</button>
                <button onclick="adminVerifyOrderPayment('${esc_(o.Order_ID)}', 'Lunas 100%')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Verifikasi Lunas 100%</button>
                <select onchange="adminUpdateOrderProgress('${esc_(o.Order_ID)}', this.value)" class="rash-input !w-auto !min-h-[34px] !py-1 text-xs">
                  ${['Menunggu Pembayaran', 'Desain UI/UX', 'Pengembangan', 'Revisi', 'Selesai'].map((st) =>
                    `<option value="${st}" ${o.Project_Progress === st ? 'selected' : ''}>${st}</option>`
                  ).join('')}
                </select>
                <button onclick="adminAddRevision('${esc_(o.Order_ID)}', ${Number(o.Revision_Used || 0) + 1})" class="px-3 py-1.5 rounded-lg rash-card font-bold">+1 Revisi</button>
                <button onclick="adminSetDeliveryUrl('${esc_(o.Order_ID)}', '${esc_(o.Delivery_URL || '')}')" class="px-3 py-1.5 rounded-lg rash-card font-bold">Set Link Serah Terima</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'portfolio') {
    box.innerHTML = `
      <div class="space-y-6">
        <form onsubmit="adminSavePortfolioItem(event)" class="rash-card-alt rounded-2xl p-4 space-y-3 text-xs">
          <div class="font-extrabold text-sm">Tambah Item Katalog / Portofolio Baru</div>
          <div class="grid sm:grid-cols-3 gap-3">
            <input id="adm-port-title" type="text" required placeholder="Judul Aplikasi / Proyek" class="rash-input" />
            <select id="adm-port-type" class="rash-input">
              <option value="portfolio">Portofolio</option>
              <option value="catalog">Katalog Template</option>
            </select>
            <select id="adm-port-cat" class="rash-input">
              <option value="Aplikasi Custom">Aplikasi Custom</option>
              <option value="Landing Page">Landing Page</option>
              <option value="Website">Website</option>
            </select>
          </div>
          <input id="adm-port-tagline" type="text" required placeholder="Deskripsi singkat 1-2 kalimat" class="rash-input" />
          <div class="grid sm:grid-cols-3 gap-3">
            <input id="adm-port-price" type="number" placeholder="Harga Promo (jika katalog)" class="rash-input" />
            <input id="adm-port-demo" type="url" placeholder="Link Live Demo / Web" class="rash-input" />
            <input id="adm-port-video" type="url" placeholder="Link Video YouTube Embed / MP4" class="rash-input" />
          </div>
          <div>
            <label class="font-bold">Upload Gambar Thumbnail (Otomatis masuk Drive Portfolio_Assets):</label>
            <input id="adm-port-file" type="file" accept="image/*" class="block mt-1 text-xs" />
          </div>
          <button type="submit" class="btn-gold px-5 rounded-xl text-xs">Simpan Item</button>
        </form>

        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          ${data.portfolio.map((p) => `
            <div class="rash-card-alt rounded-2xl p-3 flex justify-between items-center gap-2">
              <div>
                <strong>${esc_(p.Title)}</strong> <span class="opacity-70">(${esc_(p.Item_Type)} - ${esc_(p.Category)})</span>
              </div>
              <button onclick="adminDeletePortfolioItem('${esc_(p.ID)}')" class="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold">Hapus</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'affiliates') {
    const affList = data.affiliates.filter((a) => a.Role !== 'superadmin');
    box.innerHTML = `
      <div class="space-y-6 text-xs">
        <div>
          <h3 class="font-extrabold text-sm mb-2">Daftar Afiliator (${affList.length})</h3>
          <div class="space-y-2">
            ${affList.map((a) => `
              <div class="rash-card-alt rounded-2xl p-3 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <strong>${esc_(a.Name)}</strong> (${esc_(a.Referral_Code)}) &bull; ${esc_(a.Email)}<br/>
                  <span>Status: <strong>${esc_(a.Status)}</strong> &bull; Tier: ${esc_(a.Tier)} &bull; Siap Cair: ${formatRp(a.Commission_Ready)}</span>
                </div>
                <div class="flex gap-2">
                  <button onclick="adminToggleAffiliate('${esc_(a.Affiliate_ID)}', 'Active')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Set Active</button>
                  <button onclick="adminToggleAffiliate('${esc_(a.Affiliate_ID)}', 'Suspended')" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold">Suspend</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <h3 class="font-extrabold text-sm mb-2">Antrean Pencairan Komisi (Payouts)</h3>
          <div class="space-y-2">
            ${data.payouts.length === 0 ? '<div class="opacity-70">Belum ada pengajuan pencairan.</div>' : data.payouts.map((pay) => `
              <div class="rash-card-alt rounded-2xl p-3 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <strong>${esc_(pay.Payout_ID)}</strong> &bull; ${esc_(pay.Affiliate_Name)} &bull; <strong>${formatRp(pay.Amount)}</strong><br/>
                  <span>${esc_(pay.Bank_Info)} &bull; Status: <strong>${esc_(pay.Status)}</strong></span>
                </div>
                ${pay.Status === 'Pending' ? `
                  <div class="flex flex-wrap items-center gap-2">
                    <input id="proof-${esc_(pay.Payout_ID)}" type="file" accept="image/*" class="text-[11px]" />
                    <button onclick="adminApprovePayout('${esc_(pay.Payout_ID)}', 'Paid')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Bayar &amp; Upload Bukti</button>
                    <button onclick="adminApprovePayout('${esc_(pay.Payout_ID)}', 'Rejected')" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold">Tolak</button>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (tab === 'settings') {
    const mapSet = {};
    data.settings.forEach((s) => { mapSet[s.Key] = s.Value; });
    box.innerHTML = `
      <div class="space-y-6 text-xs">
        <form onsubmit="adminSaveStudioSettings(event)" class="rash-card-alt rounded-2xl p-4 space-y-3">
          <div class="font-extrabold text-sm">Pengaturan Studio &amp; Kapasitas</div>
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="font-bold">Status Kapasitas Studio</label>
              <select id="set-studio-status" class="rash-input mt-1">
                <option value="Slot Tersedia" ${mapSet.studio_status === 'Slot Tersedia' ? 'selected' : ''}>Slot Tersedia</option>
                <option value="Antrean Penuh" ${mapSet.studio_status === 'Antrean Penuh' ? 'selected' : ''}>Antrean Penuh</option>
              </select>
            </div>
            <div>
              <label class="font-bold">URL Video Showcase Hero</label>
              <input id="set-hero-video" type="url" value="${esc_(mapSet.hero_video_url || '')}" class="rash-input mt-1" />
            </div>
          </div>
          <button type="submit" class="btn-gold px-5 rounded-xl text-xs">Simpan Pengaturan</button>
        </form>

        <form onsubmit="submitChangePassword(event, 'adm')" class="rash-card-alt rounded-2xl p-4 space-y-3">
          <div class="font-extrabold text-sm">Ganti Password / PIN Super Admin</div>
          <div class="grid sm:grid-cols-3 gap-3">
            <input id="adm-old-pass" type="password" required placeholder="Password / PIN Lama" class="rash-input" />
            <input id="adm-new-pass" type="password" minlength="6" required placeholder="Password Baru (min. 6 karakter)" class="rash-input" />
            <input id="adm-confirm-pass" type="password" minlength="6" required placeholder="Ulangi Password Baru" class="rash-input" />
          </div>
          <button type="submit" class="btn-gold px-5 rounded-xl text-xs">Simpan Password Admin Baru</button>
        </form>

        <div class="rash-card-alt rounded-2xl p-4 space-y-3">
          <div class="font-extrabold text-sm">Tarif Modul Kalkulator Custom</div>
          ${data.pricing.map((m) => `
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-2">
              <div><strong>${esc_(m.Module_Name)}</strong> (${esc_(m.Category)})</div>
              <div class="flex items-center gap-2">
                <input id="price-${esc_(m.Module_ID)}" type="number" value="${Number(m.Price || 0)}" class="rash-input !w-32 !min-h-[36px] !py-1" />
                <button onclick="adminUpdateModulePrice('${esc_(m.Module_ID)}')" class="px-3 py-1.5 rounded-lg bg-[#C5A059] text-[#092627] font-bold">Update</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'ai') {
    box.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-extrabold text-base">Asisten AI Direktur (Gemini + Groq Failover)</h3>
            <select id="admin-ai-provider" class="rash-input w-auto text-xs py-1.5 px-3">
              <option value="auto">Otomatis (Gemini ➜ Groq)</option>
              <option value="gemini">Utamakan Gemini</option>
              <option value="groq">Utamakan Groq</option>
            </select>
          </div>
          <div id="admin-ai-messages" class="rash-card-alt rounded-2xl p-4 h-72 overflow-y-auto space-y-3 text-xs">
            <div class="rash-card rounded-2xl p-3">
              Siap membantu, Direktur! Anda bisa minta dibuatkan draf balasan WA klien, ide konten promosi, atau ringkasan penawaran.
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="sendAdminAiMessage(null, 'Buatkan draf chat WA ramah untuk follow-up calon klien yang menanyakan E-Kasir Rp249.000.')" class="px-3 py-1.5 rounded-xl rash-card-alt text-[11px] font-bold">Draf Follow-Up WA</button>
            <button type="button" onclick="sendAdminAiMessage(null, 'Buatkan 1 ide caption singkat TikTok/Status WA promo E-Kasir, Resto Pro, dan iLaundry Rp249rb.')" class="px-3 py-1.5 rounded-xl rash-card-alt text-[11px] font-bold">Ide Caption Promo</button>
          </div>
          <form onsubmit="sendAdminAiMessage(event)" class="flex gap-2">
            <input id="admin-ai-input" type="text" maxlength="1000" placeholder="Tulis instruksi untuk Asisten AI..." class="rash-input text-xs flex-1" />
            <button id="admin-ai-send-btn" type="submit" class="btn-gold px-5 rounded-xl text-xs font-bold">Kirim</button>
          </form>
        </div>
        <div class="space-y-3">
          <h3 class="font-extrabold text-base">Kunci API AI (Script Properties)</h3>
          <p class="text-xs opacity-75">Kunci disimpan aman di server Google Apps Script (<code>ScriptProperties</code>), tidak pernah muncul di kode browser.</p>
          <form onsubmit="saveAdminAiKeys(event)" class="rash-card-alt rounded-2xl p-4 space-y-3">
            <div>
              <label class="text-[11px] font-bold">Gemini API Key (Opsional)</label>
              <input id="admin-gemini-key" type="password" placeholder="AIza..." class="rash-input text-xs mt-1" />
            </div>
            <div>
              <label class="text-[11px] font-bold">Groq API Key (Opsional / Cadangan)</label>
              <input id="admin-groq-key" type="password" placeholder="gsk_..." class="rash-input text-xs mt-1" />
            </div>
            <button type="submit" class="btn-teal w-full rounded-xl text-xs font-bold">Simpan API Key dengan Aman</button>
          </form>
        </div>
      </div>
    `;
  }
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function adminVerifyOrderPayment(orderId, paymentStatus) {
  const res = await apiPost({ action: 'adminVerifyPayment', session_token: APP_STATE.session.token, orderId, paymentStatus });
  showToast(res.message, res.success ? 'info' : 'error');
  loadAdminData();
}

async function adminUpdateOrderProgress(orderId, projectProgress) {
  const res = await apiPost({ action: 'adminSaveOrder', session_token: APP_STATE.session.token, order: { Order_ID: orderId, Project_Progress: projectProgress } });
  showToast(res.message);
  loadAdminData();
}

async function adminAddRevision(orderId, nextRev) {
  const res = await apiPost({ action: 'adminSaveOrder', session_token: APP_STATE.session.token, order: { Order_ID: orderId, Revision_Used: nextRev } });
  showToast(res.message);
  loadAdminData();
}

async function adminSetDeliveryUrl(orderId, currentUrl) {
  const url = prompt('Masukkan Link Serah Terima (Drive / Make a Copy / GitHub Pages):', currentUrl);
  if (url === null) return;
  const res = await apiPost({ action: 'adminSaveOrder', session_token: APP_STATE.session.token, order: { Order_ID: orderId, Delivery_URL: url } });
  showToast(res.message);
  loadAdminData();
}

async function adminSavePortfolioItem(e) {
  e.preventDefault();
  const fileEl = document.getElementById('adm-port-file');
  let imageBase64 = '';
  if (fileEl.files && fileEl.files[0]) {
    imageBase64 = await readFileAsBase64(fileEl.files[0]);
  }
  const res = await apiPost({
    action: 'adminSavePortfolio',
    session_token: APP_STATE.session.token,
    imageBase64,
    item: {
      Title: document.getElementById('adm-port-title').value.trim(),
      Item_Type: document.getElementById('adm-port-type').value,
      Category: document.getElementById('adm-port-cat').value,
      Tagline: document.getElementById('adm-port-tagline').value.trim(),
      Promo_Price: Number(document.getElementById('adm-port-price').value || 0),
      Price: Number(document.getElementById('adm-port-price').value || 0),
      Demo_URL: document.getElementById('adm-port-demo').value.trim(),
      Video_URL: document.getElementById('adm-port-video').value.trim()
    }
  });
  showToast(res.message);
  hydrateFromCacheAndFetch();
  loadAdminData();
}

async function adminDeletePortfolioItem(id) {
  if (!confirm('Hapus item ini?')) return;
  const res = await apiPost({ action: 'adminDeletePortfolio', session_token: APP_STATE.session.token, id });
  showToast(res.message);
  hydrateFromCacheAndFetch();
  loadAdminData();
}

async function adminToggleAffiliate(affiliateId, status) {
  const res = await apiPost({ action: 'adminManageAffiliate', session_token: APP_STATE.session.token, affiliateId, status });
  showToast(res.message);
  loadAdminData();
}

async function adminApprovePayout(payoutId, status) {
  let proofBase64 = '';
  const fileEl = document.getElementById('proof-' + payoutId);
  if (fileEl && fileEl.files && fileEl.files[0]) {
    proofBase64 = await readFileAsBase64(fileEl.files[0]);
  }
  const res = await apiPost({ action: 'adminProcessPayout', session_token: APP_STATE.session.token, payoutId, status, proofBase64 });
  showToast(res.message, res.success ? 'info' : 'error');
  loadAdminData();
}

async function adminSaveStudioSettings(e) {
  e.preventDefault();
  const res = await apiPost({
    action: 'adminSaveSettings',
    session_token: APP_STATE.session.token,
    settings: {
      studio_status: document.getElementById('set-studio-status').value,
      hero_video_url: document.getElementById('set-hero-video').value.trim()
    }
  });
  showToast(res.message);
  hydrateFromCacheAndFetch();
}

async function adminUpdateModulePrice(moduleId) {
  const target = APP_STATE.adminData.pricing.find((p) => p.Module_ID === moduleId);
  if (!target) return;
  const newPrice = Number(document.getElementById('price-' + moduleId).value || 0);
  const res = await apiPost({
    action: 'adminSavePricing',
    session_token: APP_STATE.session.token,
    module: Object.assign({}, target, { Price: newPrice })
  });
  showToast(res.message);
  hydrateFromCacheAndFetch();
}

// ============================================================================
// 13. KONFIGURASI BACKEND GAS DARI BROWSER (UNTUK PENGUJIAN CEPAT)
// ============================================================================

function openConfigModal() {
  document.getElementById('gas-url-input').value = isLiveBackendConfigured() ? getGasApiUrl() : '';
  document.getElementById('config-modal').classList.remove('hidden');
}

function saveGasUrlOverride() {
  const val = document.getElementById('gas-url-input').value.trim();
  if (!val.startsWith('https://script.google.com/')) {
    showToast('Masukkan URL Google Apps Script yang valid (https://script.google.com/...).', 'error');
    return;
  }
  localStorage.setItem('rash_gas_url_override', val);
  location.reload();
}

function resetGasUrlOverride() {
  localStorage.removeItem('rash_gas_url_override');
  location.reload();
}

// ============================================================================
// 14. ASISTEN AI PUBLIK & ADMIN (GEMINI + GROQ VIA GAS-PRO-API)
// ============================================================================

const AI_STATE = {
  publicHistory: [],
  adminHistory: []
};

function togglePublicAiWidget() {
  const widget = document.getElementById('ai-chat-widget');
  if (!widget) return;
  widget.classList.toggle('hidden');
  if (!widget.classList.contains('hidden')) {
    const inp = document.getElementById('public-ai-input');
    if (inp) inp.focus();
  }
}

function appendAiBubble_(containerId, role, text, providerLabel) {
  const box = document.getElementById(containerId);
  if (!box) return;
  const isUser = role === 'user';
  const div = document.createElement('div');
  div.className = isUser
    ? 'ml-8 rounded-2xl p-3 bg-[#C5A059] text-[#092627] font-medium whitespace-pre-line'
    : 'mr-4 rash-card-alt rounded-2xl p-3 leading-relaxed whitespace-pre-line';
  div.textContent = text;
  if (!isUser && providerLabel) {
    const badge = document.createElement('div');
    badge.className = 'text-[10px] opacity-60 mt-1 font-bold';
    badge.textContent = 'Dijawab oleh ' + providerLabel;
    div.appendChild(badge);
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function getLocalFallbackAiReply_(q) {
  const low = q.toLowerCase();
  if (low.includes('harga') || low.includes('biaya') || low.includes('paket')) {
    return 'Harga promo RASH Studio (sekali bayar, tanpa biaya bulanan):\n• E-Kasir POS: Rp249.000 (normal Rp399rb)\n• Resto Pro: Rp249.000 (normal Rp399rb)\n• iLaundry POS: Rp249.000 (normal Rp399rb)\n• Paket Landing Page: Rp99.000 (normal Rp199rb)\n\nUntuk order langsung silakan klik lynk.id/rashstudio atau chat WA 085174273313.';
  }
  if (low.includes('pesan') || low.includes('order') || low.includes('beli')) {
    return 'Cara pesan sangat mudah:\n1. Pilih aplikasi di Katalog atau klik lynk.id/rashstudio.\n2. Atau isi form konsultasi di web ini / chat WhatsApp 085174273313.\n3. Aplikasi langsung disiapkan dan diserahterimakan ke Google Drive Anda.';
  }
  return 'Terima kasih telah menghubungi RASH Studio! Untuk informasi detail & konsultasi kebutuhan usaha Anda, silakan klik tombol WA 085174273313 atau kunjungi etalase lynk.id/rashstudio.';
}

async function sendPublicAiMessage(event, presetText) {
  if (event) event.preventDefault();
  const input = document.getElementById('public-ai-input');
  const btn = document.getElementById('public-ai-send-btn');
  const text = (presetText || (input ? input.value : '')).trim();
  if (!text) return;
  if (input && !presetText) input.value = '';

  appendAiBubble_('public-ai-messages', 'user', text);
  if (btn) btn.disabled = true;

  try {
    if (!isLiveBackendConfigured()) {
      const reply = getLocalFallbackAiReply_(text);
      appendAiBubble_('public-ai-messages', 'model', reply, 'Mode Info Cepat');
      return;
    }
    const res = await apiPost({
      action: 'askAiAssistant',
      message: text,
      history: AI_STATE.publicHistory
    });
    if (res && res.success && res.reply) {
      AI_STATE.publicHistory.push({ role: 'user', text: text });
      AI_STATE.publicHistory.push({ role: 'model', text: res.reply });
      appendAiBubble_('public-ai-messages', 'model', res.reply, res.provider || 'AI');
    } else {
      const fallback = (res && res.code === 'AI_NOT_CONFIGURED')
        ? getLocalFallbackAiReply_(text)
        : ((res && res.message) || getLocalFallbackAiReply_(text));
      appendAiBubble_('public-ai-messages', 'model', fallback);
    }
  } catch (err) {
    appendAiBubble_('public-ai-messages', 'model', getLocalFallbackAiReply_(text));
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function sendAdminAiMessage(event, presetText) {
  if (event) event.preventDefault();
  const input = document.getElementById('admin-ai-input');
  const btn = document.getElementById('admin-ai-send-btn');
  const providerEl = document.getElementById('admin-ai-provider');
  const text = (presetText || (input ? input.value : '')).trim();
  if (!text) return;
  if (input && !presetText) input.value = '';

  appendAiBubble_('admin-ai-messages', 'user', text);
  if (btn) btn.disabled = true;

  try {
    const res = await apiPost({
      action: 'adminAskAi',
      session_token: APP_STATE.session.token,
      provider: providerEl ? providerEl.value : 'auto',
      message: text,
      history: AI_STATE.adminHistory
    });
    if (res && res.success && res.reply) {
      AI_STATE.adminHistory.push({ role: 'user', text: text });
      AI_STATE.adminHistory.push({ role: 'model', text: res.reply });
      appendAiBubble_('admin-ai-messages', 'model', res.reply, res.provider || 'AI');
    } else {
      appendAiBubble_('admin-ai-messages', 'model', (res && res.message) || 'Gagal menghubungi Asisten AI. Pastikan API Key sudah disimpan.');
    }
  } catch (err) {
    appendAiBubble_('admin-ai-messages', 'model', 'Terjadi kendala koneksi: ' + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function saveAdminAiKeys(event) {
  event.preventDefault();
  const geminiKey = (document.getElementById('admin-gemini-key')?.value || '').trim();
  const groqKey = (document.getElementById('admin-groq-key')?.value || '').trim();
  if (!geminiKey && !groqKey) {
    showToast('Isi minimal satu API Key (Gemini atau Groq).', 'error');
    return;
  }
  const res = await apiPost({
    action: 'adminSaveAiKeys',
    session_token: APP_STATE.session.token,
    geminiKey,
    groqKey
  });
  showToast(res.message || 'Tersimpan', res.success ? 'info' : 'error');
  if (res.success) {
    if (document.getElementById('admin-gemini-key')) document.getElementById('admin-gemini-key').value = '';
    if (document.getElementById('admin-groq-key')) document.getElementById('admin-groq-key').value = '';
  }
}
