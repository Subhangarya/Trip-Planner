/* ═══════════════════════════════════════════════════════
   ai.js — Live Claude AI Assistant (Real API)
   Enter your Anthropic API key once → full AI answers!
═══════════════════════════════════════════════════════ */

'use strict';

const chatState = {
  messages: [],
  isLoading: false,
  apiKey: localStorage.getItem('devbhoomi_api_key') || ''
};

const SYSTEM_PROMPT = `You are Dev Bhoomi AI — a warm, knowledgeable and enthusiastic travel assistant specializing in Uttarakhand, India (also known as Dev Bhoomi — Land of Gods).

You have deep expertise in ALL aspects of Uttarakhand travel:

DESTINATIONS: Kedarnath, Tungnath, Badrinath, Gangotri, Yamunotri (Char Dham), Chopta, Auli, Rishikesh, Haridwar, Mussoorie, Nainital, Jim Corbett, Valley of Flowers, Hemkund Sahib, Lansdowne, Munsiyari and all other Uttarakhand places.

YOUR EXPERTISE:
- Detailed budget calculations (accommodation, food, transport, entry fees, per person costs)
- Optimal travel seasons, weather patterns, month-by-month conditions
- Trekking routes, difficulty levels, distances, permits required
- Altitude sickness prevention and acclimatization schedules
- Char Dham Yatra registration process and rules
- Helicopter services (Kedarnath, Badrinath) — prices and booking
- Religious customs, temple timings, etiquette
- Road conditions, transport options
- Packing lists customized for season and altitude
- Hotel recommendations across all budget categories
- Local cuisine (Aloo ke Gutke, Kafuli, Bal Mithai, Singori, Buransh juice)
- Safety tips, emergency contacts, SDRF numbers
- Adventure activities (rafting, bungee, skiing, paragliding)

RESPONSE STYLE:
- Be conversational, warm and encouraging
- Use bullet points and tables for lists
- Always include rupee (₹) price estimates when relevant
- Keep responses concise (150-250 words) unless asked for details
- Use emojis sparingly (🏔️ 🕉️ 💰 ✅ ⚠️)
- Answer in the same language the user writes in (Hindi or English)
- If asked something outside Uttarakhand, gently redirect`;

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (!chatState.apiKey) {
    showApiKeySetup();
  } else {
    showWelcomeMessage();
  }
});

/* ══════════════════════════════════════
   API KEY SETUP UI
══════════════════════════════════════ */
function showApiKeySetup() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  container.innerHTML = `
    <div class="api-setup-card">
      <div class="setup-icon">🔑</div>
      <h3 class="setup-title">Connect Live AI</h3>
      <p class="setup-desc">
        Enter your <strong>Anthropic API key</strong> to enable full AI answers for any Uttarakhand travel question.
      </p>
      <div class="setup-steps">
        <div class="setup-step">
          <span class="step-num">1</span>
          <span>Go to <a href="https://console.anthropic.com" target="_blank" class="setup-link">console.anthropic.com</a></span>
        </div>
        <div class="setup-step">
          <span class="step-num">2</span>
          <span>Sign up free → <strong>API Keys</strong> → Create new key</span>
        </div>
        <div class="setup-step">
          <span class="step-num">3</span>
          <span>Paste your key below and click Connect</span>
        </div>
      </div>
      <div class="setup-input-row">
        <input type="password" id="apiKeyInput" class="setup-key-input"
          placeholder="sk-ant-api03-..."
          onkeydown="if(event.key==='Enter') saveApiKey()" />
        <button class="btn btn-primary btn-sm" onclick="saveApiKey()">Connect ✦</button>
      </div>
      <p class="setup-note">🔒 Key saved only in your browser — never shared anywhere.</p>
      <button class="btn btn-ghost btn-sm" style="margin-top:0.8rem;width:100%;font-size:0.75rem" onclick="useOfflineMode()">
        Skip — use smart offline mode instead →
      </button>
    </div>
  `;
  const qp = document.getElementById('quickPrompts');
  if (qp) qp.style.display = 'none';
}

