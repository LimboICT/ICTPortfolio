/* =====================================================
   EDIT YOUR CONTENT HERE. The page builds itself from this.
   ===================================================== */
const DATA = {
  email: 'francisjosephreyes0919@gmail.com',
  typed: ['Computer Programming Student', 'Aspiring Developer', 'Hardware Troubleshooter', 'Lifelong Learner'],
  // Links left as '' are hidden automatically. Paste your real URL to show one.
  socials: [
    { name: 'Email', ic: 'mail', color: '#8b5cf6', url: 'mailto:francisjosephreyes0919@gmail.com' },
    { name: 'Call me', label: '+63 976 032 0281', ic: 'phone', color: '#10b981', url: 'tel:+639760320281' },
    { name: 'GitHub', ic: 'github', color: '#a78bfa', url: 'https://github.com/LimboICT' },
    { name: 'Facebook', ic: 'facebook', color: '#1877f2', url: 'https://www.facebook.com/fj0919' },
    { name: 'Instagram', ic: 'instagram', color: '#e1306c', url: 'https://www.instagram.com/l1mb009/' },
    { name: 'Discord', ic: 'discord', color: '#5865f2', popup: 'discord' },
    { name: 'Spotify', ic: 'spotify', color: '#1ed760', popup: 'spotify' },
    { name: 'Telegram', ic: 'telegram', color: '#26a5e4', url: '' },
  ],  // Spotify: url = your profile link; playlist = embed link (open a playlist > Share > Embed, copy the src); tracks = [['Song','Artist'], ...]
  spotify: { name: 'Limbo', url: '', playlist: '', tracks: [
    ['Paraluman', 'Adie', 'assets/tracks/paraluman.jpg', '2jbf9EytR7fzpSrPWAYCf9'],
    ['Tahanan', 'Adie', 'assets/tracks/tahanan.jpg', '5CUQnKjA6nlteCnxMKsjIu'],
    ['Kabisado', 'IV OF SPADES', 'assets/tracks/kabisado.jpg', '4z928BtE4j1bjhcX9RU44M'],
    ['Pag-ibig ng Ikaw at Ako', 'Earl Agustin', 'assets/tracks/pagibig.jpg', '1GqZU8Isnm4Bwx7V3na5tO'],
    ['Binhi', 'Arthur Nery', 'assets/tracks/binhi.jpg', '092cPwFlwBXdB3QF3X469W'],
    ['Tibok', 'Earl Agustin', 'assets/tracks/tibok.jpg', '2Dhdu4YB3y5U3RiIcCJduv'],
    ['Uhaw', 'Dilaw', 'assets/tracks/uhaw.jpg', '5SyigMsSY8uAV1m27fhnLD'],
  ] },
  discord: { name: 'Limbo', handle: 'l1.mb0.', since: '19 Nov 2020', id: '' /* paste your Discord user ID here to enable "Open in Discord" */ },  about: [
    { ico: '🎓', title: 'Honors student', back: 'Graduate Honors in Grade 11 & 12 at STI, and Yearly Honor in Grade 10.' },
    { ico: '💻', title: 'Experienced programmer', back: 'Hands-on experience with HTML, CSS and Java from school projects and work immersion.' },
    { ico: '🛠', title: 'Fixer', back: 'I enjoy troubleshooting hardware and installing software.' },
    { ico: '🎯', title: 'Goal', back: 'Grow into a professional programmer and tech educator.' },
  ],
  skills: {
    tech: [
      { name: 'Computer Programming', lvl: 80, note: 'Logic, problem solving and the fundamentals of coding.' },
      { name: 'HTML', lvl: 60, note: 'Semantic structure for web pages.' },
      { name: 'CSS', lvl: 50, note: 'Layouts, styling and responsive design.' },
      { name: 'Java', lvl: 30, note: 'Core syntax and object-oriented basics.' },
      { name: 'Microsoft Office', lvl: 40, note: 'Word, Excel and PowerPoint for school and work.' },
      { name: 'Hardware Troubleshooting', lvl: 60, note: 'Diagnosing and fixing common PC problems.' },
      { name: 'Software Installation', lvl: 60, note: 'Setting up OS, drivers and applications.' },
    ],
    soft: [
      { name: 'Adaptability', lvl: 70, note: 'I pick up new tools and environments quickly.' },
      { name: 'Time Management', lvl: 60, note: 'Balancing school, work immersion and projects.' },
      { name: 'Communication', lvl: 50, note: 'Clear with teammates, supervisors and customers.' },
      { name: 'Teamwork', lvl: 60, note: 'Happy to share the load and support the team.' },
    ],
  },
  journey: {
    edu: [
      { time: '2026 – Present', title: 'Technological University of the Philippines', sub: 'BTVTED - Compro', badge: 'Currently studying', map: 'https://www.google.com/maps/place/Technological+University+of+the+Philippines+(TUP)+-+Manila/@14.5870842,120.9819065,17z/data=!3m1!4b1!4m6!3m5!1s0x3397ca21ac302015:0x92dcca0f915010d9!8m2!3d14.587079!4d120.9844868!16zL20vMGNyeGY2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' },
      { time: '2024 – 2026', title: 'STI College Caloocan', sub: 'TVL, Information and Communications Technology', badge: 'Graduate Honors · Grade 11 & 12', map: 'https://www.google.com/maps/place/STI+College+Caloocan/@14.6577982,120.9743118,17z/data=!3m1!4b1!4m6!3m5!1s0x3397b42de2b58913:0x3d9535d772602f32!8m2!3d14.657793!4d120.9768921!16s%2Fg%2F1hc48ylsh?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' },
      { time: '2020 – 2024', title: 'Tinajeros National High School', sub: 'TLE, Information and Communications Technology', badge: 'Yearly Honor · Grade 10', map: 'https://www.google.com/maps/place/Tinajeros+National+High+School/@14.6717819,120.9672014,17z/data=!3m1!4b1!4m6!3m5!1s0x3397b43e7d606dbf:0x1a4db25a0297945e!8m2!3d14.6717767!4d120.9697817!16s%2Fg%2F1tzgg57x?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D' },
    ],
    work: [
      { time: 'Feb – Apr 2026', title: 'ICT Work Immersion Student', sub: 'STI College Caloocan, Caloocan City',
        list: ['Assisted with computer-related tasks and technical support.', 'Applied ICT knowledge in a workplace environment.', 'Performed assigned technical duties.', 'Worked with supervisors and team members.'] },
      { time: 'Apr – Jun 2023', title: 'Café Barista', sub: 'Tempteation Milk Tea, Malabon City',
        list: ['Prepared milk tea and coffee to store standards.', 'Took orders and answered customer inquiries.', 'Kept the work area clean and organized.', 'Handled cash and ensured accurate orders.'] },
    ],
    extra: [
      { time: '2024 – 2025', title: 'School BYTES Club', sub: 'Former member' },
      { time: '2025 – 2026', title: 'School Math Club', sub: 'Former member', list: ['Attended meetings and supported club activities.'] },
    ],
  },
  // Replace these with your real projects. cat = filter category.
  projects: [
    { title: 'My CV', emoji: '📄', cat: 'Web', status: 'Updated', tags: ['Resume', 'PDF'],
      desc: 'My curriculum vitae: education, experience, skills and activities.',
      long: 'My full CV with my education, work experience, skills and extra-curricular activities. Open it or download a copy below.',
      url: 'assets/Francis-Soltes-CV.pdf', urlLabel: '📄 Open my CV', inline: true, preview: { type: 'site', src: 'assets/Francis-Soltes-CV.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH' }, grad: ['#8b5cf6', '#22d3ee'] },
    { title: 'Ubenana Mochizz', emoji: '🚀', cat: 'Web', status: 'Live', tags: ['HTML', 'CSS'],
      desc: 'My first website: a dessert brand site blending Filipino and Japanese flavors.',
      long: 'Ubenana Mochizz is my first website, built while learning the basics of HTML and CSS. It is a dessert brand that blends Filipino and Japanese flavors, using saba banana and ube with the soft texture of mochi. Click below to visit it.',
      url: 'https://limboict.github.io/UbenanaMochizz/', urlLabel: '🌐 Visit website →', preview: { type: 'site', src: 'https://limboict.github.io/UbenanaMochizz/' }, grad: ['#f472b6', '#8b5cf6'] },
    { title: 'The Alternates', emoji: '🎮', cat: 'Roblox', status: 'Alpha · In development', tags: ['Roblox Studio', 'Lua'],
      desc: 'A horror game where you play a police officer investigating an abandoned building. Alpha: lobby only for now.',
      long: 'You are a police officer called to investigate a mysterious incident inside an abandoned building. Explore the maze, complete tasks, uncover clues, and survive encounters with the terrifying Alternates hiding within.<br><br>Freeplay is currently available. More game modes coming soon.<br><br>⚠️ <b>ALPHA</b>: the game is still in early development. Currently, only the lobby is available. More content and features are being developed.<br><br>Sorry if development takes a while. I\'m a solo developer working on the game by myself. Thank you for your patience and support!',
      url: 'https://www.roblox.com/games/85784132560619/The-Alternates', urlLabel: '🎮 View on Roblox →', preview: { type: 'img', src: 'assets/alternates.png' }, grad: ['#ef4444', '#f472b6'] },
    // Trailer: a local .mp4 or a YouTube embed link in  video  plays inside the popup.
    { title: 'SABEL', emoji: '🎬', cat: 'Creative', status: 'Released', tags: ['Trailer', 'Video Editing'],
      desc: 'My movie trailer. Tap to watch it.',
      long: 'SABEL, a movie trailer I made. Press play below to watch it.', video: 'assets/trailer.mp4', preview: { type: 'video', src: 'assets/trailer.mp4' }, grad: ['#22d3ee', '#3b82f6'] },
  ],
};

