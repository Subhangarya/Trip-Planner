/* ═══════════════════════════════════════════
   script.js — Main Application Logic
═══════════════════════════════════════════ */

'use strict';

/* ─── State ─── */
const state = {
  selectedPlaces: new Set(),
  hotelType: 'budget',
  foodType: 'local',
  filterActive: 'all'
};

/* ─── DOM Ready ─── */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCursor();
  initNavbar();
  initHero();
  renderPlaces();
  renderStaticTips();
  initRevealObserver();
  initCardObserver();
  initFilterBar();
  initCounterAnimation();
  duplicateWeatherStrip();
  detectSeason();
});

/* ══════════════════════════════════════
   PARTICLES
══════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.3;
      this.alpha = Math.random() * 0.3 + 0.05;
      this.vx = (Math.random() - 0.5) * 0.2;
      this.vy = -Math.random() * 0.3 - 0.1;
      this.life = 0;
      this.maxLife = Math.random() * 400 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.life > this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha * (1 - this.life / this.maxLife);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = '#E8732A';
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ══════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════ */
function initCursor() {
  if (window.innerWidth < 769) return;
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      trailX += (e.clientX - trailX) * 0.15;
      trailY += (e.clientY - trailY) * 0.15;
      trail.style.left = e.clientX + 'px';
      trail.style.top = e.clientY + 'px';
    }, 50);
  });

  document.querySelectorAll('a, button, .place-card, .option-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      trail.style.width = '50px';
      trail.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '12px';
      cursor.style.height = '12px';
      trail.style.width = '30px';
      trail.style.height = '30px';
    });
  });
}