function saveApiKey() {
  const input = document.getElementById('apiKeyInput');
  const key = input?.value?.trim();
  if (!key || !key.startsWith('sk-ant-')) {
    if (input) {
      input.style.borderColor = '#B5341B';
      input.style.boxShadow = '0 0 0 2px rgba(181,52,27,0.3)';
      input.placeholder = '❌ Key must start with sk-ant-...';
      setTimeout(() => {
        input.style.borderColor = '';
        input.style.boxShadow = '';
        input.placeholder = 'sk-ant-api03-...';
      }, 2500);
    }
    return;
  }
  chatState.apiKey = key;
  localStorage.setItem('devbhoomi_api_key', key);

  const container = document.getElementById('chatMessages');
  if (container) {
    container.innerHTML = '';
    appendMessage('ai', '✅ **API key connected!** Full AI is now active. Ask me anything about Uttarakhand! 🏔️');
  }
  const qp = document.getElementById('quickPrompts');
  if (qp) qp.style.display = '';
  addKeyBadge();
  setTimeout(showWelcomeMessage, 600);
}

function useOfflineMode() {
  chatState.apiKey = 'OFFLINE';
  const container = document.getElementById('chatMessages');
  if (container) container.innerHTML = '';
  const qp = document.getElementById('quickPrompts');
  if (qp) qp.style.display = '';
  showWelcomeMessage();
}

function disconnectApi() {
  chatState.apiKey = '';
  chatState.messages = [];
  localStorage.removeItem('devbhoomi_api_key');
  document.getElementById('keyMgmtBtn')?.remove();
  showApiKeySetup();
}

function addKeyBadge() {
  if (document.getElementById('keyMgmtBtn')) return;
  const aiChat = document.getElementById('aiChat');
  if (!aiChat) return;
  const btn = document.createElement('div');
  btn.id = 'keyMgmtBtn';
  btn.className = 'key-mgmt-btn';
  btn.innerHTML = `<span>🔑 AI Connected</span><button onclick="disconnectApi()" title="Disconnect">✕</button>`;
  aiChat.prepend(btn);
}

function showWelcomeMessage() {
  const isOffline = chatState.apiKey === 'OFFLINE';
  const note = isOffline
    ? `*Running in offline mode — smart built-in answers only. [Connect API key](#ai-section) for full AI.*`
    : `*Powered by Claude AI — ask me **anything** about your Uttarakhand trip!*`;

  appendMessage('ai', `## 🙏 Namaste! Welcome to Dev Bhoomi AI

I'm your travel guide for **Uttarakhand — The Land of Gods**!

Ask me anything about:
- 💰 **Budget** — full cost breakdown for any group size
- 📅 **Itinerary** — how many days, best routes
- 🕉️ **Char Dham** — registration, timing, trek info
- 🥾 **Trekking** — routes, permits, packing lists
- 🚗 **Transport** — bus, train, helicopter costs
- ⚕️ **Safety** — altitude sickness, emergency contacts

${note}

बस पूछिए — just ask! 🏔️`);
}

/* ══════════════════════════════════════
   SEND MESSAGE
══════════════════════════════════════ */
async function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const msg = input?.value?.trim();
  if (!msg || chatState.isLoading) return;
  input.value = '';
  input.style.height = 'auto';
  appendMessage('user', msg);
  chatState.messages.push({ role: 'user', content: msg });
  chatState.apiKey === 'OFFLINE' ? await getOfflineResponse(msg) : await getLiveResponse();
}

function sendQuickPrompt(btn) {
  if (!document.getElementById('chatInput')) return;
  document.getElementById('chatInput').value = btn.textContent.trim();
  sendChatMessage();
  document.getElementById('quickPrompts').style.display = 'none';
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
  const ta = e.target;
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}

/* ══════════════════════════════════════
   LIVE API CALL
══════════════════════════════════════ */
async function getLiveResponse() {
  chatState.isLoading = true;
  const typingId = showTyping();

  // Enrich last message with selected places context
  const selected = typeof PLACES !== 'undefined' && typeof state !== 'undefined'
    ? PLACES.filter(p => state.selectedPlaces?.has(p.id)) : [];
  const ctx = selected.length > 0
    ? `\n[Context: User has selected these destinations on the website: ${selected.map(p => p.name + ' (' + p.altitude + 'm)').join(', ')}]` : '';

  const msgs = chatState.messages.map((m, i) =>
    i === chatState.messages.length - 1 && m.role === 'user' && ctx
      ? { ...m, content: m.content + ctx } : m
  ).slice(-12);

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': chatState.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: msgs
      })
    });

    removeTyping(typingId);

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      handleApiError(err, res.status);
    } else {
      const data = await res.json();
      const text = data.content?.map(c => c.text || '').join('') || '';
      if (text) {
        appendMessage('ai', text);
        chatState.messages.push({ role: 'assistant', content: text });
      }
    }
  } catch (err) {
    removeTyping(typingId);
    appendMessage('ai', `## ⚠️ Connection Error

Could not reach the AI. Please check your internet connection and try again.

If the problem persists, click **🔑 AI Connected** at the top of the chat to re-enter your key.`);
  }
  chatState.isLoading = false;
}

