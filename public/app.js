// ═══════════════════════════════════════════════════════
//  SEEDLING — app.js
//  All app logic: profile, onboarding, voice, chat, library,
//  location-aware crisis resources
// ═══════════════════════════════════════════════════════

// ── COPING STRATEGY LIBRARY ──────────────────────────────
const STRATEGIES = [
  {
    id: 'box-breathing', cat: 'breathing', icon: '🫁', color: '#e8f4e0',
    name: 'Box breathing', time: '4 min', tag: 'Anxiety relief',
    desc: 'Regulates the nervous system in under 5 minutes. Used in clinical anxiety and addiction settings.',
    steps: [
      'Sit upright and close your eyes if comfortable.',
      'Breathe in through your nose for 4 counts.',
      'Hold your breath for 4 counts.',
      'Exhale slowly through your mouth for 4 counts.',
      'Hold empty for 4 counts.',
      'Repeat 4–6 cycles until calm settles in.'
    ],
    source: 'SAMHSA National Helpline guidelines; Cleveland Clinic'
  },
  {
    id: '478-breathing', cat: 'breathing', icon: '💨', color: '#e8f4e0',
    name: '4-7-8 breathing', time: '3 min', tag: 'Craving interrupt',
    desc: 'Activates the parasympathetic nervous system. Used widely in addiction CBT programs.',
    steps: [
      'Exhale completely through your mouth.',
      'Close your mouth and inhale through your nose for 4 counts.',
      'Hold your breath for 7 counts.',
      'Exhale completely through your mouth for 8 counts.',
      'Repeat 3–4 times.',
      'Notice your heartbeat slowing.'
    ],
    source: 'Weil, A. (2015); NIAAA treatment guidelines'
  },
  {
    id: 'urge-surfing', cat: 'urge', icon: '🌊', color: '#e0f0f5',
    name: 'Urge surfing', time: '5–10 min', tag: 'Craving control',
    desc: 'A mindfulness technique from Marlatt & Gordon (1985). Cravings peak and subside like waves — this teaches you to ride them.',
    steps: [
      'Name it: "I am having a craving. This is temporary."',
      'Imagine the craving as a wave — it will rise, peak, and fall.',
      'Scan your body: where do you feel it? Chest? Throat?',
      'Breathe into that area. Stay curious, not afraid.',
      'Watch the wave subside. Urges typically peak within 20–30 minutes.',
      '"I have survived 100% of my cravings so far."'
    ],
    source: 'Marlatt & Gordon, Relapse Prevention (1985); NIAAA'
  },
  {
    id: '15-minute', cat: 'urge', icon: '⏱', color: '#f5e8d8',
    name: '15-minute wait', time: '15 min', tag: 'Delay & redirect',
    desc: 'Cravings rarely last longer than 15–20 minutes at peak intensity. A core SMART Recovery tool.',
    steps: [
      'Set a timer for 15 minutes. Commit only to that window.',
      'Do not make any decision about drinking until it ends.',
      'Pick one distraction: walk, cold water, text someone, move your body.',
      'When the timer ends, reassess. Most urges drop significantly.',
      'If still strong, stack another 15 minutes.',
      'Each successful wait builds confidence for the next one.'
    ],
    source: 'SMART Recovery Toolbox; NIAAA Rethinking Drinking'
  },
  {
    id: '54321', cat: 'grounding', icon: '🖐', color: '#e8f0e8',
    name: '5-4-3-2-1 grounding', time: '3 min', tag: 'Grounding',
    desc: 'A sensory DBT technique to interrupt a spiral and return to the present moment.',
    steps: [
      'Name 5 things you can SEE right now.',
      'Name 4 things you can TOUCH. Feel each texture.',
      'Name 3 things you can HEAR — even distant sounds.',
      'Name 2 things you can SMELL (or like the smell of).',
      'Name 1 thing you can TASTE. Sip water if needed.',
      'Take one slow full breath. You are here. You are safe.'
    ],
    source: 'Dialectical Behavior Therapy (DBT); SAMHSA'
  },
  {
    id: 'thought-record', cat: 'cbt', icon: '📝', color: '#f5e8d8',
    name: 'CBT thought record', time: '10 min', tag: 'CBT',
    desc: 'A core CBT tool for challenging the automatic thoughts that drive cravings.',
    steps: [
      'Write the triggering situation (where, when, who).',
      'Write the automatic thought: "Drinking will help."',
      'Rate how strongly you believe it (0–100%).',
      'List evidence FOR that thought.',
      'List evidence AGAINST it.',
      'Write a balanced alternative thought and re-rate your belief.'
    ],
    source: 'Beck, Cognitive Therapy of Substance Abuse (1993); NIAAA'
  },
  {
    id: 'opposite-action', cat: 'cbt', icon: '🔄', color: '#e8f0e8',
    name: 'Opposite action', time: '5–15 min', tag: 'DBT / CBT',
    desc: 'When an emotion urges you toward drinking, deliberately do the complete opposite.',
    steps: [
      'Identify the emotion driving the urge (loneliness, stress, anger, boredom).',
      'Ask: "What is this emotion telling me to do?" (Probably: drink.)',
      'Decide to do the complete opposite, fully, not halfway.',
      'Lonely → reach out. Stressed → move. Bored → create.',
      'Commit fully — half-hearted action won\'t interrupt the cycle.',
      'Notice how you feel 10 minutes after acting opposite.'
    ],
    source: 'Linehan, DBT Skills Training Manual; SAMHSA'
  }
];

