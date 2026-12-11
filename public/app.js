{
"use strict";
const P = window.PLAN;
const KEY = "hanmai-v1";
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const today = () => ymd(new Date());
const WD = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const nice = s => { const d = parse(s); return WD[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1); };
const uid = () => Math.random().toString(36).slice(2, 10);

/* ---------- state ---------- */
let S;
/* Bộ từ vựng gốc (vocab.js): mỗi ngày học một nhóm, thẻ mở đúng ngày đó */
function seedVocab() {
  const out = [], seen = new Set();
  for (const [day, block] of Object.entries(window.VOCAB_DAYS || {})) {
    for (const line of block.split("\n")) {
      const [ko, vi, ex, t] = line.split("|").map(s => (s || "").trim());
      if (!ko || seen.has(ko + "|" + vi)) continue;
      seen.add(ko + "|" + vi);
      out.push({ ko, vi, ex, topik: t === "*", day });
    }
  }
  return out;
}
const SEED_V = 3;
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { S = null; }
  if (!S) {
    S = { v: 1, seedV: 0, days: {}, lessons: {}, tasks: [], weeks: {}, timer: null, vocab: [],
      grammar: P.grammar.map(([level, form, vi, ex, note]) => ({ id: uid(), level, form, vi, ex, note, topik: !!note, st: 0 })) };
  }
  if ((S.seedV || 0) < SEED_V) {
    // Thêm các từ còn thiếu, giữ nguyên tiến độ ôn của thẻ đã có
    const have = new Set(S.vocab.map(c => c.ko + "|" + c.vi)), haveKo = new Set(S.vocab.map(c => c.ko));
    let added = 0;
    for (const w of seedVocab()) {
      if (have.has(w.ko + "|" + w.vi) || (haveKo.has(w.ko) && S.seedV === undefined)) continue;
      S.vocab.push({ id: uid(), ko: w.ko, vi: w.vi, ex: w.ex, topik: w.topik, day: w.day, due: w.day, iv: 0, ef: 2.5, reps: 0 });
      added++;
    }
    const haveG = new Set(S.grammar.map(g => g.form));
    let addedG = 0;
    for (const [level, form, vi, ex, note] of P.grammar) {
      if (haveG.has(form)) continue;
      S.grammar.push({ id: uid(), level, form, vi, ex, note, topik: !!note, st: 0 }); addedG++;
    }
    const order = Object.fromEntries(P.grammar.map((g, i) => [g[1], i]));
    S.grammar.sort((a, b) => (order[a.form] ?? 1e6) - (order[b.form] ?? 1e6));
    S.seedV = SEED_V;
    save();
    if ((added && S.vocab.length > added) || (addedG && S.grammar.length > addedG)) setTimeout(() => toast("Đã thêm " + added + " từ vựng và " + addedG + " mẫu ngữ pháp"), 600);
  }
}
const isOpen = c => c.reps > 0 || c.due <= today();
let saveT;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Không lưu được trên máy này"); } }
function saveSoon() { clearTimeout(saveT); saveT = setTimeout(save, 400); }
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2600); }

/* ---------- plan helpers ---------- */
const phaseOf = d => P.phases.find(p => d >= p.from && d <= p.to) || null;
const lessonOf = d => S.lessons[d] || P.lessons[d] || null;
const weekOf = d => P.weeks.find(w => d >= w.from && d <= w.to) || null;
function modeOf(d) {
  const ph = phaseOf(d);
  if (ph && ph.mode === "light") return "light";
  if (parse(d).getDay() === 0 && d >= P.start) return "sunday";
  return "full";
}
const blocksOf = d => modeOf(d) === "light" ? P.lightBlocks : modeOf(d) === "sunday" ? P.sundayBlocks : P.blocks;
function checksOf(d) {
  const l = lessonOf(d), out = [];
  if (l && l.outputs) l.outputs.forEach((t, i) => out.push({ k: "o" + i, t }));
  if (modeOf(d) === "full") P.dailyChecks.forEach((t, i) => out.push({ k: "c" + i, t, daily: true }));
  return out;
}
const rec = d => S.days[d] || (S.days[d] = { b: {}, o: {}, min: {}, note: "" });
const peek = d => S.days[d] || { b: {}, o: {}, min: {}, note: "" };
function pct(d) {
  const r = peek(d), bl = blocksOf(d), ch = checksOf(d);
  const tot = bl.length + ch.length; if (!tot) return 0;
  return (bl.filter(b => r.b[b.id]).length + ch.filter(c => r.o[c.k]).length) / tot;
}
const minutes = d => Object.values(peek(d).min || {}).reduce((a, b) => a + b, 0);
const studied = d => Object.values(peek(d).b || {}).some(Boolean) || minutes(d) > 0;
function streak() {
  let d = today(), n = 0;
  if (!studied(d)) d = addDays(d, -1);
  while (studied(d)) { n++; d = addDays(d, -1); }
  return n;
}
const dueCards = () => S.vocab.filter(c => c.due <= today() && (c.reps > 0 || c.learned));

/* ---------- tabs ---------- */
const ICON = {
  today: '<path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  road: '<path d="M4 20c4 0 4-6 8-6s4-8 8-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="6" r="2" fill="currentColor"/>',
  vocab: '<rect x="3" y="6" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12" fill="none" stroke="currentColor" stroke-width="2"/>',
  grammar: '<path d="M5 5h14M5 10h14M5 15h9M5 20h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  tasks: '<path d="M4 12l4 4 8-9M4 20h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  stats: '<path d="M5 20V11M12 20V5M19 20v-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
};
const TABS = [["today", "Hôm nay"], ["road", "Lộ trình"], ["vocab", "Từ vựng"], ["grammar", "Ngữ pháp"], ["tasks", "Bài tập"], ["stats", "Tiến bộ"]];
let tab = "today", viewDate = today();
function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([id, name]) => {
    let badge = "";
    if (id === "vocab") { const n = dueCards().length; if (n) badge = "<em>" + n + "</em>"; }
    if (id === "tasks") { const n = S.tasks.filter(t => !t.done).length; if (n) badge = "<em>" + n + "</em>"; }
    return `<button data-tab="${id}" class="${MAIN.includes(id) ? "" : "extra"}" ${tab === id ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24">${ICON[id]}</svg>${badge}<span>${name}</span></button>`;
  }).join("") + `<button class="more" data-act="menu" aria-haspopup="true" aria-expanded="${menuOpen}" aria-controls="menu" ${MAIN.includes(tab) ? "" : 'aria-current="page"'}>
      <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>${extraBadge()}<span>${MAIN.includes(tab) ? "Menu" : TABS.find(t => t[0] === tab)[1]}</span></button>`;
  $("#menu").hidden = !menuOpen;
  $("#menu").innerHTML = `<p class="small mute" style="margin:0 0 6px">Tất cả mục</p>` + TABS.map(([id, name]) => `<button data-tab="${id}" ${tab === id ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" width="22" height="22">${ICON[id]}</svg><span>${name}</span></button>`).join("");
}
/* Trên màn hình nhỏ: 4 mục chính + nút Menu chứa tất cả mục */
const MAIN = ["today", "road", "vocab", "grammar"];
let menuOpen = false;
function extraBadge() { const n = S.tasks.filter(t => !t.done).length; return n ? "<em>" + n + "</em>" : ""; }
function go(t) {
  if (t !== tab && tab === "vocab") { vMode = null; learn = null; quiz = null; queue = null; }
  if (t !== tab && tab === "grammar") gOpen = null;
  tab = t; menuOpen = false;
  try { history.replaceState(null, "", "#" + t); } catch (e) {}
  render(); window.scrollTo(0, 0);
}
function render() {
  renderTabs();
  ({ today: vToday, road: vRoad, vocab: vVocab, grammar: vGrammar, tasks: vTasks, stats: vStats })[tab]();
}