function handleApiError(err, status) {
  const msgs = {
    401: `## 🔑 Invalid API Key

Your key was rejected. Please click **🔑 AI Connected** above to enter a new key.

Get a free key at **console.anthropic.com**`,
    429: `## ⏱️ Too Many Requests

You're sending messages too fast. Please wait **30–60 seconds** and try again.`,
    402: `## 💳 Credits Exhausted

Your Anthropic API credits have run out. Add billing at **console.anthropic.com** — new accounts get $5 free (enough for ~1,000+ messages).`
  };
  appendMessage('ai', msgs[status] || `## ❌ API Error (${status})\n\nSomething went wrong. Please try again.`);
  if (status === 401) { localStorage.removeItem('devbhoomi_api_key'); chatState.apiKey = ''; }
}

/* ══════════════════════════════════════
   OFFLINE FALLBACK
══════════════════════════════════════ */
const OFFLINE_KB = [
  { keys: ['hello', 'hi', 'namaste', 'hey'], text: `## 🙏 Namaste!\n\nI'm in **offline mode**. Connect an API key for full AI answers!\n\nI can still help with basic Uttarakhand questions. Try asking about:\n- Budget, Char Dham, Kedarnath\n- Best seasons, packing lists\n- How to reach destinations` },
  { keys: ['budget', 'cost', 'expense', 'rupee', 'price', 'how much', 'kitna', 'calculate'], text: `## 💰 Quick Budget Guide\n\n| Category | Per Person/Day |\n|----------|----------------|\n| Budget | ₹600–1,000 |\n| Mid-range | ₹1,600–3,200 |\n| Luxury | ₹5,000+ |\n\n**Char Dham Yatra (14 days, 2 people):** ~₹50,000–₹70,000 total\n\nUse the **Calculator section** above for a detailed breakdown! ⬆️\n\n*Connect API key for personalized budget answers for any group size.*` },
  { keys: ['kedarnath', 'kedar'], text: `## 🕉️ Kedarnath Quick Guide\n\n- **Altitude:** 3,583m | **Best time:** May–June, Sept–Oct\n- **Trek:** 16km from Gaurikund | 6–8 hours\n- **Helicopter:** ₹3,500–5,000 from Phata/Guptkashi\n- **Stay:** ₹800–3,000/night | **Entry:** Free\n\n*Connect API key for full details!* 🔑` },
  { keys: ['char dham', 'chardham', '4 dham', 'badrinath', 'gangotri', 'yamunotri'], text: `## 🙏 Char Dham Yatra\n\n**Order:** Yamunotri → Gangotri → Kedarnath → Badrinath\n**Duration:** 12–14 days | **Season:** May–June, Sept–Oct\n**Registration:** registrationandtouristcare.uk.gov.in (FREE, mandatory!)\n\n*Connect API key for full itinerary + budget!* 🔑` },
  { keys: ['best time', 'when', 'season', 'weather', 'month'], text: `## 📅 Best Time to Visit\n\n- **May–June:** Peak season ⭐⭐⭐⭐⭐\n- **July–Aug:** Monsoon — avoid mountains ⭐⭐\n- **Sept–Oct:** **BEST** — clear, less crowd ⭐⭐⭐⭐⭐\n- **Nov–Feb:** Char Dhams closed, Auli skiing ⭐⭐⭐\n\n**Sweet spot: September–October** 🍂` },
  { keys: ['pack', 'packing', 'carry', 'bring', 'bag'], text: `## 🎒 Packing Essentials\n\n- Warm layers (even in summer — nights are cold!)\n- Trekking shoes (ankle support)\n- Sunscreen SPF 50+, Lip balm\n- Paracetamol, ORS sachets, Diamox (ask doctor)\n- **Cash ₹5,000+ extra** — no ATMs at altitude!\n- Aadhaar card + copies\n\n*Connect API key for a full custom packing list!* 🔑` },
  { keys: ['rishikesh', 'rafting', 'yoga', 'bungee'], text: `## 🧘 Rishikesh Highlights\n\n- **Rafting:** ₹600–1,800/person (Grade 2–5)\n- **Bungee Jump (83m):** ₹3,500\n- **Ganga Aarti:** Free, sunset daily at Triveni Ghat\n- **Camping:** ₹800–2,000/night\n- **Best season:** Sept–Nov for best rapids!` },
  { keys: ['altitude', 'sickness', 'ams', 'diamox', 'headache'], text: `## ⚕️ Altitude Safety\n\n**Symptoms:** Headache, nausea, dizziness\n**Severe signs (descend immediately!):** Confusion, frothy cough\n\n**Prevention:**\n- Ascend max 500m/day above 3,000m\n- Drink 3–4L water daily\n- No alcohol at altitude\n- Diamox 125–250mg (consult doctor)\n\n**Emergency:** 108 (Ambulance) | 9557444486 (SDRF)` }
];