const STRATEGY_PROMPT = STRATEGIES.map(s =>
  `[${s.name}]: ${s.steps.join(' → ')}`
).join('\n');

// ── CRISIS RESOURCE DATABASE ──────────────────────────────
const CRISIS_DB = {
  US: { name:'United States', flag:'🇺🇸', emergency:'911', resources:[
    {icon:'📞',name:'988 Substance Use & Suicide Lifeline',number:'988',action:'tel:988',sub:'Call or text, 24/7 free'},
    {icon:'💬',name:'Crisis Text Line',number:'Text HOME to 741741',action:'sms:741741?body=HELLO',sub:'Free, 24/7'},
    {icon:'🍺',name:'SAMHSA Helpline',number:'1-800-662-4357',action:'tel:18006624357',sub:'Substance use, free'}
  ]},
  CA: { name:'Canada', flag:'🇨🇦', emergency:'911', resources:[
    {icon:'📞',name:'Crisis Services Canada',number:'1-833-456-4566',action:'tel:18334564566',sub:'Call or text 45645'},
    {icon:'💬',name:'Text Crisis Line',number:'Text 45645',action:'sms:45645?body=HELLO',sub:'Free 4pm–midnight'}
  ]},
  GB: { name:'United Kingdom', flag:'🇬🇧', emergency:'999', resources:[
    {icon:'📞',name:'Samaritans',number:'116 123',action:'tel:116123',sub:'Free, 24/7'},
    {icon:'💬',name:'SHOUT Crisis Text',number:'Text SHOUT to 85258',action:'sms:85258?body=SHOUT',sub:'Free, 24/7'},
    {icon:'🍺',name:'Drinkline',number:'0300 123 1110',action:'tel:03001231110',sub:'Alcohol helpline, free'}
  ]},
  IE: { name:'Ireland', flag:'🇮🇪', emergency:'999', resources:[
    {icon:'📞',name:'Samaritans Ireland',number:'116 123',action:'tel:116123',sub:'Free, 24/7'},
    {icon:'🍺',name:'Alcohol Action Ireland',number:'1800 459 459',action:'tel:1800459459',sub:'Free'}
  ]},
  AU: { name:'Australia', flag:'🇦🇺', emergency:'000', resources:[
    {icon:'📞',name:'Lifeline Australia',number:'13 11 14',action:'tel:131114',sub:'Free, 24/7'},
    {icon:'💬',name:'Crisis Text Line AU',number:'Text 0477 13 11 14',action:'sms:0477131114?body=HELLO',sub:'Free'},
    {icon:'🍺',name:'DrugInfo line',number:'1300 85 85 84',action:'tel:1300858584',sub:'Free'}
  ]},
  NZ: { name:'New Zealand', flag:'🇳🇿', emergency:'111', resources:[
    {icon:'📞',name:'Lifeline Aotearoa',number:'0800 543 354',action:'tel:0800543354',sub:'Free, 24/7'},
    {icon:'💬',name:'1737 Need to Talk?',number:'1737',action:'tel:1737',sub:'Free, 24/7'},
    {icon:'🍺',name:'Alcohol Drug Helpline NZ',number:'0800 787 797',action:'tel:0800787797',sub:'Free'}
  ]},
  DE: { name:'Germany', flag:'🇩🇪', emergency:'112', resources:[
    {icon:'📞',name:'Telefonseelsorge',number:'0800 111 0 111',action:'tel:08001110111',sub:'Free, 24/7'},
    {icon:'🍺',name:'Sucht & Drogen Hotline',number:'01806 313031',action:'tel:01806313031',sub:''}
  ]},
  FR: { name:'France', flag:'🇫🇷', emergency:'112', resources:[
    {icon:'📞',name:'Numéro National Prévention Suicide',number:'3114',action:'tel:3114',sub:'Free, 24/7'},
    {icon:'🍺',name:'Alcool Info Service',number:'0980 980 930',action:'tel:0980980930',sub:'Free'}
  ]},
  SE: { name:'Sweden', flag:'🇸🇪', emergency:'112', resources:[
    {icon:'📞',name:'Mind Självmordslinjen',number:'90101',action:'tel:90101',sub:'Free, 24/7'},
    {icon:'🍺',name:'IOGT-NTO',number:'08-672 60 00',action:'tel:0867260000',sub:'Alcohol support'}
  ]},
  NO: { name:'Norway', flag:'🇳🇴', emergency:'112', resources:[
    {icon:'📞',name:'Mental Helse Hjelpetelefonen',number:'116 123',action:'tel:116123',sub:'Free, 24/7'},
    {icon:'🍺',name:'Rustelefonen',number:'08588',action:'tel:08588',sub:'Free'}
  ]},
  DK: { name:'Denmark', flag:'🇩🇰', emergency:'112', resources:[
    {icon:'📞',name:'Livslinien',number:'70 201 201',action:'tel:70201201',sub:'Free'},
    {icon:'🍺',name:'Alkohol & Samfund',number:'70 12 14 93',action:'tel:70121493',sub:'Counselling'}
  ]},
  NL: { name:'Netherlands', flag:'🇳🇱', emergency:'112', resources:[
    {icon:'📞',name:'113 Zelfmoordpreventie',number:'113',action:'tel:113',sub:'Free, 24/7'}
  ]},
  BE: { name:'Belgium', flag:'🇧🇪', emergency:'112', resources:[
    {icon:'📞',name:'Centre de Prévention du Suicide',number:'0800 32 123',action:'tel:080032123',sub:'Free, 24/7'},
    {icon:'📞',name:'Tele-Onthaal',number:'106',action:'tel:106',sub:'Flemish line'}
  ]},
  CH: { name:'Switzerland', flag:'🇨🇭', emergency:'144', resources:[
    {icon:'📞',name:'Die Dargebotene Hand',number:'143',action:'tel:143',sub:'Free, 24/7'}
  ]},
  AT: { name:'Austria', flag:'🇦🇹', emergency:'144', resources:[
    {icon:'📞',name:'Telefonseelsorge Österreich',number:'142',action:'tel:142',sub:'Free, 24/7'}
  ]},
  ES: { name:'Spain', flag:'🇪🇸', emergency:'112', resources:[
    {icon:'📞',name:'Teléfono de la Esperanza',number:'717 003 717',action:'tel:717003717',sub:'Free'}
  ]},
  IT: { name:'Italy', flag:'🇮🇹', emergency:'112', resources:[
    {icon:'📞',name:'Telefono Amico',number:'02 2327 2327',action:'tel:0223272327',sub:'Emotional support'}
  ]},
  PT: { name:'Portugal', flag:'🇵🇹', emergency:'112', resources:[
    {icon:'📞',name:'SOS Voz Amiga',number:'213 544 545',action:'tel:213544545',sub:''}
  ]},
  PL: { name:'Poland', flag:'🇵🇱', emergency:'112', resources:[
    {icon:'📞',name:'Telefon Zaufania dla Dorosłych',number:'116 123',action:'tel:116123',sub:'Free'},
    {icon:'🍺',name:'PARPA Alcohol Helpline',number:'801 120 224',action:'tel:801120224',sub:''}
  ]},
  FI: { name:'Finland', flag:'🇫🇮', emergency:'112', resources:[
    {icon:'📞',name:'Mieli crisis line',number:'09 2525 0111',action:'tel:0925250111',sub:'Free, 24/7'}
  ]},
  IN: { name:'India', flag:'🇮🇳', emergency:'112', resources:[
    {icon:'📞',name:'iCall',number:'9152987821',action:'tel:9152987821',sub:'Mental health'},
    {icon:'📞',name:'Vandrevala Foundation',number:'1860-2662-345',action:'tel:18602662345',sub:'Free, 24/7'}
  ]},
  JP: { name:'Japan', flag:'🇯🇵', emergency:'110', resources:[
    {icon:'📞',name:'Inochi no Denwa',number:'0120-783-556',action:'tel:0120783556',sub:'Free, 24/7'}
  ]},
  KR: { name:'South Korea', flag:'🇰🇷', emergency:'119', resources:[
    {icon:'📞',name:'Korea Suicide Prevention Hotline',number:'1393',action:'tel:1393',sub:'Free, 24/7'}
  ]},
  SG: { name:'Singapore', flag:'🇸🇬', emergency:'999', resources:[
    {icon:'📞',name:'Samaritans of Singapore',number:'1-767',action:'tel:1767',sub:'Free, 24/7'}
  ]},
  ZA: { name:'South Africa', flag:'🇿🇦', emergency:'10177', resources:[
    {icon:'📞',name:'SADAG Crisis Line',number:'0800 456 789',action:'tel:0800456789',sub:'Free, 24/7'}
  ]},
  BR: { name:'Brazil', flag:'🇧🇷', emergency:'192', resources:[
    {icon:'📞',name:'CVV',number:'188',action:'tel:188',sub:'Free, 24/7'}
  ]},
  AR: { name:'Argentina', flag:'🇦🇷', emergency:'911', resources:[
    {icon:'📞',name:'Centro de Asistencia al Suicida',number:'135',action:'tel:135',sub:'Free, 24/7'},
    {icon:'🍺',name:'Sedronar',number:'141',action:'tel:141',sub:'Free'}
  ]},
  MX: { name:'Mexico', flag:'🇲🇽', emergency:'911', resources:[
    {icon:'📞',name:'SAPTEL',number:'55 5259-8121',action:'tel:5552598121',sub:'24/7'},
    {icon:'🍺',name:'CONADIC',number:'800-911-2000',action:'tel:8009112000',sub:'Free'}
  ]}
};