/* ---------- Hôm nay ---------- */
function ring(p, size) {
  const r = 62, C = 2 * Math.PI * r;
  return `<svg viewBox="0 0 150 150" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="75" cy="75" r="${r}" fill="none" stroke="var(--grid)" stroke-width="14"/>
    <circle class="v" cx="75" cy="75" r="${r}" fill="none" stroke="${p >= 1 ? "var(--jade)" : "var(--red)"}" stroke-width="14" stroke-linecap="round"
      stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 75 75)"/></svg>`;
}
function fmt(sec) { sec = Math.max(0, Math.floor(sec)); return pad(Math.floor(sec / 60)) + ":" + pad(sec % 60); }
function vToday() {
  const d = viewDate, ph = phaseOf(d), l = lessonOf(d), wk = weekOf(d), mode = modeOf(d);
  const r = peek(d), bl = blocksOf(d), ch = checksOf(d), p = pct(d);
  const target = bl.reduce((a, b) => a + b.min, 0), done = minutes(d);
  const exam = P.milestones.find(m => m.exam && m.date >= today());
  const before = d < P.start;
  let title = l ? l.title : mode === "sunday" ? "Ôn tập và kiểm tra tuần" : wk ? wk.topic : ph ? ph.name : "Chuẩn bị bắt đầu";
  if (before && !l) title = "Chuẩn bị trước ngày 14/12";
  const missedYesterday = d === today() && d > P.start && !studied(addDays(d, -1)) && !studied(d);
  $("#app").innerHTML = `<div class="wrap"><header class="top">
    <div class="daynav"><button class="icon ghost" data-act="prev" aria-label="Ngày trước">‹</button>
      <span class="when">${d === today() ? "Hôm nay · " : ""}${nice(d)}</span>
      <button class="icon ghost" data-act="next" aria-label="Ngày sau">›</button>
      ${d !== today() ? '<button class="ghost" data-act="now">Về hôm nay</button>' : ""}</div>
    <h1>${esc(title)}</h1>
    <div class="daynav">${ph ? `<span class="tag red">${esc(ph.name)}</span>` : ""}
      ${before ? "" : `<span class="tag">Ngày ${diff(P.start, d) + 1}</span>`}
      ${mode === "light" ? '<span class="tag jade">Học nhẹ</span>' : ""}${mode === "sunday" ? '<span class="tag jade">Chủ nhật ôn tập</span>' : ""}</div>
  </header>
  ${missedYesterday ? '<p class="note" style="margin-top:12px">Hôm qua bạn chưa học. Kỷ luật: không bỏ hai ngày liên tiếp. Hôm nay tối thiểu học khối đầu và khối ôn thẻ từ.</p>' : ""}
  <section class="hero" aria-label="Tiến độ trong ngày">
    <div class="ring">${ring(p, "100%")}<div class="pct"><div><b>${Math.round(p * 100)}%</b><span class="small mute">xong hôm nay</span></div></div></div>
    <div class="stats">
      <div class="stat"><b>${streak()} ngày</b><span>Chuỗi học liên tục</span></div>
      <div class="stat"><b>${Math.floor(done / 60)}g${pad(done % 60)} / ${Math.floor(target / 60)}g${pad(target % 60)}</b><span>Thời gian đã học</span></div>
      <div class="stat"><b>${dueCards().length} thẻ</b><span>Từ vựng cần ôn</span></div>
      <div class="stat"><b>${exam ? diff(today(), exam.date) + " ngày" : "–"}</b><span>${exam ? (exam.date === "2027-05-16" ? "Đến TOPIK 5" : "Đến TOPIK 6") : "Đã qua kỳ thi"}</span></div>
    </div>
  </section>
  <div class="two">
  <section>
    <h2>Bài học</h2>
    <div class="card lesson">
      ${l ? `<p><b>Gia sư dạy:</b> ${esc(l.teach)}</p>` : `<p class="mute">${before ? "Lộ trình bắt đầu thứ Hai 14/12. Trước đó bạn có thể ôn bảng chữ cái và cài app lên điện thoại." : "Chưa có bài chi tiết cho ngày này. Nhắn gia sư: “Soạn bài ngày " + parse(d).getDate() + "/" + (parse(d).getMonth() + 1) + " dạng JSON cho app” rồi dán vào tab Tiến bộ → Nhập bài từ gia sư."}</p>`}
      ${(() => { const n = S.vocab.filter(c => c.day === d).length; return n ? `<p class="small"><b>Từ mới hôm nay:</b> ${n} từ, mở trong tab Từ vựng ngày này. <button class="ghost" data-tab="vocab" style="min-height:36px;padding:4px 10px">Học từ</button></p>` : ""; })()}
      ${wk ? `<p class="small"><b>Tuần này:</b> ${esc(wk.topic)}<br><b>Output cuối tuần:</b> ${esc(wk.output)}</p>` : ""}
      ${ph ? `<p class="small mute" style="margin:0">Mục tiêu giai đoạn: ${esc(ph.goal)}</p>` : ""}
    </div>
    <h2>Output cần đạt</h2>
    <div class="list">${ch.length ? ch.map(c => `<div class="row ${r.o[c.k] ? "done" : ""}">
      <input type="checkbox" class="chk" data-out="${c.k}" ${r.o[c.k] ? "checked" : ""} aria-label="Đánh dấu xong">
      <div class="t">${esc(c.t)}${c.daily ? ' <span class="small mute">· mỗi ngày</span>' : ""}</div><span></span></div>`).join("") : '<p class="mute">Ngày học nhẹ: chỉ cần hoàn thành các khối bên cạnh.</p>'}</div>
  </section>
  <section>
    <h2>Các khối học</h2>
    <div class="list">${bl.map(b => {
      const run = S.timer && S.timer.d === d && S.timer.id === b.id;
      const m = (r.min && r.min[b.id]) || 0;
      return `<div class="row ${r.b[b.id] ? "done" : ""}">
        <input type="checkbox" class="chk" data-block="${b.id}" ${r.b[b.id] ? "checked" : ""} aria-label="Đánh dấu xong ${esc(b.name)}">
        <div><div class="t">${esc(b.name)} <span class="small mute">· ${b.min} phút</span></div><div class="small mute">${esc(b.how)}</div></div>
        <button class="${run ? "pri" : ""}" data-timer="${b.id}" aria-label="${run ? "Dừng" : "Bấm giờ"}"><span class="timer" ${run ? 'id="tick"' : ""}>${run ? fmt((Date.now() - S.timer.t) / 1000) : m ? m + "′" : "▶"}</span></button></div>`;
    }).join("")}</div>
    <h2>Nhật ký hôm nay</h2>
    <textarea id="note" class="ko" placeholder="Viết 5–10 câu tiếng Hàn về ngày của bạn, rồi gửi gia sư sửa.">${esc(r.note)}</textarea>
    ${dueTasksHtml(d)}
  </section></div></div>`;
}
function dueTasksHtml(d) {
  const ts = S.tasks.filter(t => !t.done && (!t.due || t.due <= d));
  if (!ts.length) return "";
  return `<h2>Bài tập đến hạn</h2><div class="list">${ts.map(t => `<div class="row"><input type="checkbox" class="chk" data-task="${t.id}" aria-label="Xong bài tập">
    <div><div class="t">${esc(t.title)}</div>${t.due ? `<div class="small mute">Hạn ${esc(nice(t.due))}</div>` : ""}</div><span></span></div>`).join("")}</div>`;
}
function toggleTimer(id) {
  const d = viewDate;
  if (S.timer) {
    const t = S.timer, m = Math.round((Date.now() - t.t) / 60000);
    const r = rec(t.d); r.min[t.id] = (r.min[t.id] || 0) + m;
    if (m > 0) toast("Đã ghi " + m + " phút");
    S.timer = null;
    if (t.d === d && t.id === id) { save(); render(); return; }
  }
  S.timer = { d, id, t: Date.now() }; save(); render();
}
setInterval(() => { const el = $("#tick"); if (el && S.timer) el.textContent = fmt((Date.now() - S.timer.t) / 1000); }, 1000);

