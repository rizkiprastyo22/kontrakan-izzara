const { VALUE_COMPARE, LIFESTYLES, ROOMS, HONEST_FACTS, ADDONS, CONTACTS, NEARBY_ACCESS, FAQS, LISTING_SUMMARY } = window.IZZARA_CONTENT;

let activeLifestyle = 'wfh';
let activeRoomIdx = 0;
let selectedYears = 1;
let selectedContactId = 'vany';
let lbIdx = 0;
let touchStartX = 0;
let preloaderDismissed = false;
let heroTl = null;
const calcState = { total: 32880000 };
const selectedAddOns = new Set();
const openFaqs = new Set();
const byId = (id) => document.getElementById(id);
const formatIdr = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

function copyText(text, msg) {
  const toast = byId('copyToast');
  const show = () => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2300);
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(show).catch(() => {});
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
  if (window.gsap) {
    gsap.fromTo('#lifestyleBox > *', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out', clearProps: 'opacity,transform' });
  }
}

function renderLifestyle() {
  byId('lifestyleTabs').innerHTML = LIFESTYLES.map((l) =>
    `<button type="button" class="lifestyle-tab ${activeLifestyle === l.id ? 'is-active' : ''}" onclick="setLifestyle('${l.id}')">${l.label}</button>`
  ).join('');

  const cur = LIFESTYLES.find((l) => l.id === activeLifestyle) || LIFESTYLES[0];
  byId('lifestyleBox').innerHTML = `
    <div>
      <span class="label-sm" style="color:var(--primary);margin-bottom:6px;">${cur.label}</span>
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
  byId('tourCounter').textContent = `Pukul ${r.time} WIB, ${r.phase}`;
  byId('tourCaption').textContent = r.title;
  if (!img) return;
  img.src = r.src;
  img.alt = r.title;
  if (animate && window.gsap) {
    gsap.killTweensOf(img);
    gsap.fromTo(img,
      { clipPath: 'inset(7% 0% 7% 0% round 6px)', scale: 1.06 },
      { clipPath: 'inset(0% 0% 0% 0% round 6px)', scale: 1, duration: 0.65, ease: 'power3.out', clearProps: 'clipPath,transform' }
    );
  }
}

function jumpToRoom(idx) {
  setActiveRoom(idx, true);
  const step = document.querySelector(`.room-step[data-room="${idx}"]`);
  if (step) step.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderDayTour() {
  byId('dayPills').innerHTML = ROOMS.map((r, i) => `
    <button type="button" role="tab" aria-selected="${i === 0}" class="day-pill ${i === 0 ? 'is-active' : ''}" onclick="jumpToRoom(${i})">
      <span class="day-pill-time tabular">${r.time}</span>
      <span>${r.phase}</span>
    </button>
  `).join('');

  byId('roomTourList').innerHTML = ROOMS.map((r, i) => `
    <div class="room-step ${i === 0 ? 'is-active' : ''}" data-room="${i}" onclick="setActiveRoom(${i}, true)">
      <div class="room-step-meta">
        <span class="room-step-time">${r.time}</span>
        <span class="room-step-phase">${r.phase}</span>
      </div>
      <h3 class="room-step-title">${r.title}</h3>
      <p class="room-step-desc">${r.desc}</p>
      <img class="room-inline-img ${r.isLandscape ? 'is-landscape' : ''}" src="${r.src}" alt="${r.title}" loading="${i < 2 ? 'eager' : 'lazy'}" onclick="event.stopPropagation();openLightbox(${i})" />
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
    `<button type="button" class="year-btn ${selectedYears === y ? 'is-active' : ''}" onclick="selectedYears=${y};renderCalculator(true)">${y} Tahun</button>`
  ).join('');

  const rent = 30000000 * selectedYears;
  const iplTotal = 240000 * 12 * selectedYears;
  const addOnsTotal = ADDONS.filter((a) => selectedAddOns.has(a.id)).reduce((s, a) => s + addOnCost(a, selectedYears), 0);
  const grandTotal = rent + iplTotal + addOnsTotal;

  byId('rentLabel').textContent = `Harga Sewa (${selectedYears} Tahun)`;
  byId('rentVal').textContent = formatIdr(rent);
  byId('iplLabel').textContent = `IPL Cluster (${selectedYears} Tahun · Rp 240 rb/bln)`;
  byId('iplVal').textContent = formatIdr(iplTotal);

  const totalEl = byId('grandTotalVal');
  if (animateTotal && window.gsap) {
    gsap.killTweensOf(calcState);
    gsap.to(calcState, {
      total: grandTotal,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => { totalEl.textContent = formatIdr(calcState.total); }
    });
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
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleAddOn('${a.id}')" />
        <div style="flex:1;min-width:0;">
          <div class="addon-head"><span>${a.name}</span><span class="addon-price">${a.priceFormatted} ${a.cycleLabel}</span></div>
          <div class="addon-desc">${a.desc}</div>
        </div>
      </label>`;
  }).join('');

  byId('calcContacts').innerHTML = CONTACTS.map((c) => `
    <button type="button" class="contact-pill ${selectedContactId === c.id ? 'is-active' : ''}" onclick="selectedContactId='${c.id}';renderCalculator(false)">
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
        <button type="button" class="faq-btn" aria-expanded="${open}" onclick="openFaqs.has('${f.id}')?openFaqs.delete('${f.id}'):openFaqs.add('${f.id}');renderLocationFaqContacts()">
          <span>${f.q}</span>
          <span style="transform:rotate(${open ? 180 : 0}deg);transition:transform 0.25s;">${iconSvg('chevron-down', 18)}</span>
        </button>
        ${open ? `<div class="faq-ans">${f.a}</div>` : ''}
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
          <button type="button" class="btn-ghost" style="min-height:34px;padding:4px 12px;font-size:12px;" onclick="copyPhone('${c.displayPhone}','${c.name}')">Salin</button>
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
  byId('lightbox').classList.add('is-open');
  document.body.style.overflow = 'hidden';
  if (window.gsap) gsap.fromTo(byId('lbImg'), { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' });
}
function closeLightbox() { byId('lightbox').classList.remove('is-open'); document.body.style.overflow = ''; }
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
    <button type="button" class="lightbox-thumb ${i === lbIdx ? 'is-active' : ''}" onclick="openLightbox(${i})">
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

// Center-Stage Architectural Splash Screen -> Paused Hero Timeline Handoff
function dismissPreloader(instant = false) {
  if (preloaderDismissed) return;
  preloaderDismissed = true;
  const preloader = byId('preloader');
  if (!preloader) return;

  const finish = () => {
    preloader.classList.add('is-done');
    document.body.style.overflow = '';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };

  if (instant || !window.gsap) {
    finish();
    heroTl?.play();
    return;
  }

  gsap.timeline()
    .to('.preloader-stage, .preloader-bottom, .preloader-top', {
      opacity: 0,
      y: -12,
      duration: 0.24,
      ease: 'power2.in'
    })
    .add(() => { heroTl?.play(); }, '-=0.08')
    .to(preloader, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.52,
      ease: 'expo.inOut',
      onComplete: finish
    }, '-=0.06');
}

function initAnimations() {
  const preloader = byId('preloader');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !window.gsap || !window.ScrollTrigger) {
    preloader?.classList.add('is-done');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to('#scrollProgress', {
    width: '100%',
    ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true }
  });

  heroTl = gsap.timeline({ paused: true });
  heroTl
    .from('.hero-line', { yPercent: 105, duration: 0.85, stagger: 0.1, ease: 'power4.out', clearProps: 'transform' })
    .from('.hero-eyebrow, .hero-desc, .hero-highlights, .hero-actions', { y: 18, opacity: 0, duration: 0.65, stagger: 0.06, ease: 'power3.out', clearProps: 'opacity,transform' }, '-=0.55')
    .fromTo('#heroStage',
      { clipPath: 'inset(7% 5% 7% 5% round 8px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: 0.88, ease: 'power4.out', clearProps: 'clipPath' },
      0.05
    )
    .fromTo('#heroImg', { scale: 1.09 }, { scale: 1, duration: 0.95, ease: 'power3.out', clearProps: 'transform' }, 0.05);

  document.body.style.overflow = 'hidden';
  const counterProxy = { val: 0 };
  const numEl = byId('preloaderNum');
  const fillEl = byId('preloaderFill');
  gsap.timeline()
    .to('#splashRoof, #splashBody, #splashDoor', { strokeDashoffset: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out' }, 0)
    .from('.preloader-brand, .preloader-sub', { y: 12, opacity: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' }, 0.12)
    .to(counterProxy, {
      val: 100,
      duration: 0.88,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(counterProxy.val);
        if (numEl) numEl.textContent = String(v).padStart(2, '0');
      }
    }, 0)
    .to(fillEl, { scaleX: 1, duration: 0.88, ease: 'power2.inOut' }, 0)
    .add(() => dismissPreloader(false));

  gsap.from('#compareGrid', {
    y: 22, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: '#compareGrid', start: 'top 84%', once: true }
  });
  gsap.from('.compare-bridge', {
    y: 16, opacity: 0, duration: 0.55, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: '.compare-bridge', start: 'top 88%', once: true }
  });
  gsap.from('#priceRevealCard', {
    y: 24, opacity: 0, duration: 0.65, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: '#priceRevealCard', start: 'top 86%', once: true }
  });
  gsap.from('.honest-cell', {
    y: 18, opacity: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: '#honestGrid', start: 'top 84%', once: true }
  });
  gsap.from('#contactsGrid > .panel', {
    y: 20, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: '#contactsGrid', start: 'top 86%', once: true }
  });

  // Desktop Sticky Split Time-Based Room Tour (>= 900px) — Deterministic Scroll Sync
  let roomRaf = 0;
  const syncRoomOnScroll = () => {
    roomRaf = 0;
    if (window.innerWidth < 900) return;
    const steps = document.querySelectorAll('.room-step');
    if (!steps.length) return;
    const targetY = window.innerHeight * 0.42;
    let bestIdx = 0;
    let bestDist = Infinity;
    steps.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setActiveRoom(bestIdx, true);
  };
  window.addEventListener('scroll', () => {
    const topBtn = byId('scrollTopBtn');
    if (topBtn) topBtn.classList.toggle('is-visible', window.scrollY > 360);
    if (!roomRaf) roomRaf = requestAnimationFrame(syncRoomOnScroll);
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!roomRaf) roomRaf = requestAnimationFrame(syncRoomOnScroll);
  }, { passive: true });

  ScrollTrigger.refresh();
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
}

hydrateIcons();
renderCompare();
renderDayTour();
renderLifestyle();
renderHonestFacts();
renderCalculator(false);
renderLocationFaqContacts();
initInteractions();
initAnimations();