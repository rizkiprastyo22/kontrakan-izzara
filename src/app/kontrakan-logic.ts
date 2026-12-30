// @ts-nocheck
import { IZZARA_CONTENT } from './data/content';
import { hydrateIcons, iconSvg } from './data/icons';

// Logika interaksi prototipe Kontrakan Izzara diporting apa adanya agar
// paritas perilaku terjaga. State aktif navigasi hanya dari posisi scroll.
export function initKontrakan(): void {
const { VALUE_COMPARE, LIFESTYLES, ROOMS, HONEST_FACTS, ADDONS, CONTACTS, NEARBY_ACCESS, FAQS, LISTING_SUMMARY } = IZZARA_CONTENT;

let activeLifestyle = 'wfh';
let activeRoomIdx = 0;
let selectedYears = 1;
let selectedContactId = 'vany';
let lbIdx = 0;
let touchStartX = 0;
let preloaderDismissed = false;
const calcState = { total: 32880000 };
const selectedAddOns = new Set();
const openFaqs = new Set(['faq-1']);
const byId = (id) => document.getElementById(id);
const formatIdr = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Animasi native Web Animations API, tanpa CDN. clearProps setara fill none.
function animateNative(targets, keyframes, options = {}) {
  if (reducedMotion() || !Element.prototype.animate) return [];
  const els = typeof targets === 'string' ? [...document.querySelectorAll(targets)] : Array.isArray(targets) ? targets : [targets];
  return els.filter(Boolean).map((el, i) => el.animate(keyframes, {
    duration: options.duration || 550,
    delay: (options.delay || 0) + i * (options.stagger || 0),
    easing: options.easing || 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'none'
  }));
}

function copyText(text, msg) {
  const toast = byId('copyToast');
  const show = () => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2300);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); show(); }
    catch { toast.textContent = 'Gagal menyalin, salin manual ya'; toast.classList.add('is-visible'); setTimeout(() => toast.classList.remove('is-visible'), 2300); }
    ta.remove();
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(show).catch(fallback);
  else fallback();
}
const copyListingInfo = () => copyText(LISTING_SUMMARY, 'Info rumah disalin ke clipboard');
const copyPhone = (phone, name) => copyText(phone.replace(/-/g, ''), `Nomor ${name} (${phone}) disalin`);

function renderCompare() {
  const { headers, rows, summary } = VALUE_COMPARE;
  byId('compareGrid').className = 'compare-table-wrap';
  byId('compareGrid').innerHTML = `
    <table class="compare-table" aria-label="Perbandingan biaya awal rumah kosong dengan Unit Cluster Izzara">
      <thead>
        <tr>
          <th class="col-item">${headers.item}</th>
          <th class="col-empty">${headers.empty}</th>
          <th class="col-izzara">${headers.izzara}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((r) => `
          <tr>
            <td class="compare-cell-item">
              <div class="compare-item-title">${r.item}</div>
              <div class="compare-item-detail">${r.detail}</div>
            </td>
            <td class="compare-cell-empty">
              <span class="compare-mobile-lbl">${headers.empty}</span>
              <div class="compare-val-empty">${r.empty}</div>
              <div class="compare-sub">${r.emptySub}</div>
            </td>
            <td class="compare-cell-izzara">
              <span class="compare-mobile-lbl">${headers.izzara}</span>
              <div class="compare-val-izzara">${r.izzara}</div>
              <div class="compare-sub">${r.izzaraSub}</div>
            </td>
          </tr>
        `).join('')}
        <tr class="is-summary">
          <td class="compare-cell-item">
            <div class="compare-item-title">${summary.item}</div>
          </td>
          <td class="compare-cell-empty">
            <span class="compare-mobile-lbl">${headers.empty}</span>
            <div class="compare-val-empty">${summary.empty}</div>
          </td>
          <td class="compare-cell-izzara">
            <span class="compare-mobile-lbl">${headers.izzara}</span>
            <div class="compare-val-izzara">${summary.izzara}</div>
          </td>
        </tr>
      </tbody>
    </table>
  `;
}

function setLifestyle(id) {
  activeLifestyle = id;
  renderLifestyle();
  animateNative('#lifestyleBox > *', [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 350, stagger: 60 });
}

