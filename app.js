/* Fit in… Deutsch – interaktive Übungen (für Kinder mit Arabisch als Herkunftssprache) */
(function () {
"use strict";
const K = window.KURS;
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v; else if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
};
const LV = n => n <= 10 ? ["#2a9d8f", "#e3f4f1", "A1.1", "Start"] : n <= 20 ? ["#3d7cc9", "#e5effb", "A1.2", "Weiter"] : n <= 30 ? ["#e07b24", "#fdf0e3", "A2.1", "Unterwegs"] : ["#c2417a", "#fbe7f0", "A2.2", "Profi"];
const AV = { Sami: "👦🏽", Lina: "👧🏽", Emma: "👧🏼", Jonas: "🧑🏼", "Frau Becker": "👩🏻‍🏫", Mama: "👩🏽", Papa: "👨🏽", "Oma Hilde": "👵🏼", Ärztin: "👩‍⚕️", Frau: "👩", Verkäuferin: "🧑‍🌾", Bibliothekarin: "👩‍💼", Leni: "👧🏻", Luca: "🧒🏻", Klasse: "🧑‍🤝‍🧑", Mira: "👧🏽" };
const RIGHT = new Set(["Sami", "Lina"]);

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const KEY = "fit-in-deutsch-syrisch";
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
  star(id, what) { const o = this.get(); o[id] = o[id] || {}; const neu = !o[id][what]; o[id][what] = 1; this.set(o); return neu; },
  stars(id) { const o = this.get()[id] || {}; return Object.keys(o).filter(k => !k.startsWith("_")).length; },
  pref(k, v) { const o = this.get(); o._p = o._p || {}; if (v === undefined) return o._p[k]; o._p[k] = v; this.set(o); }
};

/* ---------- Audio ---------- */
let player = new Audio(), playingEl = null;
let slow = !!store.pref("slow");
function play(src, mark, done) {
  try { player.pause(); } catch (e) {}
  if (playingEl) playingEl.classList.remove("playing");
  player = new Audio(src);
  player.playbackRate = slow ? 0.78 : 1;
  if ("preservesPitch" in player) player.preservesPitch = true;
  playingEl = mark || null; if (mark) mark.classList.add("playing");
  player.onended = () => { if (mark) mark.classList.remove("playing"); if (done) done(); };
  player.onerror = () => { if (mark) mark.classList.remove("playing"); toast("Audio nicht gefunden 🙈"); if (done) done(); };
  player.play().catch(() => {});
}
function playSeq(list, i = 0) { if (i < list.length) play(list[i][0], list[i][1], () => setTimeout(() => playSeq(list, i + 1), 350)); }

/* ---------- Belohnungen ---------- */
function toast(msg) { let t = $(".toast"); if (!t) { t = el("div", { class: "toast" }); document.body.append(t); } t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2200); }
function confetti() {
  const c = el("div", { class: "confetti" }); const em = ["⭐", "🎉", "🌼", "🦔", "✨", "🎈"];
  for (let i = 0; i < 28; i++) { const x = el("i", {}, em[i % em.length]); x.style.left = Math.random() * 100 + "vw"; x.style.animationDelay = Math.random() * .6 + "s"; c.append(x); }
  document.body.append(c); setTimeout(() => c.remove(), 2600);
}
const PRAISE = ["Super! 🌟", "Toll gemacht! 🎉", "Klasse! 💪", "Prima! 🦔", "Sehr gut! ⭐", "Wunderbar! 🌼"];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