/* ---------- Lộ trình ---------- */
function vRoad() {
  const days = diff(P.start, P.end) + 1, t = today();
  const exams = P.milestones.filter(m => m.exam).map(m => m.date);
  let cells = "";
  for (let i = 0; i < days; i++) {
    const d = addDays(P.start, i), p = pct(d);
    const lv = p >= .8 ? "l3" : p >= .4 ? "l2" : p > 0 ? "l1" : "";
    cells += `<button class="cell ${lv} ${modeOf(d) === "light" ? "light" : ""} ${d === t ? "today" : ""} ${exams.includes(d) ? "exam" : ""}" data-day="${d}" title="${nice(d)} · ${Math.round(p * 100)}%" aria-label="${nice(d)}, xong ${Math.round(p * 100)}%"></button>`;
  }
  const full = Array.from({ length: days }, (_, i) => addDays(P.start, i)).filter(d => d <= t && pct(d) >= .8).length;
  $("#app").innerHTML = `<div class="wrap"><header class="top">
    <h1>Lộ trình ${days} ngày đến TOPIK 6</h1>
    <p class="mute">Mỗi ô là một ngày từ 14/12/2026 đến 4/7/2027. Ô xanh đậm là ngày hoàn thành từ 80%. Đã hoàn thành ${full} ngày.</p></header>
    <div class="card"><div class="grid200">${cells}</div>
    <p class="small mute" style="margin:10px 0 0">Viền đỏ: hôm nay · Ô xanh dương: ngày thi · Viền đứt: ngày học nhẹ (đi châu Âu, về Tết). Chạm vào một ô để mở ngày đó.</p></div>
    <div class="two"><section><h2>Giai đoạn</h2>${P.phases.map(ph => {
      const n = diff(ph.from, ph.to) + 1, el = Math.max(0, Math.min(n, diff(ph.from, t) + 1));
      let ok = 0; for (let i = 0; i < el; i++) if (pct(addDays(ph.from, i)) >= .8) ok++;
      const now = t >= ph.from && t <= ph.to;
      return `<div class="phase"><div><h3>${esc(ph.name)} ${now ? '<span class="tag red">Đang học</span>' : ""}</h3><div class="small mute">${esc(ph.goal)}</div></div>
        <div class="small" style="white-space:nowrap">${parse(ph.from).getDate()}/${parse(ph.from).getMonth() + 1} – ${parse(ph.to).getDate()}/${parse(ph.to).getMonth() + 1}</div>
        <div class="bar"><i style="width:${(ok / n * 100).toFixed(1)}%"></i></div></div>`;
    }).join("")}</section>
    <section><h2>Mốc TOPIK</h2><div class="list">${P.milestones.map(m => {
      const left = diff(t, m.date);
      return `<div class="row ${left < 0 ? "done" : ""}"><span class="tag ${m.exam ? "" : "red"}">${parse(m.date).getDate()}/${parse(m.date).getMonth() + 1}</span>
        <div class="t">${esc(m.label)}${m.to ? ` <span class="small mute">đến ${parse(m.to).getDate()}/${parse(m.to).getMonth() + 1}</span>` : ""}</div>
        <span class="small" style="white-space:nowrap">${left >= 0 ? "còn " + left + " ngày" : "đã qua"}</span></div>`;
    }).join("")}</div>
    <p class="note" style="margin-top:12px">${esc(P.milestoneNote)}</p>
    <h2>Kế hoạch theo tuần</h2><div class="scroll"><table><thead><tr><th>Tuần</th><th>Chủ đề</th><th>Output</th></tr></thead><tbody>
    ${P.weeks.map(w => `<tr ${t >= w.from && t <= w.to ? 'style="background:var(--redbg)"' : ""}><td style="white-space:nowrap">${parse(w.from).getDate()}/${parse(w.from).getMonth() + 1}</td><td>${esc(w.topic)}</td><td>${esc(w.output)}</td></tr>`).join("")}
    </tbody></table></div></section></div></div>`;
}