function renderLifestyle() {
  byId('lifestyleTabs').innerHTML = LIFESTYLES.map((l) =>
    `<button type="button" class="lifestyle-tab ${activeLifestyle === l.id ? 'is-active' : ''}" aria-pressed="${activeLifestyle === l.id}" data-action="lifestyle" data-id="${l.id}">${l.label}</button>`
  ).join('');

  const cur = LIFESTYLES.find((l) => l.id === activeLifestyle) || LIFESTYLES[0];
  byId('lifestyleBox').innerHTML = `
    <div>
      <h3 class="lifestyle-headline">${cur.headline}</h3>
    </div>
    <div>
      <ul class="lifestyle-points">
        ${cur.points.map((p) => `<li><span class="li-icon">${iconSvg('check', 16)}</span><span>${p}</span></li>`).join('')}
      </ul>
    </div>
  `;
}

function setActiveRoom(idx, animate = true) {
  if (idx === activeRoomIdx && animate) return;
  activeRoomIdx = idx;
  document.querySelectorAll('.room-step').forEach((el, i) => el.classList.toggle('is-active', i === idx));
  document.querySelectorAll('.day-pill').forEach((el, i) => {
    el.classList.toggle('is-active', i === idx);
    el.setAttribute('aria-selected', String(i === idx));
  });
  const r = ROOMS[idx];
  const frame = byId('tourFrame');
  const img = byId('tourImg');
  if (frame) frame.classList.toggle('is-landscape', Boolean(r.isLandscape));
  if (img) img.className = r.focal || '';
  byId('tourCounter').textContent = `Pukul ${r.time} WIB, ${r.phase}`;
  byId('tourCaption').textContent = r.title;
  if (!img) return;
  img.src = r.src;
  img.alt = r.title;
  if (animate) {
    img.getAnimations?.().forEach((a) => a.cancel());
    animateNative(img, [
      { clipPath: 'inset(7% 0% 7% 0% round 6px)', transform: 'scale(1.06)' },
      { clipPath: 'inset(0% 0% 0% 0% round 6px)', transform: 'scale(1)' }
    ], { duration: 650 });
  }
}

