/* =====================================================
   EXTRAS: accent colors, likes, guestbook, terminal, games, quiz
   Works offline (localStorage). Uses Firebase when firebase.js is configured.
   ===================================================== */
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const fbReady = () => window.FB && window.FB.ready;

/* ---------- accent color switcher ---------- */
const ACCENTS = [['#8b5cf6', '#22d3ee'], ['#3b82f6', '#06b6d4'], ['#ec4899', '#f59e0b'], ['#10b981', '#84cc16'], ['#ef4444', '#f97316']];
let accI = LS.get('accent', 0);
function applyAccent() { const a = ACCENTS[accI]; root.style.setProperty('--a1', a[0]); root.style.setProperty('--a2', a[1]); LS.set('accent', accI); }
applyAccent();
$('#accent-btn').onclick = () => { accI = (accI + 1) % ACCENTS.length; applyAccent(); toast('🎨 Accent changed'); };

/* ---------- project likes ---------- */
let likeCounts = LS.get('likeCounts', {}), liked = LS.get('liked', {});
async function loadLikes() { if (fbReady()) { try { likeCounts = { ...likeCounts, ...(await window.FB.getLikes()) }; } catch (e) { } } paintLikes(); }
function paintLikes() {
  $$('.like').forEach(b => {
    const id = b.dataset.id; b.classList.toggle('on', !!liked[id]);
    b.querySelector('b').textContent = likeCounts[id] || 0; b.firstChild.textContent = liked[id] ? '❤ ' : '♡ ';
  });
}
$('#proj-grid').addEventListener('click', async e => {
  const b = e.target.closest('.like'); if (!b) return;
  const id = b.dataset.id;
  if (liked[id]) { // click again to unlike
    delete liked[id]; likeCounts[id] = Math.max(0, (likeCounts[id] || 1) - 1); LS.set('liked', liked); LS.set('likeCounts', likeCounts); paintLikes();
    if (fbReady()) window.FB.unlike(id).catch(() => { });
    return toast('💔 Like removed');
  }
  liked[id] = 1; likeCounts[id] = (likeCounts[id] || 0) + 1; LS.set('liked', liked); LS.set('likeCounts', likeCounts); paintLikes();
  b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 400);
  if (fbReady()) window.FB.like(id).catch(() => { });
  toast('❤ Thanks for the like!');
});
new MutationObserver(paintLikes).observe($('#proj-grid'), { childList: true });
paintLikes(); loadLikes();

/* ---------- guestbook ---------- */
const EMOJIS = ['😀', '🔥', '💜', '👏', '🚀', '🎮'];
let gbEmoji = EMOJIS[0];
$('#gb-emoji').innerHTML = EMOJIS.map((e, i) => `<button type="button" class="${i ? '' : 'on'}">${e}</button>`).join('');
$('#gb-emoji').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#gb-emoji button').forEach(x => x.classList.remove('on')); b.classList.add('on'); gbEmoji = b.textContent; });
const seedGB = [{ name: 'Francis', msg: 'Welcome to my portfolio! Sign the guestbook before you go 👋', emoji: '🚀', t: Date.now() - 1000 }];
async function gbLoad() {
  let list = LS.get('guestbook', []);
  if (fbReady()) { try { list = await window.FB.loadGuests(); } catch (e) { } }
  list = [...list, ...seedGB].sort((a, b) => b.t - a.t).slice(0, 30);
  $('#gb-list').innerHTML = list.map(g => `<div class="gb-item"><span class="gb-e">${esc(g.emoji || '😀')}</span><div><b>${esc(g.name || 'Anonymous')}</b><small>${new Date(g.t).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</small><p>${esc(g.msg)}</p></div></div>`).join('');
  $('#gb-note').textContent = fbReady() ? 'Visible to everyone who visits.' : '';
}
$('#gb-form').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('#gb-msg').value.trim(), name = $('#gb-name').value.trim() || 'Anonymous';
  if (!msg) { $('#gb-msg').classList.add('err'); setTimeout(() => $('#gb-msg').classList.remove('err'), 600); return toast('⚠️ Write a message first'); }
  const entry = { name, msg, emoji: gbEmoji, t: Date.now() };
  try { if (fbReady()) await window.FB.saveGuest(entry); else LS.set('guestbook', [entry, ...LS.get('guestbook', [])]); }
  catch (err) { return toast('⚠️ Could not save, try again'); }
  e.target.reset(); toast('✍ Thanks for signing!'); gbLoad();
});
gbLoad();
addEventListener('fb-ready', () => { loadLikes(); gbLoad(); });

/* ---------- fun menu ---------- */
$('.fun-grid').addEventListener('click', e => {
  const c = e.target.closest('.fun-card'); if (!c) return;
  ({ terminal: openTerminal, memory: openMemory, quiz: openQuiz, sandbox: openSandbox })[c.dataset.fun]();
});
const origClose = closeModal;

/* ---------- effects ---------- */
function fxCanvas(ms, draw) {
  const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:290;pointer-events:none';
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const x = c.getContext('2d'), t0 = performance.now();
  (function f(t) { const k = t - t0; if (k > ms) return c.remove(); x.clearRect(0, 0, c.width, c.height); draw(x, c, k); requestAnimationFrame(f); })(t0);
}
function confetti() {
  const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight * .7, vx: (Math.random() - .5) * 16, vy: -Math.random() * 18 - 6, s: 5 + Math.random() * 6, c: `hsl(${Math.random() * 360},90%,60%)`, r: Math.random() * 6 }));
  fxCanvas(3000, (x) => ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); }));
}
function matrix() {
  const cols = Math.floor(innerWidth / 16), drops = Array(cols).fill(0).map(() => Math.random() * -40);
  fxCanvas(4500, (x, c, k) => { x.fillStyle = `rgba(0,0,0,${k > 3800 ? .3 : .75})`; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#34d399'; x.font = '15px JetBrains Mono, monospace';
    drops.forEach((d, i) => { x.fillText(String.fromCharCode(0x30A0 + Math.random() * 96), i * 16, d * 16); drops[i] = d * 16 > c.height && Math.random() > .96 ? 0 : d + 1; }); });
}

