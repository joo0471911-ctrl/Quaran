/* কোরআন অ্যাপ — Service Worker: পুরো অ্যাপ, অডিও প্যাক ও ফন্ট অফলাইনে রাখে */
const VER = '35';
const CACHE = 'quran-shell-v' + VER;
const AUDIO = 'quran-guide-audio-v1';
const FONTCACHE = 'quran-fonts-v1';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg']
  .concat(['guides.js', 'prayer-lib.js', 'script.js', 'prayer.js', 'audio-index.js', 'guide-audio.js', 'hub-hero.js'].map((f) => './' + f + '?v=' + VER));
const PACKS = ['./audio-learn-v1.pak', './audio-salah-v1.pak', './audio-wudu-v1.pak', './audio-dua-v1.pak'];
const FONTS = 'https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Hind+Siliguri:wght@400;500;600;700&family=Lateef:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&family=Reem+Kufi:wght@500;700&family=Scheherazade+New:wght@400;500;600;700&display=swap';

/* রিডাইরেক্ট হওয়া উত্তর পেজ হিসেবে দেখানো যায় না, তাই পরিষ্কার কপি রাখা হয় */
const clean = async (res) => (res.redirected ? new Response(await res.blob(), { status: res.status, headers: res.headers }) : res);

const addIfMissing = async (cache, url) => {
  try { if (!(await cache.match(url))) await cache.add(url); } catch (e) {}
};

/* আরবি, বাংলা ও ইংরেজি ফন্ট ফাইল আগে থেকেই নামিয়ে রাখা */
async function cacheFonts() {
  try {
    const c = await caches.open(FONTCACHE);
    let res = await c.match(FONTS);
    if (!res) {
      res = await fetch(FONTS);
      if (!res.ok) return;
      await c.put(FONTS, res.clone());
    }
    const css = await res.text();
    const urls = new Set();
    const re = /\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*{[^}]*?url\((https:[^)]+)\)/g;
    let m;
    while ((m = re.exec(css))) if (/^(arabic|bengali|latin)$/.test(m[1])) urls.add(m[2]);
    await Promise.all(Array.from(urls).map((u) => addIfMissing(c, u)));
  } catch (e) {}
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const shell = await caches.open(CACHE);
    // মূল ফাইলের একটিও না পেলে ইনস্টল বাতিল হবে (আগের ভার্সন চলতে থাকবে)
    await Promise.all(SHELL.map(async (u) => {
      const res = await fetch(new Request(u, { cache: 'reload' }));
      if (!res.ok) { if (/manifest|icon/.test(u)) return; throw new Error('shell ' + u); }  // ম্যানিফেস্ট/আইকন না থাকলেও ইনস্টল আটকাবে না
      await shell.put(u, await clean(res));
    }));
    const audio = await caches.open(AUDIO);
    await Promise.all(PACKS.map((u) => addIfMissing(audio, u)));
    await cacheFonts();
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('quran-shell-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* নেটওয়ার্ক আগে; ৪ সেকেন্ডে উত্তর না এলে বা অফলাইনে থাকলে ক্যাশ */
function networkFirst(req, key) {
  const net = fetch(req).then(async (res) => {
    if (res && res.ok) {
      const copy = res.clone();
      try { const c = await caches.open(CACHE); await c.put(key, await clean(copy)); } catch (e) {} // জায়গা শেষ হলেও পেজ চলবে
    }
    return res;
  });
  const cached = async () => (await caches.match(key)) || caches.match(key, { ignoreSearch: true });
  const slow = new Promise((resolve) => setTimeout(() => cached().then((r) => r && resolve(r)), 4000));
  return Promise.race([
    net.then(async (res) => (res.ok || res.type === 'opaqueredirect' ? res : (await cached()) || res), async (err) => { const r = await cached(); if (r) return r; throw err; }),
    slow
  ]);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // তিলাওয়াত ও কুরআন ডেটা অ্যাপ নিজেই সংরক্ষণ করে (Cache Storage / IndexedDB)
  if (/\.mp3$/i.test(url.pathname) || /alquran\.cloud|quranenc\.com|everyayah\.com|islamic\.network/.test(url.hostname)) return;
  if (req.headers.has('range')) return;
  const own = url.origin === self.location.origin;

  // অক্ষর ও দোয়ার অডিও প্যাক: ক্যাশ আগে
  if (own && url.pathname.endsWith('.pak')) {
    e.respondWith(caches.open(AUDIO).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) await c.put(req, res.clone());
      return res;
    }));
    return;
  }
  if (req.mode === 'navigate') {
    const isApp = url.pathname === new URL('./', self.location).pathname || url.pathname.endsWith('/index.html');
    if (own && isApp) e.respondWith(networkFirst(req, './index.html'));
    return;
  }
  // নিজের ফাইল (JS/CSS/ছবি): অনলাইনে সবসময় নতুনটা, অফলাইনে ক্যাশ
  if (own) {
    e.respondWith(networkFirst(req, req));
    return;
  }
  // ফন্ট ইত্যাদি বাইরের ফাইল: ক্যাশ আগে
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then(async (res) => {
      if (res && (res.ok || res.type === 'opaque')) {
        const c = await caches.open(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) ? FONTCACHE : CACHE);
        await c.put(req, res.clone());
      }
      return res;
    }))
  );
});
