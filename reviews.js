// 우리끼리 별점·메모 (Firebase Firestore)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, where, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FIREBASE_CONFIG } from "./firebase-config.js?v=1";

const db = getFirestore(initializeApp(FIREBASE_CONFIG));
const col = collection(db, "reviews");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const stars = n => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
const store = { get: k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

async function fetchFor(ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 30) {
    const snap = await getDocs(query(col, where("placeId", "in", ids.slice(i, i + 30))));
    snap.forEach(d => out.push(d.data()));
  }
  return out;
}

async function loadAvg(ids) {
  try {
    const all = await fetchFor(ids);
    ids.forEach(id => {
      const rs = all.filter(r => r.placeId === id);
      const el = document.querySelector(`.avg[data-id="${id}"]`);
      if (el) el.textContent = rs.length ? `★${(rs.reduce((a, r) => a + r.rating, 0) / rs.length).toFixed(1)} (${rs.length})` : "";
    });
  } catch (e) { console.warn("별점 불러오기 실패", e); }
}

async function open(p, box) {
  box.innerHTML = "<small>우리끼리 별점·메모 불러오는 중…</small>";
  let rs = [];
  try { rs = (await fetchFor([p.id])).sort((a, b) => (b.ts?.seconds || 0) - (a.ts?.seconds || 0)); }
  catch (e) { box.innerHTML = "<small>별점을 불러오지 못했어요.</small>"; return; }

  let pick = 0;
  box.innerHTML = `
    <b>우리끼리 별점·메모</b>
    <div class="list">${rs.length ? rs.map(r => `
      <div class="r"><span class="avg">${stars(r.rating)}</span> ${esc(r.memo || "")}
      <br><small>${esc(r.nick || "익명")} · ${r.ts ? new Date(r.ts.seconds * 1000).toLocaleDateString("ko-KR") : ""}</small></div>`).join("")
      : "<small>아직 기록이 없어요. 첫 별점을 남겨 주세요!</small>"}</div>
    <form>
      <div class="pick">${[1,2,3,4,5].map(n => `<span data-n="${n}">★</span>`).join("")}</div>
      <textarea maxlength="200" rows="2" placeholder="한줄 메모 (예: 김치찌개 맛있음, 12시엔 줄 김)"></textarea>
      <input maxlength="20" placeholder="닉네임" value="${esc(store.get("nick"))}">
      <button type="submit">남기기</button>
    </form>`;
  const spans = box.querySelectorAll(".pick span");
  spans.forEach(s => s.onclick = () => { pick = +s.dataset.n; spans.forEach(x => x.classList.toggle("on", +x.dataset.n <= pick)); });
  box.querySelector("form").onsubmit = async e => {
    e.preventDefault();
    if (!pick) return alert("별점을 눌러 주세요");
    const memo = box.querySelector("textarea").value.trim();
    const nick = box.querySelector("input").value.trim() || "익명";
    store.set("nick", nick);
    const btn = box.querySelector("button"); btn.disabled = true; btn.textContent = "저장 중…";
    try {
      await addDoc(col, { placeId: p.id, placeName: p.place_name, rating: pick, memo, nick, ts: serverTimestamp() });
      await open(p, box); loadAvg([p.id]);
    } catch (err) { alert("저장하지 못했어요"); btn.disabled = false; btn.textContent = "남기기"; }
  };
}

window.Reviews = { open, loadAvg };