function jumpToRoom(idx) {
  setActiveRoom(idx, true);
  const step = document.querySelector(`.room-step[data-room="${idx}"]`);
  if (step) step.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderDayTour() {
  byId('dayPills').innerHTML = ROOMS.map((r, i) => `
    <button type="button" role="tab" aria-selected="${i === 0}" class="day-pill ${i === 0 ? 'is-active' : ''}" data-action="day-pill" data-index="${i}">
      <span class="day-pill-time tabular">${r.time}</span>
      <span>${r.phase}</span>
    </button>
  `).join('');

  byId('roomTourList').innerHTML = ROOMS.map((r, i) => `
    <div class="room-step ${i === 0 ? 'is-active' : ''}" data-room="${i}" role="button" tabindex="0" aria-label="Lihat ${r.phase}" data-action="room-step" data-index="${i}">
      <div class="room-step-meta">
        <span class="room-step-time">${r.time}</span>
        <span class="room-step-phase">${r.phase}</span>
        <span class="room-step-tag">${r.tag}</span>
      </div>
      <h3 class="room-step-title">${r.title}</h3>
      <p class="room-step-desc">${r.desc}</p>
      <img class="room-inline-img ${r.focal || ''} ${r.isLandscape ? 'is-landscape' : ''}" src="${r.src}" alt="${r.title}" loading="lazy" width="${r.isLandscape ? 1280 : 900}" height="${r.isLandscape ? 960 : 1600}" data-action="room-img" data-index="${i}" />
    </div>
  `).join('');
}

function renderHonestFacts() {
  byId('honestGrid').innerHTML = HONEST_FACTS.map((f) => `
    <div class="honest-cell"><strong>${f.label}</strong><p>${f.desc}</p></div>
  `).join('');
}

const addOnCost = (a, yrs) => a.cycle === 'ONE_TIME' ? a.price : a.cycle === 'BI_MONTHLY' ? a.price * yrs * 6 : a.price * yrs * 12;

function renderCalculator(animateTotal = false) {
  byId('yearTabs').innerHTML = [1, 2, 3].map((y) =>
    `<button type="button" class="year-btn ${selectedYears === y ? 'is-active' : ''}" aria-pressed="${selectedYears === y}" data-action="year" data-years="${y}">${y} Tahun</button>`
  ).join('');

  const rent = 30000000 * selectedYears;
  const iplTotal = 240000 * 12 * selectedYears;
  const addOnsTotal = ADDONS.filter((a) => selectedAddOns.has(a.id)).reduce((s, a) => s + addOnCost(a, selectedYears), 0);
  const grandTotal = rent + iplTotal + addOnsTotal;

  byId('rentLabel').textContent = `Harga Sewa (${selectedYears} Tahun)`;
  byId('rentVal').textContent = formatIdr(rent);
  byId('iplLabel').textContent = `IPL Cluster (${selectedYears} Tahun, Rp 240 rb/bln)`;
  byId('iplVal').textContent = formatIdr(iplTotal);

  const totalEl = byId('grandTotalVal');
  if (animateTotal && !reducedMotion()) {
    cancelAnimationFrame(calcState.raf || 0);
    const from = calcState.total, start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 450);
      const eased = 1 - Math.pow(1 - t, 3);
      calcState.total = from + (grandTotal - from) * eased;
      totalEl.textContent = formatIdr(calcState.total);
      if (t < 1) calcState.raf = requestAnimationFrame(tick);
    };
    calcState.raf = requestAnimationFrame(tick);
  } else {
    calcState.total = grandTotal;
    totalEl.textContent = formatIdr(grandTotal);
  }

  byId('monthlyAvgVal').textContent = `Rata-rata per bulan (sudah termasuk IPL Rp 240 rb): ${formatIdr(Math.round(grandTotal / (selectedYears * 12)))} / bln`;

  const subRow = byId('addonSubRow');
  subRow.style.display = selectedAddOns.size > 0 ? 'flex' : 'none';
  if (selectedAddOns.size > 0) byId('addonSubVal').textContent = formatIdr(addOnsTotal);

  byId('addonList').innerHTML = ADDONS.map((a) => {
    const checked = selectedAddOns.has(a.id);
    return `
      <label class="addon-item ${checked ? 'is-checked' : ''}">
        <input type="checkbox" ${checked ? 'checked' : ''} data-action="addon" data-id="${a.id}" />
        <div style="flex:1;min-width:0;">
          <div class="addon-head"><span>${a.name}</span><span class="addon-price">${a.priceFormatted} ${a.cycleLabel}</span></div>
          <div class="addon-desc">${a.desc}</div>
        </div>
      </label>`;
  }).join('');

  byId('calcContacts').innerHTML = CONTACTS.map((c) => `
    <button type="button" class="contact-pill ${selectedContactId === c.id ? 'is-active' : ''}" aria-pressed="${selectedContactId === c.id}" data-action="contact" data-id="${c.id}">
      <div style="font-size:14px;font-weight:700;">${c.name}</div>
      <div style="font-size:11.5px;color:var(--ink-muted);">${c.displayPhone}</div>
    </button>`).join('');

  const active = CONTACTS.find((c) => c.id === selectedContactId) || CONTACTS[0];
  const names = ADDONS.filter((a) => selectedAddOns.has(a.id)).map((a) => a.name).join(', ');
  const msg = `Halo ${active.name}, saya tertarik sewa Cluster Izzara Serpong untuk ${selectedYears} tahun (total sewa + IPL + add-on ${formatIdr(grandTotal)}). Boleh jadwalkan survei ke lokasi?${names ? ` Add-on diminati: ${names}.` : ''}`;
  byId('waPreview').textContent = `"${msg}"`;
  byId('calcWaBtn').href = `https://wa.me/${active.waNumber}?text=${encodeURIComponent(msg)}`;
}

function toggleAddOn(id) {
  selectedAddOns.has(id) ? selectedAddOns.delete(id) : selectedAddOns.add(id);
  renderCalculator(true);
}