/* ---------- Hilfen ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().replace(/[„“"'.,!?:;–—()…«»]/g, " ").replace(/ß/g, "ss").replace(/\s+/g, " ").trim();
function lev(a, b) { const m = []; for (let i = 0; i <= a.length; i++) { m[i] = [i]; for (let j = 1; j <= b.length; j++) m[i][j] = i ? Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; } return m[a.length][b.length]; }
const splitW = w => { const [de, ar, e] = w.split("|"); return { de, ar, e }; };
const parseLine = d => { const i = d.indexOf(":"); const spk = d.slice(0, i).trim(); const [de, ar] = d.slice(i + 1).split("||").map(s => s && s.trim()); return { spk, de, ar }; };

/* ---------- Übungstypen (auch für Klausuren) ---------- */
function exGap(items, onDone) {
  const box = el("div", { class: "gap" });
  const answers = []; const slots = [];
  const lines = items.map(it => {
    const p = el("p", { class: "q" });
    it.split(/(\{[^}]+\})/).forEach(part => {
      const m = part.match(/^\{(.+)\}$/);
      if (m) { const s = el("span", { class: "slot", tabindex: "0" }, "…"); s.dataset.sol = m[1]; answers.push(m[1]); slots.push(s); p.append(s); }
      else p.append(part);
    });
    return p;
  });
  let current = slots[0];
  const mark = () => slots.forEach(s => s.style.background = s === current ? "#fff3c4" : "");
  const bank = el("div", { class: "chips" });
  shuffle(answers).forEach(a => {
    const c = el("span", { class: "chip" }, a);
    c.onclick = () => {
      if (!current) current = slots.find(s => !s.dataset.val); if (!current) return;
      if (current.dataset.val) { const old = bank.querySelector(`.chip.used[data-id="${current.dataset.chip}"]`); if (old) old.classList.remove("used"); }
      current.textContent = a; current.dataset.val = a; c.classList.add("used"); c.dataset.id = Math.random().toString(36).slice(2); current.dataset.chip = c.dataset.id;
      current.classList.remove("ok", "bad"); current = slots.find(s => !s.dataset.val) || null; mark();
    };
    bank.append(c);
  });
  slots.forEach(s => s.onclick = () => {
    if (s.dataset.val) { const old = bank.querySelector(`.chip.used[data-id="${s.dataset.chip}"]`); if (old) old.classList.remove("used"); s.dataset.val = ""; s.textContent = "…"; s.classList.remove("ok", "bad"); }
    current = s; mark();
  });
  mark();
  const fb = el("div", { class: "fb" });
  const check = el("button", { onclick() {
    let ok = 0; slots.forEach(s => { const r = s.dataset.val === s.dataset.sol; s.classList.toggle("ok", r); s.classList.toggle("bad", !r && !!s.dataset.val); if (r) ok++; });
    fb.className = "fb " + (ok === slots.length ? "ok" : "bad");
    fb.textContent = ok === slots.length ? praise() : `${ok} von ${slots.length} richtig – probier es noch einmal!`;
    if (onDone) onDone(ok, slots.length);
  } }, "✔ Prüfen");
  const solve = el("button", { class: "ghost small", onclick() { slots.forEach(s => { s.textContent = s.dataset.sol; s.dataset.val = s.dataset.sol; s.classList.add("ok"); }); bank.querySelectorAll(".chip").forEach(c => c.classList.add("used")); } }, "👀 Lösung");
  box.append(...lines, el("p", { class: "tip" }, "Tippe auf eine Lücke und dann auf ein Wort."), bank, el("div", { class: "row" }, check, " ", solve), fb);
  box.score = () => slots.filter(s => s.dataset.val === s.dataset.sol).length; box.total = slots.length;
  return box;
}
function exMatch(pairs, onDone) {
  const box = el("div", { class: "match" });
  const L = el("div", { class: "col" }), R = el("div", { class: "col" });
  let sel = null, done = 0;
  pairs.forEach(([a, b], i) => { const c = el("span", { class: "chip" }, a); c.dataset.i = i; c.onclick = () => { L.querySelectorAll(".chip").forEach(x => x.classList.remove("sel")); sel = c; c.classList.add("sel"); }; L.append(c); });
  shuffle(pairs.map((p, i) => [p[1], i])).forEach(([b, i]) => {
    const c = el("span", { class: "chip" + (/^\p{Extended_Pictographic}/u.test(b) ? " big" : "") }, b); c.dataset.i = i;
    if (/[؀-ۿ]/.test(b)) c.classList.add("ar");
    c.style.fontSize = /^\p{Extended_Pictographic}/u.test(b) ? "1.6em" : "";
    c.onclick = () => {
      if (!sel) { toast("Tippe zuerst links!"); return; }
      if (sel.dataset.i === c.dataset.i) { sel.classList.remove("sel"); sel.classList.add("ok", "used"); c.classList.add("ok", "used"); sel = null; done++; if (done === pairs.length && onDone) onDone(done, pairs.length); }
      else { c.classList.add("bad"); setTimeout(() => c.classList.remove("bad"), 400); }
    };
    R.append(c);
  });
  box.append(L, R);
  const w = el("div", {}, el("p", { class: "tip" }, "Tippe links auf ein Wort und rechts auf das passende Bild oder Wort."), box);
  return w;
}
function exChoice(items, onDone, labels) {
  const box = el("div", {}); let answered = 0, right = 0;
  items.forEach(([q, opts, sol]) => {
    const row = el("div", { class: "opts" });
    opts.forEach((o, j) => {
      const b = el("button", { class: "ghost" }, labels ? labels[j] : o);
      b.onclick = () => {
        if (row.dataset.done) return; row.dataset.done = 1; answered++;
        if (j === sol) { b.style.background = "#e5f6ec"; b.style.borderColor = "var(--ok)"; right++; }
        else { b.style.background = "#fde8e8"; b.style.borderColor = "var(--bad)"; row.children[sol].style.background = "#e5f6ec"; row.children[sol].style.borderColor = "var(--ok)"; }
        if (answered === items.length) { if (right === items.length) toast(praise()); if (onDone) onDone(right, items.length); }
      };
      row.append(b);
    });
    box.append(el("div", { class: "q" }, el("div", { html: "<b>" + q + "</b>" }), row));
  });
  box.score = () => right; box.total = items.length;
  return box;
}
function exOrder(sents, onDone) {
  const box = el("div", { class: "order" }); let ok = 0;
  sents.forEach(s => {
    const words = s.split(" "); const built = el("div", { class: "built" }); const pool = el("div", { class: "chips" }); const fb = el("div", { class: "fb" });
    let mix = shuffle(words); if (mix.join(" ") === s && words.length > 1) mix = mix.reverse();
    mix.forEach(w => { const c = el("span", { class: "chip" }, w); c.onclick = () => { if (c.parentNode === pool) built.append(c); else pool.append(c); fb.textContent = ""; if (!pool.children.length) test(); }; pool.append(c); });
    const test = () => { const got = [...built.children].map(c => c.textContent).join(" "); const r = got === s || norm(got) === norm(s) && got[0] === s[0];
      fb.className = "fb " + (r ? "ok" : "bad"); fb.textContent = r ? "✔ " + praise() : "Noch nicht ganz – tippe Wörter an, um sie zurückzulegen."; if (r && !built.dataset.ok) { built.dataset.ok = 1; ok++; if (ok === sents.length && onDone) onDone(ok, sents.length); } };
    box.append(el("div", { class: "q" }, pool, built, fb));
  });
  box.score = () => ok; box.total = sents.length;
  return el("div", {}, el("p", { class: "tip" }, "Tippe die Wörter in der richtigen Reihenfolge an."), box);
}