/* ===================== helpers ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
window.toast = (msg) => toast(msg);
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200); };

/* ===================== loader ===================== */
window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 900));

/* ===================== theme ===================== */
function setTheme(t) { root.dataset.theme = t; localStorage.setItem('theme', t); }
$('#theme-btn').onclick = () => { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); toast(root.dataset.theme === 'dark' ? '🌙 Dark mode' : '☀️ Light mode'); };

/* ===================== nav ===================== */
const nav = $('#nav'), burger = $('#burger'), links = $('#links');
burger.onclick = () => { burger.classList.toggle('open'); links.classList.toggle('open'); };
$$('#links a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); links.classList.remove('open'); }));
const sections = $$('main section[id]');
addEventListener('scroll', () => {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 20);
  $('#to-top').classList.toggle('show', y > 600);
  let cur = 'home';
  sections.forEach(s => { if (s.offsetTop - 160 <= y) cur = s.id; });
  $$('#links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}, { passive: true });
$('#to-top').onclick = () => scrollTo({ top: 0 });

/* ===================== typing ===================== */
(function typing() {
  const el = $('#typed'); let w = 0, c = 0, del = false;
  (function tick() {
    const word = DATA.typed[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % DATA.typed.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

/* ===================== socials ===================== */
const S = (inner) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const ICONS = {
  mail: S('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/>'),
  phone: S('<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>'),
  github: S('<circle cx="6" cy="5.5" r="2.2"/><circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.7v8.6M18 11.2c0 3-3 3.6-6 3.8-2 .2-4 .8-6 1.8"/>'),
  facebook: S('<path d="M14.5 8H17V4h-2.5A4.5 4.5 0 0 0 10 8.5V11H7v4h3v6h4v-6h3l.8-4H14V8.7c0-.4.3-.7.5-.7z" fill="currentColor" stroke="none"/>'),
  instagram: S('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>'),
  discord: S('<path d="M8 6.5c2.6-1 5.4-1 8 0 1.6 2.4 2.6 5.2 2.8 8.5-1.2 1-2.6 1.6-4 2l-1-1.8c-1.2.4-2.6.4-3.6 0l-1 1.8c-1.4-.4-2.8-1-4-2C5.4 11.7 6.4 8.9 8 6.5z"/><circle cx="9.6" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.4" cy="12" r="1.2" fill="currentColor" stroke="none"/>'),
  spotify: S('<circle cx="12" cy="12" r="9"/><path d="M7.5 9.5c3-1 6.5-.8 9 .8M8 12.6c2.6-.8 5.4-.5 7.6 1M8.5 15.5c2-.5 4.2-.3 6 .7"/>'),
  telegram: S('<path d="M21 4.5 3.5 11.2l5 1.8 1.8 5.5 2.8-3.4 4.7 3.4z"/><path d="m8.5 13 8-5.5"/>'),
};
$('#hero-socials').innerHTML = DATA.socials.filter(s => s.url || s.popup).map((s, i) => {
  const ext = s.url && s.url.startsWith('http') ? 'target="_blank" rel="noopener"' : '';
  return `<a class="soc" style="--c:${s.color};--d:${i * 70}ms" href="${s.popup ? '#' : s.url}" ${s.popup ? `data-popup="${s.popup}"` : ext} title="${s.name}"><span class="ic">${ICONS[s.ic]}</span><span class="lb">${s.label || s.name}</span></a>`;
}).join('');

/* ===================== about flip cards ===================== */
$('#flips').innerHTML = DATA.about.map(a =>
  `<div class="flip" tabindex="0"><div class="flip-in"><div class="face"><div class="ico">${a.ico}</div><h3>${a.title}</h3><small style="color:var(--muted)">Hover or tap</small></div><div class="face back">${a.back}</div></div></div>`).join('');
$$('.flip').forEach(f => f.addEventListener('click', () => f.classList.toggle('on')));

/* ===================== skills ===================== */
function renderSkills(tab) {
  const box = $('#skills-box');
  box.innerHTML = DATA.skills[tab].map((s, i) =>
    `<div class="skill" style="animation-delay:${i * 60}ms"><div class="skill-top">${s.name}<em>${s.lvl}%</em></div><div class="bar"><i data-w="${s.lvl}"></i></div><p>${s.note}</p></div>`).join('');
  $$('.skill', box).forEach(el => el.addEventListener('click', () => el.classList.toggle('open')));
  requestAnimationFrame(() => setTimeout(() => $$('.bar i', box).forEach(b => b.style.width = b.dataset.w + '%'), 80));
}
function tabs(sel, cb) {
  const wrap = $(sel);
  wrap.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', wrap).forEach(x => x.classList.remove('active')); b.classList.add('active'); cb(b.dataset.tab);
  });
}
tabs('#skill-tabs', renderSkills); renderSkills('tech');

/* ===================== timeline ===================== */
function renderTL(tab) {
  $('#timeline').innerHTML = DATA.journey[tab].map((j, i) =>
    `<div class="tl${j.map ? ' has-map' : ''}" ${j.map ? `data-map="${j.map}" data-school="${j.title}" tabindex="0" role="button"` : ''} style="animation-delay:${i * 90}ms"><time>${j.time}</time><h3>${j.title}</h3><div class="org">${j.sub}</div>${j.list ? '<ul>' + j.list.map(l => `<li>${l}</li>`).join('') + '</ul>' : ''}${j.badge ? `<span class="badge">${j.badge}</span>` : ''}${j.map ? '<span class="maphint">📍 Tap to view on map</span>' : ''}</div>`).join('');
}
tabs('#journey-tabs', renderTL); renderTL('edu');

/* ===================== projects ===================== */
function thumb(p, big) {
  const st = `background:linear-gradient(135deg,${p.grad[0]},${p.grad[1]})${big ? ';border-radius:16px;height:220px' : ''}`;
  const v = p.preview;
  let inner = `<span>${p.emoji}</span>`;
  if (v && v.type === 'img') inner = `<img class="pv" src="${v.src}" alt="${p.title}" loading="lazy">`;
  if (v && v.type === 'video') inner = `<video class="pv" src="${v.src}#t=${v.t || 0.1}" preload="metadata" muted playsinline></video>`;
  const noPdf = v && /\.pdf/i.test(v.src) && navigator.pdfViewerEnabled === false; // phones can't preview PDFs
  if (noPdf) return `<div class="thumb" style="${st}"><span>${p.emoji}</span></div>`;
  if (v && v.type === 'site') inner = `<iframe class="pv site" src="${v.src}" title="${p.title}" loading="lazy" tabindex="-1" scrolling="no"></iframe>`;
  return `<div class="thumb${v ? ' has-pv' : ''}" style="${st}">${inner}</div>`;
}
function fitSites() { $$('.thumb .site').forEach(f => { f.style.transform = `scale(${f.parentElement.clientWidth / 1280})`; }); }
addEventListener('resize', fitSites);
const cats = ['All', ...new Set(DATA.projects.map(p => p.cat))];
$('#proj-filters').innerHTML = cats.map((c, i) => `<button data-tab="${c}" class="${i ? '' : 'active'}">${c}</button>`).join('');
function renderProjects(cat) {
  const list = DATA.projects.map((p, i) => ({ ...p, i })).filter(p => cat === 'All' || p.cat === cat);
  $('#proj-grid').innerHTML = list.map((p, k) =>
    `<article class="card" data-i="${p.i}" style="animation-delay:${k * 80}ms" tabindex="0">${thumb(p)}<div class="card-body"><span class="status">● ${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><button class="like" data-id="${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}" aria-label="Like">♡ <b>0</b></button></div></article>`).join('');
  fitSites();
}
tabs('#proj-filters', renderProjects); renderProjects('All');
$('#proj-grid').addEventListener('click', e => {
  if (e.target.closest('.like')) return;
  const c = e.target.closest('.card'); if (!c) return;
  const p = DATA.projects[c.dataset.i];
  openModal(`${p.video ? '' : thumb(p, true)}<span class="status" style="display:block;margin-top:14px">● ${p.status}</span><h3>${p.title}</h3><p>${p.long}</p>${p.video ? (p.video.endsWith('.mp4') ? `<video src="${p.video}" controls playsinline preload="metadata" style="width:100%;max-height:60vh;border-radius:12px;margin-bottom:14px;background:#000"></video>` : `<iframe src="${p.video}" title="${p.title}" allowfullscreen style="width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:12px;margin-bottom:14px"></iframe>`) : ""}<div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>${p.url ? `<p style="margin-top:18px">${p.inline ? `<button class="btn primary" onclick="document.getElementById('cv-preview').click()">${p.urlLabel || 'Open'}</button> <a class="btn ghost" href="${p.url}" download>⬇ Download</a>` : `<a class="btn primary" href="${p.url}" target="_blank" rel="noopener">${p.urlLabel || 'Visit project →'}</a>`}</p>` : ''}`);
});

/* ===================== modal ===================== */
const modal = $('#modal');
function openModal(html, wide) { $('#modal-body').innerHTML = html; $('#modal-box').classList.toggle('wide', !!wide); $('#modal-box').classList.remove('full'); modal.classList.add('open'); fitSites(); }
function closeModal() { modal.classList.remove('open'); setTimeout(() => $('#modal-body').innerHTML = '', 300); }
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.close')) closeModal(); });
// Mobile browsers (iOS Safari, many Android browsers) can't show a PDF inside a page, so give them buttons instead
const CV_BTNS = '<div class="cta" style="margin-top:14px"><a class="btn primary" href="assets/Francis-Soltes-CV.pdf" target="_blank" rel="noopener">Open full CV ↗</a><a class="btn ghost" href="assets/Francis-Soltes-CV.pdf" download>⬇ Download PDF</a></div>';
$('#cv-preview').onclick = () => openModal(navigator.pdfViewerEnabled === false
  ? '<h3 style="margin:0 0 10px">My CV</h3><p>Your browser can\'t show PDFs inside a page. Tap a button to view or save my CV.</p>' + CV_BTNS
  : '<h3 style="margin:0 0 14px">My CV</h3><iframe src="assets/Francis-Soltes-CV.pdf#view=FitH" title="CV"></iframe>' + CV_BTNS, true);

/* ===================== contact ===================== */
const copyMail = () => { navigator.clipboard?.writeText(DATA.email); toast('📋 Email copied!'); };
$('#copy-mail').onclick = copyMail;
$('#copy-mail').onkeydown = e => e.key === 'Enter' && copyMail();
$('#mail-text').textContent = DATA.email;
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const n = $('#f-name'), m = $('#f-email'), g = $('#f-msg'); let ok = true;
  [n, m, g].forEach(f => {
    const bad = !f.value.trim() || (f === m && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.remove('err'); void f.offsetWidth; if (bad) { f.classList.add('err'); ok = false; }
  });
  if (!ok) return toast('⚠️ Please fill in all fields');
  // Firebase backend (see firebase.js). Falls back to email app if not configured.
  if (window.FB && window.FB.ready) {
    try {
      await window.FB.saveMessage({ name: n.value.trim(), email: m.value.trim(), message: g.value.trim() });
      toast('✅ Message sent! Thank you!'); e.target.reset(); return;
    } catch (err) { console.error(err); toast('⚠️ Could not send, opening email instead'); }
  }
  const body = `${g.value}\n\n— ${n.value} (${m.value})`;
  location.href = `mailto:${DATA.email}?subject=${encodeURIComponent('Portfolio message from ' + n.value)}&body=${encodeURIComponent(body)}`;
  toast('✉️ Opening your email app…'); e.target.reset();
});
const tick = () => $('#clock').textContent = new Date().toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' (PHT)';
tick(); setInterval(tick, 1000);
$('#year').textContent = new Date().getFullYear();

/* ===================== reveal + counters ===================== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in');
  $$('[data-count]', e.target).forEach(c => {
    const to = +c.dataset.count; let n = 0; const step = () => { n += Math.max(1, to / 40); if (n >= to) return c.textContent = to + '+'; c.textContent = Math.floor(n); requestAnimationFrame(step); }; step();
  });
  io.unobserve(e.target);
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ===================== avatar tilt ===================== */
const tilt = $('#tilt');
tilt.parentElement.addEventListener('mousemove', e => {
  const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  tilt.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
});
tilt.parentElement.addEventListener('mouseleave', () => tilt.style.transform = '');


/* ===================== command palette (Ctrl+K) ===================== */
const pal = $('#palette'), pin = $('#pal-input'), plist = $('#pal-list');
const cmds = [
  ...['Home', 'About', 'Skills', 'Journey', 'Projects', 'Contact'].map(n => ({ n: 'Go to ' + n, k: 'section', f: () => location.hash = n.toLowerCase() })),
  { n: 'Toggle light / dark theme', k: 'theme', f: () => $('#theme-btn').click() },
  { n: 'Preview CV', k: 'cv', f: () => $('#cv-preview').click() },
  { n: 'Download CV', k: 'cv', f: () => { const a = document.createElement('a'); a.href = 'assets/Francis-Soltes-CV.pdf'; a.download = ''; a.click(); } },
  { n: 'Copy my email', k: 'email', f: copyMail },
];
let sel = 0, shown = cmds;
function renderPal() {
  const q = pin.value.toLowerCase(); shown = cmds.filter(c => (c.n + c.k).toLowerCase().includes(q)); sel = 0;
  plist.innerHTML = shown.map((c, i) => `<li class="${i ? '' : 'sel'}" data-i="${i}">${c.n}<small>${c.k}</small></li>`).join('') || '<li>No results</li>';
}
function openPal() { pal.classList.add('open'); pin.value = ''; renderPal(); setTimeout(() => pin.focus(), 50); }
function run(i) { const c = shown[i]; if (!c) return; pal.classList.remove('open'); c.f(); }
$('#palette-btn').onclick = openPal;
pin.oninput = renderPal;
plist.onclick = e => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); };
pal.addEventListener('click', e => { if (e.target === pal) pal.classList.remove('open'); });
pin.addEventListener('keydown', e => {
  const items = $$('li', plist);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.classList.toggle('sel', i === sel)); }
  if (e.key === 'Enter') run(sel);
});
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); }
  if (e.key === 'Escape') { pal.classList.remove('open'); closeModal(); }
});

