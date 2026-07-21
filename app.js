/* ============================================================
   Knitting Engineering Calculator — Hash Router + Render
   Routes:
     #/                  → Home (8 การ์ดเล่ม)
     #/vol/1             → Volume intro + รายการสูตร
     #/vol/1/y1.1        → หน้าสูตร (Theory + Calc + Example + UseCase)
     #/glossary          → Glossary A-Z พร้อมค้นหา
     #/about             → เกี่ยวกับ
   ============================================================ */
const VOLUMES = [VOL1, VOL2, VOL3, VOL4, VOL5, VOL6, VOL7, VOL8];
let lang = localStorage.getItem("kc-lang") || "th";

/* ---------- Helpers ---------- */
const L = (obj) => (obj ? (obj[lang] ?? "") : "");
const fmt = (n) => {
  if (typeof n === "string") return n;
  if (!isFinite(n)) return "—";
  return Math.abs(n) >= 10000 || (Math.abs(n) > 0 && Math.abs(n) < 0.01)
    ? n.toExponential(3)
    : parseFloat(n.toFixed(4)).toString();
};
const fmtEq = (eq) =>
  eq
    .replace(/\b(Ne|Tex|Den|Nm|Dtex|GSM|TPI|TPM|RPM|PPI|EPI|MLR|CPC|WPC|CV|SD|CM|EOQ|EPQ|FOB|COGS|COGM|BEP|ROI|OEE|MTBF|MTTR|MDT|WIP|WPU|SPU|CSP|DPMO|Cp|Cpk|CMC|IR|MI|OF|DR|SL|DT|MC|PV|UV|PB|TP|αₘ)\b/g, '<span class="var">$&</span>')
    .replace(/[÷×−+√πΣΔ]/g, '<span class="op">$&</span>')
    .replace(/\^/g, '<span class="op">^</span>');

const esc = (s) => (s ?? "").toString().replace(/[&<>"]/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;" }[c]));

function setLang(l) {
  lang = l;
  localStorage.setItem("kc-lang", l);
  router();
}

/* ---------- Find helpers ---------- */
const findVol = (n) => VOLUMES.find((v) => String(v.n) === String(n));
const findFormula = (vol, id) => vol.formulas.find((f) => f.id === id);

/* ---------- Layout: shell ---------- */
function shell(inner) {
  const langBtn = (l, label) =>
    `<button class="lang-btn${lang===l?" active":""}" onclick="setLang('${l}')">${label}</button>`;
  document.body.innerHTML = `
    <header class="topbar">
      <a href="#/" class="brand">🧶 <span>Knitting Engineering Calc</span></a>
      <nav class="topnav">
        <a href="#/">หน้าแรก</a>
        <a href="#/glossary">Glossary</a>
        <a href="#/about">เกี่ยวกับ</a>
      </nav>
      <div class="lang">${langBtn('th','TH')} ${langBtn('en','EN')}</div>
    </header>
    <main id="app">${inner}</main>
    <footer class="foot">© ${new Date().getFullYear()} Knitting Engineering Calculator · 290 formulas · 8 volumes</footer>`;
  window.scrollTo(0, 0);
}

/* ---------- Home ---------- */
function viewHome() {
  const total = VOLUMES.reduce((s, v) => s + v.formulas.length, 0);
  const cards = VOLUMES.map((v) => `
    <a class="vol-card" href="#/vol/${v.n}">
      <div class="vol-num">${v.n}</div>
      <div class="vol-body">
        <h3>${L(v.title)}</h3>
        <p class="vol-en">${v.title.en}</p>
        <p class="vol-desc">${L(v.desc)}</p>
        <span class="vol-count">${v.formulas.length} formulas →</span>
      </div>
    </a>`).join("");
  shell(`
    <section class="hero">
      <h1>คู่มือสูตรวิศวกรรมสิ่งทอ</h1>
      <p class="hero-sub">Knitting Engineering Formula Handbook · ${total} formulas in ${VOLUMES.length} volumes</p>
      <div class="search-big">
        <input id="globalSearch" placeholder="🔍 ค้นหาสูตร / search formula..." autocomplete="off">
      </div>
      <div id="searchResults"></div>
    </section>
    <section class="vol-grid">${cards}</section>
  `);
  document.getElementById("globalSearch").addEventListener("input", globalSearch);
}