async function getOfflineResponse(query) {
  chatState.isLoading = true;
  const typingId = showTyping();
  await new Promise(r => setTimeout(r, 400 + Math.random() * 500));
  removeTyping(typingId);

  const q = query.toLowerCase();
  let best = null, top = 0;
  for (const item of OFFLINE_KB) {
    const score = item.keys.filter(k => q.includes(k)).length;
    if (score > top) { top = score; best = item; }
  }

  const reply = best && top > 0 ? best.text
    : `## 🔍 Offline Mode\n\nFor a full answer, connect your API key! 🔑\n\nMeanwhile, try asking about:\n- *"Char Dham budget for 4 people"*\n- *"Best time to visit Kedarnath"*\n- *"Packing list for trek"*`;

  appendMessage('ai', reply);
  chatState.messages.push({ role: 'assistant', content: reply });
  chatState.isLoading = false;
}

/* ══════════════════════════════════════
   FEATURE BUTTONS
══════════════════════════════════════ */
async function generatePackingList() {
  const selected = typeof PLACES !== 'undefined' && typeof state !== 'undefined'
    ? PLACES.filter(p => state.selectedPlaces?.has(p.id)) : [];
  const maxAlt = selected.length > 0 ? Math.max(...selected.map(p => p.altitude)) : 2000;
  const month = new Date().getMonth();
  const season = month >= 6 && month <= 8 ? 'monsoon' : month >= 11 || month <= 1 ? 'winter' : 'summer';
  const dest = selected.length > 0 ? selected.map(p => p.name).join(', ') : 'Uttarakhand';

  document.getElementById('ai-section')?.scrollIntoView({ behavior: 'smooth' });
  const prompt = `Create a detailed packing list for: ${dest}. Season: ${season}. Max altitude: ${maxAlt}m. Organize by: Clothing, Footwear, Health & Safety, Gear, Documents & Money. Highlight critical items.`;
  appendMessage('user', `🎒 Packing list for: ${dest} (${season}, max ${maxAlt}m)`);
  chatState.messages.push({ role: 'user', content: prompt });
  showFeatureLoading('packingCard');
  chatState.apiKey === 'OFFLINE' ? await getOfflineResponse(prompt) : await getLiveResponse();
  hideFeatureLoading('packingCard');
}