function renderLocationFaqContacts() {
  byId('accessList').innerHTML = NEARBY_ACCESS.map((a) => `
    <div class="access-row">
      <div>
        <div style="font-size:14px;font-weight:700;">${a.place}</div>
        <div style="font-size:12px;color:var(--ink-faint);">${a.note}</div>
      </div>
      <span class="access-time">${a.time}</span>
    </div>`).join('');

  byId('faqList').innerHTML = FAQS.map((f) => {
    const open = openFaqs.has(f.id);
    return `
      <div class="faq-item">
        <button type="button" class="faq-btn" aria-expanded="${open}" data-faq="${f.id}" data-action="faq" aria-controls="${f.id}-answer">
          <span>${f.q}</span>
          <span style="transform:rotate(${open ? 180 : 0}deg);transition:transform 0.25s;">${iconSvg('chevron-down', 18)}</span>
        </button>
        <div class="faq-ans" id="${f.id}-answer" ${open ? '' : 'hidden'}>${f.a}</div>
      </div>`;
  }).join('');

  const waHref = (c, msg) => `https://wa.me/${c.waNumber}?text=${encodeURIComponent(msg)}`;
  byId('contactsGrid').innerHTML = CONTACTS.map((c) => `
    <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px;">
      <div>
        <span class="label-sm" style="color:var(--primary);">${c.role}</span>
        <h3 style="font-size:24px;font-weight:800;margin-top:6px;">${c.name}</h3>
        <div style="display:flex;align-items:center;gap:10px;margin-top:6px;">
          <span style="font-size:16px;font-weight:700;color:var(--ink-muted);" class="tabular">${c.displayPhone}</span>
          <button type="button" class="btn-ghost" style="min-height:44px;padding:4px 14px;font-size:12px;" data-action="copy-phone" data-phone="${c.displayPhone}" data-name="${c.name}">Salin</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <a href="${waHref(c, `Halo ${c.name}, saya berminat sewa rumah Cluster Izzara Serpong (Rp 30 Jt/tahun Net). Apakah masih tersedia untuk survei?`)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${iconSvg('whatsapp', 17)} Chat WhatsApp ${c.name}</a>
        <a href="tel:${c.rawPhone}" class="btn-ghost">${iconSvg('phone', 15)} Telepon Langsung</a>
      </div>
    </div>`).join('');

  byId('mobileWaVany').href = waHref(CONTACTS[0], 'Halo Vany, saya ingin tanya/survei rumah Cluster Izzara Serpong (Rp 30 Jt/thn Net).');
  byId('mobileWaDimas').href = waHref(CONTACTS[1], 'Halo Dimas, saya ingin tanya/survei rumah Cluster Izzara Serpong (Rp 30 Jt/thn Net).');
  byId('heroWaBtn').href = waHref(CONTACTS[0], 'Halo Vany, saya tertarik melihat rumah Cluster Izzara Serpong yang sudah full kitchen set. Boleh info jadwal survei?');
}