function globalSearch(e) {
  const q = (e.target.value || "").toLowerCase().trim();
  const box = document.getElementById("searchResults");
  if (!q) { box.innerHTML = ""; return; }
  const hits = [];
  VOLUMES.forEach((v) => {
    v.formulas.forEach((f) => {
      const text = (L(f.name) + " " + f.name.en + " " + L(f.desc) + " " + f.id).toLowerCase();
      if (text.includes(q)) hits.push({ v, f });
    });
  });
  box.innerHTML = hits.length === 0
    ? `<p class="empty">ไม่พบสูตรที่ตรงกับ "${esc(q)}"</p>`
    : `<h3>พบ ${hits.length} สูตร</h3>` + hits.map(({v,f}) =>
      `<a class="search-item" href="#/vol/${v.n}/${f.id}"><b>${f.id}</b> · ${L(f.name)} <span class="muted">(${L(v.title)})</span></a>`
    ).join("");
}

/* ---------- Volume page ---------- */
function viewVol(n) {
  const v = findVol(n);
  if (!v) return viewNotFound();
  const list = v.formulas.map((f) => `
    <a class="formula-row" href="#/vol/${v.n}/${f.id}">
      <span class="f-id">${f.id}</span>
      <span class="f-name">${L(f.name)}</span>
      <span class="f-en">${f.name.en}</span>
    </a>`).join("");
  shell(`
    <a class="back" href="#/">← หน้าแรก</a>
    <div class="vol-head">
      <div class="vol-badge">Vol ${v.n}</div>
      <h1>${L(v.title)}</h1>
      <p class="vol-en">${v.title.en}</p>
      <p class="vol-desc">${L(v.desc)}</p>
      ${v.intro ? `<div class="intro">${L(v.intro)}</div>` : ""}
    </div>
    <h2 class="sec-title">สูตรทั้งหมด (${v.formulas.length})</h2>
    <div class="formula-list">${list}</div>
  `);
}