/* ===================== easter egg: Konami ===================== */
const kon = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; let ki = 0;
addEventListener('keydown', e => {
  ki = e.keyCode === kon[ki] ? ki + 1 : 0;
  if (ki === kon.length) { ki = 0; root.style.setProperty('--a1', '#f472b6'); root.style.setProperty('--a2', '#facc15'); toast('🎮 Secret unlocked: party mode!'); }
});
/* ===================== school map popup ===================== */
function askMap(el) {
  const url = el.dataset.map, name = el.dataset.school;
  openModal(`<div style="text-align:center;padding:10px 0"><div style="font-size:3rem">📍</div><h3>${name}</h3><p>You will be redirected to <b>Google Maps</b> to see where this school is.</p><div class="cta" style="justify-content:center;margin-top:18px"><a class="btn primary" href="${url}" target="_blank" rel="noopener" onclick="closeModal()">Open in Google Maps →</a><button class="btn ghost" onclick="closeModal()">Cancel</button></div></div>`);
}
$('#timeline').addEventListener('click', e => { const c = e.target.closest('.tl[data-map]'); if (c) askMap(c); });
$('#timeline').addEventListener('keydown', e => { if (e.key === 'Enter') { const c = e.target.closest('.tl[data-map]'); if (c) askMap(c); } });