/* ---------- Sprechen: Aufnahme + Aussprache-Check ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const TIPS = [
  [/ü/, "ü: Sag „i“ und mach die Lippen rund wie bei „u“.", "ü: قل «i» واجعل شفتيك مستديرتين كما في «u»."],
  [/ö/, "ö: Sag „e“ mit runden Lippen.", "ö: قل «e» مع شفتين مستديرتين."],
  [/p/, "p ist nicht b: Halte die Hand vor den Mund – bei p spürst du Luft!", "p ليست b: ضع يدك أمام فمك – مع p تشعر بالهواء!"],
  [/ich|ech|ích|äch|ü?ch(?!s)/, "ch nach i, e, ü, ä: weich und hell (wie eine fauchende Katze), nicht wie خ.", "ch بعد i و e: صوت ناعم خفيف، ليس مثل «خ»."],
  [/[ei]/, "e und i: „e“ wie in „Tee“, „i“ wie in „Kino“ – beide klar unterscheiden.", "فرّق بين e و i بوضوح."],
  [/[ou]/, "o und u: „o“ wie in „Oma“, „u“ wie in „gut“ – nicht verwechseln.", "فرّق بين o و u."],
  [/v|w/, "w ist ein weicher Laut (wie arabisches و mit Zähnen auf der Lippe), f ist hart.", "w: الأسنان على الشفة السفلى مع صوت."]
];
function speakBox(text, model, key, onStar) {
  const res = el("div", { class: "res" });
  let rec = null, chunks = [], url = null;
  const recBtn = el("button", { class: "rec" }, "🎙️ Aufnehmen");
  const mine = el("button", { class: "ghost", disabled: "" }, "▶️ Meine Stimme");
  const save = el("button", { class: "ghost small", disabled: "" }, "💾 Speichern");
  recBtn.onclick = async () => {
    if (rec && rec.state === "recording") { rec.stop(); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(st); chunks = [];
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = () => { st.getTracks().forEach(t => t.stop()); const b = new Blob(chunks, { type: rec.mimeType || "audio/webm" }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); mine.disabled = false; save.disabled = false; recBtn.classList.remove("live"); recBtn.textContent = "🎙️ Nochmal aufnehmen"; play(url); };
      rec.start(); recBtn.classList.add("live"); recBtn.textContent = "⏹️ Stopp"; setTimeout(() => rec && rec.state === "recording" && rec.stop(), 12000);
    } catch (e) { toast("Bitte erlaube das Mikrofon 🎙️"); }
  };
  mine.onclick = () => url && play(url);
  save.onclick = () => { if (!url) return; const a = el("a", { href: url, download: `aufnahme-${key}.webm` }); document.body.append(a); a.click(); a.remove(); };
  const check = el("button", {}, "🤖 Aussprache prüfen");
  check.onclick = () => {
    if (!SR) { res.innerHTML = "<p class='tip'>Dein Browser kann leider nicht automatisch prüfen (am besten Chrome, Edge oder Safari). Hör dir das Vorbild und deine Aufnahme an und vergleiche selbst!</p>"; return; }
    const r = new SR(); r.lang = "de-DE"; r.interimResults = false; r.maxAlternatives = 3;
    check.disabled = true; check.textContent = "👂 Ich höre zu …";
    r.onresult = ev => {
      const alts = [...ev.results[0]].map(a => a.transcript);
      const target = norm(text).split(" "); let best = null;
      for (const said of alts) {
        const sw = norm(said).split(" ");
        const marks = target.map(t => sw.some(w => w === t || (t.length > 4 && lev(w, t) <= 1)));
        const sc = marks.filter(Boolean).length / target.length;
        if (!best || sc > best.sc) best = { sc, marks, said };
      }
      const stars = best.sc >= .9 ? 3 : best.sc >= .7 ? 2 : best.sc >= .4 ? 1 : 0;
      res.innerHTML = "";
      res.append(el("div", {}, ...target.map((t, i) => el("span", { class: "w " + (best.marks[i] ? "ok" : "bad") }, t))),
        el("div", { class: "tip" }, "Ich habe verstanden: „" + best.said + "“"),
        el("div", { style: "font-size:1.5rem" }, stars ? "⭐".repeat(stars) + (stars === 3 ? "  Perfekt!" : "  Gut – noch einmal?") : "🦔 Versuch es noch einmal – langsam und deutlich!"));
      const wrong = target.filter((t, i) => !best.marks[i]).join(" ");
      const tip = TIPS.find(([re]) => re.test(wrong));
      if (tip && stars < 3) res.append(el("div", { class: "jas" }, "🌼 " + tip[1], el("div", { class: "ar opt" }, tip[2])));
      if (stars >= 2 && onStar) onStar();
    };
    r.onerror = () => { res.innerHTML = "<p class='tip'>Ich konnte nichts hören. Ist das Mikrofon an? Sprich nach dem Klick deutlich ins Mikrofon.</p>"; };
    r.onend = () => { check.disabled = false; check.textContent = "🤖 Aussprache prüfen"; };
    r.start();
  };
  const hear = el("button", { class: "ghost" }, "🔊 Vorbild");
  hear.onclick = () => play(model, hear);
  return el("div", { class: "sp" }, el("div", { class: "s" }, text), el("div", { class: "row" }, hear, recBtn, mine, check, save), res);
}

/* ---------- Kopf + Schalter ---------- */
function setLevel(n) { const [c, s] = LV(n); document.documentElement.style.setProperty("--lv", c); document.documentElement.style.setProperty("--lv-soft", s); }
function toggles() {
  const arOn = store.pref("ar") !== 0;
  document.body.classList.toggle("noar", !arOn);
  const a = el("button", { class: arOn ? "on" : "", title: "Arabische Hilfe ein/aus" }, "🌼 عربي");
  a.onclick = () => { const on = document.body.classList.toggle("noar"); a.classList.toggle("on", !on); store.pref("ar", on ? 0 : 1); };
  const s = el("button", { class: slow ? "on" : "", title: "Langsamer sprechen" }, "🐢 langsam");
  s.onclick = () => { slow = !slow; s.classList.toggle("on", slow); store.pref("slow", slow ? 1 : 0); toast(slow ? "Langsam 🐢" : "Normal 🐇"); };
  return el("div", { class: "toggles" }, a, s);
}
function starLine(id, max) { const n = store.stars(id); return "⭐".repeat(n) + "☆".repeat(Math.max(0, max - n)); }

