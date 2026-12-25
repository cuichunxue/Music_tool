(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const time = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
// ひらがな／カタカナ、全角／半角、大文字／小文字の違いを無視して探す
const norm = s => String(s || "").normalize("NFKC").toLowerCase().replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("mvjb:" + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem("mvjb:" + k, JSON.stringify(v)); return true; } catch { return false; } };

/* 端末に保存する動画（IndexedDB） */
const db = (mode, fn) => new Promise((ok, ng) => {
  const o = indexedDB.open("mv-jukebox", 1);
  o.onupgradeneeded = () => o.result.createObjectStore("videos");
  o.onerror = () => ng(o.error);
  o.onsuccess = () => {
    const t = o.result.transaction("videos", mode), r = fn(t.objectStore("videos"));
    t.oncomplete = () => { ok(r.result); o.result.close(); };
    t.onerror = t.onabort = () => { ng(t.error); o.result.close(); };
  };
});
const putFile = (id, f) => db("readwrite", s => s.put(f, id));
const getFile = id => db("readonly", s => s.get(id)).catch(() => null);
const delFile = id => db("readwrite", s => s.delete(id)).catch(() => {});

let added = load("added", []), favs = load("favs", []), stored = new Set();
let query = "", tag = "", url = null, shown = 0;
const all = () => [...added, ...window.MVS];
const find = id => all().find(m => m.id === id);
const lang = m => m.lang ? ` lang="${esc(m.lang)}"` : "";
const ready = m => !!(m.video || m.youtube || m.page || stored.has(m.id));

const cover = (m, link = true) => {
  const inner = (m.cover ? `<img src="${esc(m.cover)}" alt="">` : `<span class="blank">${esc(m.title)}</span>`) + (ready(m) ? "" : `<span class="wait">動画準備中</span>`);
  return link ? `<a class="cover" href="#/play/${encodeURIComponent(m.id)}" tabindex="-1" aria-hidden="true">${inner}</a>` : inner;
};
const meta = m => [m.artist, m.duration && time(m.duration), m.bpm && m.bpm + " BPM", m.date && m.date.replace("-", "年") + "月", m.local && "この端末だけ"].filter(Boolean).join("　");
const shape = m => m.sections && m.duration ? `<div class="shape" aria-hidden="true">${m.sections.map(([t], i) => `<i style="flex:${((m.sections[i + 1]?.[0] ?? m.duration) - t).toFixed(1)}"></i>`).join("")}</div>` : "";
const card = m => `<li>${cover(m)}${shape(m)}<h3><a href="#/play/${encodeURIComponent(m.id)}"${lang(m)}>${esc(m.title)}</a></h3><p>${esc(m.lead || m.description)}</p><p class="meta">${esc(meta(m))}</p></li>`;
const grid = l => `<ul class="grid">${l.map(card).join("")}</ul>`;