/* ---------- Từ vựng ---------- */
/* Ba bước: Học từ mới (xem kỹ + nghe) → Kiểm tra ngay (nhớ lại chủ động) → Ôn thẻ theo lịch lặp lại ngắt quãng */
let vFilter = "all", queue = null, flipped = false, vSearch = "";
let vMode = null, learn = null, quiz = null;
let qSet = { src: "open", n: 10, types: { kv: true, vk: true, listen: true, type: true } };
function speak(text) {
  try {
    if (!("speechSynthesis" in window)) { toast("Máy này chưa hỗ trợ đọc tiếng Hàn"); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "ko-KR"; u.rate = .9;
    const v = speechSynthesis.getVoices().find(v => /^ko/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { toast("Không đọc được"); }
}
function nextIv(c, g) {
  let iv, ef = c.ef;
  if (g === 0) return { iv: 0, ef: Math.max(1.3, ef - .2), reps: 0 };
  if (c.reps === 0) iv = g === 3 ? 3 : 1;
  else if (c.reps === 1) iv = g === 1 ? 2 : g === 2 ? 3 : 5;
  else iv = Math.round(c.iv * (g === 1 ? 1.2 : g === 2 ? ef : ef * 1.3));
  ef = Math.max(1.3, ef + (g === 1 ? -.15 : g === 3 ? .15 : 0));
  return { iv: Math.max(1, iv), ef, reps: c.reps + 1 };
}
function applyGrade(c, g) { const n = nextIv(c, g); Object.assign(c, n, { due: addDays(today(), n.iv), last: today(), learned: true }); }
function grade(g) {
  const c = queue[0]; applyGrade(c, g);
  queue.shift(); if (g === 0) queue.push(c);
  flipped = false; save(); render();
}
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s || "").replace(/[\s.,!?·~…'"()]/g, "").toLowerCase();

/* Câu hỏi: kv = Hàn→Việt, vk = Việt→Hàn, listen = nghe chọn nghĩa, type = gõ tiếng Hàn */
function makeQuiz(cards, types, fromLearn) {
  const pool = S.vocab.filter(isOpen).length >= 8 ? S.vocab.filter(isOpen) : S.vocab;
  const qs = shuffle(cards).map((c, i) => {
    const type = types[i % types.length];
    let opts = null;
    if (type !== "type") {
      const key = type === "vk" ? "ko" : "vi";
      const near = shuffle(pool.filter(x => x.id !== c.id && x.day === c.day && x[key] !== c[key]));
      const far = shuffle(pool.filter(x => x.id !== c.id && x[key] !== c[key] && !near.includes(x)));
      const picked = [], seen = new Set([c[key]]);
      for (const x of [...near, ...far]) { if (!seen.has(x[key])) { seen.add(x[key]); picked.push(x); } if (picked.length === 3) break; }
      opts = shuffle([c, ...picked]).map(x => x[key]);
    }
    return { id: c.id, type, opts };
  });
  return { qs, i: 0, ans: null, score: 0, wrong: [], fromLearn, typed: "" };
}
function startQuiz(cards, fromLearn) {
  const types = Object.keys(qSet.types).filter(k => qSet.types[k]);
  if (!cards.length) { toast("Chưa có từ nào để kiểm tra"); return; }
  quiz = makeQuiz(cards, shuffle(types.length ? types : ["kv"]), fromLearn);
  vMode = "quiz"; render();
  const q = quiz.qs[0]; if (q.type === "listen") setTimeout(() => speak(card(q.id).ko), 300);
}
const card = id => S.vocab.find(c => c.id === id);
function answer(pick) {
  if (quiz.ans) return;
  const q = quiz.qs[quiz.i], c = card(q.id);
  const right = q.type === "type" ? norm(pick) === norm(c.ko) : q.type === "vk" ? pick === c.ko : pick === c.vi;
  quiz.ans = { ok: right, pick };
  c.right = (c.right || 0) + (right ? 1 : 0); c.wrong = (c.wrong || 0) + (right ? 0 : 1);
  if (right) quiz.score++; else quiz.wrong.push(c.id);
  if (!right && !quiz.fromLearn && c.reps > 0) { c.due = today(); c.ef = Math.max(1.3, c.ef - .1); }
  speak(c.ko); save(); render();
}
function nextQ() {
  quiz.i++; quiz.ans = null; quiz.typed = "";
  if (quiz.i >= quiz.qs.length) {
    if (quiz.fromLearn) {
      // Học xong: từ trả lời đúng chuyển sang lịch ôn (ngày mai), từ sai ôn lại ngay hôm nay
      const ids = [...new Set(quiz.qs.map(q => q.id))];
      ids.forEach(id => { const c = card(id); if (quiz.wrong.includes(id)) Object.assign(c, { learned: true, reps: 0, iv: 0, due: today() }); else applyGrade(c, 2); });
    }
    (S.quizLog = S.quizLog || []).push({ d: today(), n: quiz.qs.length, ok: quiz.score });
    save(); vMode = "result"; return render();
  }
  render();
  const q = quiz.qs[quiz.i]; if (q.type === "listen") setTimeout(() => speak(card(q.id).ko), 250);
}
const newCards = () => S.vocab.filter(c => isOpen(c) && c.reps === 0 && !c.learned);
const weakCards = () => S.vocab.filter(c => (c.wrong || 0) >= 2 && (c.wrong || 0) >= (c.right || 0));
function quizSource() {
  const t = today();
  return { today: S.vocab.filter(c => c.learned && (c.day === t || c.last === t)), due: dueCards(), weak: weakCards(),
    open: S.vocab.filter(c => isOpen(c) && (c.learned || c.reps > 0)), topik: S.vocab.filter(c => c.topik && isOpen(c) && (c.learned || c.reps > 0)) };
}
const SRC = [["today", "Từ học hôm nay"], ["due", "Thẻ cần ôn"], ["weak", "Từ hay sai"], ["open", "Tất cả từ đã học"], ["topik", "Từ TOPIK đã học"]];
const QT = [["kv", "Hàn → Việt"], ["vk", "Việt → Hàn"], ["listen", "Nghe chọn nghĩa"], ["type", "Gõ tiếng Hàn"]];

function vLearn() {
  const c = card(learn.ids[learn.i]), n = learn.ids.length;
  return `<div class="wrap"><header class="top"><button class="ghost" data-act="vexit">‹ Từ vựng</button>
    <h1>Học từ mới</h1><p class="mute">Từ ${learn.i + 1} / ${n}. Đọc to theo phát âm 2–3 lần, đặt một câu của riêng bạn, rồi sang từ tiếp theo. Học xong ${n} từ sẽ có bài kiểm tra ngay.</p>
    <div class="bar" style="margin:8px 0 16px"><i style="width:${(learn.i / n * 100).toFixed(0)}%"></i></div></header>
    <div class="flash" style="cursor:default"><div>
      <div class="front ko">${esc(c.ko)}</div>${c.topik ? '<span class="tag">TOPIK</span>' : ""}
      <div class="back">${esc(c.vi)}</div>
      ${c.ex ? `<p class="ko" style="margin:14px 0 0;font-size:20px">${esc(c.ex)}</p>` : ""}</div></div>
    <div class="actions"><button data-say="${esc(c.ko)}">🔊 Nghe từ</button>${c.ex ? `<button data-say="${esc(c.ex)}">🔊 Nghe câu</button>` : ""}</div>
    <div class="actions">${learn.i > 0 ? '<button data-act="lprev">‹ Từ trước</button>' : ""}
      <button class="pri" data-act="lnext" style="flex:1">${learn.i + 1 < n ? "Tiếp ›" : "Kiểm tra " + n + " từ vừa học"}</button></div></div>`;
}
function vQuiz() {
  const q = quiz.qs[quiz.i], c = card(q.id), a = quiz.ans, n = quiz.qs.length;
  const prompt = q.type === "kv" ? `<div class="front ko">${esc(c.ko)}</div><p class="mute">Nghĩa của từ này là gì?</p>`
    : q.type === "vk" ? `<div class="front" style="font-size:clamp(26px,7vw,40px)">${esc(c.vi)}</div><p class="mute">Chọn từ tiếng Hàn đúng</p>`
    : q.type === "listen" ? `<button class="pri" data-say="${esc(c.ko)}" style="font-size:22px!important;padding:14px 22px">🔊 Nghe lại</button><p class="mute" style="margin-top:12px">Nghe và chọn nghĩa đúng</p>${a ? `<div class="front ko" style="margin-top:6px">${esc(c.ko)}</div>` : ""}`
    : `<div class="front" style="font-size:clamp(26px,7vw,40px)">${esc(c.vi)}</div><p class="mute">Gõ từ tiếng Hàn</p>`;
  const correctVal = q.type === "vk" ? c.ko : c.vi;
  const opts = q.opts ? `<div class="qopts">${q.opts.map(o => {
      const st = a ? (o === correctVal ? "ok" : o === a.pick ? "no" : "") : "";
      return `<button class="qopt ${st} ${q.type === "vk" ? "ko" : ""}" data-pick="${esc(o)}" ${a ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>`
    : `<form id="typeForm" class="actions"><input id="typeIn" class="ko" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ko" placeholder="한국어로 입력" value="${esc(a ? a.pick : quiz.typed)}" ${a ? "disabled" : ""} style="flex:1;font-size:22px">
      ${a ? "" : '<button class="pri" type="submit">Kiểm tra</button>'}</form>`;
  const fb = a ? `<div class="card" style="margin-top:12px;border-color:${a.ok ? "var(--jade)" : "var(--red)"}">
      <p style="margin:0 0 4px;font-weight:700;color:${a.ok ? "var(--jade)" : "var(--red)"}">${a.ok ? "Đúng rồi!" : "Chưa đúng."}</p>
      <p style="margin:0"><span class="ko t" style="font-size:20px">${esc(c.ko)}</span> · ${esc(c.vi)}</p>
      ${c.ex ? `<p class="ko mute" style="margin:6px 0 0">${esc(c.ex)}</p>` : ""}</div>
      <div class="actions"><button data-say="${esc(c.ko)}">🔊</button><button class="pri" data-act="qnext" style="flex:1" id="qnext">${quiz.i + 1 < n ? "Câu tiếp ›" : "Xem kết quả"}</button></div>` : "";
  return `<div class="wrap"><header class="top"><button class="ghost" data-act="vexit">‹ Thoát</button>
    <h1>${quiz.fromLearn ? "Kiểm tra từ vừa học" : "Kiểm tra từ vựng"}</h1>
    <p class="mute">Câu ${quiz.i + 1} / ${n} · đúng ${quiz.score}</p><div class="bar" style="margin:8px 0 16px"><i style="width:${(quiz.i / n * 100).toFixed(0)}%"></i></div></header>
    <div class="flash" style="cursor:default;min-height:200px"><div>${prompt}</div></div>${opts}${fb}</div>`;
}
function vResult() {
  const n = quiz.qs.length, pct = Math.round(quiz.score / n * 100), wrong = [...new Set(quiz.wrong)].map(card);
  return `<div class="wrap"><header class="top"><h1>${pct >= 80 ? "Tốt lắm!" : pct >= 50 ? "Khá ổn, ôn thêm nhé" : "Cần ôn lại"}</h1>
    <p class="mute">Đúng ${quiz.score} / ${n} câu (${pct}%). ${quiz.fromLearn ? "Từ trả lời đúng sẽ ôn lại ngày mai; từ sai được đưa vào thẻ cần ôn ngay hôm nay." : "Thẻ đã học mà trả lời sai được đưa về ôn lại hôm nay."}</p></header>
    <section class="hero" style="grid-template-columns:auto minmax(0,1fr)"><div class="ring" style="width:120px;height:120px">${ring(quiz.score / n, "100%")}<div class="pct"><div><b style="font-size:30px">${pct}%</b></div></div></div>
      <div class="stats" style="grid-template-columns:minmax(0,1fr)"><div class="stat"><b>${quiz.score} / ${n}</b><span>Câu đúng</span></div><div class="stat"><b>${wrong.length} từ</b><span>Cần ôn lại</span></div></div></section>
    ${wrong.length ? `<h2>Từ trả lời sai</h2><div class="list">${wrong.map(c => `<div class="row"><span></span><div><div class="t ko" style="font-size:18px">${esc(c.ko)}</div><div class="small mute">${esc(c.vi)}${c.ex ? " · " + esc(c.ex) : ""}</div></div><button class="icon" data-say="${esc(c.ko)}" aria-label="Nghe">🔊</button></div>`).join("")}</div>` : ""}
    <div class="actions">${wrong.length ? `<button class="pri" data-act="qwrong">Kiểm tra lại ${wrong.length} từ sai</button>` : ""}
      ${newCards().length ? '<button data-act="learn">Học tiếp từ mới</button>' : ""}<button data-act="vexit">Về Từ vựng</button></div></div>`;
}
function vSetup() {
  const src = quizSource();
  return `<div class="wrap"><header class="top"><button class="ghost" data-act="vexit">‹ Từ vựng</button><h1>Kiểm tra từ vựng</h1>
    <p class="mute">Tự kiểm tra là cách nhớ lâu nhất: cố nhớ lại trước khi xem đáp án. Trộn nhiều dạng câu để nhớ cả nghĩa, mặt chữ và âm.</p></header>
    <h2>Chọn từ</h2><div class="filters">${SRC.map(([k, n]) => `<button data-qsrc="${k}" aria-pressed="${qSet.src === k}" ${src[k].length ? "" : "disabled"}>${n} (${src[k].length})</button>`).join("")}</div>
    <h2>Số câu</h2><div class="filters">${[10, 20, 30].map(n => `<button data-qn="${n}" aria-pressed="${qSet.n === n}">${n} câu</button>`).join("")}</div>
    <h2>Dạng câu hỏi</h2><div class="filters">${QT.map(([k, n]) => `<button data-qt="${k}" aria-pressed="${!!qSet.types[k]}">${n}</button>`).join("")}</div>
    <div class="actions" style="margin-top:20px"><button class="pri" data-act="qstart" ${src[qSet.src].length ? "" : "disabled"}>Bắt đầu</button></div>
    ${S.quizLog && S.quizLog.length ? `<h2>Kết quả gần đây</h2><div class="scroll"><table><thead><tr><th>Ngày</th><th>Số câu</th><th>Đúng</th></tr></thead><tbody>${S.quizLog.slice(-8).reverse().map(r => `<tr><td>${esc(nice(r.d))}</td><td>${r.n}</td><td>${Math.round(r.ok / r.n * 100)}%</td></tr>`).join("")}</tbody></table></div>` : ""}</div>`;
}
function vVocab() {
  if (vMode === "learn" && learn) { $("#app").innerHTML = vLearn(); return; }
  if (vMode === "quiz" && quiz) { $("#app").innerHTML = vQuiz(); const t = $("#typeIn"); if (t && !quiz.ans) t.focus(); else { const nb = $("#qnext"); nb && nb.focus(); } return; }
  if (vMode === "result" && quiz) { $("#app").innerHTML = vResult(); return; }
  if (vMode === "setup") { $("#app").innerHTML = vSetup(); return; }
  const due = dueCards(), nw = newCards(), learned = S.vocab.filter(c => c.reps >= 3).length, open = S.vocab.filter(isOpen).length, weak = weakCards().length;
  if (queue && !queue.length) { queue = null; toast("Xong lượt ôn hôm nay"); }
  let list = S.vocab.filter(c => vFilter === "all" ? isOpen(c) : vFilter === "due" ? due.includes(c) : vFilter === "topik" ? c.topik && isOpen(c) : vFilter === "weak" ? weakCards().includes(c) : !isOpen(c));
  if (vFilter === "soon") list.sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : 0);
  if (vSearch) { const q = vSearch.toLowerCase(); list = S.vocab.filter(c => (c.ko + " " + c.vi).toLowerCase().includes(q)); }
  const shown = list.slice(0, 200);
  const c = queue && queue[0];
  $("#app").innerHTML = `<div class="wrap"><header class="top"><h1>Từ vựng</h1>
    <p class="mute">${S.vocab.length} từ trong lộ trình · ${open} từ đã mở · ${learned} từ đã nhớ chắc${weak ? " · " + weak + " từ hay sai" : ""}.</p></header>
    ${c ? `<div class="flash" data-act="flip" role="button" tabindex="0" aria-label="Lật thẻ">
      <div><div class="front ko">${esc(c.ko)}</div>${c.topik ? '<span class="tag">TOPIK</span>' : ""}
      ${flipped ? `<div class="back">${esc(c.vi)}</div>${c.ex ? `<p class="ko mute" style="margin-top:8px">${esc(c.ex)}</p>` : ""}` : '<p class="mute small" style="margin-top:12px">Nghĩ nghĩa của từ, rồi chạm để lật</p>'}</div></div>
      <div class="actions"><button data-say="${esc(c.ko)}">🔊 Nghe phát âm</button>${c.ex ? `<button data-say="${esc(c.ex)}">🔊 Nghe câu ví dụ</button>` : ""}<button class="ghost" data-act="vstop">Dừng ôn</button><span class="mute small" style="align-self:center">Còn ${queue.length} thẻ</span></div>
      ${flipped ? `<div class="grades">${["Quên", "Khó", "Nhớ", "Dễ"].map((n, g) => `<button data-grade="${g}" ${g === 2 ? 'class="pri"' : ""}>${n}<small>${g === 0 ? "ôn lại ngay" : nextIv(c, g).iv + " ngày"}</small></button>`).join("")}</div>` : ""}`
      : `<div class="steps">
        <button class="step ${nw.length ? "now" : ""}" data-act="learn" ${nw.length ? "" : "disabled"}><b>1. Học từ mới</b><span>${nw.length ? nw.length + " từ đang chờ · học 10 từ mỗi lượt rồi kiểm tra ngay" : "Không có từ mới hôm nay"}</span></button>
        <button class="step ${!nw.length && due.length ? "now" : ""}" data-act="review" ${due.length ? "" : "disabled"}><b>2. Ôn thẻ</b><span>${due.length ? due.length + " thẻ đến hạn · lật thẻ và tự chấm" : "Không có thẻ đến hạn"}</span></button>
        <button class="step" data-act="setup"><b>3. Kiểm tra</b><span>Trắc nghiệm, nghe, gõ tiếng Hàn</span></button></div>
        ${S.vocab.length > open ? '<div class="actions"><button class="ghost" data-act="early">Mở sớm 20 từ tiếp theo</button></div>' : ""}`}
    <h2>Danh sách</h2>
    <div class="filters">${[["all", "Đã mở"], ["due", "Cần ôn"], ["weak", "Hay sai"], ["topik", "TOPIK"], ["soon", "Sắp học"]].map(([k, n]) => `<button data-vf="${k}" aria-pressed="${vFilter === k}">${n}</button>`).join("")}
      <input id="vsearch" placeholder="Tìm trong tất cả ${S.vocab.length} từ" value="${esc(vSearch)}" style="flex:1;min-width:160px"></div>
    <p class="small mute">${list.length} từ${list.length > shown.length ? ", hiện 200 từ đầu" : ""}</p>
    <div>${shown.map(c => `<div class="item"><div><span class="ko t">${esc(c.ko)}</span> · ${esc(c.vi)} ${c.topik ? '<span class="tag">TOPIK</span>' : ""}</div>
      <div style="display:flex;gap:6px"><button class="icon ghost" data-say="${esc(c.ko)}" aria-label="Nghe">🔊</button><button class="icon ghost" data-delv="${c.id}" aria-label="Xóa">✕</button></div>
      ${c.ex ? `<div class="ex ko">${esc(c.ex)}</div>` : ""}<div class="ex small">${!isOpen(c) ? "Mở ngày " + esc(nice(c.due)) : !c.learned && !c.reps ? "Chưa học" : "Ôn lại: " + (c.due <= today() ? "hôm nay" : esc(nice(c.due)))}${c.wrong ? ` · sai ${c.wrong}, đúng ${c.right || 0}` : ""}</div></div>`).join("") || '<p class="mute">Không có thẻ nào.</p>'}</div>
    <h2>Thêm từ mới</h2>
    <form id="addVocab" class="card"><div class="formgrid">
      <div><label for="vko">Tiếng Hàn</label><input id="vko" class="ko" required></div>
      <div><label for="vvi">Nghĩa tiếng Việt</label><input id="vvi" required></div></div>
      <label for="vex">Câu ví dụ</label><input id="vex" class="ko">
      <label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" id="vtopik" class="chk"> Hay ra trong đề TOPIK</label>
      <div class="actions"><button class="pri" type="submit">Thêm thẻ</button></div></form></div>`;
}

/* ---------- Ngữ pháp ---------- */
const LV = { s1: "Sơ cấp 1", s2: "Sơ cấp 2", t3: "Trung cấp 3", t4: "Trung cấp 4", c5: "Cao cấp 5", c6: "Cao cấp 6" };
const ST = ["Chưa học", "Đang học", "Đã thuộc"];
let gFilter = "all";
let gOpen = null, gSearch = "";
const gList = () => {
  let l = S.grammar.filter(g => gFilter === "all" || (gFilter === "topik" ? g.topik : g.level === gFilter));
  if (gSearch) { const q = gSearch.toLowerCase(); l = S.grammar.filter(g => (g.form + " " + g.vi).toLowerCase().includes(q)); }
  return l;
};
const gDetail = g => (window.GRAMMAR_DETAIL || {})[g.form] || g.detail || null;
function vGrammarDetail() {
  const list = gList(), i = list.findIndex(x => x.id === gOpen), g = S.grammar.find(x => x.id === gOpen);
  if (!g) { gOpen = null; return vGrammar(); }
  const d = gDetail(g), prev = i > 0 ? list[i - 1] : null, next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
  const sec = (t, body) => body ? `<section class="gsec"><h2>${t}</h2><p>${esc(body)}</p></section>` : "";
  const exs = d && d.x ? d.x : g.ex ? [[g.ex, ""]] : [];
  $("#app").innerHTML = `<div class="wrap"><header class="top"><button class="ghost" data-act="gback">‹ Ngữ pháp</button>
    <h1 class="ko" style="margin-top:12px">${esc(g.form)}</h1>
    <p style="font-size:20px;margin:0 0 8px">${esc(g.vi)}</p>
    <div class="daynav"><span class="tag red">${LV[g.level] || esc(g.level)}</span>${g.note ? '<span class="tag">TOPIK</span>' : ""}${i >= 0 ? `<span class="small mute">Mẫu ${i + 1} / ${list.length}</span>` : ""}</div></header>
    ${g.note ? `<p class="note" style="margin-top:14px"><b>Trong đề TOPIK:</b> ${esc(g.note)}</p>` : ""}
    <div class="two"><div>
      ${d ? sec("Cách kết hợp", d.k) + sec("Khi nào dùng", d.u) + sec("Lưu ý, dễ nhầm", d.w)
        : '<p class="mute" style="margin-top:16px">Mẫu này chưa có giải thích chi tiết. Nhắn gia sư: “Giải thích ngữ pháp ' + esc(g.form) + ' dạng JSON cho app” rồi nhập ở tab Tiến bộ.</p>'}
    </div><div>
      <section class="gsec"><h2>Ví dụ</h2><div class="list">${exs.map(([ko, vi]) => `<div class="row"><span></span><div><div class="ko t" style="font-size:18px">${esc(ko)}</div>${vi ? `<div class="mute">${esc(vi)}</div>` : ""}</div><button class="icon" data-say="${esc(ko)}" aria-label="Nghe câu">🔊</button></div>`).join("") || '<p class="mute">Chưa có ví dụ.</p>'}</div></section>
      <section class="gsec"><h2>Câu của bạn</h2><p class="mute small" style="margin:0 0 6px">Tự đặt 2–3 câu với mẫu này về cuộc sống của bạn, rồi gửi gia sư sửa. Viết ra là cách nhớ ngữ pháp chắc nhất.</p>
        <textarea id="gmine" class="ko" data-gid="${g.id}" placeholder="예: …">${esc(g.mine || "")}</textarea></section>
      <section class="gsec"><h2>Mức độ</h2><div class="filters">${ST.map((n, k) => `<button data-gset="${k}" aria-pressed="${(g.st || 0) === k}">${n}</button>`).join("")}</div></section>
    </div></div>
    <div class="actions" style="margin-top:20px">${prev ? `<button data-gopen="${prev.id}" style="flex:1">‹ <span class="ko">${esc(prev.form)}</span></button>` : ""}${next ? `<button class="pri" data-gopen="${next.id}" style="flex:1"><span class="ko">${esc(next.form)}</span> ›</button>` : ""}</div></div>`;
}
function vGrammar() {
  if (gOpen) return vGrammarDetail();
  const list = gList();
  const known = S.grammar.filter(g => g.st === 2).length;
  $("#app").innerHTML = `<div class="wrap"><header class="top"><h1>Ngữ pháp</h1>
    <p class="mute">${S.grammar.length} mẫu · ${known} đã thuộc. Bấm vào một mẫu để xem cách kết hợp, khi nào dùng, lỗi dễ nhầm và ví dụ.</p></header>
    <div class="filters">${[["all", "Tất cả"], ["topik", "TOPIK"], ...Object.entries(LV)].map(([k, n]) => `<button data-gf="${k}" aria-pressed="${gFilter === k && !gSearch}">${n}</button>`).join("")}
      <input id="gsearch" placeholder="Tìm mẫu ngữ pháp" value="${esc(gSearch)}" style="flex:1;min-width:160px"></div>
    <div class="list">${list.map(g => `<button class="gitem" data-gopen="${g.id}">
      <span class="ko gform">${esc(g.form)}</span>
      <span class="gmean">${esc(g.vi)}</span>
      <span class="gmeta"><span class="tag ${g.st === 2 ? "jade" : g.st === 1 ? "red" : ""}" style="${g.st ? "" : "background:var(--grid);color:var(--mute)"}">${ST[g.st || 0]}</span> <span class="small mute">${LV[g.level] || esc(g.level)}</span>${g.note ? ' <span class="tag">TOPIK</span>' : ""}</span>
      <span class="gchev" aria-hidden="true">›</span></button>`).join("") || '<p class="mute">Chưa có mẫu nào.</p>'}</div>
    <h2>Thêm mẫu ngữ pháp</h2>
    <form id="addGrammar" class="card"><div class="formgrid">
      <div><label for="gform">Mẫu ngữ pháp</label><input id="gform" class="ko" required></div>
      <div><label for="gvi">Nghĩa</label><input id="gvi" required></div>
      <div><label for="glv">Cấp</label><select id="glv">${Object.entries(LV).map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select></div></div>
      <label for="gex">Câu ví dụ</label><input id="gex" class="ko">
      <label for="gnote">Ghi chú TOPIK (để trống nếu không hay ra thi)</label><input id="gnote" placeholder="Ví dụ: Đọc câu 3–4, ngữ pháp đồng nghĩa">
      <div class="actions"><button class="pri" type="submit">Thêm mẫu</button></div></form></div>`;
}

/* ---------- Bài tập ---------- */
function vTasks() {
  const open = S.tasks.filter(t => !t.done).sort((a, b) => (a.due || "9") < (b.due || "9") ? -1 : 1), done = S.tasks.filter(t => t.done);
  const row = t => `<div class="row ${t.done ? "done" : ""}"><input type="checkbox" class="chk" data-task="${t.id}" ${t.done ? "checked" : ""} aria-label="Xong">
    <div><div class="t">${esc(t.title)}</div>${t.detail ? `<div class="small mute">${esc(t.detail)}</div>` : ""}${t.due ? `<div class="small ${!t.done && t.due < today() ? "" : "mute"}" ${!t.done && t.due < today() ? 'style="color:var(--red)"' : ""}>Hạn ${esc(nice(t.due))}</div>` : ""}</div>
    <button class="icon ghost" data-delt="${t.id}" aria-label="Xóa">✕</button></div>`;
  $("#app").innerHTML = `<div class="wrap"><header class="top"><h1>Bài tập từ gia sư</h1>
    <p class="mute">${open.length} bài chưa xong. Bài gia sư giao trong chat, bạn thêm vào đây hoặc nhập cả gói ở tab Tiến bộ.</p></header>
    <div class="two"><section><h2>Chưa xong</h2><div class="list">${open.map(row).join("") || '<p class="mute">Không còn bài nào. Tốt lắm.</p>'}</div>
      ${done.length ? `<h2>Đã xong</h2><div class="list">${done.slice(-20).reverse().map(row).join("")}</div>` : ""}</section>
    <section><h2>Thêm bài tập</h2><form id="addTask" class="card">
      <label for="ttitle">Bài tập</label><input id="ttitle" required placeholder="Ví dụ: Ghi âm tự giới thiệu 1 phút">
      <label for="tdetail">Chi tiết</label><textarea id="tdetail"></textarea>
      <label for="tdue">Hạn</label><input id="tdue" type="date" value="${today()}">
      <div class="actions"><button class="pri" type="submit">Thêm bài tập</button></div></form></section></div></div>`;
}

/* ---------- Tiến bộ & dữ liệu ---------- */
const monday = d => { const x = parse(d), w = (x.getDay() + 6) % 7; return addDays(d, -w); };
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (tab === "stats") render(); });
function vStats() {
  const t = today(), start = P.start < t ? P.start : addDays(t, -6);
  const n = diff(start, t) + 1, first = monday(start);
  let heat = "", totalMin = 0, daysStudied = 0;
  for (let i = 0; i < diff(first, t) + 1; i++) {
    const d = addDays(first, i), m = minutes(d); totalMin += m; if (studied(d)) daysStudied++;
    const a = m === 0 ? 0 : Math.min(1, .25 + m / 330);
    heat += `<i title="${nice(d)}: ${m} phút" style="${a ? `background:color-mix(in srgb,var(--jade) ${Math.round(a * 100)}%,var(--grid))` : ""}${d < start ? ";visibility:hidden" : ""}"></i>`;
  }
  const wk = monday(t), w = S.weeks[wk] || {};
  const weeks = Object.entries(S.weeks).sort((a, b) => a[0] < b[0] ? 1 : -1);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent), standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  $("#app").innerHTML = `<div class="wrap"><header class="top"><h1>Tiến bộ</h1>
    <p class="mute">Đo bằng số, mỗi Chủ nhật ghi lại 3 chỉ số. Hai tuần liền không tăng thì báo gia sư để đổi cách học.</p></header>
    <section class="hero" style="grid-template-columns:minmax(0,1fr)"><div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(9em,1fr))">
      <div class="stat"><b>${Math.floor(totalMin / 60)}g${pad(totalMin % 60)}</b><span>Tổng thời gian học</span></div>
      <div class="stat"><b>${daysStudied}/${n}</b><span>Ngày có học</span></div>
      <div class="stat"><b>${streak()} ngày</b><span>Chuỗi hiện tại</span></div>
      <div class="stat"><b>${S.vocab.filter(c => c.reps >= 1).length}</b><span>Từ đã học</span></div></div></section>
    <h2>Lịch học từng ngày</h2><div class="card"><div class="heat">${heat}</div><p class="small mute" style="margin:8px 0 0">Mỗi ô là một ngày, cột là một tuần. Càng xanh càng học nhiều phút.</p></div>
    <div class="two"><section><h2>Chỉ số tuần này (từ ${parse(wk).getDate()}/${parse(wk).getMonth() + 1})</h2>
      <form id="weekForm" class="card"><div class="formgrid">
        <div><label for="ww">Từ vựng đã thuộc</label><input id="ww" type="number" inputmode="numeric" min="0" value="${esc(w.w ?? S.vocab.filter(c => c.reps >= 3).length)}"></div>
        <div><label for="wl">Điểm nghe kiểm tra tuần (%)</label><input id="wl" type="number" inputmode="numeric" min="0" max="100" value="${esc(w.l ?? "")}"></div>
        <div><label for="ws">Nói liền không vấp (phút)</label><input id="ws" type="number" inputmode="decimal" min="0" step="0.5" value="${esc(w.s ?? "")}"></div></div>
        <div class="actions"><button class="pri" type="submit">Lưu chỉ số</button></div></form>
      ${weeks.length ? `<div class="scroll" style="margin-top:12px"><table><thead><tr><th>Tuần</th><th>Từ vựng</th><th>Nghe</th><th>Nói</th></tr></thead><tbody>
        ${weeks.map(([k, v]) => `<tr><td>${parse(k).getDate()}/${parse(k).getMonth() + 1}</td><td>${esc(v.w ?? "–")}</td><td>${v.l !== "" && v.l != null ? esc(v.l) + "%" : "–"}</td><td>${v.s !== "" && v.s != null ? esc(v.s) + "′" : "–"}</td></tr>`).join("")}</tbody></table></div>` : ""}
    </section>
    <section><h2>Nhập bài từ gia sư</h2>
      <div class="card"><p class="small">Nhắn gia sư: <b>“Xuất bài và bài tập hôm nay dạng JSON cho app Hàn Mỗi Ngày”</b>, rồi dán đoạn JSON vào đây. Bài học, từ vựng, ngữ pháp và bài tập sẽ được thêm vào đúng chỗ.</p>
      <textarea id="importText" placeholder='{"lessons":{"2026-12-26":{"title":"…","teach":"…","outputs":["…"]}},"vocab":[{"ko":"…","vi":"…","ex":"…","topik":true}],"grammar":[…],"tasks":[{"title":"…","due":"2026-12-27"}]}'></textarea>
      <div class="actions"><button class="pri" data-act="import">Nhập</button></div></div>
      <h2>Sao lưu dữ liệu</h2>
      <div class="card"><p class="small">Dữ liệu chỉ nằm trên máy này. Sao lưu mỗi tuần, nhất là trước khi đổi điện thoại hoặc xóa dữ liệu trình duyệt.</p>
      <div class="actions"><button data-act="export">Tải file sao lưu</button><label class="btn" style="margin:0;display:inline-flex;align-items:center;font-weight:400">Khôi phục từ file<input type="file" id="restore" accept="application/json,.json" hidden></label>
      <button class="ghost" data-act="reset">${resetArm ? "Bấm lần nữa để xóa hết" : "Xóa toàn bộ dữ liệu"}</button></div></div>
      <h2>Cài lên điện thoại</h2>
      <div class="card small">${standalone ? "<p>App đang chạy như ứng dụng đã cài.</p>" : installEvt ? '<p>Máy này cho phép cài trực tiếp.</p><button class="pri" data-act="install">Cài app</button>'
        : isIOS ? "<p>iPhone: mở trang trong Safari → nút Chia sẻ → <b>Thêm vào MH chính</b>.</p>" : "<p>Android: mở trang trong Chrome → menu ⋮ → <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</p>"}</div>
    </section></div></div>`;
}
let resetArm = false;
const gDet = g => (g.k || g.u || g.w || g.x) ? { k: String(g.k || ""), u: String(g.u || ""), w: String(g.w || ""), x: Array.isArray(g.x) ? g.x.filter(Array.isArray).map(p => [String(p[0] || ""), String(p[1] || "")]) : [] } : null;
function doImport(txt) {
  let j; try { j = JSON.parse(txt); } catch (e) { toast("JSON không hợp lệ, kiểm tra lại đoạn dán"); return; }
  let n = { l: 0, v: 0, g: 0, t: 0 };
  let ls = j.lessons || {};
  if (Array.isArray(ls)) ls = Object.fromEntries(ls.filter(x => x && x.date).map(x => [x.date, x]));
  for (const [d, l] of Object.entries(ls)) if (/^\d{4}-\d{2}-\d{2}$/.test(d) && l) { S.lessons[d] = { title: String(l.title || "Bài học"), teach: String(l.teach || ""), outputs: (l.outputs || []).map(String) }; n.l++; }
  const have = new Set(S.vocab.map(c => c.ko));
  (j.vocab || []).forEach(v => { if (v && v.ko && !have.has(v.ko)) { S.vocab.push({ id: uid(), ko: String(v.ko), vi: String(v.vi || ""), ex: String(v.ex || ""), topik: !!v.topik, due: today(), iv: 0, ef: 2.5, reps: 0 }); have.add(v.ko); n.v++; } });
  const hg = new Set(S.grammar.map(g => g.form));
  (j.grammar || []).forEach(g => { if (g && g.form && !hg.has(g.form)) { S.grammar.push({ id: uid(), level: String(g.level || "s1"), form: String(g.form), vi: String(g.vi || ""), ex: String(g.ex || ""), note: String(g.note || ""), topik: !!(g.note || g.topik), st: 0, detail: gDet(g) }); n.g++; }
    else if (g && g.form && gDet(g)) { const old = S.grammar.find(x => x.form === g.form); if (old) { old.detail = gDet(g); n.g++; } } });
  (j.tasks || []).forEach(t => { if (t && t.title) { S.tasks.push({ id: uid(), title: String(t.title), detail: String(t.detail || ""), due: /^\d{4}-\d{2}-\d{2}$/.test(t.due || "") ? t.due : "", done: false }); n.t++; } });
  save(); toast(`Đã nhập ${n.l} bài, ${n.v} từ, ${n.g} ngữ pháp, ${n.t} bài tập`); render();
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  if (menuOpen && !e.target.closest("#menu, .more")) { menuOpen = false; renderTabs(); }
  const row = e.target.closest(".row");
  if (row && !e.target.closest("button, input, a, textarea")) { const c = row.querySelector(".chk"); if (c) { c.click(); return; } }
  const b = e.target.closest("button, .flash, .cell");
  if (!b) return;
  const ds = b.dataset;
  if (ds.tab) return go(ds.tab);
  if (ds.day) { viewDate = ds.day; return go("today"); }
  if (ds.timer) return toggleTimer(ds.timer);
  if (ds.say) return speak(ds.say);
  if (ds.grade) return grade(+ds.grade);
  if (ds.pick !== undefined) return answer(ds.pick);
  if (ds.qsrc) { qSet.src = ds.qsrc; return render(); }
  if (ds.qn) { qSet.n = +ds.qn; return render(); }
  if (ds.qt) { qSet.types[ds.qt] = !qSet.types[ds.qt]; if (!Object.values(qSet.types).some(Boolean)) qSet.types.kv = true; return render(); }
  if (ds.vf) { vFilter = ds.vf; return render(); }
  if (ds.gf) { gFilter = ds.gf; gSearch = ""; return render(); }
  if (ds.gst) { const g = S.grammar.find(x => x.id === ds.gst); g.st = ((g.st || 0) + 1) % 3; save(); return render(); }
  if (ds.gopen) { gOpen = ds.gopen; render(); return window.scrollTo(0, 0); }
  if (ds.gset !== undefined) { const g = S.grammar.find(x => x.id === gOpen); if (g) { g.st = +ds.gset; save(); toast("Đã lưu: " + ST[g.st]); } return render(); }
  if (ds.delv) { S.vocab = S.vocab.filter(c => c.id !== ds.delv); save(); toast("Đã xóa thẻ"); return render(); }
  if (ds.delt) { S.tasks = S.tasks.filter(t => t.id !== ds.delt); save(); return render(); }
  switch (ds.act) {
    case "menu": menuOpen = !menuOpen; renderTabs(); if (menuOpen) { const f = $("#menu button[aria-current]") || $("#menu button"); f && f.focus(); } return;
    case "prev": viewDate = addDays(viewDate, -1); return render();
    case "next": viewDate = addDays(viewDate, 1); return render();
    case "now": viewDate = today(); return render();
    case "flip": flipped = !flipped; return render();
    case "review": queue = shuffle(dueCards()); flipped = false; vMode = null; return render();
    case "vstop": queue = null; flipped = false; return render();
    case "learn": { const ids = newCards().sort((a, b) => a.due < b.due ? -1 : 1).slice(0, 10).map(c => c.id); if (!ids.length) return toast("Không có từ mới"); learn = { ids, i: 0 }; vMode = "learn"; render(); return speak(card(ids[0]).ko); }
    case "lnext": if (learn.i + 1 < learn.ids.length) { learn.i++; render(); return speak(card(learn.ids[learn.i]).ko); } { const save_ = qSet.types; qSet.types = { kv: true, vk: true, listen: true, type: false }; startQuiz(learn.ids.map(card), true); qSet.types = save_; } return;
    case "lprev": learn.i = Math.max(0, learn.i - 1); return render();
    case "setup": vMode = "setup"; queue = null; return render();
    case "qstart": { const src = quizSource()[qSet.src]; return startQuiz(shuffle(src).slice(0, qSet.n), false); }
    case "qnext": return nextQ();
    case "qwrong": { const ids = [...new Set(quiz.wrong)]; return startQuiz(ids.map(card), false); }
    case "gback": { const id = gOpen; gOpen = null; render(); const el = document.querySelector('[data-gopen="' + id + '"]'); if (el) el.scrollIntoView({ block: "center" }); return; }
    case "vexit": vMode = null; learn = null; quiz = null; return render();
    case "import": return doImport($("#importText").value);
    case "early": {
      const next = S.vocab.filter(c => !isOpen(c)).sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : 0).slice(0, 20);
      next.forEach(c => c.due = today()); save();
      toast("Đã mở sớm " + next.length + " từ"); return render();
    }
    case "export": {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
      a.download = "han-moi-ngay-" + today() + ".json"; document.body.appendChild(a); a.click(); a.remove();
      return toast("Đã tạo file sao lưu");
    }
    case "reset":
      if (!resetArm) { resetArm = true; render(); setTimeout(() => { resetArm = false; if (tab === "stats") render(); }, 5000); return; }
      try { localStorage.removeItem(KEY); } catch (er) {}
      resetArm = false; load(); toast("Đã xóa và tạo lại dữ liệu"); return render();
    case "install": if (installEvt) { installEvt.prompt(); installEvt = null; } return;
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) { menuOpen = false; renderTabs(); const m = $(".more"); m && m.focus(); } });
document.addEventListener("keydown", e => {
  if (tab !== "vocab" || vMode !== "quiz" || !quiz || e.target.id === "typeIn") return;
  const q = quiz.qs[quiz.i];
  if (!quiz.ans && q.opts && /^[1-4]$/.test(e.key)) { e.preventDefault(); answer(q.opts[+e.key - 1]); }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("flash")) { e.preventDefault(); flipped = !flipped; render(); } });
document.addEventListener("change", e => {
  const el = e.target, ds = el.dataset;
  if (ds.block) { rec(viewDate).b[ds.block] = el.checked; save(); return render(); }
  if (ds.out) { rec(viewDate).o[ds.out] = el.checked; save(); return render(); }
  if (ds.task) { const t = S.tasks.find(x => x.id === ds.task); if (t) t.done = el.checked; save(); return render(); }
  if (el.id === "restore" && el.files[0]) {
    el.files[0].text().then(txt => { try { const j = JSON.parse(txt); if (!j.vocab || !j.days) throw 0; S = j; save(); toast("Đã khôi phục dữ liệu"); render(); } catch (er) { toast("File sao lưu không hợp lệ"); } });
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "typeIn" && quiz) quiz.typed = e.target.value;
  if (e.target.id === "gmine") { const g = S.grammar.find(x => x.id === e.target.dataset.gid); if (g) { g.mine = e.target.value; saveSoon(); } }
  if (e.target.id === "gsearch") { gSearch = e.target.value; const pos = e.target.selectionStart; render(); const s = $("#gsearch"); s.focus(); s.setSelectionRange(pos, pos); }
  if (e.target.id === "note") { rec(viewDate).note = e.target.value; saveSoon(); }
  if (e.target.id === "vsearch") { vSearch = e.target.value; const pos = e.target.selectionStart; render(); const s = $("#vsearch"); s.focus(); s.setSelectionRange(pos, pos); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.id, v = id => $("#" + id).value.trim();
  if (f === "typeForm") { const v = $("#typeIn").value.trim(); if (!v) return; return answer(v); }
  if (f === "addVocab") { S.vocab.push({ id: uid(), ko: v("vko"), vi: v("vvi"), ex: v("vex"), topik: $("#vtopik").checked, due: today(), iv: 0, ef: 2.5, reps: 0 }); toast("Đã thêm thẻ"); }
  if (f === "addGrammar") { const note = v("gnote"); S.grammar.push({ id: uid(), level: $("#glv").value, form: v("gform"), vi: v("gvi"), ex: v("gex"), note, topik: !!note, st: 0 }); toast("Đã thêm mẫu ngữ pháp"); }
  if (f === "addTask") { S.tasks.push({ id: uid(), title: v("ttitle"), detail: v("tdetail"), due: $("#tdue").value, done: false }); toast("Đã thêm bài tập"); }
  if (f === "weekForm") { S.weeks[monday(today())] = { w: v("ww"), l: v("wl"), s: v("ws") }; toast("Đã lưu chỉ số tuần"); }
  save(); render();
});
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (TABS.some(t => t[0] === h) && h !== tab) { tab = h; render(); } });
document.addEventListener("visibilitychange", () => { if (!document.hidden && tab === "today") render(); });

/* ---------- start ---------- */
load();
const h = location.hash.slice(1); if (TABS.some(t => t[0] === h)) tab = h;
render();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}
