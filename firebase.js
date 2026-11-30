/* =====================================================
   FIREBASE BACKEND (Cloud Firestore), runs 100% in the browser, so it works on GitHub Pages.
   No npm needed: the Firebase SDK is loaded from Google's CDN below.
   Collections: messages, guestbook, likes, stats/visits, visitors (hashed ids, write-only)
   Security comes from firestore.rules (paste them in Firebase console -> Firestore -> Rules -> Publish).
   The config below is safe to be public.
   ===================================================== */
const firebaseConfig = {
  apiKey: 'AIzaSyBp-8BISYVfmM78MSQonlnSSw7iICm4QZg',
  authDomain: 'ictportfolio-2b247.firebaseapp.com',
  projectId: 'ictportfolio-2b247',
  storageBucket: 'ictportfolio-2b247.firebasestorage.app',
  messagingSenderId: '952887142783',
  appId: '1:952887142783:web:56b21771afaad6bc16d24a',
};

window.FB = { ready: false };

try {
  const V = '10.14.1';
  const [{ initializeApp }, fs] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
  ]);
  const app = initializeApp(firebaseConfig);
  const db = fs.getFirestore(app);

  window.FB = {
    ready: true,
    // Contact form -> "messages" collection (only you can read these in the Firebase console)
    saveMessage: (data) => fs.addDoc(fs.collection(db, 'messages'), { ...data, createdAt: fs.serverTimestamp() }),
    // Guestbook -> "guestbook" collection (public read)
    saveGuest: (g) => fs.addDoc(fs.collection(db, 'guestbook'), { name: g.name.slice(0, 40), msg: g.msg.slice(0, 200), emoji: g.emoji, t: g.t }),
    loadGuests: async () => (await fs.getDocs(fs.query(fs.collection(db, 'guestbook'), fs.orderBy('t', 'desc'), fs.limit(30)))).docs.map(d => d.data()),
    // Project likes -> likes/{projectId} { count }
    like: (id) => fs.setDoc(fs.doc(db, 'likes', id), { count: fs.increment(1) }, { merge: true }),
    unlike: (id) => fs.setDoc(fs.doc(db, 'likes', id), { count: fs.increment(-1) }, { merge: true }),
    getLikes: async () => Object.fromEntries((await fs.getDocs(fs.collection(db, 'likes'))).docs.map(d => [d.id, d.data().count])),
  };
  dispatchEvent(new Event('fb-ready'));

  /* ---------- unique visitor counter ----------
     One person = counted once, even on another browser: we use a hash of the IP address AND a device id.
     (A browser can't see its own IP, so we ask the free api.ipify.org service for it, then hash it right here.
      Only the hash is stored, in a document nobody can read back.) */
  const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ict-portfolio-v1:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const statsRef = fs.doc(db, 'stats', 'visits');
  const show = (n) => { const c = document.getElementById('visit-count'); if (c) { c.textContent = Number(n).toLocaleString(); document.getElementById('visit-chip')?.classList.add('live'); } };
  try {
    let dev = localStorage.getItem('vid');
    if (!dev) { dev = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now(); localStorage.setItem('vid', dev); }
    let isNew = false;
    if (!sessionStorage.getItem('counted')) {
      const ip = await fetch('https://api.ipify.org?format=json').then(r => r.json()).then(j => j.ip).catch(() => '');
      const devId = 'dev_' + await sha(dev), ipId = ip ? 'ip_' + await sha(ip) : null;
      const batch = fs.writeBatch(db);
      batch.set(fs.doc(db, 'visitors', devId), { t: fs.serverTimestamp() });
      if (ipId) batch.set(fs.doc(db, 'visitors', ipId), { t: fs.serverTimestamp() });
      batch.set(statsRef, { count: fs.increment(1), last: devId }, { merge: true });
      try { await batch.commit(); isNew = true; } // fails on purpose if this device or IP was counted before
      catch (e) { // returning visitor: just remember the missing id (no count)
        await fs.setDoc(fs.doc(db, 'visitors', devId), { t: fs.serverTimestamp() }).catch(() => { });
        if (ipId) await fs.setDoc(fs.doc(db, 'visitors', ipId), { t: fs.serverTimestamp() }).catch(() => { });
      }
      sessionStorage.setItem('counted', '1');
    }
    const snap = await fs.getDoc(statsRef);
    if (snap.exists()) show(snap.data().count);
    if (isNew && snap.exists() && window.toast) window.toast(`👋 You are visitor #${snap.data().count}!`);
  } catch (e) { console.warn('Visitor counter unavailable', e); }
} catch (e) {
  console.warn('Firebase could not load, the site still works without it.', e);
}