/* ══════════════════════════════════════
   NAVBAR
══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNavLink();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

function updateActiveNavLink() {
  const sections = ['places', 'calculator', 'ai-section', 'tips'];
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 150) current = id;
  });
  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}

/* ══════════════════════════════════════
   HERO SNOWFLAKES
══════════════════════════════════════ */
function initHero() {
  const container = document.getElementById('snowflakes');
  const flakes = ['❄', '✦', '✧', '·', '•'];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('span');
    el.className = 'snowflake';
    el.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 8 + 6}s;
      animation-delay: ${Math.random() * 10}s;
      font-size: ${Math.random() * 0.6 + 0.5}rem;
    `;
    container.appendChild(el);
  }
}

/* ══════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, 0, parseInt(e.target.dataset.count), 1200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function animateCounter(el, from, to, duration) {
  const start = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ══════════════════════════════════════
   REVEAL ANIMATION (scroll)
══════════════════════════════════════ */
function initRevealObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('revealed');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal-up').forEach(el => obs.observe(el));

  // Immediately trigger hero elements
  document.querySelectorAll('.hero .reveal-up').forEach(el => {
    setTimeout(() => el.classList.add('revealed'), 100);
  });
}

/* ══════════════════════════════════════
   PLACE CARDS
══════════════════════════════════════ */
function renderPlaces() {
  const grid = document.getElementById('placesGrid');
  grid.innerHTML = PLACES.map(p => `
    <article class="place-card" id="card_${p.id}" onclick="togglePlace('${p.id}')" data-tags='${JSON.stringify(p.tags)}'>
      <div class="card-top">
        <div class="place-icon">${p.icon}</div>
        <div class="selected-badge">✓ Added</div>
      </div>
      <div class="place-name">${p.name}</div>
      <div class="place-region">📍 ${p.region}</div>
      <div class="place-desc">${p.desc}</div>
      <div class="place-prices">
        <span class="price-pill">🏨 ${p.hotelRange}/night</span>
        <span class="price-pill">🍽️ ${p.foodRange}/day</span>
        ${p.entry > 0 ? `<span class="price-pill">🎟️ ₹${p.entry} entry</span>` : ''}
      </div>
      <div class="place-tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="card-trek-info">⚠️ ${p.trek} &nbsp;|&nbsp; 🌡️ Best: ${p.season}</div>
    </article>
  `).join('');
}

function initCardObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('.place-card').forEach(c => obs.observe(c));
}

function togglePlace(id) {
  const card = document.getElementById('card_' + id);
  if (state.selectedPlaces.has(id)) {
    state.selectedPlaces.delete(id);
    card.classList.remove('selected');
  } else {
    state.selectedPlaces.add(id);
    card.classList.add('selected');
    // pulse effect
    card.style.transform = 'scale(1.02) translateY(-6px)';
    setTimeout(() => card.style.transform = '', 200);
  }
  updateSelectionBar();
  updatePreviewPanel();
}

function updateSelectionBar() {
  const bar = document.getElementById('selectionBar');
  const count = state.selectedPlaces.size;
  document.getElementById('selectionCount').textContent =
    count === 0 ? 'No destinations selected' : `${count} destination${count > 1 ? 's' : ''} selected`;
  bar.classList.toggle('show', count > 0);
}

/* ══════════════════════════════════════
   FILTER BAR
══════════════════════════════════════ */
function initFilterBar() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      state.filterActive = filter;
      document.querySelectorAll('.place-card').forEach(card => {
        const tags = JSON.parse(card.dataset.tags);
        const show = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

/* ══════════════════════════════════════
   FORM HELPERS
══════════════════════════════════════ */
function stepInput(id, delta) {
  const input = document.getElementById(id);
  const min = parseInt(input.min) || 1;
  const max = parseInt(input.max) || 999;
  input.value = Math.min(max, Math.max(min, parseInt(input.value || 0) + delta));
  updatePreviewPanel();
}

function selectOption(group, value, el) {
  const container = el.parentElement;
  container.querySelectorAll('.option-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  state[group + 'Type'] = value;
  updatePreviewPanel();
}

/* ══════════════════════════════════════
   LIVE PREVIEW (donut chart)
══════════════════════════════════════ */
let donutAnimFrame;

function updatePreviewPanel() {
  const people = parseInt(document.getElementById('people')?.value) || 2;
  const days = parseInt(document.getElementById('days')?.value) || 5;
  const hotelType = state.hotelType;
  const foodType = state.foodType;

  const selected = PLACES.filter(p => state.selectedPlaces.has(p.id));
  const hotelTotal = HOTEL_COSTS[hotelType] * days * Math.ceil(people / 2);
  const foodTotal = FOOD_COSTS[foodType] * days * people;
  const travelEst = 3000;
  const entryTotal = selected.reduce((s, p) => s + p.entry, 0) * people;
  const misc = Math.round((hotelTotal + foodTotal) * 0.12);
  const total = hotelTotal + foodTotal + travelEst + entryTotal + misc;

  // Update donut
  document.getElementById('donutTotal').textContent = total > 0 ? formatINR(total) : '₹0';
  drawDonut([hotelTotal, foodTotal, travelEst, entryTotal, misc]);

  // Legend
  const labels = ['Stay', 'Food', 'Travel', 'Entry', 'Misc'];
  const vals = [hotelTotal, foodTotal, travelEst, entryTotal, misc];
  document.getElementById('previewLegend').innerHTML = labels.map((l, i) => `
    <div class="legend-item">
      <div class="legend-dot" style="background:${CHART_COLORS[i]}"></div>
      <span>${l}: ${formatINR(vals[i])}</span>
    </div>
  `).join('');

  // Tags
  const tagsContainer = document.getElementById('previewPlaces');
  if (selected.length === 0) {
    tagsContainer.innerHTML = '<span class="preview-tag-empty">No places selected yet</span>';
  } else {
    tagsContainer.innerHTML = selected.map(p =>
      `<span class="preview-place-tag">${p.icon} ${p.name}</span>`
    ).join('');
  }

  document.getElementById('people')?.addEventListener('input', updatePreviewPanel);
  document.getElementById('days')?.addEventListener('input', updatePreviewPanel);
}

function drawDonut(values) {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 100, cy = 100, R = 80, r = 58;

  ctx.clearRect(0, 0, 200, 200);

  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,248,238,0.05)';
    ctx.lineWidth = R - r;
    ctx.stroke();
    return;
  }

  let startAngle = -Math.PI / 2;
  values.forEach((v, i) => {
    if (v <= 0) return;
    const slice = (v / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, startAngle, startAngle + slice);
    ctx.arc(cx, cy, r, startAngle + slice, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = CHART_COLORS[i];
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;
    startAngle += slice;
  });

  // Center hole
  ctx.beginPath();
  ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
  ctx.fillStyle = '#1A1000';
  ctx.fill();
}

/* ══════════════════════════════════════
   CALCULATOR
══════════════════════════════════════ */
function calculate() {
  const selected = PLACES.filter(p => state.selectedPlaces.has(p.id));
  if (selected.length === 0) {
    showToast('Please select at least one destination first!');
    document.getElementById('places').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const people = parseInt(document.getElementById('people').value) || 1;
  const days = parseInt(document.getElementById('days').value) || 1;
  const hotelType = state.hotelType;
  const foodType = state.foodType;
  const travelMode = document.getElementById('travelMode').value;
  const startCity = document.getElementById('startCity').value;

  const hotelTotal = HOTEL_COSTS[hotelType] * days * Math.ceil(people / 2);
  const foodTotal = FOOD_COSTS[foodType] * days * people;
  const travelBase = TRAVEL_BASE[startCity] + selected.length * 1200;
  const travelTotal = Math.round(travelBase * TRAVEL_MULT[travelMode]);
  const entryTotal = selected.reduce((s, p) => s + p.entry, 0) * people;
  const misc = Math.round((hotelTotal + foodTotal) * 0.12);
  const total = hotelTotal + foodTotal + travelTotal + entryTotal + misc;
  const perPerson = Math.round(total / people);
  const low = Math.round(total * 0.85);
  const high = Math.round(total * 1.25);

  // Breakdown
  const breakdownData = [
    { emoji: '🏨', label: 'Accommodation', value: hotelTotal, sub: `${days} nights × ${formatINR(HOTEL_COSTS[hotelType])}/room` },
    { emoji: '🍽️', label: 'Food & Drinks', value: foodTotal, sub: `${people} ppl × ${days} days × ${formatINR(FOOD_COSTS[foodType])}/day` },
    { emoji: '🚗', label: 'Travel', value: travelTotal, sub: `From ${startCity} via ${travelMode}` },
    { emoji: '🎟️', label: 'Entry & Activities', value: entryTotal, sub: `${selected.length} places × ${people} ppl` },
    { emoji: '🛍️', label: 'Misc & Shopping', value: misc, sub: '~12% buffer estimate' },
  ];

  document.getElementById('breakdownGrid').innerHTML = breakdownData.map(b => `
    <div class="breakdown-item">
      <div class="breakdown-emoji">${b.emoji}</div>
      <div class="breakdown-label">${b.label}</div>
      <div class="breakdown-value">${formatINR(b.value)}</div>
      <div class="breakdown-sub">${b.sub}</div>
    </div>
  `).join('');

  document.getElementById('totalAmount').textContent = formatINR(total);
  document.getElementById('totalSub').textContent = `≈ ${formatINR(perPerson)} per person · ${people} traveller${people > 1 ? 's' : ''}`;
  document.getElementById('rangeNote').textContent = `Realistic range: ${formatINR(low)} – ${formatINR(high)} depending on advance booking and season`;

  // Itinerary table
  document.getElementById('itineraryTable').innerHTML = `
    <div class="iti-header">📋 Place-wise Cost Breakdown</div>
    <div class="iti-row iti-head">
      <div>Destination</div>
      <div>Stay / Night</div>
      <div>Food / Day</div>
      <div>Entry Fee</div>
    </div>
    ${selected.map(p => `
    <div class="iti-row">
      <div class="place-col">${p.icon} <strong>${p.name}</strong></div>
      <div class="val-gold">${formatINR(HOTEL_COSTS[hotelType])}</div>
      <div class="val-mist">${formatINR(FOOD_COSTS[foodType])}</div>
      <div>${p.entry > 0 ? formatINR(p.entry) + '/person' : '<span style="color:var(--mist)">Free</span>'}</div>
    </div>`).join('')}
  `;

  // Smart tips
  const tips = generateTips(selected, travelMode, hotelType, foodType, startCity);
  document.getElementById('tipsSection').innerHTML = `
    <h4>💡 Smart Travel Tips for Your Route</h4>
    <ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>
  `;

  const resultsSection = document.getElementById('resultsSection');
  resultsSection.style.display = 'block';
  setTimeout(() => resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}

function generateTips(selected, travelMode, hotelType, foodType, startCity) {
  const tips = [];
  const ids = selected.map(p => p.id);

  if (ids.some(id => ['kedarnath', 'badrinath', 'gangotri', 'yamunotri'].includes(id)))
    tips.push('Book Char Dham Yatra registration at <strong>uttarakhandtourism.gov.in</strong> — it\'s mandatory and slots fill fast in May–June.');
  if (travelMode === 'helicopter')
    tips.push('Helicopter services to Kedarnath operate from Phata, Guptkashi & Sirsi. Book weeks ahead on the Devasthanam portal.');
  if (hotelType === 'budget')
    tips.push('Dharamshalas and Ashrams in Haridwar/Rishikesh offer clean stays at ₹300–₹600/night. GMVN guesthouses are reliable throughout Uttarakhand.');
  if (ids.includes('valley_flowers'))
    tips.push('Valley of Flowers is accessible <strong>July–October ONLY</strong>. Peak bloom is mid-July to mid-August. Trek 14km from Govindghat to Ghangaria first.');
  if (ids.includes('jim_corbett'))
    tips.push('Jim Corbett safari booking opens 45 days ahead at <strong>uttarakhandforest.gov.in</strong>. Morning safaris in Zone Dhikala have highest tiger sighting probability.');
  if (ids.some(p => PLACES.find(pl => pl.id === p)?.altitude > 3000))
    tips.push('At altitudes above 3,000m, spend 1–2 days acclimatizing. Drink extra water, avoid alcohol, and ascend gradually (max 500m gain per day above 3,000m).');
  if (startCity === 'delhi')
    tips.push('From Delhi, overnight trains to Haridwar (Dehradun Express) or Kathgodam (for Kumaon) save time and hotel costs for the first night.');
  tips.push('Carry sufficient cash — ATMs are rare above 2,500m. Jio and BSNL have best coverage; download offline maps before leaving cellular range.');
  if (selected.length > 5)
    tips.push(`You've selected ${selected.length} destinations — consider adding extra buffer days for travel delays and weather disruptions on mountain roads.`);

  return tips;
}