function results() {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const l = all().filter(m => (!tag || (m.tags || []).includes(tag)) && words.every(w => norm([m.title, m.artist, m.lead, m.description, m.keywords, ...(m.tags || [])].join(" ")).includes(w)));
  $("#list").innerHTML = l.length ? grid(l) : `<p class="empty">見つかりませんでした。ことばを短くするか、絞り込みを外してみてください。</p>`;
}
function home() {
  const m = all().find(ready) || all()[0];
  const tags = [...new Set(all().flatMap(x => x.tags || []))];
  if (!tags.includes(tag)) tag = "";
  $("#view").innerHTML = (m ? `<section class="hero">${cover(m)}<div><h1${lang(m)}>${esc(m.title)}</h1><p>${esc(m.description || m.lead)}</p><a class="btn main" href="#/play/${encodeURIComponent(m.id)}">${ready(m) ? "再生する" : "くわしく見る"}</a></div></section>` : "") +
    `<div class="bar"><input id="q" type="search" placeholder="曲名や雰囲気でさがす" aria-label="MVをさがす" value="${esc(query)}"><div class="tags" role="group" aria-label="雰囲気で絞り込む">${tags.map(t => `<button class="tag" data-tag="${esc(t)}" aria-pressed="${t === tag}">${esc(t)}</button>`).join("")}</div></div><div id="list" aria-live="polite"></div>`;
  $("#q").oninput = e => { query = e.target.value; results(); };
  $("#view").querySelectorAll(".tag").forEach(b => b.onclick = () => {
    tag = tag === b.dataset.tag ? "" : b.dataset.tag;
    $("#view").querySelectorAll(".tag").forEach(x => x.setAttribute("aria-pressed", x.dataset.tag === tag));
    results();
  });
  results();
}
function my() {
  const l = favs.map(find).filter(Boolean);
  $("#view").innerHTML = `<h2>お気に入り</h2>` + (l.length ? grid(l) : `<p class="empty">まだありません。再生画面の「お気に入りに入れる」で、ここに並びます。</p>`);
}
async function play(id) {
  const turn = shown, m = find(id);
  if (!m) { $("#view").innerHTML = `<p class="empty">このMVは見つかりませんでした。<a href="#/">一覧にもどる</a></p>`; return; }
  const blob = m.video || m.youtube || m.page ? null : await getFile(id);
  if (turn !== shown) return;
  if (blob) url = URL.createObjectURL(blob);
  const src = m.video || url;
  const stage = src ? `<video src="${esc(src)}" controls playsinline preload="metadata"${m.poster || m.cover ? ` poster="${esc(m.poster || m.cover)}"` : ""}></video>`
    : m.youtube ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.youtube)}?playsinline=1" title="${esc(m.title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    : m.page ? `<iframe src="${esc(m.page)}" title="${esc(m.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`
    : `${m.cover ? `<img src="${esc(m.cover)}" alt="">` : ""}<div class="pend"><strong>動画準備中</strong><p>動画ファイルを持っていれば、この端末で今すぐ見られます。</p><button class="btn" id="pick">動画を選ぶ</button><input id="file" type="file" accept="video/*" hidden><p id="pickMsg" role="alert"></p></div>`;
  const l = all(), next = l.length > 1 ? l[(l.indexOf(m) + 1) % l.length] : null, fav = () => favs.includes(id);
  $("#view").innerHTML = `<div class="stage${m.tall && src ? " tall" : ""}">${stage}</div>` +
    (m.sections ? `<div class="chap" role="group" aria-label="曲の構成">${m.sections.map(([t, n]) => `<button data-t="${t}"${src ? "" : " disabled"}>${esc(n)}<span>${time(t)}</span></button>`).join("")}</div>` : "") +
    `<div class="info"><div><h1${lang(m)}>${esc(m.title)}</h1><p>${esc(m.description || m.lead)}</p><p class="meta">${esc(meta(m))}</p></div><div class="row"><button class="btn" id="fav" aria-pressed="${fav()}">${fav() ? "お気に入りから外す" : "お気に入りに入れる"}</button>${m.local ? "" : `<button class="btn" id="share">リンクを送る</button>`}${blob && !m.local ? `<button class="btn" id="drop">選んだ動画を外す</button>` : ""}${m.local ? `<button class="btn" id="del">削除する</button>` : ""}</div></div>` +
    (next ? `<h2>ほかのMV</h2>${grid(l.filter(x => x !== m))}` : "");
  document.title = m.title + " | MV JUKEBOX";
  const v = $(".stage video"), ch = [...$("#view").querySelectorAll(".chap button")];
  if (v) {
    v.onloadedmetadata = () => { if (v.videoWidth) v.parentNode.classList.toggle("tall", v.videoHeight > v.videoWidth); };
    ch.forEach(b => b.onclick = () => { v.currentTime = +b.dataset.t; v.play().catch(() => {}); });
    v.ontimeupdate = () => { const n = ch.findLast?.(b => +b.dataset.t <= v.currentTime + .05); ch.forEach(b => b.classList.toggle("now", b === n)); };
    // 動画が終わったら、再生できる次のMVへ進む
    v.onended = () => { const i = l.indexOf(m), n = [...l.slice(i + 1), ...l.slice(0, i)].find(ready); if (n && turn === shown && !document.fullscreenElement) location.hash = "#/play/" + encodeURIComponent(n.id); };
    v.onerror = () => { if (turn === shown) $(".stage").innerHTML = `<div class="pend"><strong>動画を開けませんでした</strong><p>通信を確かめるか、MP4（H.264）の動画で試してください。</p></div>`; };
  }
  $("#fav").onclick = e => {
    favs = fav() ? favs.filter(x => x !== id) : [id, ...favs]; save("favs", favs);
    e.target.setAttribute("aria-pressed", fav()); e.target.textContent = fav() ? "お気に入りから外す" : "お気に入りに入れる";
  };
  if ($("#share")) $("#share").onclick = async e => {
    try { if (navigator.share) await navigator.share({ title: m.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); e.target.textContent = "リンクをコピーしました"; } }
    catch (x) { if (x.name !== "AbortError") e.target.textContent = "コピーできませんでした"; }
  };
  if ($("#pick")) {
    $("#pick").onclick = () => $("#file").click();
    $("#file").onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      $("#pickMsg").textContent = "読み込み中…";
      try { await putFile(id, f); stored.add(id); if (turn === shown) route(); }
      catch { if (turn === shown) $("#pickMsg").textContent = "保存できませんでした。端末の空き容量を確かめてください。"; }
    };
  }
  if ($("#drop")) $("#drop").onclick = async () => { await delFile(id); stored.delete(id); route(); };
  if ($("#del")) $("#del").onclick = async () => {
    if (!confirm(`「${m.title}」をこの端末から削除しますか？`)) return;
    await delFile(id); stored.delete(id); added = added.filter(x => x.id !== id); favs = favs.filter(x => x !== id);
    save("added", added); save("favs", favs); location.hash = "#/";
  };
}
function route() {
  shown++;
  // 前の動画の読み込みを止める（残すと通信がたまり、次の動画が始まらなくなる）
  const old = $(".stage video");
  if (old) { old.pause(); old.removeAttribute("src"); old.load(); }
  if (url) { URL.revokeObjectURL(url); url = null; }
  document.title = "MV JUKEBOX";
  const h = location.hash, p = h.match(/^#\/play\/(.+)$/);
  document.querySelectorAll("[data-tab]").forEach(a => a.dataset.tab === (p ? "" : h === "#/my" ? "my" : "home") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  $("#view").innerHTML = "";
  if (p) { let id = p[1]; try { id = decodeURIComponent(id); } catch {} play(id); } else h === "#/my" ? my() : home();
}

/* 追加 */
const dlg = $("#addDlg"), form = $("#addForm"), msg = $("#addMsg");
$("#addBtn").onclick = () => { form.reset(); msg.textContent = ""; dlg.showModal(); };
$("#addCancel").onclick = () => dlg.close();
form.onsubmit = async e => {
  e.preventDefault();
  const d = new FormData(form), f = d.get("file"), u = d.get("url").trim(), title = d.get("title").trim();
  const m = { id: "my-" + Date.now().toString(36), title, description: d.get("description").trim(), local: true };
  if (!title) return void (msg.textContent = "タイトルを入れてください。");
  const hasFile = f && f.size > 0;
  if (!hasFile) {
    if (!/^https:\/\//.test(u)) return void (msg.textContent = "動画ファイルを選ぶか、https:// で始まるURLを入れてください。");
    const y = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
    if (y) m.youtube = y[1]; else m.video = u;
  }
  const btn = $(".main", form); btn.disabled = true;
  try {
    if (hasFile) { await putFile(m.id, f); stored.add(m.id); }
    added = [m, ...added];
    if (!save("added", added)) { added = added.slice(1); await delFile(m.id); throw 0; }
    dlg.close(); location.hash = "#/play/" + m.id;
  } catch { msg.textContent = "保存できませんでした。端末の空き容量を確かめてください。"; }
  btn.disabled = false;
};
addEventListener("hashchange", () => { route(); scrollTo(0, 0); $("#view").focus({ preventScroll: true }); });
db("readonly", s => s.getAllKeys()).then(k => { stored = new Set(k); }).catch(() => {}).then(route);
})();