/* ---------- Formula page ---------- */
function viewFormula(n, fid) {
  const v = findVol(n);
  const f = v && findFormula(v, fid);
  if (!f) return viewNotFound();

  const inputsHTML = f.inputs.map((inp) => `
    <div class="field">
      <label>${L(inp.label)} <span class="muted">${inp.label.en}</span></label>
      <input type="number" step="any" data-key="${inp.key}" value="${inp.default ?? 0}" />
      ${inp.unit ? `<div class="hint">unit: ${esc(inp.unit)}</div>` : ""}
    </div>`).join("");

  const theoryBlock = f.theory ? `
    <section class="block theory">
      <h2>📖 ทฤษฎี / Theory</h2>
      <p>${L(f.theory)}</p>
    </section>` : "";

  const exampleBlock = f.example ? (() => {
    const given = Object.entries(f.example.given || {})
      .map(([k,val]) => `<li><code>${esc(k)}</code> = ${esc(val)}</li>`).join("");
    const steps = (f.example.steps || []).map((s) => `<li>${esc(s)}</li>`).join("");
    return `
      <section class="block example">
        <h2>✏️ ตัวอย่างคำนวณ / Worked Example</h2>
        <p class="ex-given"><b>Given:</b></p>
        <ul>${given}</ul>
        <p class="ex-steps"><b>Steps:</b></p>
        <ol>${steps}</ol>
        <div class="ex-answer"><b>Answer:</b> ${esc(f.example.answer)}</div>
      </section>`;
  })() : "";

  const useCaseBlock = f.useCase ? `
    <section class="block usecase">
      <h2>💡 เคสการใช้งาน / Use Case</h2>
      <p>${L(f.useCase)}</p>
    </section>` : "";

  const notesBlock = f.notes && (L(f.notes) || f.notes.en) ? `
    <div class="note-inline"><b>Note:</b> ${L(f.notes)} ${f.notes.en && lang==="en" ? f.notes.en : ""}</div>` : "";

  shell(`
    <a class="back" href="#/vol/${v.n}">← ${L(v.title)}</a>
    <div class="formula-head">
      <span class="f-id-big">${f.id}</span>
      <h1>${L(f.name)}</h1>
      <p class="formula-en">${f.name.en}</p>
      ${f.desc && (L(f.desc)||f.desc.en) ? `<p class="formula-desc">${L(f.desc)}</p>` : ""}
    </div>

    ${theoryBlock}

    <section class="block calc">
      <h2>🧮 เครื่องคำนวณ / Calculator</h2>
      <div class="formula-eq">${fmtEq(f.eq)}</div>
      <div class="inputs">${inputsHTML}</div>
      <button class="calc-btn">คำนวณ / Calculate</button>
      <div class="result" id="result">
        <span class="result-label">${L(f.out.label)}</span>
        <span class="result-value" id="result-value">—</span>
        <span class="result-unit">${esc(f.out.unit)}</span>
      </div>
      ${notesBlock}
    </section>

    ${exampleBlock}
    ${useCaseBlock}

    <nav class="formula-nav">
      <a class="back-btn" id="prevBtn">← สูตรก่อนหน้า</a>
      <a class="next-btn" id="nextBtn">สูตรถัดไป →</a>
    </nav>
  `);

  // Wire calculator
  const compute = () => {
    const inputs = {};
    document.querySelectorAll("input[data-key]").forEach((el) => {
      inputs[el.dataset.key] = parseFloat(el.value) || 0;
    });
    try {
      const res = f.calc(inputs);
      const valEl = document.getElementById("result-value");
      valEl.textContent = fmt(res);
      document.getElementById("result").classList.toggle("warn", typeof res === "number" && res < 0);
    } catch (e) {
      document.getElementById("result-value").textContent = "error";
    }
  };
  document.querySelectorAll("input[data-key]").forEach((el) => el.addEventListener("input", compute));
  document.querySelector(".calc-btn").addEventListener("click", compute);
  compute();

  // Prev/Next
  const idx = v.formulas.findIndex((x) => x.id === f.id);
  const prev = v.formulas[idx - 1];
  const next = v.formulas[idx + 1];
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (prev) { prevBtn.href = `#/vol/${v.n}/${prev.id}`; prevBtn.textContent = `← ${prev.id} ${L(prev.name)}`; }
  else prevBtn.style.visibility = "hidden";
  if (next) { nextBtn.href = `#/vol/${v.n}/${next.id}`; nextBtn.textContent = `${next.id} ${L(next.name)} →`; }
  else nextBtn.style.visibility = "hidden";
}