/* ---------- LEKTION ---------- */
function lesson(n) {
  const l = K.L[n - 1]; if (!l) { document.body.append(el("p", {}, "Lektion nicht gefunden.")); return; }
  setLevel(n); document.title = `Lektion ${n}: ${l.t} – Fit in… Deutsch`;
  const A = f => `audio/l${String(n).padStart(2, "0")}/${f}`;
  const id = "l" + n;
  const starsEl = el("span", { class: "stars", title: "Deine Sterne" }, starLine(id, 5));
  const gain = what => { if (store.star(id, what)) { confetti(); toast("Neuer Stern! ⭐"); starsEl.textContent = starLine(id, 5); } };
  const [, , lv, lvn] = LV(n);
  document.body.append(
    el("div", { class: "stripe" }),
    el("header", { class: "top" }, el("div", { class: "wrap" },
      el("div", { class: "num" }, n),
      el("div", {}, el("span", { class: "lvl" }, `${lv} · ${lvn}`), el("h1", {}, l.t), el("div", { class: "ar" }, l.ta), el("a", { class: "back", href: "index.html" }, "← Alle Lektionen")),
      el("div", { class: "em" }, l.em))));
  const tabsDef = [["w", "🔤 Wörter"], ["d", "💬 Dialog"], ["g", "🎮 Spiele"], ["u", "✏️ Übungen"], ["s", "🎤 Sprechen"], ["k", "🌍 Kultur"]];
  const tabs = el("div", { class: "tabs" });
  const main = el("main", { class: "wrap" });
  const panels = {};
  const show = k => { Object.entries(panels).forEach(([kk, p]) => p.classList.toggle("on", kk === k)); tabs.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.k === k)); try { history.replaceState(null, "", `?l=${n}#${k}`); } catch (e) {} window.scrollTo({ top: 0, behavior: "smooth" }); };
  tabsDef.forEach(([k, t]) => { const b = el("button", {}, t); b.dataset.k = k; b.onclick = () => show(k); tabs.append(b); panels[k] = el("section", { class: "panel" }); main.append(panels[k]); });
  document.body.append(el("div", { class: "bar" }, el("div", { class: "wrap" }, tabs, starsEl, toggles())), main);

  /* Wörter */
  const heard = new Set();
  const grid = el("div", { class: "grid" });
  l.w.map(splitW).forEach((w, i) => {
    const c = el("div", { class: "wcard" }, el("div", { class: "e" }, w.e), el("div", { class: "de" }, w.de), el("div", { class: "ar opt" }, w.ar));
    c.onclick = () => { play(A(`w${String(i + 1).padStart(2, "0")}.mp3`), c); c.classList.add("heard"); heard.add(i); if (heard.size === l.w.length) gain("w"); };
    grid.append(c);
  });
  panels.w.append(
    el("div", { class: "card intro" }, el("div", { class: "ida" }, "🦔"), el("div", { class: "bubble" },
      el("b", {}, "Hallo! Ich bin Ida, der Igel. In dieser Lektion lernst du:"),
      el("ul", { class: "goals" }, ...l.goals.map(g => el("li", {}, g))),
      el("div", { class: "ar opt" }, "اضغط على كل بطاقة واستمع إلى الكلمة. 🌟"))),
    el("p", {}, el("button", { onclick: () => playSeq(l.w.map((w, i) => [A(`w${String(i + 1).padStart(2, "0")}.mp3`), grid.children[i]])) }, "▶️ Alle Wörter anhören"), " ", el("span", { class: "tip" }, "Tippe auf jede Karte – dann bekommst du einen Stern.")),
    grid);

  /* Dialog */
  const dlg = el("div", { class: "dlg" });
  const lines = l.d.map(parseLine);
  const sayEls = lines.map((d, i) => {
    const say = el("div", { class: "say" }, el("span", { class: "de" }, d.de), d.ar ? el("span", { class: "ar opt" }, d.ar) : null);
    say.onclick = () => play(A(`d${String(i + 1).padStart(2, "0")}.mp3`), say);
    dlg.append(el("div", { class: "line" + (RIGHT.has(d.spk) ? " r" : "") }, el("div", { class: "av" }, AV[d.spk] || "🙂", el("small", {}, d.spk)), say));
    return say;
  });
  const hide = el("button", { class: "ghost" }, "🙈 Text verstecken");
  hide.onclick = () => { const h = dlg.classList.toggle("hidetext"); hide.textContent = h ? "👀 Text zeigen" : "🙈 Text verstecken"; };
  panels.d.append(el("div", { class: "card" },
    el("p", {}, el("button", { onclick: () => playSeq(sayEls.map((s, i) => [A(`d${String(i + 1).padStart(2, "0")}.mp3`), s])) }, "▶️ Ganzen Dialog hören"), " ", hide),
    el("p", { class: "tip" }, "Hör zu und lies mit. Dann versteck den Text: Verstehst du alles? Tippe auf eine Sprechblase, um sie noch einmal zu hören."),
    dlg),
    el("div", { class: "gbox" }, el("h3", {}, "🧩 " + l.g.t), el("table", {}, ...l.g.rows.map(r => el("tr", {}, ...r.map(c => el("td", { html: c }))))), el("p", { html: l.g.txt }), el("div", { class: "jas ar opt", html: "🌼 " + l.g.ar })));

  /* Spiele */
  const words = l.w.map(splitW).map((w, i) => ({ ...w, i, src: A(`w${String(i + 1).padStart(2, "0")}.mp3`) }));
  const quizBox = el("div", { class: "quiz" });
  const startQuiz = () => {
    const rounds = shuffle(words).slice(0, 8); let k = 0, right = 0;
    const prog = el("div", { class: "progress" }, el("i")); const area = el("div");
    quizBox.innerHTML = ""; quizBox.append(el("h3", {}, "👂 Hör-Quiz: Was hörst du?"), prog, area);
    const next = () => {
      prog.firstChild.style.width = (k / rounds.length * 100) + "%";
      if (k === rounds.length) { area.innerHTML = ""; area.append(el("div", { class: "big" }, right >= 7 ? "🏆" : "🦔"), el("p", {}, `${right} von ${rounds.length} richtig!`), el("button", { onclick: startQuiz }, "🔁 Nochmal")); if (right >= 6) gain("q"); return; }
      const w = rounds[k]; const opts = shuffle([w, ...shuffle(words.filter(x => x.i !== w.i)).slice(0, 3)]);
      const dupEm = new Set(opts.map(o => o.e)).size < opts.length;
      area.innerHTML = "";
      const again = el("button", { class: "ghost" }, "🔊 Nochmal hören"); again.onclick = () => play(w.src);
      const row = el("div", { class: "opts" });
      opts.forEach(o => { const b = el("button", { class: "opt" + (dupEm ? " txt" : "") }, dupEm ? o.de : o.e); b.onclick = () => {
        if (row.dataset.done) return; row.dataset.done = 1;
        if (o.i === w.i) { b.classList.add("ok"); right++; } else { b.classList.add("bad"); [...row.children][opts.indexOf(w)].classList.add("ok"); }
        setTimeout(() => { k++; next(); }, 900); }; row.append(b); });
      area.append(el("p", {}, again), row); play(w.src);
    };
    next();
  };
  quizBox.append(el("div", { class: "big" }, "🎧"), el("h3", {}, "Hör-Quiz"), el("p", {}, "Du hörst ein Wort. Tippe auf das richtige Bild."), el("button", { onclick: startQuiz }, "▶️ Start"));
  const memBox = el("div");
  const startMem = () => {
    const pick = shuffle(words).slice(0, 6); const emDup = new Set(pick.map(p => p.e)).size < pick.length;
    const tiles = shuffle([...pick.map(p => ({ k: p.i, t: p.de, s: p.src })), ...pick.map(p => ({ k: p.i, t: emDup ? p.ar : p.e, big: !emDup, ar: emDup }))]);
    const g = el("div", { class: "mem" }); let sel = null, found = 0;
    tiles.forEach(t => { const d = el("div", { class: "t" + (t.big ? " big" : "") + (t.ar ? " ar" : "") }, t.t); d.onclick = () => {
      if (t.s) play(t.s);
      if (!sel) { sel = [d, t]; d.classList.add("sel"); return; }
      if (sel[0] === d) return;
      if (sel[1].k === t.k) { d.classList.add("done"); sel[0].classList.add("done"); sel[0].classList.remove("sel"); found++; if (found === pick.length) { gain("m"); toast(praise()); } }
      else { sel[0].classList.remove("sel"); d.classList.add("sel"); setTimeout(() => d.classList.remove("sel"), 400); }
      sel = null; }; g.append(d); });
    memBox.innerHTML = ""; memBox.append(el("h3", {}, "🧠 Paare finden"), el("p", { class: "tip" }, "Finde immer zwei Karten, die zusammenpassen."), g, el("p", {}, el("button", { class: "ghost", onclick: startMem }, "🔀 Neu mischen")));
  };
  startMem();
  panels.g.append(el("div", { class: "card" }, quizBox), el("div", { class: "card" }, memBox));

  /* Übungen */
  let solved = 0;
  const exDone = (ok, tot) => { if (ok === tot) { solved++; if (solved >= l.ex.length) gain("u"); } };
  l.ex.forEach((e, i) => {
    const head = el("h3", {}, `Übung ${i + 1}: ${e.q} `, el("span", { class: "ar opt", style: "font-size:.85em;color:var(--muted)" }, e.qa));
    let body;
    if (e.k === "gap") body = exGap(e.items, exDone);
    else if (e.k === "match") body = exMatch(e.items, exDone);
    else if (e.k === "choice") body = exChoice(e.items, exDone);
    else body = exOrder(e.items, exDone);
    panels.u.append(el("div", { class: "card ex" }, head, body));
  });

  /* Sprechen */
  let spoke = 0;
  panels.s.append(el("div", { class: "card intro" }, el("div", { class: "ida" }, "🎤"), el("div", { class: "bubble" },
    el("b", {}, "So geht's: "), "1. Hör das Vorbild. 2. Nimm dich auf und hör dich an. 3. Tippe auf „Aussprache prüfen“ und sprich den Satz noch einmal. Der Computer zeigt dir, welche Wörter er verstanden hat. Deine Aufnahme kannst du speichern und deiner Lehrkraft schicken.",
    el("div", { class: "ar opt" }, "استمع إلى النموذج، ثم سجّل صوتك واستمع إليه. بعدها اضغط «فحص النطق» وقل الجملة مرة أخرى. يمكنك حفظ التسجيل وإرساله إلى معلّمك."))),
    el("div", { class: "speak" }, ...l.sp.map((s, i) => speakBox(s, A(`s${i + 1}.mp3`), `l${n}-${i + 1}`, () => { spoke++; if (spoke >= 2) gain("s"); }))),
    el("p", { class: "tip" }, "Datenschutz: Aufnahmen bleiben auf deinem Gerät. Die automatische Prüfung nutzt die Spracherkennung deines Browsers."));

  /* Kultur */
  const c = l.c;
  panels.k.append(el("div", { class: "card kultur" },
    el("h2", {}, "🌍 " + c.t),
    el("p", {}, el("button", { class: "ghost", onclick: e => play(A("kultur.mp3"), e.currentTarget) }, "🔊 Vorlesen")),
    el("p", {}, c.txt), el("div", { class: "jas ar opt" }, "🌼 " + c.ar),
    el("p", {}, el("a", { class: "video", href: c.v[1], target: "_blank", rel: "noopener" }, "🎬 Video ansehen"), " ", el("span", { class: "tip" }, c.v[0])),
    el("h3", {}, "🧭 Kultur-Aufgabe"),
    ...c.task.map((t, i) => el("div", { class: "task" }, el("b", {}, "abc"[i] + ") "), t)),
    (() => { const s = el("div", { class: "sol" }, "✅ " + c.sol); return el("div", {}, el("button", { class: "ghost small", onclick: () => s.classList.toggle("on") }, "👀 Lösung zeigen"), s); })()));

  const nav = el("div", { class: "next" },
    n > 1 ? el("a", { href: `lektion.html?l=${n - 1}` }, el("button", { class: "ghost" }, `← Lektion ${n - 1}`)) : el("span"),
    n < 40 ? el("a", { href: `lektion.html?l=${n + 1}` }, el("button", {}, `Lektion ${n + 1} →`)) : el("a", { href: "klausur.html?k=k3" }, el("button", {}, "Zur Abschlussklausur 🏆")));
  main.append(nav);
  const h = (location.hash || "#w").slice(1); show(panels[h] ? h : "w");
}