/* ---------- website effects: temporary + saved ---------- */
const PERM_FX = { big: 'Giant text', tiny: 'Tiny text', retro: 'Old-school look' };
const FXTIMERS = {}; let chaosTimer = null, comicBursts = [];
function clearFx(k) { document.body.classList.remove('fx-' + k); clearTimeout(FXTIMERS[k]); delete FXTIMERS[k]; }
function tempFx(k, ms) { clearFx(k); document.body.classList.add('fx-' + k); FXTIMERS[k] = setTimeout(() => clearFx(k), ms); }
function renderBackPill() { const p = $('#back-pill'); if (p) p.remove(); }
function setPerm(k) {
  if (k === 'big') clearFx('tiny'); if (k === 'tiny') clearFx('big');
  document.body.classList.add('fx-' + k);
  const saved = Object.keys(PERM_FX).filter(x => document.body.classList.contains('fx-' + x)); LS.set('permFx', saved); renderBackPill();
}
function backToNormal() {
  [...document.body.classList].filter(c => c.startsWith('fx-')).forEach(c => clearFx(c.slice(3)));
  clearInterval(chaosTimer); $$('[style*="rotate"],[style*="translate"],[style*="transform"]').forEach(e => { if (!e.closest('#term-dock,#tilt')) { e.style.transition = ''; e.style.transform = ''; e.style.rotate = ''; e.style.translate = ''; } });
  $$('.comic-burst').forEach(b => b.remove());
  LS.set('permFx', []); renderBackPill();
}
function comicBurst() {
  const words = ['POW!', 'BAM!', 'ZAP!', 'WOW!', 'BOOM!', 'KAPOW!', 'WHAM!'];
  for (let i = 0; i < 6; i++) setTimeout(() => {
    const b = document.createElement('div'); b.className = 'comic-burst'; b.textContent = words[Math.floor(Math.random() * words.length)];
    b.style.left = (8 + Math.random() * 78) + 'vw'; b.style.top = (12 + Math.random() * 70) + 'vh'; b.style.rotate = (Math.random() * 40 - 20) + 'deg';
    document.body.appendChild(b); setTimeout(() => b.remove(), 1400);
  }, i * 450);
}
function emojiRain(ms, set) {
  const ps = Array.from({ length: 80 }, () => ({ x: Math.random() * innerWidth, y: -Math.random() * innerHeight, v: 3 + Math.random() * 6, s: 20 + Math.random() * 28, e: set[Math.floor(Math.random() * set.length)] }));
  fxCanvas(ms, x => ps.forEach(p => { p.y += p.v; if (p.y > innerHeight + 40) p.y = -40; x.font = p.s + 'px serif'; x.fillText(p.e, p.x, p.y); }));
}
function chaos() {
  backToNormal(); ['shake', 'disco', 'wobble', 'rainbow', 'spin'].forEach(k => tempFx(k, 10000));
  confetti(); setTimeout(confetti, 4500); emojiRain(10000, [...'💥🔥👾🎉💜🚀🤪']); matrix();
  const pool = $$('.card,.stat,.skill,.btn,.flip,.tl,.info-item,.fun-card,.gb-item,h2,.socials a,.facts div');
  chaosTimer = setInterval(() => { for (let i = 0; i < 10; i++) { const el = pool[Math.floor(Math.random() * pool.length)]; if (!el) continue; el.style.transition = 'rotate .3s, translate .3s'; el.style.rotate = (Math.random() * 50 - 25) + 'deg'; el.style.translate = `${Math.random() * 120 - 60}px ${Math.random() * 80 - 40}px`; } }, 350);
  setTimeout(() => { clearInterval(chaosTimer); pool.forEach(el => { el.style.transition = 'rotate 1s, translate 1s'; el.style.rotate = ''; el.style.translate = ''; }); setTimeout(() => pool.forEach(el => el.style.transition = ''), 1100); toast('✨ Chaos over. Back to normal!'); }, 10000);
}
// restore saved looks and ask the visitor what to do
(function restoreFx() {
  const saved = LS.get('permFx', []); if (!saved.length) return;
  saved.forEach(k => document.body.classList.add('fx-' + k)); renderBackPill();
  if (LS.get('askAgain', true) === false) return;
  setTimeout(() => {
    openModal(`<div style="text-align:center;padding:8px 0"><div style="font-size:3rem">🎛️</div><h3>Welcome back!</h3><p>Your last visit changed how this site looks (<b>${saved.map(k => PERM_FX[k]).join(', ')}</b>).<br>Do you want to return everything to normal?</p>
      <label class="ask-row"><input type="checkbox" id="ask-again" checked> Ask me this again next time</label>
      <div class="cta" style="justify-content:center;margin-top:16px"><button class="btn primary" id="ask-yes">Yes, back to normal</button><button class="btn ghost" id="ask-no">No, keep it</button></div></div>`);
    const done = yes => { LS.set('askAgain', $('#ask-again').checked); if (yes) { backToNormal(); toast('✨ Back to normal'); } closeModal(); };
    $('#ask-yes').onclick = () => done(true); $('#ask-no').onclick = () => done(false);
  }, 1200);
})();

/* ---------- backend helpers ---------- */
async function saveGuestEntry(entry) { if (fbReady()) await window.FB.saveGuest(entry); else LS.set('guestbook', [entry, ...LS.get('guestbook', [])]); }
const findProject = q => DATA.projects.find(p => p.title.toLowerCase().includes(q.toLowerCase()));