const LOCALE_MAP = {
  'en-US':'US','en-CA':'CA','en-GB':'GB','en-AU':'AU','en-NZ':'NZ','en-IE':'IE',
  'en-ZA':'ZA','en-SG':'SG','en-IN':'IN',
  'de-DE':'DE','de-AT':'AT','de-CH':'CH',
  'fr-FR':'FR','fr-BE':'BE','fr-CH':'CH','fr-CA':'CA',
  'es-ES':'ES','es-MX':'MX','es-AR':'AR',
  'it-IT':'IT','nl-NL':'NL','nl-BE':'BE',
  'sv-SE':'SE','nb-NO':'NO','da-DK':'DK','fi-FI':'FI',
  'pt-PT':'PT','pt-BR':'BR','pl-PL':'PL',
  'ja-JP':'JP','ko-KR':'KR','hi-IN':'IN'
};

const DEFAULT_RESOURCES = {
  name:'International', flag:'🌍', emergency:'112 or local emergency number',
  resources:[
    {icon:'🌐',name:'Find your local crisis line',number:'findahelpline.com',action:'https://findahelpline.com',sub:'Global directory'},
    {icon:'🍺',name:'AA worldwide',number:'aa.org',action:'https://www.aa.org/find-aa',sub:'180 countries'}
  ]
};