/* ---------- KLAUSUR ---------- */
function exam(id) {
  const e = K.E.find(x => x.id === id); if (!e) return;
  setLevel(e.after); document.title = `${e.t} – Fit in… Deutsch`;
  const A = f => `audio/${e.id}/${f}`;
  const main = el("main", { class: "wrap" });
  document.body.append(el("div", { class: "stripe" }),
    el("header", { class: "top" }, el("div", { class: "wrap" }, el("div", { class: "num" }, "📝"),
      el("div", {}, el("span", { class: "lvl" }, `${e.lv} · ${e.range} · ca. ${e.minutes} Minuten`), el("h1", {}, e.t), el("div", { class: "ar" }, e.ta), el("a", { class: "back", href: "index.html" }, "← Startseite")))),
    el("div", { class: "bar" }, el("div", { class: "wrap" }, el("b", {}, "Hören · Lesen · Wortschatz · Grammatik · Schreiben · Sprechen"), toggles())), main);
  const parts = [];
  main.append(el("div", { class: "card intro" }, el("div", { class: "ida" }, "🦔"), el("div", { class: "bubble" },
    "Hier kannst du die Teile Hören und Sprechen machen und deine Antworten sofort prüfen. Die Klausur steht auch im Kursbuch (PDF). Viel Erfolg!",
    el("div", { class: "ar opt" }, "هنا يمكنك حلّ قسمي الاستماع والمحادثة والتحقق من إجاباتك فورًا. بالتوفيق!"))));
  let plays = 0; const hb = el("button", {}, "▶️ Hörtext abspielen");
  hb.onclick = () => { plays++; play(A("hoeren.mp3"), hb); if (plays >= 2) hb.textContent = "▶️ Noch einmal (in der Prüfung: höchstens 2×)"; };
  const h = exChoice(e.h.items); parts.push(h);
  main.append(el("div", { class: "card" }, el("h2", {}, "1 🎧 Hören"), el("p", {}, "Hör den Text zweimal. Kreuze an."), hb, h));
  let lb;
  if (e.l.mode === "who") lb = exChoice(e.l.items.map(([q, i]) => [q, e.l.who, i]));
  else lb = exChoice(e.l.items.map(([q, r]) => [q, ["richtig", "falsch"], r ? 0 : 1]));
  parts.push(lb);
  main.append(el("div", { class: "card" }, el("h2", {}, "2 📖 Lesen"), el("p", { style: "white-space:pre-line" }, e.l.txt), lb));
  const w = exGap(e.w.items); parts.push(w);
  main.append(el("div", { class: "card" }, el("h2", {}, "3 🔤 Wortschatz"), el("p", {}, e.w.q), w));
  let g; if (e.gr.order) { g = exOrder(e.gr.items); parts.push(g.lastChild); } else { g = exGap(e.gr.items); parts.push(g); }
  main.append(el("div", { class: "card" }, el("h2", {}, "4 🧩 Grammatik"), el("p", {}, e.gr.q), g));
  const ta = el("textarea", { rows: "8", style: "width:100%;font:inherit;border:2px solid var(--line);border-radius:12px;padding:10px", placeholder: "Schreib hier …" });
  const cnt = el("span", { class: "tip" }, "0 Wörter"); ta.oninput = () => cnt.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " Wörter";
  const mod = el("div", { class: "sol" }, el("b", {}, "Beispiel: "), e.s.model);
  main.append(el("div", { class: "card" }, el("h2", {}, "5 ✍️ Schreiben"), el("p", {}, e.s.q), ta, cnt,
    el("h3", {}, "Checkliste"), ...e.s.check.map(c => el("label", { style: "display:block" }, el("input", { type: "checkbox" }), " " + c)),
    el("p", {}, el("button", { class: "ghost small", onclick: () => mod.classList.toggle("on") }, "👀 Beispiel zeigen")), mod));
  main.append(el("div", { class: "card" }, el("h2", {}, "6 🎤 Sprechen"), el("p", {}, "Sprich frei. Nimm dich auf. Danach kannst du ein Beispiel hören und mit der Spracherkennung prüfen."),
    el("div", { class: "speak" }, ...e.sp.items.map((t, i) => { const b = speakBox(e.sp.model[i], A(`s${i + 1}.mp3`), `${e.id}-${i + 1}`); b.prepend(el("p", {}, el("b", {}, `Aufgabe ${i + 1}: `), t), el("p", { class: "tip" }, "Beispiel-Antwort:")); return b; }))));
  const out = el("div", { class: "fb" });
  main.append(el("div", { class: "card", style: "text-align:center" }, el("h2", {}, "⭐ Auswertung"), el("button", { onclick() {
    const sc = parts.reduce((a, p) => a + (p.score ? p.score() : 0), 0), tot = parts.reduce((a, p) => a + (p.total || 0), 0);
    const r = sc / tot; const st = r >= .9 ? 3 : r >= .7 ? 2 : r >= .5 ? 1 : 0;
    out.className = "fb ok";
    out.innerHTML = `${sc} von ${tot} Aufgaben richtig (Hören, Lesen, Wortschatz, Grammatik).<br><span style="font-size:2rem">${"⭐".repeat(st) || "🦔"}</span><br>` +
      (st === 3 ? "Super – du bist fit! Weiter geht's." : st === 2 ? "Gut gemacht! Wiederhole die Aufgaben mit Fehlern." : st === 1 ? "Du bist auf einem guten Weg. Wiederhole die Lektionen " + e.range.replace("Lektion ", "") + " noch einmal." : "Lies die Lektionen noch einmal in Ruhe und probier es dann wieder.") +
      "<br><span class='tip'>Schreiben und Sprechen: Nutze die Checkliste und die Beispiele – oder zeig deine Arbeit einer Lehrkraft.</span>";
    if (st >= 2) { store.star(e.id, "done"); confetti(); }
  } }, "Ergebnis anzeigen"), out));
}