/* ---------- terminal (docked, the site stays usable above it) ---------- */
function openTerminal() {
  if ($('#term-dock')) { $('#term-in').focus(); return; }
  const dock = document.createElement('div'); dock.id = 'term-dock';
  dock.innerHTML = `<div class="td-bar"><b>💻 guest@francis: ~</b><span class="td-hint">Type <code>help</code> to view all commands</span><button id="td-min" title="Minimize">–</button><button id="td-x" title="Close">✕</button></div>
  <div class="td-chips" id="td-chips"></div><div class="term" id="term"><div id="term-out"></div><div class="term-line"><span>guest@francis:~$</span><input id="term-in" autocomplete="off" spellcheck="false" placeholder="type a command…"></div></div>`;
  document.body.appendChild(dock); document.body.classList.add('term-open');
  const out = $('#term-out'), inp = $('#term-in'), hist = []; let hi = 0;
  const print = h => { out.insertAdjacentHTML('beforeend', `<div>${h}</div>`); $('#term').scrollTop = 1e6; };
  const pre = t => `<pre>${esc(t)}</pre>`;
  const SECTIONS = ['home', 'about', 'skills', 'journey', 'projects', 'fun', 'contact', 'guestbook'];
  const MAPS = { tup: 'Technological University', sti: 'STI College', tinajeros: 'Tinajeros' };

  const C = {};
  const add = (group, name, usage, desc, fn) => C[name] = { group, usage, desc, fn };
  // --- about me
  add('About me', 'about', 'about', 'Who am I?', () => pre('Francis Joseph R. Soltes, BTVTED - Compro student at TUP. I love coding, hardware troubleshooting and building things.'));
  add('About me', 'whoami', 'whoami', 'Quick intro', () => pre('guest (visitor) → you are exploring Francis\'s portfolio 👀'));
  add('About me', 'skills', 'skills', 'My skills with levels', () => pre(DATA.skills.tech.map(s => `${s.name.padEnd(26, '.')} ${'█'.repeat(Math.round(s.lvl / 10))}${'░'.repeat(10 - Math.round(s.lvl / 10))} ${s.lvl}%`).join('\n')));
  add('About me', 'projects', 'projects', 'List my projects', () => pre(DATA.projects.map(p => `• ${p.title}  [${p.status}]`).join('\n')));
  add('About me', 'education', 'education', 'Schools I attended', () => pre(DATA.journey.edu.map(j => `• ${j.time}  ${j.title}`).join('\n')));
  add('About me', 'experience', 'experience', 'My work experience', () => pre(DATA.journey.work.map(j => `• ${j.time}  ${j.title}`).join('\n')));
  add('About me', 'contact', 'contact', 'How to reach me', () => pre(`Email: ${DATA.email}\nPhone: +63 976 032 0281`));
  add('About me', 'socials', 'socials', 'My social links', () => pre(DATA.socials.filter(s => s.url).map(s => `• ${s.name}: ${s.url}`).join('\n') || 'No links yet.'));
  add('About me', 'neofetch', 'neofetch', 'System info, portfolio edition', () => pre(`  ╭──────────╮   guest@francis\n  │  F  S    │   ─────────────\n  │  </>     │   OS:      Portfolio OS 1.0\n  ╰──────────╯   Host:    TUP · BTVTED - Compro\n                 Shell:   francis-sh\n                 Stack:   HTML · CSS · JS · Java · Lua\n                 Theme:   ${root.dataset.theme}\n                 Uptime:  ${Math.round(performance.now() / 1000)}s`));
  // --- website
  add('Control the website', 'goto', 'goto <section>', `Scroll to: ${SECTIONS.join(', ')}`, a => {
    const s = (a[0] || '').toLowerCase(); if (!SECTIONS.includes(s)) return pre(`Usage: goto <${SECTIONS.join('|')}>`);
    document.getElementById(s).scrollIntoView({ behavior: 'smooth' }); return pre(`Scrolling to #${s} …`);
  });
  add('Control the website', 'theme', 'theme [dark|light]', 'Switch light/dark mode', a => { const t = a[0]; if (t === 'dark' || t === 'light') setTheme(t); else $('#theme-btn').click(); return pre(`Theme: ${root.dataset.theme}`); });
  add('Control the website', 'accent', 'accent', 'Change the accent color', () => { $('#accent-btn').click(); return pre('Accent color changed 🎨'); });
  add('Control the website', 'open', 'open <cv|tup|sti|tinajeros|project>', 'Open a popup on the site', a => {
    const q = a.join(' ').toLowerCase(); if (!q) return pre('Usage: open cv | tup | sti | tinajeros | <project name>');
    if (q === 'cv') { $('#cv-preview').click(); return pre('Opening CV …'); }
    if (MAPS[q]) { $('#journey-tabs [data-tab=edu]').click(); setTimeout(() => $$('.tl[data-map]').find(e => e.dataset.school.includes(MAPS[q]))?.click(), 80); return pre(`Opening map for ${q.toUpperCase()} …`); }
    const p = findProject(q); if (!p) return pre(`Nothing called "${q}". Try: projects`);
    $('#proj-filters [data-tab=All]').click(); setTimeout(() => $(`.card[data-i="${DATA.projects.indexOf(p)}"]`)?.click(), 80); return pre(`Opening ${p.title} …`);
  });
  add('Control the website', 'play', 'play <memory|quiz|sandbox>', 'Launch a mini-game or the code sandbox', a => {
    const g = { memory: openMemory, quiz: openQuiz, sandbox: openSandbox }[a[0]]; if (!g) return pre('Usage: play memory | quiz | sandbox'); g(); return pre(`Launching ${a[0]} …`);
  });
  add('Control the website', 'palette', 'palette', 'Open the quick-jump search (Ctrl+K)', () => { $('#palette-btn').click(); return pre('Opening palette …'); });
  add('Control the website', 'top', 'top', 'Scroll back to top', () => { scrollTo({ top: 0, behavior: 'smooth' }); return pre('Going up ⬆'); });
  add('Control the website', 'confetti', 'confetti', 'Celebrate 🎉', () => { confetti(); return pre('🎉'); });
  add('Control the website', 'matrix', 'matrix', 'Enter the matrix', () => { matrix(); return pre('Wake up, Neo…'); });
  // --- temporary chaos: changes the site for a few seconds, then it fixes itself
  const FX = {
    flip: ['Flips the page upside down', 6000], mirror: ['Mirrors the whole page', 6000], disco: ['Disco colors', 7000],
    shake: ['Earthquake!', 4000], invert: ['Inverts all colors', 5000], blur: ['Blurry vision', 5000],
    comic: ['Black & white manga / comic book mode', 10000],
    spin: ['Spins my photo', 6000], ghost: ['Page turns into a ghost', 6000], rainbow: ['Rainbow headings', 8000],
    wobble: ['Jelly mode', 6000], zoom: ['Zoom in/out breathing', 6000],
  };
  const TG = 'Temporary chaos 😈 (auto-fixes itself)';
  Object.entries(FX).forEach(([k, [d, ms]]) => add(TG, k, k, `${d} for ${ms / 1000}s`, () => {
    tempFx(k, ms); if (k === 'comic') comicBurst(); return pre(`${d}… back to normal in ${ms / 1000}s`);
  }));
  add(TG, 'chaos', 'chaos', 'Everything goes crazy for 10 seconds', () => { chaos(); return pre('💥 CHAOS MODE 💥 … back to normal in 10s'); });
  add('Permanent looks (saved until you type back)', 'back', 'back', 'Put everything back to normal', () => { backToNormal(); return pre('✨ Everything is back to normal.'); });
  Object.entries(PERM_FX).forEach(([k, d]) => add('Permanent looks (saved until you type back)', k, k, `${d}. Stays until you type back`, () => {
    setPerm(k); return pre(`${d} ✅ Saved on your browser, it stays even after a refresh.\nType "back" to put everything back to normal.`);
  }));  let gravityOn = false;
  add('Temporary chaos 😈 (auto-fixes itself)', 'gravity', 'gravity', 'Everything falls down, then floats back', () => {
    if (gravityOn) return pre('Already falling!'); gravityOn = true;
    const els = $$('.stat,.card,.skill,.facts div,.btn,.flip,.tl,.info-item,.fun-card,.chip,.float,.gb-item,.tabs button,h2,.hero h1,.avatar-wrap,.socials a');
    els.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.transition = `transform ${0.9 + Math.random()}s cubic-bezier(.5,0,1,.6) ${Math.random() * .5}s`;
      el.style.transform = `translate(${(Math.random() - .5) * 60}px,${innerHeight - r.top + 40}px) rotate(${(Math.random() - .5) * 90}deg)`; });
    setTimeout(() => els.forEach(el => { el.style.transition = 'transform 1.2s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; }), 3200);
    setTimeout(() => { els.forEach(el => { el.style.transition = ''; }); gravityOn = false; }, 4600);
    return pre('Gravity enabled 🍎 … it will undo itself.');
  });
  add('Temporary chaos 😈 (auto-fixes itself)', 'emojirain', 'emojirain [emoji]', 'Rain of emojis', a => {
    const em = a[0] || '🔥💜🚀⭐🎮'; const set = [...em];
    const ps = Array.from({ length: 70 }, () => ({ x: Math.random() * innerWidth, y: -Math.random() * innerHeight, v: 3 + Math.random() * 5, s: 20 + Math.random() * 26, e: set[Math.floor(Math.random() * set.length)] }));
    fxCanvas(4500, x => ps.forEach(p => { p.y += p.v; x.font = p.s + 'px serif'; x.fillText(p.e, p.x, p.y); })); return pre('🌧');
  });
  add('Permanent looks (saved until you type back)', 'reset', 'reset', 'Same as back', () => { backToNormal(); return pre('✨ Everything is back to normal.'); });
  // --- backend
  add('Backend (Firebase)', 'status', 'status', 'Is the backend connected?', () => pre(fbReady() ? '🟢 Firebase connected (Firestore live)' : '🟡 Firebase not connected yet. Using local storage on this device.'));
  add('Backend (Firebase)', 'visits', 'visits', 'Total site visits', () => { const n = $('#visit-count').textContent; return pre(n === '—' ? 'The visitor counter is not connected yet (Firebase offline or still loading).' : `👀 ${n} unique visitors (each person counted once)`); });
  add('Backend (Firebase)', 'likes', 'likes', 'Likes on each project', () => pre(DATA.projects.map(p => `${p.title.padEnd(18, '.')} ❤ ${likeCounts[slug(p.title)] || 0}`).join('\n')));
  add('Backend (Firebase)', 'like', 'like <project>', 'Like a project (saved to the database)', a => {
    const p = findProject(a.join(' ')); if (!p) return pre('Usage: like <project name>. Try: projects');
    if (liked[slug(p.title)]) return pre(`You already liked ${p.title}. Use: unlike ${p.title.toLowerCase()}`);
    $('#proj-filters [data-tab=All]').click(); const b = $(`.like[data-id="${slug(p.title)}"]`); b?.click(); return pre(`❤ Liked ${p.title}`);
  });
  add('Backend (Firebase)', 'unlike', 'unlike <project>', 'Remove your like from a project', a => {
    const p = findProject(a.join(' ')); if (!p) return pre('Usage: unlike <project name>. Try: projects');
    if (!liked[slug(p.title)]) return pre(`You haven't liked ${p.title}.`);
    $('#proj-filters [data-tab=All]').click(); $(`.like[data-id="${slug(p.title)}"]`)?.click(); return pre(`💔 Unliked ${p.title}`);
  });
  add('Backend (Firebase)', 'guestbook', 'guestbook', 'Read the latest guestbook entries', async () => {
    let l = LS.get('guestbook', []); if (fbReady()) { try { l = await window.FB.loadGuests(); } catch (e) { } }
    return pre(l.slice(0, 8).map(g => `${g.emoji || '💬'} ${g.name}: ${g.msg}`).join('\n') || 'No entries yet. Be the first: sign <message>');
  });
  add('Backend (Firebase)', 'sign', 'sign <message>', 'Sign my guestbook from the terminal', async a => {
    const m = a.join(' ').trim(); if (!m) return pre('Usage: sign <your message>');
    try { await saveGuestEntry({ name: 'Terminal visitor', msg: m.slice(0, 200), emoji: '💻', t: Date.now() }); gbLoad(); return pre('✍ Signed! Check the Guestbook section.'); } catch (e) { return pre('Could not save, try again.'); }
  });
  add('Backend (Firebase)', 'send', 'send <message>', 'Send me a private message', async a => {
    const m = a.join(' ').trim(); if (!m) return pre('Usage: send <your message>');
    if (fbReady()) { try { await window.FB.saveMessage({ name: 'Terminal visitor', email: 'terminal@visitor', message: m.slice(0, 2000) }); return pre('✅ Message sent to Francis!'); } catch (e) { return pre('Could not send.'); } }
    location.href = `mailto:${DATA.email}?subject=${encodeURIComponent('Message from your portfolio terminal')}&body=${encodeURIComponent(m)}`; return pre('Backend not connected, opening your email app instead …');
  });
  // --- fun / system
  add('Fun & system', 'joke', 'joke', 'A programmer joke', () => pre(['Why do programmers prefer dark mode? Because light attracts bugs.', 'There are 10 types of people: those who understand binary and those who don\'t.', 'A SQL query walks into a bar, sees two tables and asks: "Can I join you?"', '!false: it\'s funny because it\'s true.'][Math.floor(Math.random() * 4)]));
  add('Fun & system', 'echo', 'echo <text>', 'Repeat after me', a => pre(a.join(' ')));
  add('Fun & system', 'date', 'date', 'Current date and time', () => pre(new Date().toString()));
  add('Fun & system', 'history', 'history', 'Commands you typed', () => pre(hist.map((h, i) => `${i + 1}  ${h}`).join('\n') || 'Empty'));
  add('Fun & system', 'clear', 'clear', 'Clear the screen', () => { out.innerHTML = ''; return null; });
  add('Fun & system', 'exit', 'exit', 'Close the terminal', () => { closeDock(); return null; });
  add('Fun & system', 'sudo', 'sudo', '???', () => pre('Nice try 😏 permission denied.'));
  add('Fun & system', 'help', 'help', 'Show all commands', () => {
    const groups = {}; Object.values(C).forEach(c => (groups[c.group] ||= []).push(c));
    return Object.entries(groups).map(([g, l]) => `<div class="hl"><b>${g}</b>${l.map(c => `<div><code data-run="${c.usage.split(' ')[0]}">${esc(c.usage)}</code><span>${esc(c.desc)}</span></div>`).join('')}</div>`).join('') + '<div class="dim2">Tip: click any command, use ↑/↓ for history, Tab to autocomplete.</div>';
  });

  async function run(line) {
    const v = line.trim(); if (!v) return; hist.push(v); hi = hist.length;
    print(`<span class="dim">guest@francis:~$</span> ${esc(v)}`);
    const [name, ...args] = v.split(/\s+/); const c = C[name.toLowerCase()];
    if (!c) return print(`<pre>Command not found: ${esc(name)}. Type <b>help</b> to view commands.</pre>`);
    const r = await c.fn(args); if (r) print(r);
  }
  const closeDock = () => { dock.remove(); document.body.classList.remove('term-open'); };
  $('#td-x').onclick = closeDock;
  $('#td-min').onclick = () => dock.classList.toggle('min');
  $('#td-chips').innerHTML = ['help', 'about', 'skills', 'projects', 'goto projects', 'theme', 'confetti', 'visits', 'play memory', 'play sandbox'].map(c => `<button data-run="${c}">${c}</button>`).join('');
  dock.addEventListener('click', e => { const b = e.target.closest('[data-run]'); if (b) { const cmd = b.dataset.run; if (b.tagName === 'CODE' && C[cmd]?.usage.includes('<')) { inp.value = cmd + ' '; inp.focus(); } else run(cmd); } else if (!e.target.closest('button,input')) inp.focus(); });
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const v = inp.value; inp.value = ''; run(v); }
    if (e.key === 'ArrowUp' && hist.length) { hi = Math.max(0, hi - 1); inp.value = hist[hi]; e.preventDefault(); }
    if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault(); }
    if (e.key === 'Tab') { e.preventDefault(); const m = Object.keys(C).filter(k => k.startsWith(inp.value.toLowerCase())); if (m.length === 1) inp.value = m[0] + ' '; else if (m.length) print(`<pre>${m.join('  ')}</pre>`); }
    e.stopPropagation();
  });
  print('Welcome! 👋 Type <b>help</b> to view all commands, or click a shortcut above.');
  print('You can control this website from here: <code>goto projects</code>, <code>theme light</code>, <code>play memory</code> … and talk to the backend: <code>sign hello!</code>, <code>visits</code>, <code>send hi</code>.');
  setTimeout(() => inp.focus(), 100);
}