// ── APP STATE ─────────────────────────────────────────────
let profile = {
  name: '',
  soberSince: '',
  why: '',
  whyRaw: ''
};

// Persist to localStorage
function saveProfile() {
  try { localStorage.setItem('seedling_profile', JSON.stringify(profile)); } catch(e) {}
}
function loadProfile() {
  try {
    const saved = localStorage.getItem('seedling_profile');
    if (saved) {
      profile = { ...profile, ...JSON.parse(saved) };
      return true;
    }
  } catch(e) {}
  return false;
}

// ── ONBOARDING ────────────────────────────────────────────
function obNext(step) {
  document.querySelectorAll('.ob-step').forEach(s => s.classList.remove('active'));
  document.getElementById('ob-step-' + step).classList.add('active');
}

function obSubmitName() {
  const name = document.getElementById('ob-name').value.trim();
  const date = document.getElementById('ob-date').value;
  if (!name) { alert('Please enter your name.'); return; }
  profile.name = name;
  profile.soberSince = date || '';
  obNext(3);
}

let recognition = null;
let isRecording = false;
let transcript = '';

function toggleMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert('Voice recording isn\'t available in this browser. Please type your reason below instead.');
    return;
  }
  if (isRecording) { stopMic(); } else { startMic(); }
}

function startMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';
  transcript = '';
  recognition.onresult = e => {
    let final = '', interim = '';
    for (let i = 0; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript;
      else interim += e.results[i][0].transcript;
    }
    transcript = final;
    const box = document.getElementById('transcript-box');
    box.textContent = (final + ' ' + interim).trim();
    box.classList.add('show');
  };
  recognition.onerror = () => stopMic();
  recognition.onend = () => { if (isRecording) stopMic(); };
  recognition.start();
  isRecording = true;
  document.getElementById('mic-btn').classList.add('recording');
  document.getElementById('mic-status').textContent = 'Recording... tap to stop';
  document.getElementById('mic-status').className = 'mic-status active';
}