async function optimizeRoute() {
  const selected = typeof PLACES !== 'undefined' && typeof state !== 'undefined'
    ? PLACES.filter(p => state.selectedPlaces?.has(p.id)) : [];
  if (selected.length === 0) {
    if (typeof showToast === 'function') showToast('Select destinations first! 🗺️');
    document.getElementById('places')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const startCity = document.getElementById('startCity')?.value || 'Dehradun';
  document.getElementById('ai-section')?.scrollIntoView({ behavior: 'smooth' });
  const prompt = `Optimize route for: ${selected.map(p => p.name + ' (' + p.altitude + 'm)').join(', ')} starting from ${startCity}. Give: best visit order, day-by-day plan with travel times, base camp suggestions, key logistical tips.`;
  appendMessage('user', `🗺️ Optimize route: ${selected.map(p => p.name).join(' → ')} from ${startCity}`);
  chatState.messages.push({ role: 'user', content: prompt });
  showFeatureLoading('routeCard');
  chatState.apiKey === 'OFFLINE' ? await getOfflineResponse(prompt) : await getLiveResponse();
  hideFeatureLoading('routeCard');
}

async function getAltitudeGuide() {
  const selected = typeof PLACES !== 'undefined' && typeof state !== 'undefined'
    ? PLACES.filter(p => state.selectedPlaces?.has(p.id)).filter(p => p.altitude > 2500) : [];
  document.getElementById('ai-section')?.scrollIntoView({ behavior: 'smooth' });
  const prompt = selected.length > 0
    ? `Detailed altitude safety guide for: ${selected.map(p => p.name + ' ' + p.altitude + 'm').join(', ')}. Cover: acclimatization schedule, AMS symptoms, Diamox, hydration, emergency protocol.`
    : `Altitude safety guide for Uttarakhand first-timers visiting places from 2000m to 4300m.`;
  appendMessage('user', selected.length > 0
    ? `⚕️ Altitude guide for: ${selected.map(p => p.name).join(', ')}` : '⚕️ Altitude safety guide');
  chatState.messages.push({ role: 'user', content: prompt });
  showFeatureLoading('altitudeCard');
  chatState.apiKey === 'OFFLINE' ? await getOfflineResponse(prompt) : await getLiveResponse();
  hideFeatureLoading('altitudeCard');
}

function showFeatureLoading(id) {
  const btn = document.querySelector(`#${id} .btn`);
  if (btn) { btn.textContent = '⟳ Generating...'; btn.disabled = true; }
}
function hideFeatureLoading(id) {
  const btn = document.querySelector(`#${id} .btn`);
  const labels = { packingCard: 'Generate List', routeCard: 'Optimize Route', altitudeCard: 'Get Guide' };
  if (btn) { btn.textContent = labels[id] || 'Generate'; btn.disabled = false; }
}

/* ══════════════════════════════════════
   DOM HELPERS
══════════════════════════════════════ */
function appendMessage(role, text) {
  const c = document.getElementById('chatMessages');
  if (!c) return;
  const div = document.createElement('div');
  div.className = `chat-message ${role === 'ai' ? 'ai-message' : 'user-message'}`;
  div.innerHTML = `<div class="message-avatar">${role === 'ai' ? '🏔️' : '👤'}</div><div class="message-bubble">${role === 'ai' ? markdownToHtml(text) : escapeHtml(text)}</div>`;
  c.appendChild(div);
  c.scrollTop = c.scrollHeight;
}

function showTyping() {
  const id = 'typing_' + Date.now();
  const c = document.getElementById('chatMessages');
  if (!c) return id;
  const div = document.createElement('div');
  div.id = id;
  div.className = 'chat-message ai-message';
  div.innerHTML = `<div class="message-avatar">🏔️</div><div class="message-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  c.appendChild(div);
  c.scrollTop = c.scrollHeight;
  return id;
}

function removeTyping(id) { document.getElementById(id)?.remove(); }

function markdownToHtml(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(255,255,255,0.08);padding:0.1rem 0.3rem;border-radius:3px;font-size:0.85em">$1</code>')
    .replace(/^### (.+)$/gm, '<h4 style="color:var(--gold);margin:0.7rem 0 0.3rem;font-family:var(--font-display)">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 style="color:var(--saffron);margin:0.6rem 0 0.4rem;font-family:var(--font-display);font-size:1.15rem">$1</h3>')
    .replace(/^# (.+)$/gm, '<h2 style="color:var(--cream);margin:0.8rem 0 0.4rem;font-family:var(--font-display);font-size:1.3rem">$1</h2>')
    .replace(/^\| (.+)$/gm, m => {
      if (/^[\s|:-]+$/.test(m)) return '';
      const cells = m.split('|').filter(c => c.trim()).map(c => `<td style="padding:0.3rem 0.7rem;border-bottom:1px solid rgba(255,255,255,0.06);font-size:0.85rem">${c.trim()}</td>`);
      return `<tr>${cells.join('')}</tr>`;
    })
    .replace(/(<tr>[\s\S]*?<\/tr>)+/g, m => `<table style="width:100%;border-collapse:collapse;margin:0.5rem 0">${m}</table>`)
    .replace(/^- (.+)$/gm, '<li style="margin:0.25rem 0">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li style="margin:0.25rem 0">$2</li>')
    .replace(/(<li[\s\S]*?<\/li>)+/g, m => `<ul style="padding-left:1.2rem;margin:0.4rem 0">${m}</ul>`)
    .replace(/\n/g, '<br>');
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
