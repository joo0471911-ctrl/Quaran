/* ==========================================================================
   শেখা • সালাত • অজু • দোয়া পাতার অডিও (অফলাইন)
   - আরবি অক্ষর ও দোয়া: অ্যাপের সাথে থাকা অডিও ফাইল (audio-*.pak) — কম্পিউটার-তৈরি কণ্ঠ
   - কোরআনের আয়াত: ক্বারী মিশারি আল-আফাসির তিলাওয়াত (একবার নামালে অফলাইন)
   - বাংলা লেখা পড়ে শোনানো: ফোনের নিজের বাংলা ভয়েস
   ========================================================================== */
(function () {
  "use strict";
  const IDX = window.GUIDE_AUDIO || { packs: {}, map: {} };
  const GUIDE_PANES = ["learn", "salah", "wudu", "dua"];
  const $ = (id) => document.getElementById(id);
  const api = () => window.__quranAudio;
  const bn = (s) => String(s).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const toast = (m) => { if (api()) api().toast(m); };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const has = (t) => Object.prototype.hasOwnProperty.call(IDX.map, t);

  /* ---------- অডিও প্যাক ---------- */
  const bufs = {}, loading = {};
  function load(name) {
    if (bufs[name]) return Promise.resolve(bufs[name]);
    if (!loading[name]) {
      const p = IDX.packs[name];
      loading[name] = fetch(p.file)
        .then((r) => { if (!r.ok) throw new Error("pack " + r.status); return r.arrayBuffer(); })
        .then((b) => { if (b.byteLength !== p.bytes) throw new Error("pack size"); bufs[name] = b; return b; })
        .finally(() => { delete loading[name]; });
    }
    return loading[name];
  }
  const loadAll = () => Promise.all(Object.keys(IDX.packs).map((n) => load(n).then(() => true, () => false)));

  /* ---------- বাজানো ---------- */
  const player = new Audio();
  let pending = null, session = 0, activeEl = null, activeBtn = null, clipUrl = null;
  function mark(el) {
    if (activeEl) activeEl.classList.remove("ga-on");
    activeEl = el || null;
    if (activeEl) activeEl.classList.add("ga-on");
  }
  function setBtn(btn) {
    if (activeBtn) { activeBtn.textContent = activeBtn.dataset.label; activeBtn.classList.remove("ga-playing"); }
    activeBtn = btn || null;
    if (activeBtn) { activeBtn.textContent = "■ থামান"; activeBtn.classList.add("ga-playing"); }
  }
  function halt() {
    const done = pending; pending = null;
    player.pause();
    if (done) done(false);
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function stop() { session++; halt(); mark(null); setBtn(null); }
  function playSrc(src) {
    return new Promise((resolve, reject) => {
      halt();
      pending = resolve;
      player.onended = () => { if (pending === resolve) { pending = null; resolve(true); } };
      const fail = (e) => { if (pending === resolve) { pending = null; reject(e || new Error("audio")); } };
      player.onerror = () => fail();
      player.src = src;
      const p = player.play();
      if (p) p.catch(fail);
    });
  }
  function startClip(text) {
    const [name, off, len] = IDX.map[text];
    if (clipUrl) URL.revokeObjectURL(clipUrl);
    clipUrl = URL.createObjectURL(new Blob([bufs[name].slice(off, off + len)], { type: "audio/mpeg" }));
    return playSrc(clipUrl);
  }
  async function playItem(item, my) {
    if (item.ayah) {
      const [s, a] = item.ayah;
      const info = await api().source(s, a);
      if (my !== session) return false;
      try { return await playSrc(info.src); }
      catch (e) {
        if (my !== session) return false;
        if (info.fallbackSrc && navigator.onLine) return await playSrc(info.fallbackSrc);
        throw new Error("recitation");
      } finally { if (info.isOffline) URL.revokeObjectURL(info.src); }
    }
    const name = IDX.map[item.text][0];
    if (!bufs[name]) { await load(name); if (my !== session) return false; }
    return startClip(item.text);
  }
  const failMessage = (item) => (item.ayah
    ? "এই আয়াতের তিলাওয়াত এখনো ফোনে নেই — ইন্টারনেট চালু করে \"তিলাওয়াত অফলাইনে নামান\" চাপুন"
    : "অডিও চালানো গেল না। ইন্টারনেট চালু করে অ্যাপটি একবার রিফ্রেশ করুন।");

  /* iPhone: আয়াতের অডিও খুঁজতে সময় লাগে, তাই ট্যাপের সাথে সাথেই প্লেয়ার "খুলে" রাখা হয় */
  const SILENT = "data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==";
  let unlocked = false;
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    player.src = SILENT;
    const p = player.play();
    if (p) p.catch(() => {});
  }

  async function tap(el, item) {
    session++;
    const my = session;
    setBtn(null);
    if (api()) api().pauseMain();
    mark(el);
    if (item.ayah) { halt(); unlock(); }
    try { await playItem(item, my); }
    catch (e) { if (my === session) toast(failMessage(item)); }
    if (my === session) mark(null);
  }
  async function playList(btn, items) {
    if (activeBtn === btn) return stop();
    stop();
    const my = session;
    if (api()) api().pauseMain();
    setBtn(btn);
    if (items[0] && items[0].ayah) unlock();
    let failed = null;
    for (const item of items) {
      if (my !== session) return;
      mark(item.el);
      if (item.el) {
        const r = item.el.getBoundingClientRect(); // পর্দার বাইরে থাকলেই কেবল স্ক্রল
        if (r.top < 60 || r.bottom > window.innerHeight - 80) item.el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      try { await playItem(item, my); } catch (e) { failed = item; }
      if (my !== session) return;
      await sleep(item.ayah || item.long ? 900 : 650);
    }
    if (my !== session) return;
    mark(null); setBtn(null);
    if (failed) toast(failMessage(failed));
  }

  /* ---------- বাংলা পড়ে শোনানো (ফোনের ভয়েস) ---------- */
  function sectionText(sec) {
    const out = [];
    sec.querySelectorAll(".ln-h,.ln-p,.ln-list li,.g-table tr,.g-dua-t,.g-mean,.ln-note").forEach((n) => {
      let t = n.tagName === "TR" ? Array.from(n.children).map((c) => c.textContent).join(", ") : n.textContent;
      t = t.replace(/[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]+/g, " ")
        .replace(/[\u{1F000}-\u{1FAFF}☀-➿]/gu, " ").replace(/[→➜]/g, ", ").replace(/\s+/g, " ").trim();
      if (t) out.push(t);
    });
    const chunks = [];
    out.forEach((t) => {
      let cur = "";
      t.split(/(?<=[।?!;:,—])\s*/).forEach((s) => {
        if (cur && (cur + s).length > 160) { chunks.push(cur); cur = ""; }
        cur += (cur ? " " : "") + s;
      });
      if (cur) chunks.push(cur);
    });
    return chunks;
  }
  function narrate(btn, sec) {
    if (activeBtn === btn) return stop();
    stop();
    const S = window.speechSynthesis;
    if (!S || !window.SpeechSynthesisUtterance) return toast("এই ব্রাউজারে পড়ে শোনানোর সুবিধা নেই");
    const my = session, voices = S.getVoices();
    const voice = voices.find((v) => /^bn/i.test(v.lang) && v.localService) || voices.find((v) => /^bn/i.test(v.lang));
    const noVoice = "ফোনে বাংলা ভয়েস নেই: ফোনের সেটিংস → টেক্সট-টু-স্পিচ থেকে বাংলা ভয়েস নামান";
    if (voices.length && !voice) return toast(noVoice);
    if (api()) api().pauseMain();
    setBtn(btn);
    const chunks = sectionText(sec);
    let i = 0;
    (function next() {
      if (my !== session) return;
      if (i >= chunks.length) return stop();
      const u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = voice ? voice.lang : "bn-BD";
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.onend = next;
      u.onerror = (e) => { if (my !== session || e.error === "interrupted" || e.error === "canceled") return; stop(); toast(noVoice); };
      narrate.keep = u; // কিছু ব্রাউজারে utterance মুছে গেলে onend আসে না
      S.speak(u);
    })();
  }

  /* ---------- তিলাওয়াত অফলাইনে নামানো ---------- */
  function needed() {
    const full = new Set([1]), ayahs = new Map(), texts = new Set([1]);
    Object.values(window.QURAN_GUIDES || {}).forEach((g) => g.sections.forEach((c) => {
      (c.surahs || []).forEach(([n, , a]) => { texts.add(n); if (a) ayahs.set(n + ":" + a, [n, a]); else full.add(n); });
      (c.duas || []).forEach((d) => { if (d.ayah) { texts.add(d.ayah[0]); ayahs.set(d.ayah.join(":"), d.ayah); } });
    }));
    const files = new Map(ayahs);
    full.forEach((n) => { for (let a = 1; a <= api().ayahCount(n); a++) files.set(n + ":" + a, [n, a]); });
    return { texts: Array.from(texts), files: Array.from(files.values()) };
  }
  async function recitationStatus() {
    const need = needed();
    let audio = 0, text = 0;
    for (const [s, a] of need.files) if (await api().isCached(s, a)) audio++;
    for (const n of need.texts) if (await api().isTextSaved(n)) text++;
    return { audio, text, audioTotal: need.files.length, textTotal: need.texts.length, done: audio === need.files.length && text === need.texts.length };
  }
  let downloading = null;
  function downloadRecitations(progress) {
    if (downloading) return downloading;
    downloading = (async () => {
      const need = needed();
      let i = 0;
      const total = need.texts.length + need.files.length;
      const step = () => { i++; if (progress) progress(i, total); document.querySelectorAll(".ga-recite .ga-status").forEach((s) => (s.textContent = `নামানো হচ্ছে: ${bn(i)} / ${bn(total)}`)); };
      for (const n of need.texts) { await api().loadText(n); step(); }
      for (const [s, a] of need.files) { await api().cacheAyah(s, a); step(); }
    })().catch(() => {}).then(() => { downloading = null; return refreshRecitationCards(); });
    return downloading;
  }
  async function refreshRecitationCards() {
    if (!api()) return;
    const st = await recitationStatus();
    document.querySelectorAll(".ga-recite").forEach((card) => {
      const s = card.querySelector(".ga-status"), b = card.querySelector("button");
      if (!downloading) s.textContent = st.done ? "✓ ফোনে সেভ আছে — ইন্টারনেট ছাড়াই শুনতে ও পড়তে পারবেন।" : `সেভ আছে: অডিও ${bn(st.audio)}/${bn(st.audioTotal)} আয়াত, লেখা ${bn(st.text)}/${bn(st.textTotal)} সূরা।`;
      b.disabled = !!downloading || st.done;
      b.textContent = st.done ? "✓ সম্পূর্ণ" : "⬇ তিলাওয়াত অফলাইনে নামান";
    });
    return st;
  }
  function recitationCard() {
    const d = document.createElement("div");
    d.className = "ln-sec ga-recite";
    d.innerHTML = `<div class="ln-h">নামাজের সূরা ও কোরআনের দোয়ার তিলাওয়াত</div>
      <div class="ln-p">ফাতিহা, ইখলাস, ফালাক, নাস ও দোয়ার আয়াতগুলো (ক্বারী মিশারি আল-আফাসি) একবার ইন্টারনেটে নামিয়ে রাখুন।</div>
      <button type="button" class="dl-btn">⬇ তিলাওয়াত অফলাইনে নামান</button><div class="dl-status ga-status"></div>`;
    d.querySelector("button").addEventListener("click", async () => {
      if (!navigator.onLine) return toast("ডাউনলোডের জন্য ইন্টারনেট দরকার");
      const p = downloadRecitations();
      refreshRecitationCards();
      const st = await p;
      if (st && !st.done) toast("সবটা নামানো যায়নি — ইন্টারনেট ঠিক থাকলে আবার চাপুন");
    });
    return d;
  }

  /* ---------- ডাউনলোড ট্যাব: অফলাইন প্রস্তুতি ---------- */
  async function offlineChecks() {
    const cached = async (u) => ("caches" in window ? !!(await caches.match(new URL(u, location.href).href)) : false);
    const v = document.querySelector('script[src^="script.js"]');
    const q = v ? v.getAttribute("src").replace("script.js", "") : "";
    const files = ["./index.html", ...["guides.js", "prayer-lib.js", "script.js", "prayer.js", "audio-index.js", "guide-audio.js", "hub-hero.js"].map((f) => f + q)];
    let ok = 0;
    for (const f of files) if (await cached(f)) ok++;
    const packs = Object.values(IDX.packs);
    let pk = 0;
    for (const p of packs) if (await cached(p.file)) pk++;
    const st = await recitationStatus();
    const texts = await api().savedTextCount();
    let loc = null;
    try { loc = JSON.parse(localStorage.getItem("quran_loc_v1") || "{}").loc; } catch (e) {}
    return [
      [ok === files.length, "অ্যাপের মূল ফাইল", `${bn(ok)}/${bn(files.length)}`],
      [packs.length > 0 && pk === packs.length, "অক্ষর ও দোয়ার অডিও", `${bn(pk)}/${bn(packs.length)} প্যাক`],
      [!!(window.adhan && loc), "নামাজের সময় ও কিবলা", loc ? loc.name : "অবস্থান বা শহর বাছাই করুন"],
      [st.done, "নামাজের সূরার তিলাওয়াত", `${bn(st.audio)}/${bn(st.audioTotal)} আয়াত`],
      [texts >= 114, "সম্পূর্ণ কোরআনের লেখা", `${bn(texts)}/১১৪ সূরা`]
    ];
  }
  async function decorateDownloads(body) {
    if (!body || !api()) return;
    const check = document.createElement("div");
    check.className = "dl-card ga-check";
    check.innerHTML = '<div class="dl-title">অফলাইন প্রস্তুতি</div><div class="ga-rows dl-desc">যাচাই করা হচ্ছে…</div>';
    body.prepend(check, recitationCard());
    refreshRecitationCards();
    try {
      const rows = await offlineChecks();
      check.querySelector(".ga-rows").innerHTML = rows.map(([ok, label, info]) =>
        `<div class="ga-row"><span>${ok ? "✅" : "⬜"}</span><span>${label}</span><small>${String(info).replace(/</g, "&lt;")}</small></div>`).join("");
    } catch (e) { check.querySelector(".ga-rows").textContent = "যাচাই করা যায়নি"; }
  }

  /* ---------- পাতায় বাটন যোগ ---------- */
  function button(label, cls, onClick) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "ga-btn " + (cls || ""); b.textContent = b.dataset.label = label;
    b.addEventListener("click", (e) => { e.stopPropagation(); onClick(b); });
    return b;
  }
  const clipItems = (root, sel) => Array.from(root.querySelectorAll(sel)).map((el) => ({ el, text: el.dataset.clip || el.dataset.say })).filter((x) => has(x.text));
  function duaItem(el) {
    if (el.dataset.ayah) return { el, ayah: el.dataset.ayah.split(":").map(Number) };
    return has(el.dataset.say) ? { el, text: el.dataset.say, long: true } : null;
  }
  function decorate() {
    GUIDE_PANES.forEach((id) => {
      const pane = $("pane-" + id);
      if (!pane) return;
      pane.querySelectorAll(".ln-sec").forEach((sec) => {
        const bar = document.createElement("div");
        bar.className = "ga-bar";
        if (sec.querySelector("#lnLetters")) bar.appendChild(button("▶ সব অক্ষর একটানা শুনুন", "main", (b) => playList(b, clipItems(sec, "#lnLetters [data-clip]"))));
        if (sec.querySelector("#lnSyl")) bar.appendChild(button("▶ এই অক্ষরের সব হরকত শুনুন", "main", (b) => playList(b, clipItems(sec, "#lnSyl [data-say]"))));
        if (sec.querySelector("#lnMadd")) bar.appendChild(button("▶ মাদ্দ একটানা শুনুন", "main", (b) => playList(b, clipItems(sec, "#lnMadd [data-say]"))));
        bar.appendChild(button("🔊 বাংলায় শুনুন", "", (b) => narrate(b, sec)));
        const head = sec.querySelector(".ln-h");
        head.insertAdjacentElement("afterend", bar);
        sec.querySelectorAll(".g-dua").forEach((dua) => {
          const ar = dua.querySelector(".g-ar");
          const label = ar.dataset.ayah ? "▶ ক্বারীর তিলাওয়াত (পূর্ণ আয়াত)" : "▶ আরবি শুনুন";
          ar.insertAdjacentElement("afterend", button(label, "main small", (b) => { const it = duaItem(ar); if (it) playList(b, [it]); }));
        });
      });
      const body = pane.querySelector(".pane-body");
      const duas = Array.from(body.querySelectorAll(".g-ar"));
      if (duas.length) {
        const all = document.createElement("div");
        all.className = "ln-sec ga-all";
        all.appendChild(button(`▶ এই পাতার সব দোয়া একটানা শুনুন (${bn(duas.length)}টি)`, "main wide", (b) => playList(b, duas.map(duaItem).filter(Boolean))));
        body.prepend(all);
        if (duas.some((d) => d.dataset.ayah) || id === "salah") body.appendChild(recitationCard());
      }
      const note = document.createElement("div");
      note.className = "ln-note ga-credit";
      note.textContent = "আরবি অক্ষর ও দোয়ার কণ্ঠ কম্পিউটার-তৈরি (ক্বারীর কণ্ঠ নয়)। শুদ্ধ উচ্চারণ শিক্ষকের কাছে যাচাই করে শিখুন। বাংলা পড়ে শোনানো হয় আপনার ফোনের বাংলা ভয়েসে। ভয়েস: OpenVoiceOS ar-SA dii (CC BY-NC-SA 4.0, অবাণিজ্যিক ব্যবহার)।";
      body.appendChild(note);
    });
    const pick = $("lnPick");
    if (pick) pick.addEventListener("change", stop);
  }

  const css = document.createElement("style");
  css.textContent = `
    .ga-bar{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 10px}
    .ga-btn{border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);border-radius:999px;padding:7px 13px;font-family:'Hind Siliguri',sans-serif;font-size:13px;font-weight:700;cursor:pointer}
    .ga-btn.main{border-color:var(--accent-green);background:var(--accent-green-dim);color:var(--accent-green)}
    .ga-btn.small{display:block;margin:2px auto 8px}
    .ga-btn.wide{width:100%;border-radius:12px;padding:11px;font-size:14.5px}
    .ga-btn.ga-playing{border-color:var(--accent-gold);background:rgba(234,179,8,.14);color:var(--accent-gold)}
    .ga-on{border-color:var(--accent-gold)!important;background:rgba(234,179,8,.18)!important;box-shadow:0 0 0 2px var(--accent-gold) inset}
    .ga-row{display:flex;gap:8px;align-items:baseline;padding:6px 0;border-bottom:1px solid var(--border-subtle)}
    .ga-row:last-child{border-bottom:0}
    .ga-row span:nth-child(2){flex:1;font-weight:600;color:var(--text-primary)}
    .ga-row small{color:var(--text-muted);text-align:right}
    .ga-credit{margin-bottom:12px}
  `;

  let started = false;
  function start() {
    if (started || !$("pane-learn") || !api()) return;
    started = true;
    document.head.appendChild(css);
    decorate();
    const main = $("quranAudioPlayer");
    if (main) main.addEventListener("play", stop);
    let openId = null;
    const mo = new MutationObserver(() => {
      const now = GUIDE_PANES.find((k) => $("pane-" + k).classList.contains("open")) || null;
      if (now === openId) return;
      openId = now;
      stop();
      if (now) { loadAll(); refreshRecitationCards(); }
    });
    GUIDE_PANES.forEach((k) => mo.observe($("pane-" + k), { attributes: true, attributeFilter: ["class"] }));
    setTimeout(loadAll, 800);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} // সেভ করা ডেটা যেন ব্রাউজার না মোছে
    /* অনলাইনে একবার খুললেই নামাজের ছোট সূরাগুলো নিজে থেকে সেভ হয় (অল্প ডেটা) */
    setTimeout(async () => {
      if (!navigator.onLine || !("caches" in window) || (navigator.connection && navigator.connection.saveData)) return;
      const st = await recitationStatus();
      if (!st.done) downloadRecitations();
    }, 6000);
  }

  window.guideAudio = { has, tap, playList, stop, loadAll, decorateDownloads, downloadRecitations, recitationStatus };
  start();
  window.addEventListener("quran:tabs-ready", start, { once: true });
})();