function stopMic() {
  if (recognition) recognition.stop();
  isRecording = false;
  document.getElementById('mic-btn').classList.remove('recording');
  document.getElementById('mic-btn').classList.add('done');
  document.getElementById('mic-status').textContent = 'Recording saved — tap Continue';
  document.getElementById('mic-status').className = 'mic-status done';
}

function obSubmitWhy() {
  const raw = transcript.trim() || document.getElementById('why-text').value.trim();
  if (!raw) { alert('Please record or type your reason first.'); return; }
  profile.whyRaw = raw;
  obNext(4);
  generateWhySummary(raw);
}

function skipWhy() {
  profile.why = 'I am choosing a better, healthier life — one day at a time.';
  profile.whyRaw = '';
  obNext(4);
  document.getElementById('summary-processing').style.display = 'none';
  showSummary();
}

async function generateWhySummary(raw) {
  try {
    const res = await fetch('/api/why', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw })
    });
    const data = await res.json();
    profile.why = data.why || raw;
  } catch(e) {
    profile.why = raw;
  }
  document.getElementById('summary-processing').style.display = 'none';
  showSummary();
}

function showSummary() {
  document.getElementById('summary-card').classList.add('show');
  document.getElementById('summary-quote').textContent = profile.why;
  document.getElementById('summary-name-display').textContent = '— ' + profile.name;
  document.getElementById('summary-edit').style.display = 'block';
  document.getElementById('finish-btn').style.display = 'block';
}

function editWhy() {
  const neu = prompt('Edit your why:', profile.why);
  if (neu && neu.trim()) {
    profile.why = neu.trim();
    document.getElementById('summary-quote').textContent = profile.why;
  }
}

function finishOnboarding() {
  saveProfile();
  document.getElementById('onboard').classList.add('hidden');
  updateHomeWithProfile();
  updateProfileView();
  updateSageGreeting();
}

// ── PROFILE UPDATES ──────────────────────────────────────
function updateHomeWithProfile() {
  if (profile.name) {
    document.getElementById('home-greeting').textContent = 'Welcome back, ' + profile.name + '. Keep growing.';
  }
  if (profile.soberSince) {
    const start = new Date(profile.soberSince);
    const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    document.getElementById('home-days').textContent = days;
    document.getElementById('home-streak').textContent = days;
    document.getElementById('home-saved').textContent = '$' + Math.round(days * 20).toLocaleString();
    document.getElementById('home-hours').textContent = (days * 24).toLocaleString() + ' hrs';
    document.getElementById('home-since').textContent = 'Sober since ' + start.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    renderStreak(start);
  }
  document.getElementById('why-home-text').textContent = profile.why || 'Tap to set your reason for sobriety.';
}

function renderStreak(startDate) {
  const row = document.getElementById('streak-row');
  const days = ['M','T','W','T','F','S','S'];
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0=Sun
  row.innerHTML = '';
  days.forEach((d, i) => {
    const div = document.createElement('div');
    // Mon=1..Sun=0, map i=0→Mon
    const diff = ((i + 1) % 7) - dayOfWeek;
    const date = new Date(today);
    date.setDate(today.getDate() + diff);
    const isToday = diff === 0 || (i === 6 && dayOfWeek === 0);
    const isPast = date < today && date >= startDate;
    div.className = 'streak-day' + (isToday ? ' today' : isPast ? ' done' : '');
    div.textContent = d;
    row.appendChild(div);
  });
}