/* ---------- Glossary ---------- */
function viewGlossary() {
  const cats = [...new Set(GLOSSARY.map((g) => g.cat))].sort();
  const catLabels = {
    yarn:"เส้นด้าย", knitting:"ถัก", weaving:"ทอ", dyeing:"ย้อม/ฟินิช",
    qc:"QC", planning:"แผนการผลิต", maint:"บำรุงรักษา", costing:"ต้นทุน", general:"ทั่วไป"
  };
  shell(`
    <a class="back" href="#/">← หน้าแรก</a>
    <h1>📖 Glossary คำศัพท์</h1>
    <p class="muted">${GLOSSARY.length} terms · bilingual TH-EN</p>
    <div class="gloss-controls">
      <input id="glossSearch" placeholder="🔍 ค้นหาคำ..." autocomplete="off">
      <select id="glossCat">
        <option value="">— ทุกหมวด —</option>
        ${cats.map((c) => `<option value="${c}">${catLabels[c]||c} / ${c}</option>`).join("")}
      </select>
    </div>
    <div id="glossList" class="gloss-list"></div>
  `);
  const render = () => {
    const q = (document.getElementById("glossSearch").value || "").toLowerCase().trim();
    const cat = document.getElementById("glossCat").value;
    const filtered = GLOSSARY
      .filter((g) => !cat || g.cat === cat)
      .filter((g) => !q || (g.term+" "+g.abbr+" "+g.th+" "+g.en).toLowerCase().includes(q))
      .sort((a,b) => a.term.localeCompare(b.term));
    document.getElementById("glossList").innerHTML = filtered.length === 0
      ? `<p class="empty">ไม่พบคำที่ตรง</p>`
      : filtered.map((g) => `
        <div class="gloss-item cat-${g.cat}">
          <div class="g-term">${esc(g.term)} ${g.abbr ? `<span class="g-abbr">${esc(g.abbr)}</span>` : ""}</div>
          <div class="g-th">${esc(g.th)}</div>
          <div class="g-en">${esc(g.en)}</div>
          <div class="g-cat">${catLabels[g.cat] || g.cat}</div>
        </div>`).join("");
  };
  document.getElementById("glossSearch").addEventListener("input", render);
  document.getElementById("glossCat").addEventListener("change", render);
  render();
}

/* ---------- About ---------- */
function viewAbout() {
  const total = VOLUMES.reduce((s, v) => s + v.formulas.length, 0);
  shell(`
    <a class="back" href="#/">← หน้าแรก</a>
    <h1>เกี่ยวกับ / About</h1>
    <div class="about">
      <p><b>Knitting Engineering Calculator</b> — คู่มือสูตรวิศวกรรมสิ่งทอสำหรับโรงงานถัก-ทอ-ย้อม ครอบคลุม ${total} สูตรใน ${VOLUMES.length} เล่ม</p>
      <h3>เนื้อหาแต่ละสูตรประกอบด้วย</h3>
      <ul>
        <li>📖 <b>Theory</b> — ทฤษฎี ที่มาของสูตร</li>
        <li>🧮 <b>Calculator</b> — ใส่ค่า คำนวณสดทันที</li>
        <li>✏️ <b>Worked Example</b> — ตัวอย่างคำนวณทีละขั้น</li>
        <li>💡 <b>Use Case</b> — เคสการใช้งานจริงในโรงงาน</li>
      </ul>
      <h3>8 เล่ม</h3>
      <ol>${VOLUMES.map((v) => `<li>${L(v.title)} — ${v.formulas.length} สูตร</li>`).join("")}</ol>
      <h3>เทคโนโลยี</h3>
      <p>HTML/CSS/JS ล้วน ไม่ต้อง server, รองรับมือถือ, พิมพ์เป็นคู่มือได้</p>
      <p class="muted">Note: เล่มที่ 1 (Yarn Engineering) มีเนื้อหาครบ 4 ส่วนแล้ว เล่ม 2–8 จะเติมทีละเล่ม</p>
    </div>
  `);
}

/* ---------- 404 ---------- */
function viewNotFound() {
  shell(`
    <div class="notfound">
      <h1>404</h1>
      <p>ไม่พบหน้าที่คุณค้นหา</p>
      <a class="calc-btn" href="#/">กลับหน้าแรก</a>
    </div>
  `);
}

/* ---------- Router ---------- */
function router() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean); // ["vol","1","y1.1"]
  if (parts.length === 0) return viewHome();
  if (parts[0] === "vol") {
    if (parts.length === 1) return viewHome();
    if (parts.length === 2) return viewVol(parts[1]);
    return viewFormula(parts[1], parts[2]);
  }
  if (parts[0] === "glossary") return viewGlossary();
  if (parts[0] === "about") return viewAbout();
  return viewNotFound();
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);