/* ---------- memory match ---------- */
function openMemory() {
  const items = [['🌐', 'HTML'], ['🎨', 'CSS'], ['⚡', 'JS'], ['☕', 'Java'], ['🎮', 'Roblox'], ['🌙', 'Lua']];
  const deck = [...items, ...items].sort(() => Math.random() - .5);
  const best = LS.get('memBest', null);
  openModal(`<h3 style="margin:0 0 6px">🧠 Memory Match</h3><p>Moves: <b id="mm">0</b> · Time: <b id="mt">0</b>s · Best: <b>${best ? best + ' moves' : '–'}</b></p><div class="mem" id="mem">${deck.map((d, i) => `<button class="mc" data-k="${d[1]}"><span class="front">?</span><span class="back">${d[0]}<small>${d[1]}</small></span></button>`).join('')}</div><button class="btn ghost" id="mem-reset" style="margin-top:14px">↻ Restart</button>`);
  let first = null, lock = false, moves = 0, matched = 0, sec = 0;
  const timer = setInterval(() => { if (!$('#mt')) return clearInterval(timer); $('#mt').textContent = ++sec; }, 1000);
  $('#mem').addEventListener('click', e => {
    const c = e.target.closest('.mc'); if (!c || lock || c.classList.contains('flip') || c.classList.contains('done')) return;
    c.classList.add('flip');
    if (!first) { first = c; return; }
    moves++; $('#mm').textContent = moves;
    if (first.dataset.k === c.dataset.k) {
      first.classList.add('done'); c.classList.add('done'); first = null; matched++;
      if (matched === 6) { clearInterval(timer); toast(`🎉 You won in ${moves} moves!`); if (!best || moves < best) LS.set('memBest', moves); }
    } else { lock = true; setTimeout(() => { first.classList.remove('flip'); c.classList.remove('flip'); first = null; lock = false; }, 800); }
  });
  $('#mem-reset').onclick = () => { clearInterval(timer); openMemory(); };
}