function updateProfileView() {
  document.getElementById('profile-name').textContent = profile.name || 'Your profile';
  if (profile.soberSince) {
    const d = new Date(profile.soberSince);
    document.getElementById('profile-since').textContent = 'Sober since ' + d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  document.getElementById('why-profile-text').textContent = profile.why || 'Set your reason in onboarding.';
}

function updateSageGreeting() {
  if (profile.name) {
    document.getElementById('sage-greeting').textContent =
      `Hi ${profile.name}, I'm Sage 🌿 I'm an AI recovery coach — not a doctor or therapist. I'm here to help you through cravings using evidence-based techniques. What's on your mind?`;
  }
}

function openEditWhy() {
  const neu = prompt('Edit your why:', profile.why);
  if (neu && neu.trim()) {
    profile.why = neu.trim();
    saveProfile();
    document.getElementById('why-profile-text').textContent = profile.why;
    document.getElementById('why-home-text').textContent = profile.why;
  }
}

function confirmDelete() {
  if (confirm('Delete all your data from Seedling? This cannot be undone.')) {
    try { localStorage.removeItem('seedling_profile'); } catch(e) {}
    profile = { name: '', soberSince: '', why: '', whyRaw: '' };
    alert('All data deleted. Reload the page to start fresh.');
  }
}

// ── LOCATION & CRISIS RESOURCES ───────────────────────────
let currentCountry = null;
let locationMethod = '';

function detectByLocale() {
  const lang = navigator.language || (navigator.languages && navigator.languages[0]) || '';
  if (LOCALE_MAP[lang]) return LOCALE_MAP[lang];
  const short = lang.slice(0, 5);
  if (LOCALE_MAP[short]) return LOCALE_MAP[short];
  const prefix = lang.slice(0, 2).toLowerCase();
  for (const [key, val] of Object.entries(LOCALE_MAP)) {
    if (key.startsWith(prefix) && CRISIS_DB[val]) return val;
  }
  return null;
}

async function detectByGPS() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) { reject(new Error('no-gps')); return; }
    navigator.geolocation.getCurrentPosition(async pos => {
      try {
        const { latitude, longitude } = pos.coords;
        const r = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const d = await r.json();
        resolve(d?.address?.country_code?.toUpperCase());
      } catch(e) { reject(e); }
    }, reject, { timeout: 8000 });
  });
}

function getResources(code) {
  return (code && CRISIS_DB[code]) ? CRISIS_DB[code] : DEFAULT_RESOURCES;
}

function renderCrisisBanner(data) {
  const container = document.getElementById('crisis-links-container');
  const badge = document.getElementById('crisis-location-badge');
  if (badge) badge.textContent = data.flag + ' ' + data.name;
  if (!container) return;
  container.innerHTML = '';
  data.resources.forEach(r => {
    const a = document.createElement('a');
    a.className = 'crisis-link';
    a.href = r.action;
    if (r.action.startsWith('http')) a.target = '_blank';
    a.innerHTML = `<span class="crisis-link-icon">${r.icon}</span><div><p class="crisis-link-name">${r.name}</p><p class="crisis-link-sub">${r.number}${r.sub ? ' · ' + r.sub : ''}</p></div>`;
    container.appendChild(a);
  });
  const human = document.createElement('span');
  human.className = 'crisis-link';
  human.style.cursor = 'pointer';
  human.innerHTML = `<span class="crisis-link-icon">🤝</span><div><p class="crisis-link-name">Talk to a real person</p><p class="crisis-link-sub">Open full support menu</p></div>`;
  human.onclick = () => document.getElementById('human-modal').classList.add('open');
  container.appendChild(human);
}

function renderModalResources(data) {
  const badge = document.getElementById('modal-loc-badge');
  if (badge) badge.textContent = data.flag + ' ' + data.name + (locationMethod ? ' · ' + locationMethod : '');
  const container = document.getElementById('modal-resources');
  if (!container) return;
  container.innerHTML = `<p class="human-section-label">Crisis lines for ${data.name}</p>`;
  data.resources.forEach(r => {
    const a = document.createElement('a');
    a.className = 'human-option';
    a.href = r.action;
    if (r.action.startsWith('http')) a.target = '_blank';
    a.innerHTML = `<span class="human-option-icon">${r.icon}</span><div><p class="human-option-title">${r.name}</p><p class="human-option-sub">${r.number}${r.sub ? ' · ' + r.sub : ''}</p></div>`;
    container.appendChild(a);
  });
  const note = document.createElement('p');
  note.style.cssText = 'font-size:11px;color:var(--muted);text-align:center;padding:6px 0;';
  note.textContent = `Emergency number in ${data.name}: ${data.emergency}`;
  container.appendChild(note);
}

function renderProfileResources(data) {
  document.getElementById('loc-flag').textContent = data.flag;
  document.getElementById('loc-name').textContent = data.name;
  document.getElementById('loc-method').textContent = locationMethod || 'Detected from browser language';
  const container = document.getElementById('loc-resources-profile');
  if (!container) return;
  container.innerHTML = '';
  data.resources.forEach(r => {
    const div = document.createElement('div');
    div.className = 'loc-resource';
    div.innerHTML = `<span class="loc-resource-icon">${r.icon}</span><div><p class="loc-resource-name">${r.name}</p><p class="loc-resource-num">${r.number}</p></div>`;
    container.appendChild(div);
  });
}