/* ══════════════════════════════════════
   STATIC TIPS
══════════════════════════════════════ */
function renderStaticTips() {
  document.getElementById('staticTipsGrid').innerHTML = STATIC_TIPS.map(t => `
    <div class="tip-card reveal-up">
      <div class="tip-icon">${t.icon}</div>
      <div class="tip-title">${t.title}</div>
      <div class="tip-text">${t.text}</div>
    </div>
  `).join('');
  initRevealObserver(); // re-run for new elements
}

/* ══════════════════════════════════════
   WEATHER STRIP (duplicate for marquee)
══════════════════════════════════════ */
function duplicateWeatherStrip() {
  const inner = document.querySelector('.weather-strip-inner');
  if (!inner) return;
  const clone = inner.cloneNode(true);
  document.querySelector('.weather-strip').appendChild(clone);
}

function detectSeason() {
  const month = new Date().getMonth();
  const seasons = {
    0: '❄️ Winter — Low-altitude destinations like Mussoorie & Haridwar are lovely now',
    1: '❄️ Winter — Auli skiing season! High-altitude passes are closed',
    2: '🌸 Spring — Rhododendron bloom begins in Chopta & Kedarnath valleys',
    3: '🌸 Spring — Char Dham Yatra opening soon. Best time to book!',
    4: '☀️ Peak Season — Char Dham Yatra open. Book early for May–June travel',
    5: '☀️ Peak Season — Best weather for Kedarnath, Valley of Flowers opens July',
    6: '🌧️ Monsoon — Valley of Flowers peaks! Avoid mountain roads elsewhere',
    7: '🌧️ Monsoon — Road blocks likely. Valley of Flowers & Hemkund at peak',
    8: '🍂 Autumn — Perfect weather! Post-monsoon clarity, fewer crowds',
    9: '🍂 Autumn — Ideal trek weather. Char Dham closing late October',
    10: '❄️ Pre-winter — High-altitude shrines closing. Last chance for Valley',
    11: '❄️ Winter — Mussoorie, Corbett & Haridwar are perfect now',
  };
  const el = document.getElementById('seasonText');
  if (el) el.textContent = seasons[month] || 'Check seasonal conditions before planning';
}

/* ══════════════════════════════════════
   UTILS
══════════════════════════════════════ */
function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
    background: var(--saffron); color: white; padding: 0.8rem 1.8rem;
    border-radius: 4px; font-family: var(--font-body); font-size: 0.9rem;
    font-weight: 600; z-index: 9999; box-shadow: 0 8px 30px rgba(0,0,0,0.4);
    animation: toastIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Input change listeners for live preview
document.addEventListener('DOMContentLoaded', () => {
  ['people', 'days'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updatePreviewPanel);
  });
  ['travelMode', 'startCity'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', updatePreviewPanel);
  });
  updatePreviewPanel(); // initial draw
});