/* ---------- quiz ---------- */
function openQuiz() {
  const Q = [
    ['Which university am I studying at?', ['UP Diliman', 'TUP', 'PUP', 'DLSU'], 1],
    ['What is my course?', ['BSIT', 'BTVTED - Compro', 'BSCS', 'BSA'], 1],
    ['Which game am I building on Roblox?', ['The Alternates', 'Adopt Me', 'Brookhaven', 'Doors'], 0],
    ['Where did I do my ICT work immersion?', ['SM Mall', 'STI College Caloocan', 'City Hall', 'BPO'], 1],
    ['What was my first job?', ['Barista', 'Cashier at a bank', 'Programmer', 'Driver'], 0],
  ];
  let i = 0, score = 0;
  const show = () => {
    if (i >= Q.length) { const msg = score === 5 ? 'Perfect! You know me well 🏆' : score >= 3 ? 'Nice one! 👏' : 'Time to read my About section 😄'; return $('#modal-body').innerHTML = `<div style="text-align:center;padding:20px 0"><div style="font-size:3.5rem">${score === 5 ? '🏆' : '🎯'}</div><h3>${score} / ${Q.length}</h3><p>${msg}</p><button class="btn primary" id="q-again">Play again</button></div>`, $('#q-again').onclick = () => { i = 0; score = 0; show(); }; }
    const [q, opts, ans] = Q[i];
    $('#modal-body').innerHTML = `<small class="eyebrow">Question ${i + 1} of ${Q.length}</small><h3>${q}</h3><div class="quiz">${opts.map((o, k) => `<button class="qo" data-k="${k}">${o}</button>`).join('')}</div>`;
    $$('.qo').forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === ans; if (ok) score++;
      $$('.qo').forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      setTimeout(() => { i++; show(); }, 900);
    });
  };
  openModal('<div></div>'); show();
}

/* ---------- code sandbox (online compiler + challenges) ---------- */
const CHALLENGES = [
  { name: 'Free play', code: '// Write JavaScript, then press Run ▶\nconst name = "World";\nconsole.log("Hello, " + name + "!");\n\nfor (let i = 1; i <= 3; i++) {\n  console.log("Count:", i);\n}\n' },
  { name: '1 · Sum of two numbers', fn: 'sum', code: '// Return the sum of a and b\nfunction sum(a, b) {\n  // your code here\n}\n', tests: [[[2, 3], 5], [[10, -4], 6], [[0, 0], 0], [[1.5, 2.5], 4]] },
  { name: '2 · Reverse a string', fn: 'reverse', code: '// Return the string reversed: "abc" → "cba"\nfunction reverse(str) {\n  // your code here\n}\n', tests: [[['abc'], 'cba'], [['Francis'], 'sicnarF'], [[''], ''], [['a'], 'a']] },
  { name: '3 · Even or odd', fn: 'isEven', code: '// Return true if n is even, otherwise false\nfunction isEven(n) {\n  // your code here\n}\n', tests: [[[2], true], [[7], false], [[0], true], [[-4], true]] },
  { name: '4 · Find the largest', fn: 'largest', code: '// Return the biggest number in the array\nfunction largest(arr) {\n  // your code here\n}\n', tests: [[[[3, 9, 2]], 9], [[[-5, -1, -9]], -1], [[[7]], 7]] },
  { name: '5 · FizzBuzz', fn: 'fizzbuzz', code: '// n % 3 → "Fizz", n % 5 → "Buzz", both → "FizzBuzz", else the number as a string\nfunction fizzbuzz(n) {\n  // your code here\n}\n', tests: [[[3], 'Fizz'], [[5], 'Buzz'], [[15], 'FizzBuzz'], [[7], '7'], [[30], 'FizzBuzz']] },
  { name: '6 · Count vowels', fn: 'countVowels', code: '// Count the vowels (a, e, i, o, u) in the string\nfunction countVowels(s) {\n  // your code here\n}\n', tests: [[['hello'], 2], [['Francis'], 2], [['xyz'], 0], [['AEIOU'], 5]] },
];
const HTML_STARTER = '<!-- HTML + CSS + JS live preview -->\n<style>\n  body { font-family: sans-serif; text-align: center; padding: 30px; background: #111; color: #fff; }\n  button { padding: 10px 22px; border: 0; border-radius: 10px; background: #8b5cf6; color: #fff; font-size: 16px; cursor: pointer; }\n</style>\n\n<h1 id="title">Hello! 👋</h1>\n<button onclick="change()">Click me</button>\n\n<script>\n  function change() {\n    document.getElementById("title").textContent = "You clicked it! 🎉";\n  }\n<\/script>\n';