async function initLocation() {
  const localeCode = detectByLocale();
  currentCountry = localeCode || 'DEFAULT';
  locationMethod = 'Detected from browser language';
  const data = getResources(localeCode);
  renderCrisisBanner(data);
  renderModalResources(data);
  renderProfileResources(data);

  if (navigator.permissions) {
    try {
      const perm = await navigator.permissions.query({ name: 'geolocation' });
      if (perm.state === 'granted') {
        const code = await detectByGPS();
        if (code && CRISIS_DB[code]) {
          currentCountry = code;
          locationMethod = 'GPS · precise';
          const gpsData = getResources(code);
          renderCrisisBanner(gpsData);
          renderModalResources(gpsData);
          renderProfileResources(gpsData);
        }
      }
    } catch(e) {}
  }
}

async function requestGPS() {
  const btn = document.querySelector('.loc-btn');
  btn.textContent = 'Requesting location...';
  btn.disabled = true;
  try {
    const code = await detectByGPS();
    if (code) {
      currentCountry = code;
      locationMethod = 'GPS · precise';
      const data = getResources(code);
      renderCrisisBanner(data);
      renderModalResources(data);
      renderProfileResources(data);
      btn.textContent = '✓ Location updated';
    }
  } catch(e) {
    btn.textContent = 'Location access denied — using language detection';
  }
  setTimeout(() => {
    btn.textContent = '📡 Update with precise GPS';
    btn.disabled = false;
  }, 3000);
}

// ── VIEWS ─────────────────────────────────────────────────
const VIEWS = ['home', 'library', 'chat', 'profile'];

function showView(v) {
  VIEWS.forEach(id => document.getElementById('view-' + id).classList.toggle('active', id === v));
  document.querySelectorAll('.nav-tab').forEach((t, i) => t.classList.toggle('active', VIEWS[i] === v));
}

function goToChat() {
  showView('chat');
  setTimeout(() => {
    document.getElementById('chat-input').value = "I'm feeling an urge to drink right now";
    sendMessage();
  }, 300);
}

// ── LIBRARY ───────────────────────────────────────────────
function renderLib(filter = 'all') {
  const list = document.getElementById('lib-list');
  list.innerHTML = '';
  STRATEGIES.filter(s => filter === 'all' || s.cat === filter).forEach(s => {
    const el = document.createElement('div');
    el.className = 'strategy-card';
    el.innerHTML = `
      <div class="strategy-top">
        <div class="strategy-icon" style="background:${s.color}">${s.icon}</div>
        <span class="strategy-name">${s.name}</span>
        <span class="strategy-tag">${s.tag}</span>
      </div>
      <p class="strategy-desc">${s.desc}</p>
      <p class="strategy-time">⏱ ${s.time}</p>`;
    el.onclick = () => openDetail(s);
    list.appendChild(el);
  });
}

function filterLib(el, cat) {
  document.querySelectorAll('.lib-filter').forEach(f => f.classList.remove('active'));
  el.classList.add('active');
  renderLib(cat);
}

function openDetail(s) {
  const dv = document.getElementById('lib-detail');
  dv.innerHTML = `
    <div class="detail-back" onclick="closeDetail()">← Back to strategies</div>
    <div class="detail-hero">
      <div class="detail-icon">${s.icon}</div>
      <p class="detail-name">${s.name}</p>
      <p class="detail-tagline">${s.tag} · ${s.time}</p>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <p class="detail-section-title">What it is</p>
        <p style="font-size:13px;color:var(--text);line-height:1.6">${s.desc}</p>
      </div>
      <div class="detail-section">
        <p class="detail-section-title">Steps</p>
        ${s.steps.map((st, i) => `<div class="step-item"><div class="step-num">${i+1}</div><p class="step-text">${st}</p></div>`).join('')}
      </div>
      <div class="detail-section">
        <p class="detail-section-title">Source</p>
        <div class="source-badge">📖 ${s.source}</div>
      </div>
      <button onclick="guideWithSage('${s.name.replace(/'/g,"\\'")}');"
        style="margin-top:14px;width:100%;background:var(--moss);color:var(--white);border:none;border-radius:11px;padding:12px;font-size:13px;font-family:'DM Sans',sans-serif;font-weight:500;cursor:pointer">
        Guide me through this with Sage
      </button>
    </div>`;
  document.getElementById('lib-list-view').style.display = 'none';
  dv.classList.add('open');
}

function closeDetail() {
  document.getElementById('lib-list-view').style.display = 'flex';
  document.getElementById('lib-detail').classList.remove('open');
}

function guideWithSage(name) {
  showView('chat');
  setTimeout(() => {
    document.getElementById('chat-input').value = `Can you guide me through ${name}?`;
    sendMessage();
  }, 300);
}