function openLightbox(idx) {
  lbIdx = idx;
  renderLightbox();
  byId('lightbox').classList.add('is-open'); byId('lightbox').setAttribute('aria-hidden','false'); document.querySelector('.lb-close')?.focus();
  document.body.style.overflow = 'hidden';
  animateNative(byId('lbImg'), [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 280 });
}
function closeLightbox() { byId('lightbox').classList.remove('is-open'); byId('lightbox').setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
function nextLightbox() { openLightbox((lbIdx + 1) % ROOMS.length); }
function prevLightbox() { openLightbox((lbIdx - 1 + ROOMS.length) % ROOMS.length); }

function renderLightbox() {
  const r = ROOMS[lbIdx];
  byId('lbImg').src = r.src;
  byId('lbImg').alt = r.title;
  byId('lbTitle').textContent = `Pukul ${r.time} WIB: ${r.title}`;
  byId('lbDesc').textContent = r.desc;
  byId('lbCount').textContent = `${lbIdx + 1} / ${ROOMS.length}`;
  byId('lbThumbs').innerHTML = ROOMS.map((item, i) => `
    <button type="button" class="lightbox-thumb ${i === lbIdx ? 'is-active' : ''}" aria-label="Foto ${i + 1}, ${item.phase}" aria-current="${i === lbIdx}" data-action="thumb" data-index="${i}">
      <img src="${item.src}" alt="${item.title}" />
    </button>`).join('');
}

function toggleMobileNav(force) {
  const nav = byId('mobileNav');
  const btn = byId('menuBtn');
  const iconWrap = byId('menuBtnIcon');
  const open = force !== undefined ? force : !nav.classList.contains('is-open');
  nav.classList.toggle('is-open', open);
  if (btn) btn.setAttribute('aria-expanded', String(open));
  if (iconWrap) iconWrap.innerHTML = iconSvg(open ? 'x' : 'menu', 18);
}

// Center-Stage Architectural Splash Screen -> Hero Handoff
// Ketentuan Fano: splash SVG arsitektural 0,88 detik, mantra 3 kata,
// tombol Lewati, indikator progres, Native Crisp Scroll tanpa Lenis,
// reveal sekali jalan setara ScrollTrigger once + clearProps.
let heroPlayed = false;
function playHero() {
  if (heroPlayed) return;
  heroPlayed = true;
  animateNative('.hero-line', [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }], { duration: 850 });
  animateNative('.hero-eyebrow, .hero-desc, .hero-highlights, .hero-actions',
    [{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
    { duration: 650, delay: 180, stagger: 60 });
  animateNative('#heroStage', [
    { clipPath: 'inset(7% 5% 7% 5% round 8px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 8px)' }
  ], { duration: 880, delay: 50 });
  animateNative('#heroImg', [{ transform: 'scale(1.09)' }, { transform: 'scale(1)' }], { duration: 950, delay: 50 });
}

function dismissPreloader(instant = false) {
  if (preloaderDismissed) return;
  preloaderDismissed = true;
  const preloader = byId('preloader');
  if (!preloader) { playHero(); return; }
  const finish = () => {
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-busy', 'false');
    document.body.style.overflow = '';
  };
  if (instant || reducedMotion() || !preloader.animate) {
    finish();
    playHero();
    return;
  }
  animateNative('.preloader-stage, .preloader-bottom, .preloader-top',
    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-12px)' }],
    { duration: 240, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' });
  setTimeout(playHero, 160);
  const exit = preloader.animate([
    { clipPath: 'inset(0% 0% 0% 0%)' },
    { clipPath: 'inset(0% 0% 100% 0%)' }
  ], { duration: 520, delay: 180, easing: 'cubic-bezier(0.83, 0, 0.17, 1)', fill: 'forwards' });
  exit.onfinish = finish;
  setTimeout(finish, 900);
}

function initAnimations() {
  const preloader = byId('preloader');
  // Scroll progress native, scroll bawaan browser tanpa Lenis
  const progress = byId('scrollProgress');
  const syncProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
  };
  window.addEventListener('scroll', syncProgress, { passive: true });
  window.addEventListener('resize', syncProgress, { passive: true });
  syncProgress();

  // Reveal fade in sekali jalan untuk SEMUA section utama, setara
  // ScrollTrigger once true + clearProps. Bug 2026-12-30: daftar lama
  // hanya lima kelompok elemen sehingga kepala section dan section
  // suasana, gaya hidup, lokasi, kalkulator, dan FAQ tidak pernah
  // diobserve, dan tanpa state awal tersembunyi animasi WAAPI baru
  // jalan setelah elemen sudah terlihat. Sekarang state awal hanya
  // dipasang JS lewat class reveal, jadi bila JS atau
  // IntersectionObserver gagal konten tetap tampil apa adanya.
  const revealTargets = [
    ...document.querySelectorAll([
      'main section .section-head',
      '#compareGrid, .compare-bridge',
      '#dayPills, .room-step, .room-tour-visual',
      '#lifestyleTabs, #lifestyleBox',
      '.loc-grid',
      '#priceRevealCard, .honest-cell, .calc-grid',
      '.faq-item',
      '#contactsGrid > .panel',
      '.site-footer .footer-grid',
    ].join(', '))
  ];
  const showRevealed = (el) => {
    el.classList.add('is-revealed');
    el.dataset.revealed = 'true';
  };
  if (!reducedMotion() && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Elemen yang sudah terlewati di atas viewport saat halaman
        // dimuat ulang di posisi scroll tengah langsung ditampilkan,
        // tidak boleh tertinggal tersembunyi.
        const passed = entry.boundingClientRect && entry.boundingClientRect.bottom <= 0;
        if (!entry.isIntersecting && !passed) return;
        io.unobserve(entry.target);
        showRevealed(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach(showRevealed);
  }

  // Desktop sticky room tour scroll sync, deterministik
  let roomRaf = 0;
  const syncRoomOnScroll = () => {
    roomRaf = 0;
    if (window.innerWidth < 900) return;
    const steps = document.querySelectorAll('.room-step');
    if (!steps.length) return;
    const targetY = window.innerHeight * 0.42;
    let bestIdx = 0, bestDist = Infinity;
    steps.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.top + rect.height / 2 - targetY);
      if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
    });
    setActiveRoom(bestIdx, true);
  };
  window.addEventListener('scroll', () => { if (!roomRaf) roomRaf = requestAnimationFrame(syncRoomOnScroll); }, { passive: true });
  window.addEventListener('resize', () => { if (!roomRaf) roomRaf = requestAnimationFrame(syncRoomOnScroll); }, { passive: true });

  if (reducedMotion() || !preloader) {
    preloader?.classList.add('is-done');
    heroPlayed = true;
    return;
  }

  // Loading screen animasi Fano: garis SVG, mantra, progres 0,88 detik.
  // Garis, brand, dan fill digerakkan CSS; angka disinkronkan di sini.
  document.body.style.overflow = 'hidden';
  const numEl = byId('preloaderNum');
  const start = performance.now();
  const tick = (now) => {
    if (preloaderDismissed) return;
    const t = Math.min(1, (now - start) / 880);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    if (numEl) numEl.textContent = String(Math.round(eased * 100)).padStart(2, '0');
    if (t < 1) requestAnimationFrame(tick);
    else dismissPreloader(false);
  };
  requestAnimationFrame(tick);
  // Pengaman mutlak, splash tidak pernah menutup halaman selamanya
  setTimeout(() => dismissPreloader(true), 2400);
}