/* ---------- START ---------- */
function home() {
  const main = el("main", { class: "wrap" });
  document.body.append(el("div", { class: "stripe" }),
    el("header", { class: "hero" }, el("div", { class: "wrap" },
      el("div", { style: "font-size:64px;line-height:1" }, "🦔🌼"),
      el("h1", {}, "Fit in… Deutsch"), el("div", { class: "ar" }, "أتقن الألمانية – دورة للأطفال واليافعين"),
      el("p", {}, "40 Lektionen von Anfang an bis zum Sprechen im Alltag · für Kinder und Jugendliche (6–14 Jahre) mit Arabisch als Herkunftssprache"))),
    el("div", { class: "bar" }, el("div", { class: "wrap" }, el("b", {}, "Wähle eine Lektion"), toggles())), main);
  main.append(el("div", { class: "card intro" }, el("div", { class: "ida" }, "🦔"), el("div", { class: "bubble" },
    el("b", {}, "Hallo! Ich bin Ida. "), "Lern mit Sami, Lina, Emma und Jonas Deutsch! In jeder Lektion gibt es Wörter zum Anhören, einen Dialog, Spiele, Übungen, Sprechen mit Aufnahme und ein Kultur-Video. Für jeden Teil bekommst du einen Stern ⭐.",
    el("div", { class: "ar opt" }, "تعلّم الألمانية مع سامي ولينا وإيما ويوناس! في كل درس كلمات واستماع وألعاب وتمارين وتسجيل صوتي وفيديو عن الثقافة. زر 🌼 يُظهر المساعدة بالعربية أو يخفيها."),
    el("p", { class: "tip" }, "Für Eltern: Kinder von 6 bis 8 Jahren lernen am besten mit einer erwachsenen Person oder älteren Geschwistern. Fortschritt und Aufnahmen bleiben nur auf diesem Gerät."))));
  const blocks = [[1, 10, "A1.1 · Start"], [11, 20, "A1.2 · Weiter"], [21, 30, "A2.1 · Unterwegs"], [31, 40, "A2.2 · Profi"]];
  const examAfter = { 10: "k1", 20: "k2", 40: "k3" };
  blocks.forEach(([a, b, name]) => {
    const [c] = LV(a);
    main.append(el("div", { class: "lvhead" }, el("span", { class: "dot", style: `background:${c}` }), el("h2", {}, name)));
    const t = el("div", { class: "tiles" });
    for (let n = a; n <= b; n++) {
      const l = K.L[n - 1];
      t.append(el("a", { class: "tile", href: `lektion.html?l=${n}` }, el("span", { class: "n", style: `background:${c}` }, n), el("div", {}, el("div", { class: "tt" }, l.em + " " + l.t), el("div", { class: "st" }, starLine("l" + n, 5)))));
    }
    if (examAfter[b] || (b === 30 && false)) {}
    main.append(t);
    if (examAfter[b]) { const e = K.E.find(x => x.id === examAfter[b]); main.append(el("div", { class: "tiles", style: "margin-top:12px" }, el("a", { class: "tile exam", href: `klausur.html?k=${e.id}` }, el("span", { class: "n", style: "background:#1b1b1b" }, "📝"), el("div", {}, el("div", { class: "tt" }, e.t + " (" + e.range + ")"), el("div", { class: "st" }, store.stars(e.id) ? "⭐ geschafft" : "noch offen"))))); }
  });
  main.append(el("p", { class: "legend" }, "Stimmen: neuronale Sprachsynthese (Piper, offline erzeugt) · Videos: Goethe-Institut, SRF, ZDF, BMFSFJ u. a. (externe Links) · © Ulrich Schmalz"));
}

document.addEventListener("DOMContentLoaded", () => {
  const p = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  if (page === "lektion") lesson(parseInt(p.get("l") || "1", 10));
  else if (page === "klausur") exam(p.get("k") || "k1");
  else home();
});
})();