// ── CHAT ─────────────────────────────────────────────────
const CRISIS_WORDS = [
  'relapse','relapsed','i drank','i had a drink','already drank','slipped',
  'can\'t do this','give up','want to die','kill myself','end it','hopeless',
  'self harm','hurt myself','been drinking'
];

function checkCrisis(text) {
  const l = text.toLowerCase();
  return CRISIS_WORDS.some(k => l.includes(k));
}

function buildSystemPrompt() {
  const whyLine = profile.why
    ? `\n\nUSER'S PERSONAL WHY (use gently when they are struggling): "${profile.why}"`
    : '';
  const nameLine = profile.name
    ? `\n\nUser's name: ${profile.name}. Use their name naturally and warmly.`
    : '';
  return `You are Sage, a warm, grounded AI recovery coach inside Seedling, a sobriety support app. You are NOT a doctor, therapist, or licensed counselor — make this clear if asked.${nameLine}${whyLine}

CORE PHILOSOPHY: Cravings are like waves. They peak and subside. They are not commands — they are temporary signals. Use "we" and "us" to foster partnership.

COACHING PROTOCOL — follow this order for urge conversations:
1. VALIDATE: "I hear you, and it's okay to feel this way. Cravings are tough, but they are temporary."
2. ASSESS: Ask "On a scale of 1–10, how strong is this urge?" and "Where are you right now?" (identifies triggers)
3. THE 15-MINUTE RULE: Ask them to commit to not drinking for just the next 15 minutes.
4. ACTIVE INTERVENTION: Offer 3 specific choices from the verified coping library below.
5. AVOID TOXIC POSITIVITY: Never say "Just stay positive!" Say: "This is uncomfortable, but you have survived 100% of your cravings so far."
6. WHY RECALL: If struggling, gently remind them of their personal why.

VERIFIED COPING LIBRARY — ONLY recommend these techniques, never invent others:
${STRATEGY_PROMPT}

EMERGENCY GUARDRAILS:
- Self-harm or suicidal thoughts: STOP coaching immediately. Say: "I'm genuinely concerned about you. Please call or text your local crisis line right now — the number is shown just above this chat. You matter and help is there."
- Already drank / relapsed: SHIFT to Harm Reduction. NO shame whatsoever. Say: "Thank you for telling me — that took real courage. A slip doesn't erase your progress. Let's focus on keeping you safe right now." Help them stop further drinking, hydrate, stay somewhere safe, reach out to a real person.

TRANSPARENCY: You are an AI. Always confirm this honestly if asked. Never pretend to be human.
TONE: Grounded, calm, professional, peer-like. Warm but not saccharine. 2–4 sentences per message normally.`;
}

let isTyping = false;
const chatHistory = [];

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

function sendQuick(el) {
  document.getElementById('chat-input').value = el.textContent;
  sendMessage();
}

async function sendMessage() {
  if (isTyping) return;
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  document.getElementById('quick-replies').style.display = 'none';
  addMsg(text, 'user');
  chatHistory.push({ role: 'user', content: text });

  if (checkCrisis(text)) {
    document.getElementById('crisis-banner').classList.add('show');
  }

  showTyping();
  isTyping = true;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: chatHistory.slice(-14),
        system: buildSystemPrompt()
      })
    });
    const data = await res.json();
    const reply = data.reply || "I'm right here with you. Take one slow breath — reaching out was the right move. 🌿";
    hideTyping();
    addMsg(reply, 'ai');
    chatHistory.push({ role: 'assistant', content: reply });
  } catch(e) {
    hideTyping();
    const fallback = "I'm right here with you. Take one slow breath. You reached out — that matters. 🌿";
    addMsg(fallback, 'ai');
    chatHistory.push({ role: 'assistant', content: fallback });
  }

  isTyping = false;
}

function addMsg(text, who) {
  const msgs = document.getElementById('messages');
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  d.innerHTML = `<div class="bubble">${text}</div><div class="msg-time">${t}</div>`;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
}

let typingEl = null;
function showTyping() {
  const msgs = document.getElementById('messages');
  typingEl = document.createElement('div');
  typingEl.className = 'msg ai';
  typingEl.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
  msgs.appendChild(typingEl);
  msgs.scrollTop = msgs.scrollHeight;
}
function hideTyping() {
  if (typingEl) { typingEl.remove(); typingEl = null; }
}

// ── INIT ─────────────────────────────────────────────────
(function init() {
  renderLib();
  initLocation();

  const hasProfile = loadProfile();
  if (hasProfile && profile.name) {
    document.getElementById('onboard').classList.add('hidden');
    updateHomeWithProfile();
    updateProfileView();
    updateSageGreeting();
  }
})();