function openSandbox() {
  let mode = 'js', ci = LS.get('sbChallenge', 0); if (!CHALLENGES[ci]) ci = 0;
  const saved = LS.get('sbCode', {});
  openModal(`<h3 style="margin:0 0 4px">🧪 Code Sandbox</h3><p style="margin-bottom:10px">Write real JavaScript and run it right here. Pick a challenge to test your coding knowledge!</p>
  <div class="sb-top"><div class="tabs" id="sb-tabs"><button class="active" data-m="js">JavaScript</button><button data-m="html">HTML / CSS / JS</button></div>
  <select id="sb-ch">${CHALLENGES.map((c, i) => `<option value="${i}" ${i === ci ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
  <div class="sb-main"><div class="sb-left"><textarea id="sb-code" class="sb-code" spellcheck="false"></textarea>
  <div class="sb-actions"><button class="btn primary" id="sb-run">▶ Run code</button><button class="btn ghost" id="sb-reset">↺ Reset</button><small>Ctrl + Enter to run</small></div></div>
  <div class="sb-right"><div id="sb-result" class="sb-result"></div><pre id="sb-out" class="sb-out">Output will show here…</pre><iframe id="sb-prev" class="sb-prev" sandbox="allow-scripts" title="preview" hidden></iframe></div></div>`, true);
  $('#modal-box').classList.add('full');

  const code = $('#sb-code'), out = $('#sb-out'), res = $('#sb-result'), prev = $('#sb-prev');
  const load = () => { const key = mode === 'html' ? 'html' : 'js' + ci; code.value = saved[key] ?? (mode === 'html' ? HTML_STARTER : CHALLENGES[ci].code); res.innerHTML = ''; out.textContent = 'Output will show here…'; prev.hidden = mode !== 'html'; out.hidden = mode === 'html'; $('#sb-ch').hidden = mode === 'html'; };
  const keep = () => { saved[mode === 'html' ? 'html' : 'js' + ci] = code.value; LS.set('sbCode', saved); };
  code.addEventListener('input', keep);
  code.addEventListener('keydown', e => {
    if (e.key === 'Tab') { e.preventDefault(); const s = code.selectionStart; code.setRangeText('  ', s, code.selectionEnd, 'end'); keep(); }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    e.stopPropagation();
  });
  $('#sb-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#sb-tabs button').forEach(x => x.classList.remove('active')); b.classList.add('active'); mode = b.dataset.m; load(); });
  $('#sb-ch').onchange = e => { ci = +e.target.value; LS.set('sbChallenge', ci); load(); };
  $('#sb-reset').onclick = () => { delete saved[mode === 'html' ? 'html' : 'js' + ci]; LS.set('sbCode', saved); load(); };
  $('#sb-run').onclick = run;

  let listener = null, timer = null;
  function run() {
    if (mode === 'html') { prev.srcdoc = code.value; return; }
    const ch = CHALLENGES[ci]; out.textContent = 'Running…'; res.innerHTML = '';
    const frame = document.createElement('iframe'); frame.sandbox = 'allow-scripts'; frame.style.display = 'none';
    const safe = s => JSON.stringify(s).replace(/</g, '\\u003c');
    frame.srcdoc = `<script>
      const send = m => parent.postMessage(m, '*'); const logs = [];
      const fmt = a => a.map(x => typeof x === 'string' ? x : (()=>{try{return JSON.stringify(x)}catch(e){return String(x)}})()).join(' ');
      console.log = (...a) => logs.push(fmt(a)); console.error = (...a) => logs.push('❌ ' + fmt(a)); console.warn = (...a) => logs.push('⚠️ ' + fmt(a));
      try {
        const user = ${safe(code.value)}, fn = ${safe(ch.fn || '')}, tests = ${safe(ch.tests || null)};
        const f = (0, eval)(user + (fn ? '\\n;typeof ' + fn + " === 'function' ? " + fn + ' : undefined' : ''));
        let results = null;
        if (tests) {
          if (typeof f !== 'function') throw new Error('Function ' + fn + ' is not defined');
          results = tests.map(([args, want]) => { let got, err; try { got = f(...args); } catch (e) { err = String(e); } return { args, want, got: err ? undefined : got, err, ok: !err && JSON.stringify(got) === JSON.stringify(want) }; });
        }
        send({ done: true, logs, results });
      } catch (e) { send({ done: true, logs, error: String(e) }); }
    <\/script>`;
    clearTimeout(timer); if (listener) removeEventListener('message', listener);
    const end = () => { clearTimeout(timer); removeEventListener('message', listener); frame.remove(); };
    listener = e => {
      if (e.source !== frame.contentWindow || !e.data || !e.data.done) return; end();
      const d = e.data; out.textContent = (d.logs.join('\n') || '(no console output)') + (d.error ? `\n\n❌ ${d.error}` : '');
      if (d.results) {
        const pass = d.results.filter(r => r.ok).length, all = d.results.length;
        res.innerHTML = `<div class="sb-score ${pass === all ? 'ok' : ''}">${pass === all ? '🎉 All tests passed!' : `${pass} / ${all} tests passed`}</div>` +
          d.results.map(r => `<div class="sb-t ${r.ok ? 'ok' : 'bad'}">${r.ok ? '✔' : '✘'} <code>${esc(CHALLENGES[ci].fn)}(${esc(r.args.map(a => JSON.stringify(a)).join(', '))})</code> → expected <code>${esc(JSON.stringify(r.want))}</code>${r.ok ? '' : `, got <code>${esc(r.err || JSON.stringify(r.got) || 'undefined')}</code>`}</div>`).join('');
        if (pass === all) { confetti(); const done = LS.get('sbDone', {}); done[ci] = 1; LS.set('sbDone', done); }
      }
    };
    addEventListener('message', listener);
    timer = setTimeout(() => { end(); out.textContent = '⏱ Timed out after 3 seconds. Do you have an infinite loop?'; }, 3000);
    document.body.appendChild(frame);
  }
  load();
}

/* ---------- palette: add new commands ---------- */
cmds.push(
  { n: 'Open terminal', k: 'play', f: openTerminal },
  { n: 'Play memory match', k: 'play', f: openMemory },
  { n: 'Take the quiz', k: 'play', f: openQuiz },
  { n: 'Open code sandbox', k: 'play', f: openSandbox },
  { n: 'Change accent color', k: 'theme', f: () => $('#accent-btn').click() },
  { n: 'Go to Guestbook', k: 'section', f: () => location.hash = 'guestbook' },
);



/* ---------- Discord + Spotify profile card popups ---------- */
const ROBLOX_URL = () => (DATA.projects.find(p => p.cat === 'Roblox') || {}).url || '#';
function cardTabs(root, ids) {
  root.querySelectorAll('.pc-tabs button').forEach(b => b.onclick = () => {
    root.querySelectorAll('.pc-tabs button').forEach(x => x.classList.toggle('on', x === b));
    ids.forEach(i => root.querySelector('#' + i).hidden = i !== b.dataset.t);
  });
}
function linkRows() {
  return DATA.socials.filter(s => (s.url && !s.url.startsWith('tel')) || s.popup).filter(s => s.popup !== 'discord')
    .map(s => s.popup ? `<a class="pc-row" href="#" data-popup="${s.popup}"><span class="rw"><i style="color:${s.color}">${ICONS[s.ic]}</i>${s.name}</span><em>View ›</em></a>`
      : `<a class="pc-row" href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}><span class="rw"><i style="color:${s.color}">${ICONS[s.ic]}</i>${s.label || s.name}</span><em>Open ↗</em></a>`).join('');
}

function openDiscord() {
  const D = DATA.discord, link = D.id ? `https://discord.com/users/${D.id}` : '';
  openModal(`<div class="pc dc" id="pc">
    <div class="pc-banner dc-b"></div>
    <div class="pc-avatar"><div class="av" role="img" aria-label="${esc(D.name)}"></div><i class="pc-dot dnd" title="Do not disturb"></i></div>
    <div class="pc-bubble">🎮 Developing The Alternates</div>
    <div class="pc-body">
      <h3>${esc(D.name)}</h3>
      <div class="pc-sub">${esc(D.handle)} · Do Not Disturb</div>
      <div class="pc-actions">
        ${link ? `<a class="pc-btn dcb" href="${link}" target="_blank" rel="noopener">💬 Open in Discord</a>` : ''}
        <button class="pc-btn ${link ? 'sec' : 'dcb'}" id="dc-copy">📋 Copy username</button>
      </div>
      <div class="pc-tabs"><button class="on" data-t="t1">Profile</button><button data-t="t2">Activity</button><button data-t="t3">Links</button></div>
      <div id="t1">
        <div class="pc-sec"><small>About me</small><div>BTVTED - Compro student at TUP. Aspiring programmer, solo Roblox developer and hardware tinkerer.</div></div>
        <div class="pc-sec"><small>Member since</small><div>${esc(D.since)}</div></div>
        <div class="pc-sec"><small>Connections</small>
          <a class="pc-row" href="#" data-popup="spotify"><span><b class="spot-dot">♫</b> ${esc(D.name)}</span><em>Spotify ›</em></a></div>
      </div>
      <div id="t2" hidden>
        <div class="pc-sec"><small>Playing a game</small>
          <div class="act"><img src="assets/alternates.png" alt="The Alternates"><div><b>The Alternates</b><span>Roblox · Alpha</span><span>Solo-developing the lobby and maze</span></div></div>
          <a class="pc-btn dcb" style="margin-top:10px;display:inline-block" href="${ROBLOX_URL()}" target="_blank" rel="noopener">🎮 View on Roblox</a></div>
      </div>
      <div id="t3" hidden><div class="pc-sec"><small>Find me elsewhere</small>${linkRows()}</div></div>
      <p class="pc-note">${link ? 'Opens my profile in the Discord app if you have it, or in your browser if you don\'t.' : 'Add me on Discord using the username above.'}</p>
    </div></div>`);
  $('#dc-copy').onclick = () => { navigator.clipboard?.writeText(D.handle); toast('📋 Discord username copied!'); };
  cardTabs($('#pc'), ['t1', 't2', 't3']);
}

/* ---------- Spotify player (real Spotify embed, keeps playing after the card is closed) ---------- */
const SP = { api: null, ctrl: null, idx: -1, lastPos: 0, paused: true };
function spLoadApi(cb) {
  if (SP.api) return cb(SP.api);
  (window._spCbs ||= []).push(cb);
  if (window._spLoading) return; window._spLoading = true;
  window.onSpotifyIframeApiReady = api => { SP.api = api; window._spCbs.forEach(f => f(api)); window._spCbs = []; };
  const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
  s.onerror = () => toast('⚠️ Could not load Spotify. Check your internet.'); document.body.appendChild(s);
}
function spMarkRows() {
  $$('.trk[data-i]').forEach(r => r.classList.toggle('on', +r.dataset.i === SP.idx));
  const t = DATA.spotify.tracks[SP.idx], v = $('#sp-vibe');
  if (t && v) { $('#sp-art').src = t[2]; $('#sp-t').textContent = t[0]; $('#sp-a').textContent = t[1]; v.classList.toggle('live', !SP.paused); const lb = v.querySelector('small'); if (lb) lb.textContent = 'NOW VIBING'; }
}
function spBuildMini() {
  if ($('#np')) return;
  const el = document.createElement('div'); el.id = 'np';
  el.innerHTML = `<div class="np-top"><img id="np-art" alt=""><div class="np-meta"><small id="np-state">NOW PLAYING</small><b id="np-title"></b><span id="np-artist"></span></div>
    <button id="np-pp2" class="min-only" title="Play / pause">⏸</button><button id="np-min" title="Minimize">–</button><button id="np-x" title="Close">✕</button></div>
    <div class="np-ctl"><button id="np-pp" class="big" title="Play / pause">⏸</button><button id="np-open" title="Open my songs">Songs</button></div>
    <div class="np-click">👇 Tap ▶ on the Spotify bar below to start the song.</div><div id="np-embed"></div><small class="np-hint">Log in to Spotify in your browser to hear full songs (otherwise 30-second previews).</small>`;
  document.body.appendChild(el);
  $('#np-x').onclick = () => { try { SP.ctrl && SP.ctrl.pause(); } catch (e) { } el.remove(); SP.ctrl = null; SP.creating = false; SP.want = null; clearInterval(SP.nt); SP.idx = -1; spMarkRows(); };
  $('#np-min').onclick = () => { const m = el.classList.toggle('min'); $('#np-min').textContent = m ? '▢' : '–'; $('#np-min').title = m ? 'Expand' : 'Minimize'; };
  $('#np-pp2').onclick = () => $('#np-pp').click();
  $('#np-pp').onclick = () => { if (!SP.ctrl) return spPlay(Math.max(0, SP.idx)); SP.userPaused = !SP.paused; SP.ctrl.togglePlay(); };
  $('#np-open').onclick = openSpotify;
}
function spShow(t) {
  spBuildMini(); $('#np-art').src = t[2]; $('#np-title').textContent = t[0]; $('#np-artist').textContent = t[1];
}
function spSetState(paused) { // true = paused, false = playing, null = loading
  SP.paused = paused === true; const t = paused === null ? '⏳' : paused ? '▶' : '⏸';
  ['#np-pp', '#np-pp2'].forEach(s => { const b = $(s); if (b) b.textContent = t; });
  const st = $('#np-state'); if (st) st.textContent = paused === null ? 'LOADING…' : paused ? 'PAUSED' : 'NOW PLAYING';
  const np = $('#np'); if (np) { np.classList.toggle('playing', paused === false); if (paused !== null) np.classList.remove('needs-click'); }
  const v = $('#sp-vibe'); if (v) v.classList.toggle('live', paused === false);
}function spNudge(uri) { // keep asking Spotify to play until it really does (it ignores play() while loading)
  clearInterval(SP.nt); let n = 0;
  SP.nt = setInterval(() => {
    n++;
    if (SP.want !== uri || !SP.ctrl || SP.userPaused || n > 16) return clearInterval(SP.nt);
    const a = SP.actual; if (a && a.playingURI === uri && !a.isPaused) return clearInterval(SP.nt);
    try { SP.ctrl.play(); } catch (e) { }
    if (n === 6 && $('#np')) { $('#np').classList.add('needs-click'); spSetState(true); } // still not playing: ask for one tap on Spotify's own button
  }, 700);
}
function spOnUpdate(e) {
  const d = e.data; if (!$('#np')) return; SP.actual = d;
  if (d.playingURI && d.playingURI !== SP.want) return; // still showing the previous song
  spSetState(d.isPaused);
}
function spPlay(i) {
  const T = DATA.spotify.tracks; SP.idx = ((i % T.length) + T.length) % T.length; const t = T[SP.idx], uri = 'spotify:track:' + t[3];
  SP.want = uri; SP.userPaused = false; SP.actual = null; SP.lastPos = 0; spShow(t); spSetState(null); spMarkRows(); $('#np').classList.remove('needs-click');
  spLoadApi(api => {
    if (SP.want !== uri) return;
    if (SP.ctrl) { SP.ctrl.loadUri(uri); return spNudge(uri); } // one persistent Spotify player: once you tap its ▶ once, Next/Prev keep playing
    if (SP.creating) return; SP.creating = true;
    const holder = $('#np-embed'); if (!holder) { SP.creating = false; return; }
    api.createController(holder, { uri, width: '100%', height: 80 }, ctrl => {
      SP.creating = false; SP.ctrl = ctrl;
      ctrl.addListener('ready', () => { if (SP.want) ctrl.play(); });
      ctrl.addListener('playback_update', spOnUpdate);
      if (SP.want !== uri) ctrl.loadUri(SP.want); // user pressed Next while it was loading
      spNudge(SP.want);
    });
  });
}
function openSpotify() {
  const S = DATA.spotify, has = !!S.url, T = S.tracks, artists = new Set(T.map(t => t[1])).size, cur = T[Math.max(0, SP.idx)];
  const rows = T.map((t, i) => `<div class="trk" data-i="${i}" tabindex="0" role="button"><b class="n">${i + 1}</b><b class="pl">▶</b><img src="${t[2]}" alt=""><div><span>${esc(t[0])}</span><em>${esc(t[1])}</em></div><i class="eq"><u></u><u></u><u></u></i><a class="ext" href="https://open.spotify.com/track/${t[3]}" target="_blank" rel="noopener" title="Open in Spotify">↗</a></div>`).join('');
  openModal(`<div class="pc sp" id="pc">
    <div class="pc-banner sp-b"><div class="sp-bars"><u></u><u></u><u></u><u></u><u></u><u></u><u></u></div></div>
    <div class="pc-avatar"><div class="av" role="img" aria-label="${esc(S.name)}"></div></div>
    <div class="pc-body">
      <small class="sp-kind">PROFILE</small>
      <h3>${esc(S.name)}</h3>
      <div class="pc-sub">🎧 ${T.length} favorite songs · ${artists} artists</div>
      <div class="chips"><span>OPM</span><span>Pinoy acoustic</span><span>Pinoy pop / rock</span><span>Late-night vibes</span></div>
      <div class="pc-actions">
        <button class="pc-btn spb" id="sp-all">▶ Play my songs</button>
        <button class="pc-btn sec2" id="sp-shuffle">🔀 Shuffle</button>
        ${has ? `<a class="pc-btn sec2" href="${S.url}" target="_blank" rel="noopener">Open Spotify ↗</a>` : ''}
      </div>
      <div class="vibe ${SP.paused ? '' : 'live'}" id="sp-vibe"><img id="sp-art" src="${cur[2]}" alt=""><div><small>${SP.idx >= 0 ? 'NOW VIBING' : 'UP FIRST'}</small><b id="sp-t">${esc(cur[0])}</b><span id="sp-a">${esc(cur[1])}</span></div></div>
      <div class="pc-tabs"><button class="on" data-t="t1">Top tracks</button><button data-t="t2">Playlist</button></div>
      <div id="t1" class="trks">${rows}</div>
      <div id="t2" hidden>${S.playlist ? `<iframe class="sp-embed" src="${S.playlist}" allow="encrypted-media" loading="lazy" title="Spotify"></iframe>` : '<div class="pc-sec"><small>Playlist</small><div>🎶 My playlist player will show up here soon.</div></div>'}</div>
      <p class="pc-note">Tap a song to play it right here. The music keeps playing in the corner after you close this card.</p>
    </div></div>`);
  cardTabs($('#pc'), ['t1', 't2']); spMarkRows();
  $('#sp-all').onclick = () => spPlay(Math.max(0, SP.idx));
  $('#sp-shuffle').onclick = () => { const i = Math.floor(Math.random() * T.length); spPlay(i); toast(`🔀 ${T[i][0]}`); };
  $('#t1').addEventListener('click', e => { if (e.target.closest('.ext')) return; const r = e.target.closest('.trk'); if (r) spPlay(+r.dataset.i); });
  $('#t1').addEventListener('keydown', e => { if (e.key === 'Enter') { const r = e.target.closest('.trk'); if (r) spPlay(+r.dataset.i); } });
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-popup]'); if (!a) return; e.preventDefault();
  ({ discord: openDiscord, spotify: openSpotify })[a.dataset.popup]?.();
});