function initInteractions() {
  window.addEventListener('keydown', (e) => {
    if (!byId('lightbox').classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') nextLightbox();
    else if (e.key === 'ArrowLeft') prevLightbox();
  });
  const lb = byId('lightbox');
  lb.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) dx < 0 ? nextLightbox() : prevLightbox();
  }, { passive: true });
  document.addEventListener('click', (e) => {
    const nav = byId('mobileNav'), btn = byId('menuBtn');
    if (nav?.classList.contains('is-open') && !nav.contains(e.target) && !btn.contains(e.target)) toggleMobileNav(false);
  });

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const idx = Number(el.dataset.index);
    if (action === 'faq') {
      const id = el.dataset.faq;
      openFaqs.has(id) ? openFaqs.delete(id) : openFaqs.add(id);
      renderLocationFaqContacts();
      document.querySelector(`[data-faq="${id}"]`)?.focus();
    } else if (action === 'skip-preloader') dismissPreloader(true);
    else if (action === 'menu') toggleMobileNav();
    else if (action === 'mobile-nav-close') toggleMobileNav(false);
    else if (action === 'hero-lightbox') openLightbox(1);
    else if (action === 'tour-lightbox') openLightbox(activeRoomIdx);
    else if (action === 'scroll-top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (action === 'lightbox-backdrop' && e.target === el) closeLightbox();
    else if (action === 'lightbox-close') closeLightbox();
    else if (action === 'lightbox-prev') prevLightbox();
    else if (action === 'lightbox-next') nextLightbox();
    else if (action === 'lifestyle') setLifestyle(el.dataset.id);
    else if (action === 'day-pill') jumpToRoom(idx);
    else if (action === 'room-img') { e.stopPropagation(); openLightbox(idx); }
    else if (action === 'room-step') setActiveRoom(idx, true);
    else if (action === 'year') { selectedYears = Number(el.dataset.years); renderCalculator(true); }
    else if (action === 'contact') { selectedContactId = el.dataset.id; renderCalculator(false); }
    else if (action === 'copy-phone') copyPhone(el.dataset.phone, el.dataset.name);
    else if (action === 'thumb') openLightbox(idx);
  });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-action="addon"]');
    if (el) toggleAddOn(el.dataset.id);
  });
  document.addEventListener('keydown', (e) => {
    const step = e.target.closest?.('[data-action="room-step"]');
    if (step && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setActiveRoom(Number(step.dataset.index), true);
    }
  });
}

window.addEventListener('scroll', () => {
  const topBtn = byId('scrollTopBtn');
  if (topBtn) topBtn.classList.toggle('is-visible', window.scrollY > 360);
}, { passive: true });
document.querySelectorAll('.hero-img-wrap, .tour-frame').forEach((el) => {
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
});
hydrateIcons();
renderCompare();
renderDayTour();
renderLifestyle();
renderHonestFacts();
renderCalculator(false);
renderLocationFaqContacts();
initInteractions();
initAnimations();

document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => a.blur());
});

// Scrollspy navigasi: posisi scroll satu-satunya penentu tautan aktif
(function initNavScrollspy() {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav a[href^="#"]')];
  const ids = [...new Set(links.map((a) => a.getAttribute('href').slice(1)))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!links.length || !sections.length) return;
  let raf = 0;
  const sync = () => {
    raf = 0;
    const probe = window.scrollY + Math.min(window.innerHeight * 0.35, 320);
    let current = sections[0].id;
    for (const section of sections) {
      if (section.offsetTop <= probe) current = section.id;
    }
    links.forEach((a) => {
      const active = a.getAttribute('href') === `#${current}`;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(sync); };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  sync();
})();

}
