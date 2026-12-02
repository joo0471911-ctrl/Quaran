/* ==========================================================================
   নামাজের ঘড়ি • তারিখ ও সময়সূচি • কিবলার দিক  (সম্পূর্ণ অফলাইন)
   হিসাব: adhan.js (prayer-lib.js) • হিজরি: ফোনের উম্মুল কুরা ক্যালেন্ডার
   অবস্থান ফোনেই (localStorage) থাকে; কোথাও পাঠানো হয় না।
   ========================================================================== */
(function () {
  "use strict";
  function start() {
  const A = window.adhan;
  const PANES = { clock: "🕰️ নামাজের সময়", times: "📅 তারিখ ও সময়সূচি", qibla: "🕋 কিবলার দিক" };
  const $ = (id) => document.getElementById(id);
  if (!A || !$("pane-clock")) return;

  /* ---------- অফলাইন শহর তালিকা: [নাম, অক্ষাংশ, দ্রাঘিমাংশ, টাইমজোন, দেশ] ---------- */
  const GROUPS = [
    ["সৌদি আরব", "SA", "Asia/Riyadh", [
      ["রিয়াদ", 24.7136, 46.6753], ["মক্কা", 21.3891, 39.8579], ["মদিনা", 24.5247, 39.5692], ["জেদ্দা", 21.4858, 39.1925],
      ["দাম্মাম", 26.4207, 50.0888], ["তায়েফ", 21.2703, 40.4158], ["তাবুক", 28.3838, 36.555], ["আবহা", 18.2164, 42.5053],
      ["বুরাইদাহ", 26.3592, 43.9818], ["হাইল", 27.5114, 41.7208], ["জাজান", 16.8894, 42.5706], ["নাজরান", 17.5656, 44.2289],
      ["আল-খারজ", 24.1483, 47.305], ["হুফুফ", 25.3647, 49.5876], ["জুবাইল", 27.0046, 49.646], ["ইয়ানবু", 24.0895, 38.0618]]],
    ["বাংলাদেশ", "BD", "Asia/Dhaka", [
      ["ঢাকা", 23.8103, 90.4125], ["চট্টগ্রাম", 22.3569, 91.7832], ["সিলেট", 24.8949, 91.8687], ["রাজশাহী", 24.3745, 88.6042],
      ["খুলনা", 22.8456, 89.5403], ["বরিশাল", 22.701, 90.3535], ["রংপুর", 25.7439, 89.2752], ["ময়মনসিংহ", 24.7471, 90.4203],
      ["কুমিল্লা", 23.4607, 91.1809], ["নোয়াখালী", 22.8696, 91.0995], ["ফেনী", 23.0159, 91.3976], ["ব্রাহ্মণবাড়িয়া", 23.9571, 91.1119],
      ["কক্সবাজার", 21.4272, 92.0058], ["বগুড়া", 24.8465, 89.3776], ["দিনাজপুর", 25.6279, 88.6332], ["যশোর", 23.1664, 89.2081],
      ["কুষ্টিয়া", 23.9013, 89.1204], ["ফরিদপুর", 23.607, 89.8429], ["টাঙ্গাইল", 24.2513, 89.9167], ["পাবনা", 24.0064, 89.2372],
      ["নারায়ণগঞ্জ", 23.6238, 90.5], ["গাজীপুর", 23.9999, 90.4203]]],
    ["উপসাগরীয় দেশ", null, null, [
      ["দুবাই", 25.2048, 55.2708, "Asia/Dubai", "AE"], ["আবুধাবি", 24.4539, 54.3773, "Asia/Dubai", "AE"],
      ["দোহা", 25.2854, 51.531, "Asia/Qatar", "QA"], ["কুয়েত সিটি", 29.3759, 47.9774, "Asia/Kuwait", "KW"],
      ["মানামা", 26.2285, 50.586, "Asia/Bahrain", "BH"], ["মাস্কাট", 23.588, 58.3829, "Asia/Muscat", "OM"]]],
    ["অন্যান্য", null, null, [
      ["কলকাতা", 22.5726, 88.3639, "Asia/Kolkata", "IN"], ["দিল্লি", 28.6139, 77.209, "Asia/Kolkata", "IN"],
      ["করাচি", 24.8607, 67.0011, "Asia/Karachi", "PK"], ["কুয়ালালামপুর", 3.139, 101.6869, "Asia/Kuala_Lumpur", "MY"],
      ["সিঙ্গাপুর", 1.3521, 103.8198, "Asia/Singapore", "SG"], ["মালে", 4.1755, 73.5093, "Indian/Maldives", "MV"],
      ["ইস্তাম্বুল", 41.0082, 28.9784, "Europe/Istanbul", "TR"], ["কায়রো", 30.0444, 31.2357, "Africa/Cairo", "EG"],
      ["লন্ডন", 51.5074, -0.1278, "Europe/London", "GB"], ["রোম", 41.9028, 12.4964, "Europe/Rome", "IT"],
      ["নিউইয়র্ক", 40.7128, -74.006, "America/New_York", "US"], ["টরন্টো", 43.6532, -79.3832, "America/Toronto", "CA"],
      ["সিডনি", -33.8688, 151.2093, "Australia/Sydney", "AU"], ["টোকিও", 35.6762, 139.6503, "Asia/Tokyo", "JP"]]]
  ];
  const CITIES = [];
  GROUPS.forEach(([g, cc, tz, list]) => list.forEach((c) => CITIES.push({ g, name: c[0], lat: c[1], lon: c[2], tz: c[3] || tz, country: c[4] || cc })));

  const METHODS = [
    ["UmmAlQura", "উম্মুল কুরা, মক্কা (সৌদি আরব)"], ["Karachi", "করাচি (বাংলাদেশ, ভারত, পাকিস্তান)"],
    ["MuslimWorldLeague", "মুসলিম ওয়ার্ল্ড লীগ"], ["Egyptian", "মিশরীয় কর্তৃপক্ষ"], ["Dubai", "দুবাই / আমিরাত"], ["Qatar", "কাতার"],
    ["Kuwait", "কুয়েত"], ["NorthAmerica", "উত্তর আমেরিকা (ISNA)"], ["Turkey", "তুরস্ক (দিয়ানেত)"], ["Singapore", "সিঙ্গাপুর / মালয়েশিয়া"]
  ];
  const AUTO_METHOD = { SA: "UmmAlQura", BH: "UmmAlQura", YE: "UmmAlQura", BD: "Karachi", IN: "Karachi", PK: "Karachi", AE: "Dubai", OM: "Dubai", QA: "Qatar", KW: "Kuwait", EG: "Egyptian", US: "NorthAmerica", CA: "NorthAmerica", TR: "Turkey", SG: "Singapore", MY: "Singapore" };
  const HANAFI = { BD: 1, IN: 1, PK: 1 };

  const NAMES = { fajr: "ফজর", sunrise: "সূর্যোদয়", dhuhr: "যোহর", asr: "আসর", maghrib: "মাগরিব", isha: "এশা" };
  const ORDER = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
  const DAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const GMONTHS = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  const HMONTHS = ["মুহাররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি", "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ"];
  const HMONTHS_AR = ["مُحَرَّم", "صَفَر", "رَبِيع الأَوَّل", "رَبِيع الآخِر", "جُمَادَى الأُولَى", "جُمَادَى الآخِرَة", "رَجَب", "شَعْبَان", "رَمَضَان", "شَوَّال", "ذُو القَعْدَة", "ذُو الحِجَّة"];
  const bn = (s) => String(s).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const arNum = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const p2 = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- অবস্থান ও সেটিংস ---------- */
  const KEY = "quran_loc_v1";
  let cfg = { loc: null, method: "auto", madhab: "auto", hijriAdj: 0 };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  if (cfg.loc && !(Number.isFinite(cfg.loc.lat) && Number.isFinite(cfg.loc.lon))) cfg.loc = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} };

  function km(a, b, c, d) {
    const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
    return 12742 * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function nearest(lat, lon) {
    let best = null, bd = 1e9;
    CITIES.forEach((c) => { const d = km(lat, lon, c.lat, c.lon); if (d < bd) { bd = d; best = c; } });
    return { city: best, d: bd };
  }
  function locFromCoords(lat, lon, source) {
    const n = nearest(lat, lon);
    return {
      lat, lon, source, tz: null, ts: Date.now(),
      name: n.d <= 50 ? n.city.name : `আপনার অবস্থান (${bn(lat.toFixed(2))}, ${bn(lon.toFixed(2))})`,
      country: n.d <= 600 ? n.city.country : null
    };
  }
  const deviceTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return undefined; } };
  const tzOf = () => (cfg.loc && cfg.loc.tz) || deviceTz();

  /* ---------- সময়: নির্বাচিত স্থানের টাইমজোনে ---------- */
  function parts(date) {
    const o = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: tzOf(), hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })
        .formatToParts(date).forEach((p) => { if (p.type !== "literal") o[p.type] = Number(p.value); });
      o.hour %= 24;
    } catch (e) {
      Object.assign(o, { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate(), hour: date.getHours(), minute: date.getMinutes(), second: date.getSeconds() });
    }
    return o;
  }
  /* ক্যালেন্ডারের দিন = UTC দুপুর, যাতে ফোনের টাইমজোন/DST-এ দিন না সরে */
  function dayOf(now, offset) {
    const p = parts(now);
    return new Date(Date.UTC(p.year, p.month - 1, p.day + (offset || 0), 12));
  }
  const period = (h) => (h >= 3 && h < 6 ? "ভোর" : h >= 6 && h < 12 ? "সকাল" : h >= 12 && h < 16 ? "দুপুর" : h >= 16 && h < 18 ? "বিকাল" : h >= 18 && h < 20 ? "সন্ধ্যা" : "রাত");
  const valid = (t) => t instanceof Date && !isNaN(t.getTime());
  function timeText(t) {
    if (!valid(t)) return { p: "", t: "—" };
    const q = parts(t);
    return { p: period(q.hour), t: bn(`${q.hour % 12 || 12}:${p2(q.minute)}`) };
  }
  const fullTime = (t) => { const x = timeText(t); return `${x.p} ${x.t}`.trim(); };

  function hijri(day) {
    const d = new Date(day.getTime() + (Number(cfg.hijriAdj) || 0) * 86400000);
    try {
      const f = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" });
      if (/islamic/.test(f.resolvedOptions().calendar)) {
        const o = {};
        f.formatToParts(d).forEach((p) => { if (p.type === "day" || p.type === "month") o[p.type] = parseInt(p.value, 10); if (p.type === "year" || p.type === "relatedYear") o.year = parseInt(p.value, 10); });
        if (o.day && o.month && o.year) return o;
      }
    } catch (e) {}
    /* ফোনে ক্যালেন্ডার না থাকলে গাণিতিক (tabular) হিসাব */
    const jd = Math.floor(d.getTime() / 86400000) + 2440588;
    let l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const month = Math.floor((24 * l) / 709);
    return { day: l - Math.floor((709 * month) / 24), month, year: 30 * n + j - 30, approx: true };
  }

  const methodId = () => (cfg.method && cfg.method !== "auto" ? cfg.method : AUTO_METHOD[cfg.loc && cfg.loc.country] || "MuslimWorldLeague");
  const isHanafi = () => (cfg.madhab === "auto" || !cfg.madhab ? !!HANAFI[cfg.loc && cfg.loc.country] : cfg.madhab === "hanafi");

  const cache = new Map();
  function timesFor(day) {
    const L = cfg.loc;
    const key = [L.lat, L.lon, methodId(), isHanafi(), cfg.hijriAdj, day.getTime()].join("|");
    if (cache.has(key)) return cache.get(key);
    const coords = new A.Coordinates(L.lat, L.lon);
    const params = (A.CalculationMethod[methodId()] || A.CalculationMethod.MuslimWorldLeague)();
    params.madhab = isHanafi() ? A.Madhab.Hanafi : A.Madhab.Shafi;
    params.highLatitudeRule = A.HighLatitudeRule.recommended(coords);
    if (methodId() === "UmmAlQura" && hijri(day).month === 9) params.ishaInterval = 120; // রমজানে এশা মাগরিবের ১২০ মিনিট পরে
    const pt = new A.PrayerTimes(coords, new Date(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 12), params);
    const out = {};
    ORDER.forEach((k) => (out[k] = pt[k]));
    if (cache.size > 60) cache.clear();
    cache.set(key, out);
    return out;
  }
  function around(now) {
    const list = [];
    [-1, 0, 1, 2].forEach((o) => {
      const day = dayOf(now, o), t = timesFor(day);
      ORDER.forEach((k) => { if (valid(t[k])) list.push({ k, at: t[k], day }); });
    });
    list.sort((a, b) => a.at - b.at);
    const i = list.findIndex((x) => x.at > now);
    return { next: i >= 0 ? list[i] : null, cur: i > 0 ? list[i - 1] : null };
  }
  const pname = (k, day) => (k === "dhuhr" && day.getUTCDay() === 5 ? "জুমা / যোহর" : NAMES[k]);
  function left(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return {
      clock: bn(`${p2(h)} : ${p2(m)} : ${p2(s % 60)}`),
      words: h ? `${bn(h)} ঘণ্টা ${bn(m)} মিনিট বাকি` : m ? `${bn(m)} মিনিট বাকি` : `${bn(s)} সেকেন্ড বাকি`
    };
  }

  /* ---------- স্টাইল ---------- */
  const css = document.createElement("style");
  css.textContent = `
    .pt-loc{display:flex;align-items:center;gap:8px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:14px;padding:10px 12px;margin-bottom:10px}
    .pt-loc b{flex:1;min-width:0;font-size:15.5px;line-height:1.35}
    .pt-btn{border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);border-radius:10px;padding:8px 12px;font-family:inherit;font-weight:700;font-size:13.5px;cursor:pointer}
    .pt-btn.main{border-color:var(--accent-green);background:var(--accent-green-dim);color:var(--accent-green)}
    .pt-set{background:var(--bg-card);border:1px solid var(--accent-gold);border-radius:14px;padding:12px;margin-bottom:12px}
    .pt-set[hidden]{display:none}
    .pt-set label{display:block;margin-top:10px;font-size:12.5px;color:var(--text-muted);font-weight:600}
    .pt-set select,.pt-set input{width:100%;margin-top:4px;padding:9px;border-radius:9px;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--text-primary);font-family:inherit;font-size:14.5px}
    .pt-set .pt-btn.main{width:100%;padding:11px}
    .pt-two{display:flex;gap:8px;align-items:flex-end}
    .pt-two label{flex:1;min-width:0}
    .pt-msg{margin-top:8px;font-size:13px;line-height:1.6;color:var(--accent-orange)}
    .pt-msg:empty{display:none}
    .pt-note{margin-top:10px;font-size:12px;line-height:1.65;color:var(--text-muted);text-align:center}
    .pt-card{background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:18px;padding:16px 12px;text-align:center}
    .pt-clock{width:min(100%,560px);display:block;margin:0 auto}
    .pt-now{font-size:14px;color:var(--text-muted);margin-top:6px}
    .pt-lbl{font-size:13px;color:var(--text-muted);margin-top:12px}
    .pt-name{font-size:30px;font-weight:700;color:var(--accent-gold);line-height:1.35}
    .pt-time{font-size:24px;font-weight:700}
    .pt-count{font-size:34px;font-weight:700;color:var(--accent-green);font-variant-numeric:tabular-nums;margin-top:8px;direction:ltr}
    .pt-words{font-size:15px;color:var(--text-secondary);font-weight:600}
    .pt-datebar{display:flex;align-items:center;gap:8px}
    .pt-datebar>div{flex:1;min-width:0}
    .pt-nav{width:42px;height:42px;border-radius:50%;border:1px solid var(--border-subtle);background:var(--bg-secondary);color:var(--accent-gold);font-size:22px;cursor:pointer;flex-shrink:0}
    .pt-day{font-size:22px;font-weight:700;color:var(--accent-green)}
    .pt-hij{font-size:18px;font-weight:700;color:var(--accent-gold);line-height:1.5}
    .pt-hij-ar{font-family:var(--arabic-font);font-size:23px;direction:rtl;color:var(--text-primary);line-height:1.6}
    .pt-greg{font-size:14.5px;color:var(--text-secondary)}
    .pt-today{margin-top:8px}
    .pt-list{margin-top:10px;display:flex;flex-direction:column;gap:7px}
    .pt-row{display:flex;align-items:center;gap:10px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:13px;padding:12px 14px}
    .pt-row .n{flex:1;min-width:0;font-size:16.5px;font-weight:700;text-align:left;line-height:1.35}
    .pt-row .n small{display:block;font-size:12px;font-weight:600;color:var(--accent-green)}
    .pt-row .t{font-size:18px;font-weight:700;white-space:nowrap}
    .pt-row .t small{font-size:12.5px;color:var(--text-muted);font-weight:600;margin-right:6px}
    .pt-row.minor .n,.pt-row.minor .t{color:var(--text-muted)}
    .pt-row.cur{border-color:var(--accent-green)}
    .pt-row.next{border:1.5px solid var(--accent-gold);background:linear-gradient(90deg,rgba(234,179,8,.16),rgba(34,197,94,.08)),var(--bg-card)}
    .pt-row.next .n small{color:var(--accent-gold)}
    .qb-deg{font-size:38px;font-weight:700;color:var(--accent-gold);line-height:1.3}
    .qb-wrap{position:relative;width:min(86%,320px);margin:4px auto 0}
    .qb-wrap svg{display:block;width:100%;height:auto;overflow:visible}
    #qbDial{transform-origin:160px 160px;transition:transform .15s linear}
    .qb-card.aligned{border-color:var(--accent-green);background:var(--accent-green-dim)}
    .qb-card.aligned .qb-deg,.qb-card.aligned .qb-turn{color:var(--accent-green)}
    .qb-turn{font-size:18px;font-weight:700;min-height:28px;margin-top:6px}
    .qb-txt{font-size:15px;line-height:1.7;color:var(--text-secondary);margin-top:6px}
    .qb-sensor{font-size:13px;line-height:1.65;color:var(--text-muted);margin-top:6px}
    .qb-btns{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}
    .qb-help{text-align:left;margin-top:10px}
    .qb-help[hidden]{display:none}
  `;
  document.head.appendChild(css);

  /* ---------- প্যানেল গঠন ---------- */
  Object.keys(PANES).forEach((id) => {
    const pane = $("pane-" + id);
    pane.innerHTML = `<div class="pane-head"><div style="display:flex;align-items:center;gap:8px"><button type="button" class="ln-back" data-back="1">← ফিরে যান</button>
        <div class="pane-title" style="font-size:16px">${PANES[id]}</div></div></div>
      <div class="pane-body"><div class="pt-loc"><span aria-hidden="true">📍</span><b class="pt-locname"></b><button type="button" class="pt-btn" data-act="settings">পরিবর্তন</button></div>
        <div class="pt-set" hidden></div><div class="pt-content"></div></div>`;
    pane.addEventListener("click", onClick);
    pane.addEventListener("change", onChange);
  });
  let openId = null, dayOffset = 0, locMsg = "", locating = false;

  function settingsHTML() {
    const L = cfg.loc;
    const cityOpts = GROUPS.map(([g]) => `<optgroup label="${g}">${CITIES.map((c, i) => (c.g === g ? `<option value="${i}" ${L && L.source === "city" && L.name === c.name ? "selected" : ""}>${c.name}</option>` : "")).join("")}</optgroup>`).join("");
    const opt = (v, t, cur) => `<option value="${v}" ${String(cur) === String(v) ? "selected" : ""}>${t}</option>`;
    const autoName = (METHODS.find((m) => m[0] === (AUTO_METHOD[L && L.country] || "MuslimWorldLeague")) || [])[1];
    return `<button type="button" class="pt-btn main" data-act="gps">${locating ? "অবস্থান খোঁজা হচ্ছে…" : "📍 আমার বর্তমান অবস্থান নিন (GPS)"}</button>
      <div class="pt-msg">${esc(locMsg)}</div>
      <label>অথবা শহর বাছুন (ইন্টারনেট লাগে না)<select data-set="city"><option value="">— শহর বাছুন —</option>${cityOpts}</select></label>
      <label style="margin-bottom:-6px">নিজে অবস্থান লিখুন (সময় দেখাবে ফোনের টাইমজোনে)</label><div class="pt-two"><label>অক্ষাংশ (Latitude)<input type="text" inputmode="text" data-in="lat" placeholder="24.7136"></label>
        <label>দ্রাঘিমাংশ (Longitude)<input type="text" inputmode="text" data-in="lon" placeholder="46.6753"></label>
        <button type="button" class="pt-btn" data-act="manual">সেট</button></div>
      <label>হিসাব পদ্ধতি<select data-set="method">${opt("auto", "স্বয়ংক্রিয় — " + autoName, cfg.method)}${METHODS.map((m) => opt(m[0], m[1], cfg.method)).join("")}</select></label>
      <label>আসরের হিসাব<select data-set="madhab">${opt("auto", "স্বয়ংক্রিয় (" + (HANAFI[L && L.country] ? "হানাফী" : "শাফেয়ী/মালেকী/হাম্বলী") + ")", cfg.madhab)}${opt("hanafi", "হানাফী (ছায়া দ্বিগুণ)", cfg.madhab)}${opt("shafi", "শাফেয়ী/মালেকী/হাম্বলী (ছায়া সমান)", cfg.madhab)}</select></label>
      <label>হিজরি তারিখ সমন্বয় (চাঁদ দেখা অনুযায়ী)<select data-set="hijriAdj">${[-2, -1, 0, 1, 2].map((v) => opt(v, v === 0 ? "কোনো পরিবর্তন নেই" : (v > 0 ? "+" : "−") + bn(Math.abs(v)) + " দিন", cfg.hijriAdj)).join("")}</select></label>
      <button type="button" class="pt-btn" data-act="close" style="width:100%;margin-top:12px">বন্ধ করুন</button>`;
  }
  const paneEl = () => (openId ? $("pane-" + openId) : null);
  function showSettings(show) {
    const p = paneEl();
    if (!p) return;
    const box = p.querySelector(".pt-set");
    if (show) box.innerHTML = settingsHTML();
    box.hidden = !show;
    setTimeout(() => window.dispatchEvent(new Event("resize")), 0);
  }
  const settingsOpen = () => { const p = paneEl(); return !!p && !p.querySelector(".pt-set").hidden; };

  function setLoc(loc) {
    cfg.loc = loc; save(); locMsg = ""; dayOffset = 0;
    showSettings(false); render(); updateMenu();
    if (openId === "qibla") compassStart(false);
  }
  function gps(silent) {
    if (locating) return;
    if (!navigator.geolocation) { if (!silent) { locMsg = "এই ব্রাউজারে লোকেশন সুবিধা নেই। নিচ থেকে শহর বাছুন।"; showSettings(true); } return; }
    locating = true;
    if (!silent) { locMsg = ""; showSettings(true); }
    navigator.geolocation.getCurrentPosition((pos) => {
      locating = false;
      const n = locFromCoords(pos.coords.latitude, pos.coords.longitude, "gps");
      if (silent) {
        if (!cfg.loc || cfg.loc.source !== "gps") return;
        cfg.loc = n; save(); render(); updateMenu();
      } else setLoc(n);
    }, (err) => {
      locating = false;
      if (silent) return;
      locMsg = err && err.code === 1
        ? "লোকেশনের অনুমতি দেওয়া হয়নি। ব্রাউজার/ফোনের সেটিংসে অনুমতি দিন, অথবা নিচ থেকে শহর বাছুন।"
        : "অবস্থান পাওয়া যায়নি। ফোনের লোকেশন (GPS) চালু করে খোলা জায়গায় আবার চেষ্টা করুন, অথবা শহর বাছুন।";
      showSettings(true);
    }, { enableHighAccuracy: true, timeout: 30000, maximumAge: 600000 });
  }
  function maybeRefresh() {
    const L = cfg.loc;
    if (!L || L.source !== "gps" || Date.now() - L.ts < 600000 || !navigator.permissions) return;
    navigator.permissions.query({ name: "geolocation" }).then((s) => { if (s.state === "granted") gps(true); }).catch(() => {});
  }

  function onClick(e) {
    if (e.target.closest("[data-back]")) { if (window.__quranTabs) window.__quranTabs.goBack(); return; }
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "settings") showSettings(!settingsOpen());
    else if (act === "close") showSettings(false);
    else if (act === "gps") gps(false);
    else if (act === "manual") {
      const box = b.closest(".pt-set");
      const num = (k) => {
        const s = box.querySelector(`[data-in="${k}"]`).value.trim().replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace("−", "-");
        return s === "" ? NaN : Number(s);
      };
      const lat = num("lat"), lon = num("lon");
      if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) { box.querySelector(".pt-msg").textContent = "সঠিক সংখ্যা দিন: অক্ষাংশ −৯০ থেকে ৯০, দ্রাঘিমাংশ −১৮০ থেকে ১৮০।"; return; }
      setLoc(locFromCoords(lat, lon, "manual"));
    }
    else if (act === "prev") { dayOffset--; render(); }
    else if (act === "nextday") { dayOffset++; render(); }
    else if (act === "today") { dayOffset = 0; render(); }
    else if (act === "compass") compassStart(true);
    else if (act === "calib") { const h = $("qbHelp"); if (h) h.hidden = false; compassStop(); comp.denied = false; compassStart(true); }
  }
  function onChange(e) {
    const s = e.target.closest("[data-set]");
    if (!s) return;
    const k = s.dataset.set;
    if (k === "city") {
      const c = CITIES[Number(s.value)];
      if (s.value !== "" && c) setLoc({ lat: c.lat, lon: c.lon, tz: c.tz, country: c.country, name: c.name, source: "city", ts: Date.now() });
      return;
    }
    cfg[k] = k === "hijriAdj" ? Number(s.value) : s.value;
    save(); render(); updateMenu();
    if (cfg.loc) showSettings(true);
  }

  /* ---------- ১) ঘড়ি ---------- */
  function clockSVG() {
    let dots = "";
    const BN = "০১২৩৪৫৬৭৮৯";
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180, n = i || 12;
      dots += `<text x="${(150 + 121 * Math.sin(a)).toFixed(1)}" y="${(150 - 121 * Math.cos(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${i % 3 ? 22 : 28}" font-weight="700" fill="var(--accent-gold)">${String(n).replace(/\d/g, (d) => BN[d])}</text>`;
    }
    return `<svg class="pt-clock" viewBox="0 0 300 300" role="img" aria-label="ঘড়ি">
      <circle cx="150" cy="150" r="147" fill="var(--bg-secondary)" stroke="var(--border-subtle)" stroke-width="3"/>
      <path id="ptSector" fill="var(--accent-green)" opacity=".26"/>${dots}
      <line id="ptH" x1="150" y1="164" x2="150" y2="82" stroke="var(--text-primary)" stroke-width="8" stroke-linecap="round"/>
      <line id="ptM" x1="150" y1="170" x2="150" y2="48" stroke="var(--text-primary)" stroke-width="5" stroke-linecap="round"/>
      <line id="ptS" x1="150" y1="176" x2="150" y2="40" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="150" cy="150" r="7" fill="var(--accent-gold)"/></svg>`;
  }
  function sector(a0, sweep) {
    if (sweep <= 0.3) return "";
    sweep = Math.min(sweep, 359.9);
    const pt = (a) => `${(150 + 112 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${(150 - 112 * Math.cos((a * Math.PI) / 180)).toFixed(2)}`;
    return `M150 150L${pt(a0)}A112 112 0 ${sweep > 180 ? 1 : 0} 1 ${pt(a0 + sweep)}Z`;
  }
  function tickClock(c) {
    if (!$("ptH")) return;
    const now = new Date(), q = parts(now);
    const rot = (id, a) => $(id).setAttribute("transform", `rotate(${a.toFixed(2)} 150 150)`);
    const ha = ((q.hour % 12) + q.minute / 60 + q.second / 3600) * 30;
    rot("ptH", ha); rot("ptM", (q.minute + q.second / 60) * 6); rot("ptS", q.second * 6);
    $("ptNow").textContent = `এখন ${period(q.hour)} ${bn(`${q.hour % 12 || 12}:${p2(q.minute)}:${p2(q.second)}`)}`;
    const nx = around(now).next;
    if (!nx) { $("ptName").textContent = "—"; $("ptSector").setAttribute("d", ""); return; }
    const ms = nx.at - now, l = left(ms);
    $("ptSector").setAttribute("d", sector(ha, ms / 120000)); // ১২ ঘণ্টার ডায়ালে ১° = ২ মিনিট
    $("ptName").textContent = pname(nx.k, nx.day);
    $("ptTime").textContent = fullTime(nx.at);
    $("ptCount").textContent = l.clock;
    $("ptWords").textContent = nx.k === "sunrise" ? "ফজরের ওয়াক্ত শেষ হতে " + l.words : l.words;
  }
  function renderClock(c) {
    c.innerHTML = `<div class="pt-card">${clockSVG()}<div class="pt-now" id="ptNow"></div>
      <div class="pt-lbl">পরবর্তী ওয়াক্ত</div><div class="pt-name" id="ptName"></div><div class="pt-time" id="ptTime"></div>
      <div class="pt-count" id="ptCount"></div><div class="pt-words" id="ptWords"></div></div>`;
    tickClock();
  }

  /* ---------- ২) তারিখ ও সময়সূচি ---------- */
  let listStamp = "";
  function renderTimes(c) {
    const now = new Date(), day = dayOf(now, dayOffset), t = timesFor(day), h = hijri(day);
    const a = around(now), nx = a.next, cur = a.cur;
    listStamp = stamp(now);
    const rows = ORDER.map((k) => {
      const isNext = nx && nx.k === k && nx.day.getTime() === day.getTime();
      const isCur = cur && cur.k === k && cur.day.getTime() === day.getTime() && k !== "sunrise";
      const x = timeText(t[k]);
      const sub = isNext ? `<small data-count="${nx.at.getTime()}">${left(nx.at - now).words}</small>` : isCur ? "<small>এখন চলছে</small>" : k === "sunrise" ? '<small style="color:var(--text-muted)">ফজরের ওয়াক্ত শেষ</small>' : "";
      return `<div class="pt-row${isNext ? " next" : isCur ? " cur" : ""}${k === "sunrise" ? " minor" : ""}" data-k="${k}"><div class="n">${pname(k, day)}${sub}</div><div class="t"><small>${x.p}</small>${x.t}</div></div>`;
    }).join("");
    c.innerHTML = `<div class="pt-card"><div class="pt-datebar"><button type="button" class="pt-nav" data-act="prev" aria-label="আগের দিন">‹</button><div>
        <div class="pt-day">${DAYS[day.getUTCDay()]}</div>
        <div class="pt-hij">${bn(h.day)} ${HMONTHS[h.month - 1]} ${bn(h.year)} হিজরি</div>
        <div class="pt-hij-ar">${arNum(h.day)} ${HMONTHS_AR[h.month - 1]} ${arNum(h.year)} هـ</div>
        <div class="pt-greg">${bn(day.getUTCDate())} ${GMONTHS[day.getUTCMonth()]} ${bn(day.getUTCFullYear())} ইংরেজি</div></div>
        <button type="button" class="pt-nav" data-act="nextday" aria-label="পরের দিন">›</button></div>
        ${dayOffset ? '<button type="button" class="pt-btn pt-today" data-act="today">আজকের দিনে ফিরুন</button>' : ""}</div>
      <div class="pt-list">${rows}</div>
      <div class="pt-note">হিসাব পদ্ধতি: ${(METHODS.find((m) => m[0] === methodId()) || ["", methodId()])[1]} • আসর: ${isHanafi() ? "হানাফী" : "শাফেয়ী/মালেকী/হাম্বলী"}<br>
        এগুলো হিসাব করা সময়; স্থানীয় মসজিদের সময়ের সাথে কয়েক মিনিট পার্থক্য হতে পারে। হিজরি তারিখ চাঁদ দেখা অনুযায়ী ১–২ দিন ভিন্ন হতে পারে ("পরিবর্তন" থেকে ঠিক করুন)।</div>`;
  }
  const stamp = (now) => { const n = around(now).next; return n ? n.k + n.at.getTime() + "|" + dayOf(now, 0).getTime() : ""; };
  function tickTimes() {
    const now = new Date(), p = paneEl();
    if (stamp(now) !== listStamp) { render(); return; }
    p.querySelectorAll("[data-count]").forEach((el) => (el.textContent = left(Number(el.dataset.count) - now.getTime()).words));
  }

  /* ---------- ৩) কিবলা ---------- */
  const KAABA = [21.4225241, 39.8261818];
  const DIRS = ["উত্তর", "উত্তর-উত্তর-পূর্ব", "উত্তর-পূর্ব", "পূর্ব-উত্তর-পূর্ব", "পূর্ব", "পূর্ব-দক্ষিণ-পূর্ব", "দক্ষিণ-পূর্ব", "দক্ষিণ-দক্ষিণ-পূর্ব", "দক্ষিণ", "দক্ষিণ-দক্ষিণ-পশ্চিম", "দক্ষিণ-পশ্চিম", "পশ্চিম-দক্ষিণ-পশ্চিম", "পশ্চিম", "পশ্চিম-উত্তর-পশ্চিম", "উত্তর-পশ্চিম", "উত্তর-উত্তর-পশ্চিম"];
  const norm = (a) => ((a % 360) + 360) % 360;
  const comp = { on: false, got: false, heading: null, dial: 0, tilted: false, acc: null, aligned: false, timer: 0, needTap: false, granted: false, denied: false, none: false };
  let qiblaDeg = 0, qiblaKm = 0;

  const kaabaIcon = (s) => `<g transform="scale(${s})"><rect x="-17" y="-17" width="34" height="34" rx="3" fill="#111" stroke="#eab308" stroke-width="2.5"/><rect x="-17" y="-8" width="34" height="5" fill="#eab308"/><rect x="2" y="3" width="8" height="14" fill="#eab308" opacity=".85"/></g>`;
  function dialSVG() {
    let ticks = "";
    for (let a = 0; a < 360; a += 6) ticks += `<line x1="160" y1="22" x2="160" y2="${a % 30 ? 30 : 37}" stroke="var(--text-muted)" stroke-width="${a % 30 ? 1 : 2.5}" transform="rotate(${a} 160 160)"/>`;
    const L = [["উ", 0, "#ef4444"], ["পূ", 90], ["দ", 180], ["প", 270]].map(([t, a, col]) => `<g transform="rotate(${a} 160 160)"><text x="160" y="64" text-anchor="middle" font-size="24" font-weight="700" font-family="Hind Siliguri, sans-serif" fill="${col || "var(--text-primary)"}">${t}</text></g>`).join("");
    return `<svg viewBox="0 0 320 320" role="img" aria-label="কিবলা কম্পাস">
      <circle cx="160" cy="160" r="140" fill="var(--bg-secondary)" stroke="var(--border-subtle)" stroke-width="3"/>
      <g id="qbDial">${ticks}${L}
        <g transform="rotate(${qiblaDeg.toFixed(2)} 160 160)"><line x1="160" y1="160" x2="160" y2="96" stroke="var(--accent-green)" stroke-width="7" stroke-linecap="round"/><g transform="translate(160 78)">${kaabaIcon(1.05)}</g></g></g>
      <circle cx="160" cy="160" r="9" fill="var(--accent-gold)"/>
      <path d="M160 24L146 -2H174Z" fill="var(--accent-gold)"/></svg>`;
  }
  function renderQibla(c) {
    const L = cfg.loc;
    qiblaDeg = norm(A.Qibla(new A.Coordinates(L.lat, L.lon)));
    qiblaKm = km(L.lat, L.lon, KAABA[0], KAABA[1]);
    const atKaaba = qiblaKm < 1;
    c.innerHTML = `<div class="pt-card qb-card" id="qbCard">
      <div class="qb-deg">${bn(Math.round(qiblaDeg) % 360)}°</div>
      <div class="qb-wrap">${dialSVG()}</div>
      <div class="qb-turn" id="qbTurn" aria-live="polite"></div>
      <div class="qb-txt">${atKaaba ? "আপনি মসজিদুল হারামের ভেতরে/খুব কাছে আছেন — সরাসরি কাবার দিকে মুখ করুন।" : `<b>${esc(L.name)}</b> থেকে কাবার আনুমানিক দিক:<br>উত্তর থেকে ঘড়ির কাঁটার দিকে <b>${bn(Math.round(qiblaDeg) % 360)}°</b> (${DIRS[Math.round(qiblaDeg / 22.5) % 16]})<br>কাবার দূরত্ব প্রায় ${bn(Math.round(qiblaKm).toLocaleString("en-IN"))} কিলোমিটার`}</div>
      <div class="qb-sensor" id="qbSensor"></div>
      <div class="qb-btns"><button type="button" class="pt-btn main" data-act="compass" id="qbStart" hidden>🧭 কম্পাস চালু করুন</button>
        <button type="button" class="pt-btn" data-act="calib">ক্যালিব্রেট করার নিয়ম</button></div>
      <div class="ln-note qb-help" id="qbHelp" hidden>১) ফোনটি হাতে নিয়ে বাতাসে ইংরেজি <b>8</b> আকৃতিতে কয়েকবার ঘোরান।<br>২) ফোন <b>সমতলে</b> (মাটির সাথে সমান্তরাল) ধরুন।<br>৩) চুম্বকযুক্ত কভার, লোহা, গাড়ি, স্পিকার ও বৈদ্যুতিক যন্ত্র থেকে দূরে থাকুন।<br>৪) উপরের সোনালী তীরের নিচে কাবার চিহ্ন এলে আপনি কিবলামুখী। সন্দেহ হলে স্থানীয় মসজিদের দিকের সাথে মিলিয়ে নিন।</div></div>`;
    paintCompass();
  }
  function screenAngle() { return (screen.orientation && typeof screen.orientation.angle === "number" ? screen.orientation.angle : window.orientation) || 0; }
  function onOrient(e) {
    let mag = null;
    if (typeof e.webkitCompassHeading === "number" && e.webkitCompassHeading >= 0) { mag = e.webkitCompassHeading; comp.acc = e.webkitCompassAccuracy; }
    else if ((e.type === "deviceorientationabsolute" || e.absolute === true) && typeof e.alpha === "number") mag = 360 - e.alpha;
    comp.ev = (comp.ev || 0) + 1;
    if (mag === null || !cfg.loc) return;
    feedHeading(mag, e.beta, e.gamma);
  }
  function feedHeading(mag, beta, gamma) {
    let decl = 0;
    try { decl = window.magDeclination(cfg.loc.lat, cfg.loc.lon, new Date()) || 0; } catch (x) {}
    const h = norm(mag + decl + screenAngle());
    comp.got = true; comp.none = false; comp.needTap = false;
    comp.tilted = Math.abs(beta || 0) > 55 || Math.abs(gamma || 0) > 45;
    if (comp.heading === null) comp.heading = h;
    else comp.heading = norm(comp.heading + (((h - comp.heading + 540) % 360) - 180) * 0.25); // কাঁপুনি কমানো
    if (!comp.raf) comp.raf = requestAnimationFrame(() => { comp.raf = 0; paintCompass(); });
  }
  function paintCompass() {
    const dial = $("qbDial");
    if (!dial) return;
    const card = $("qbCard"), turn = $("qbTurn"), info = $("qbSensor"), start = $("qbStart");
    start.hidden = !(comp.needTap && !comp.got);
    if (comp.got && comp.heading !== null) {
      const target = -comp.heading;
      comp.dial += ((target - comp.dial) % 360 + 540) % 360 - 180;
      dial.style.transform = `rotate(${comp.dial.toFixed(1)}deg)`;
      const diff = ((qiblaDeg - comp.heading + 540) % 360) - 180;
      const ok = Math.abs(diff) <= 5 && !comp.tilted && qiblaKm >= 1;
      card.classList.toggle("aligned", ok);
      if (ok && !comp.aligned && navigator.vibrate) { try { navigator.vibrate(60); } catch (e) {} }
      comp.aligned = ok;
      const msg = comp.tilted ? "ফোনটি সমতলে ধরুন" : ok ? "✓ আপনি এখন কিবলামুখী" : diff > 0 ? `ডান দিকে ঘুরুন ➜ ${bn(Math.round(Math.abs(diff)))}°` : `⬅ বাম দিকে ঘুরুন ${bn(Math.round(Math.abs(diff)))}°`;
      if (turn.textContent !== msg) turn.textContent = msg;
      const s = typeof comp.acc === "number"
        ? (comp.acc < 0 || comp.acc > 25 ? "সেন্সর ঠিকমতো ক্যালিব্রেট হয়নি — ফোনটি 8 আকৃতিতে ঘোরান।" : `ফোনের কম্পাসের সম্ভাব্য ত্রুটি ±${bn(Math.round(comp.acc))}°`)
        : "দিক ভুল মনে হলে ফোনটি 8 আকৃতিতে ঘুরিয়ে ক্যালিব্রেট করুন।";
      if (info.textContent !== s) info.textContent = s;
    } else {
      card.classList.remove("aligned");
      dial.style.transform = "rotate(0deg)";
      turn.textContent = "";
      info.textContent = comp.denied ? "কম্পাসের অনুমতি দেওয়া হয়নি। ব্রাউজার সেটিংসে Motion & Orientation অনুমতি দিন।"
        : comp.needTap ? "ফোন ঘুরিয়ে দিক দেখতে নিচের বাটনে চাপ দিন।"
        : comp.none ? `${comp.ev ? "সেন্সরের ডেটা আসছে কিন্তু দিক বোঝা যাচ্ছে না। " : "এই ব্রাউজার কোনো সেন্সর ডেটা দিচ্ছে না (ব্রাউজার সেটিংসে Site settings → Motion sensors চালু করুন, অথবা Chrome-এ খুলুন)। "}এই ডিভাইসে কম্পাস সেন্সর পাওয়া যায়নি। ছবির ডায়ালে উত্তর (উ) উপরে ধরা হয়েছে — অন্য কম্পাস দিয়ে উত্তর বের করে ${bn(Math.round(qiblaDeg) % 360)}° দিকে মুখ করুন।`
        : "কম্পাস চালু হচ্ছে…";
    }
  }
  function listen() {
    if (comp.on) return;
    comp.on = true; comp.got = false; comp.none = false; comp.needTap = false; comp.heading = null; comp.acc = null;
    window.addEventListener("deviceorientationabsolute", onOrient, true);
    window.addEventListener("deviceorientation", onOrient, true);
    clearTimeout(comp.timer);
    setTimeout(() => { if (!comp.got && comp.on) sensorFallback(); }, 1200);
    comp.timer = setTimeout(() => {
      if (comp.got) return;
      /* iPhone ও কিছু ব্রাউজারে অনুমতির জন্য ব্যবহারকারীর ট্যাপ লাগে */
      const D = window.DeviceOrientationEvent;
      if (D && typeof D.requestPermission === "function" && !comp.granted) comp.needTap = true;
      else comp.none = true;
      paintCompass();
    }, 2500);
  }
  /* ব্রাউজার deviceorientationabsolute না দিলে Chrome-এর AbsoluteOrientationSensor দিয়ে চেষ্টা */
  function sensorFallback() {
    if (comp.sensor || typeof window.AbsoluteOrientationSensor !== "function") return;
    try {
      const sn = new window.AbsoluteOrientationSensor({ frequency: 30, referenceFrame: "screen" });
      sn.addEventListener("reading", () => {
        const q = sn.quaternion; if (!q || !cfg.loc) return;
        const [x, y, z, w] = q, R = 180 / Math.PI;
        const alpha = norm(Math.atan2(2 * (w * z + x * y), 1 - 2 * (y * y + z * z)) * R);
        const beta = Math.atan2(2 * (w * x + y * z), 1 - 2 * (x * x + y * y)) * R;
        const gamma = Math.asin(Math.max(-1, Math.min(1, 2 * (w * y - z * x)))) * R;
        comp.src = "sensor"; comp.ev = (comp.ev || 0) + 1;
        let decl = 0; try { decl = window.magDeclination(cfg.loc.lat, cfg.loc.lon, new Date()) || 0; } catch (x2) {}
        // referenceFrame "screen": স্ক্রিনের ঘূর্ণন আগেই ধরা, তাই আলাদা করে যোগ হয় না
        const h = norm(360 - alpha + decl);
        comp.got = true; comp.none = false; comp.needTap = false;
        comp.tilted = Math.abs(beta) > 55 || Math.abs(gamma) > 45;
        if (comp.heading === null) comp.heading = h;
        else comp.heading = norm(comp.heading + (((h - comp.heading + 540) % 360) - 180) * 0.25);
        if (!comp.raf) comp.raf = requestAnimationFrame(() => { comp.raf = 0; paintCompass(); });
      });
      sn.addEventListener("error", () => { comp.sensorErr = true; });
      sn.start(); comp.sensor = sn;
    } catch (e) { comp.sensorErr = true; }
  }
  function compassStart(fromTap) {
    if (!cfg.loc) return;
    const D = window.DeviceOrientationEvent;
    if (!D) { comp.none = true; paintCompass(); return; }
    if (fromTap && typeof D.requestPermission === "function") {
      D.requestPermission().then((r) => {
        comp.granted = r === "granted"; comp.denied = !comp.granted;
        if (comp.granted) { compassStop(); listen(); }
        else comp.needTap = false;
        paintCompass();
      }).catch(() => { comp.denied = true; comp.needTap = false; paintCompass(); });
      return;
    }
    listen(); paintCompass();
  }
  function compassStop() {
    comp.on = false; comp.got = false; comp.aligned = false; clearTimeout(comp.timer);
    if (comp.sensor) { try { comp.sensor.stop(); } catch (e) {} comp.sensor = null; }
    window.removeEventListener("deviceorientationabsolute", onOrient, true);
    window.removeEventListener("deviceorientation", onOrient, true);
  }

  /* ---------- সাধারণ রেন্ডার ---------- */
  function render() {
    const p = paneEl();
    if (!p) return;
    p.querySelector(".pt-locname").textContent = cfg.loc ? cfg.loc.name : "অবস্থান নির্বাচন করুন";
    const c = p.querySelector(".pt-content");
    if (!cfg.loc) { c.innerHTML = '<div class="empty-note">আপনার এলাকার সঠিক সময় ও কিবলা দেখতে<br>উপরে GPS চালু করুন অথবা শহর বাছুন।</div>'; return; }
    try {
      if (openId === "clock") renderClock(c);
      else if (openId === "times") renderTimes(c);
      else renderQibla(c);
    } catch (e) {
      console.error(e);
      c.innerHTML = '<div class="empty-note">এই অবস্থানের জন্য হিসাব করা যায়নি। অন্য শহর বাছুন।</div>';
    }
  }

  /* মূল মেনুর কার্ডে লাইভ তথ্য */
  function updateMenu() {
    const set = (id, t) => { const el = $(id); if (el && t) el.textContent = t; };
    const now = new Date(), day = dayOf(now, 0), h = hijri(day);
    set("hmTimesSub", `${DAYS[day.getUTCDay()]} • ${bn(h.day)} ${HMONTHS[h.month - 1]} ${bn(h.year)}`);
    if (!cfg.loc) return;
    try {
      const nx = around(now).next;
      if (nx) set("hmClockSub", `পরবর্তী: ${pname(nx.k, nx.day)} ${fullTime(nx.at)} • ${left(nx.at - now).words}`);
      set("hmQiblaSub", `${cfg.loc.name} থেকে ${bn(Math.round(norm(A.Qibla(new A.Coordinates(cfg.loc.lat, cfg.loc.lon)))) % 360)}°`);
    } catch (e) {}
  }

  let ticker = 0;
  function sync() {
    const id = Object.keys(PANES).find((k) => $("pane-" + k).classList.contains("open")) || null;
    if (id === openId) return;
    if (openId === "qibla") compassStop();
    const prev = paneEl();
    if (prev) prev.querySelector(".pt-set").hidden = true;
    openId = id;
    clearInterval(ticker);
    if (!id) { updateMenu(); return; }
    if (id === "times") dayOffset = 0;
    render();
    if (!cfg.loc) { showSettings(true); gps(false); }
    else maybeRefresh();
    if (id === "qibla") compassStart(false);
    ticker = setInterval(() => {
      if (document.hidden || !cfg.loc) return;
      if (openId === "clock") tickClock();
      else if (openId === "times") tickTimes();
    }, 1000);
  }
  const mo = new MutationObserver(sync);
  Object.keys(PANES).forEach((k) => mo.observe($("pane-" + k), { attributes: true, attributeFilter: ["class"] }));
  setInterval(() => { if (!document.hidden && !openId) updateMenu(); }, 20000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (openId === "qibla") compassStop(); return; }
    updateMenu();
    if (openId) { if (!settingsOpen()) render(); maybeRefresh(); if (openId === "qibla") compassStart(false); }
  });
  sync();
  updateMenu();
  }
  /* ট্যাবের প্যানেলগুলো script.js তৈরি করার পরে শুরু হবে */
  if (document.getElementById("pane-clock")) start();
  else window.addEventListener("quran:tabs-ready", start, { once: true });
})();