/* ---------- privacy notice ---------- */
function openPrivacy() {
  openModal(`<h3 style="margin:0 0 6px">🔒 Privacy notice</h3><p>This is a personal portfolio. Here is exactly what it does with your data.</p>
  <div class="priv">
    <h4>What I collect</h4>
    <ul>
      <li><b>Visitor counter:</b> a scrambled (hashed) version of your IP address and a random device ID, only to count each visitor once. Your real IP address is never saved or shown, and the hashes can't be read by anyone visiting the site.</li>
      <li><b>Contact form / terminal "send":</b> the name, email and message you type, so I can reply. Only I can read these.</li>
      <li><b>Guestbook:</b> the name and message you choose to sign with. These are public.</li>
      <li><b>Likes:</b> a number per project. Your like is remembered on your device.</li>
    </ul>
    <h4>Saved on your device (localStorage)</h4>
    <p>Your theme, accent color, likes, saved effects (big / tiny / retro), sandbox code, game scores and a random device ID. Clear your browser data to remove them.</p>
    <h4>Other services this site loads</h4>
    <p>Google Fonts (fonts), Spotify (music player), Firebase by Google (database for messages, guestbook, likes and the visitor counter), ipify.org (to read your IP address once so I can count each visitor only once), and GitHub Pages (hosting). They may process your IP address under their own policies.</p>
    <h4>What I don't do</h4>
    <p>No ads, no selling or sharing your data, no tracking across other sites.</p>
    <h4>Your rights</h4>
    <p>You can ask me to see or delete your message or guestbook entry any time: <a href="mailto:${DATA.email}">${DATA.email}</a>. Under the Philippine Data Privacy Act (RA 10173) you have the right to access, correct and delete your personal data.</p>
  </div>`);
}
$('#privacy-btn').onclick = openPrivacy;
cmds.push({ n: 'Privacy notice', k: 'info', f: openPrivacy });
