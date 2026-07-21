/* ============================================================
   Knitting Engineering Calculator — Router + Premium UI
   Routes: #/ · #/vol/:n · #/vol/:n/:id · #/glossary · #/about
   ============================================================ */
const VOLUMES = [VOL1, VOL2, VOL3, VOL4, VOL5, VOL6, VOL7, VOL8];
let lang = localStorage.getItem("kc-lang") || "th";

/* ---------- Helpers ---------- */
const L = (o) => (o ? (o[lang] ?? "") : "");
const fmt = (n) => {
  if (typeof n === "string") return n;
  if (!isFinite(n)) return "—";
  return Math.abs(n) >= 10000 || (Math.abs(n) > 0 && Math.abs(n) < 0.01)
    ? n.toExponential(3) : parseFloat(n.toFixed(4)).toString();
};
const fmtEq = (eq) => eq
  .replace(/\b(Ne|Tex|Den|Nm|Dtex|GSM|TPI|TPM|RPM|PPI|EPI|MLR|CPC|WPC|CV|SD|CM|EOQ|EPQ|FOB|COGS|COGM|BEP|ROI|OEE|MTBF|MTTR|MDT|WIP|WPU|SPU|CSP|DPMO|Cp|Cpk|CMC|IR|MI|OF|DR|SL|DT|MC|PV|UV|PB|TP|αₘ)\b/g, '<span class="var">$&</span>')
  .replace(/[÷×−+√πΣΔ]/g, '<span class="op">$&</span>')
  .replace(/\^/g, '<span class="op">^</span>');
const esc = (s) => (s ?? "").toString().replace(/[&<>"]/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;" }[c]));

const ICONS = {
  theory:"📖", calc:"🧮", example:"✏️", usecase:"💡",
  search:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  sun:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  arrow:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  back:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`
};

function setLang(l){ lang = l; localStorage.setItem("kc-lang", l); router(); }
function setTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("kc-theme", t);
  router();
}
function toggleTheme(){
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(cur === "dark" ? "light" : "dark");
}

/* ---------- Finders ---------- */
const findVol = (n) => VOLUMES.find((v) => String(v.n) === String(n));
const findFormula = (vol, id) => vol.formulas.find((f) => f.id === id);

/* ---------- Shell ---------- */
function shell(inner) {
  const curTheme = document.documentElement.getAttribute("data-theme") || "dark";
  const langBtn = (l, label) =>
    `<button class="lang-btn${lang===l?" active":""}" onclick="setLang('${l}')">${label}</button>`;
  document.body.innerHTML = `
    <header class="topbar">
      <a href="#/" class="brand"><span class="logo">🧶</span><span>Knitting Calc</span></a>
      <nav class="topnav">
        <a href="#/">หน้าแรก</a>
        <a href="#/learn">เรียนรู้</a>
        <a href="#/glossary">Glossary</a>
        <a href="#/about">เกี่ยวกับ</a>
      </nav>
      <div class="topbar-right">
        <div class="lang">${langBtn('th','TH')}${langBtn('en','EN')}</div>
        <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">${curTheme==='dark'?ICONS.sun:ICONS.moon}</button>
        <a class="btn-cta" href="https://github.com/kitsada1984/knitting-calc" target="_blank" rel="noopener">GitHub ${ICONS.arrow}</a>
      </div>
    </header>
    <main id="app">${inner}</main>
    <footer class="foot">
      <div>© ${new Date().getFullYear()} Knitting Engineering Calculator · 290 formulas · 8 volumes · <a href="#/about">About</a></div>
    </footer>`;
  window.scrollTo(0, 0);
}

/* ---------- Home ---------- */
function viewHome() {
  const total = VOLUMES.reduce((s, v) => s + v.formulas.length, 0);
  const totalTheory = VOLUMES.reduce((s, v) => s + v.formulas.filter(f=>f.theory).length, 0);
  const cards = VOLUMES.map((v) => `
    <a class="vol-card" data-vol="${v.n}" href="#/vol/${v.n}">
      <div class="vol-head">
        <div class="vol-num">${v.n}</div>
        <div class="vol-count-pill">${v.formulas.length} formulas</div>
      </div>
      <h3>${L(v.title)}</h3>
      <p class="vol-en">${v.title.en}</p>
      <p class="vol-desc">${L(v.desc)}</p>
      <span class="vol-link">ดูสูตรทั้งหมด ${ICONS.arrow}</span>
    </a>`).join("");

  shell(`
    <section class="hero">
      <div class="badge-hero"><span class="dot"></span> ${total} formulas · ${VOLUMES.length} volumes · TH/EN</div>
      <h1>คู่มือสูตร<br><span class="grad">วิศวกรรมสิ่งทอ</span></h1>
      <p class="hero-sub">Textile engineering handbook for knitting, weaving & dyeing mills — live calculator with theory, worked examples, and real-world use cases.</p>
      <div class="search-big">
        <span class="icon">${ICONS.search}</span>
        <input id="globalSearch" placeholder="ค้นหาสูตร เช่น GSM, TPI, yarn count..." autocomplete="off">
        <span class="search-shortcut">/</span>
      </div>
      <div id="searchResults"></div>
    </section>

    <div class="stats-strip">
      <div class="stat"><div class="stat-num">${total}</div><div class="stat-label">Formulas</div></div>
      <div class="stat"><div class="stat-num">${VOLUMES.length}</div><div class="stat-label">Volumes</div></div>
      <a class="stat stat-link" href="#/learn"><div class="stat-num">${(ARTICLES||[]).length}</div><div class="stat-label">Articles</div></a>
      <div class="stat"><div class="stat-num">${GLOSSARY.length}</div><div class="stat-label">Glossary Terms</div></div>
    </div>

    <div class="section-head">
      <h2>📚 เรียนรู้ / Learn</h2>
      <a href="#/learn" style="color:var(--text-3);font-size:14px">ดูทั้งหมด →</a>
    </div>
    <section class="learn-preview">
      ${(ARTICLES||[]).slice(0,3).map((a) => {
        const c = ARTICLE_CATS[a.category] || {th:"",color:"var(--primary-500)"};
        return `<a class="article-card cat-${a.category}" href="#/article/${a.id}" style="--cat-color:${c.color}">
          <div class="art-cover"></div>
          <div class="art-body">
            <span class="art-cat">${L(c)}</span>
            <h3>${L(a.title)}</h3>
            <p class="art-en">${a.title.en}</p>
            <p class="art-excerpt">${L(a.excerpt)}</p>
            <div class="art-meta"><span>⏱ ${a.readTime} min</span></div>
          </div>
        </a>`;
      }).join("")}
    </section>

    <div class="section-head">
      <h2>8 เล่ม / Volumes</h2>
      <p>เลือกเล่มเพื่อดูสูตรทั้งหมด</p>
    </div>
    <section class="vol-grid">${cards}</section>
  `);

  const s = document.getElementById("globalSearch");
  s.addEventListener("input", globalSearch);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== s) { e.preventDefault(); s.focus(); }
  });
}

function globalSearch(e) {
  const q = (e.target.value || "").toLowerCase().trim();
  const box = document.getElementById("searchResults");
  if (!q) { box.innerHTML = ""; return; }
  const hits = [];
  VOLUMES.forEach((v) => v.formulas.forEach((f) => {
    const text = (L(f.name) + " " + f.name.en + " " + L(f.desc) + " " + f.id).toLowerCase();
    if (text.includes(q)) hits.push({ v, f });
  }));
  box.innerHTML = hits.length === 0
    ? `<p class="empty">ไม่พบสูตรที่ตรงกับ "${esc(q)}"</p>`
    : `<h3>${hits.length} results</h3>` + hits.map(({v,f}) =>
      `<a class="search-item" href="#/vol/${v.n}/${f.id}"><span class="f-id">${f.id}</span><span>${L(f.name)}</span><span class="muted">${L(v.title)}</span></a>`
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
    <a class="back" href="#/">${ICONS.back} หน้าแรก</a>
    <div class="vol-head-page">
      <span class="vol-badge">Volume ${v.n}</span>
      <h1>${L(v.title)}</h1>
      <p class="vol-en">${v.title.en}</p>
      <p class="vol-desc">${L(v.desc)}</p>
      ${v.intro ? `<div class="intro">${L(v.intro)}</div>` : ""}
    </div>
    <h2 class="sec-title">ทั้งหมด ${v.formulas.length} สูตร</h2>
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
      <h2><span class="ico">${ICONS.theory}</span> ทฤษฎี / Theory</h2>
      <p>${L(f.theory)}</p>
    </section>` : "";

  const exampleBlock = f.example ? (() => {
    const given = Object.entries(f.example.given || {})
      .map(([k,val]) => `<li><code>${esc(k)}</code> = ${esc(val)}</li>`).join("");
    const steps = (f.example.steps || []).map((s) => `<li>${esc(s)}</li>`).join("");
    return `
      <section class="block example">
        <h2><span class="ico">${ICONS.example}</span> ตัวอย่างคำนวณ / Worked Example</h2>
        <p class="ex-given">Given</p>
        <ul>${given}</ul>
        <p class="ex-steps">Steps</p>
        <ol>${steps}</ol>
        <div class="ex-answer"><b>Answer:</b> ${esc(f.example.answer)}</div>
      </section>`;
  })() : "";

  const useCaseBlock = f.useCase ? `
    <section class="block usecase">
      <h2><span class="ico">${ICONS.usecase}</span> เคสการใช้งาน / Use Case</h2>
      <p>${L(f.useCase)}</p>
    </section>` : "";

  const notesBlock = f.notes && (L(f.notes) || f.notes.en) ? `
    <div class="note-inline"><b>Note:</b> ${L(f.notes)} ${lang==="en" && f.notes.en ? f.notes.en : ""}</div>` : "";

  shell(`
    <a class="back" href="#/vol/${v.n}">${ICONS.back} ${L(v.title)}</a>
    <div class="formula-head">
      <span class="f-id-big">${f.id}</span>
      <h1>${L(f.name)}</h1>
      <p class="formula-en">${f.name.en}</p>
      ${f.desc && (L(f.desc)||f.desc.en) ? `<p class="formula-desc">${L(f.desc)}</p>` : ""}
    </div>

    ${theoryBlock}

    <section class="block calc">
      <h2><span class="ico">${ICONS.calc}</span> เครื่องคำนวณ / Calculator</h2>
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
      <a class="back-btn" id="prevBtn">${ICONS.back}</a>
      <a class="next-btn" id="nextBtn"></a>
    </nav>
  `);

  // Calculator wiring
  const compute = () => {
    const inputs = {};
    document.querySelectorAll("input[data-key]").forEach((el) => { inputs[el.dataset.key] = parseFloat(el.value) || 0; });
    try {
      const res = f.calc(inputs);
      document.getElementById("result-value").textContent = fmt(res);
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
  if (prev) { prevBtn.href = `#/vol/${v.n}/${prev.id}`; prevBtn.innerHTML = `${ICONS.back} <strong>${prev.id}</strong> ${L(prev.name)}`; }
  else prevBtn.style.visibility = "hidden";
  if (next) { nextBtn.href = `#/vol/${v.n}/${next.id}`; nextBtn.innerHTML = `<strong>${next.id}</strong> ${L(next.name)} ${ICONS.arrow}`; }
  else nextBtn.style.visibility = "hidden";
}

/* ---------- Glossary ---------- */
function viewGlossary() {
  const cats = [...new Set(GLOSSARY.map((g) => g.cat))].sort();
  const catLabels = {
    yarn:"เส้นด้าย", knitting:"ถัก", weaving:"ทอ", dyeing:"ย้อม/ฟินิช",
    qc:"QC", planning:"แผนผลิต", maint:"บำรุงรักษา", costing:"ต้นทุน", general:"ทั่วไป"
  };
  shell(`
    <a class="back" href="#/">${ICONS.back} หน้าแรก</a>
    <div class="vol-head-page">
      <span class="vol-badge">Reference</span>
      <h1>Glossary คำศัพท์</h1>
      <p class="vol-en">Textile engineering terms · bilingual</p>
      <p class="vol-desc">${GLOSSARY.length} terms across 9 categories</p>
    </div>
    <div class="gloss-controls">
      <input id="glossSearch" placeholder="${ICONS.search} ค้นหาคำ..." autocomplete="off">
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
          <span class="g-cat">${catLabels[g.cat] || g.cat}</span>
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
    <a class="back" href="#/">${ICONS.back} หน้าแรก</a>
    <div class="about-wrap">
      <div class="vol-head-page" style="text-align:center;border:none;padding-bottom:0">
        <span class="vol-badge">About</span>
        <h1>เกี่ยวกับโปรเจกต์</h1>
      </div>
      <div class="about">
        <h3>Mission</h3>
        <p>คู่มือสูตรวิศวกรรมสิ่งทอครบวงจรสำหรับโรงงานถัก-ทอ-ย้อม ครอบคลุม <b>${total} สูตร</b> ใน <b>${VOLUMES.length} เล่ม</b> ออกแบบให้ใช้งานได้ทันทีบนเบราว์เซอร์ ไม่ต้องติดตั้ง ไม่ต้อง login</p>
        <h3>What's in each formula</h3>
        <ul>
          <li>📖 <b>Theory</b> — ที่มา/หลักการ ของสูตร</li>
          <li>🧮 <b>Calculator</b> — ใส่ค่า คำนวณสดทันที</li>
          <li>✏️ <b>Worked Example</b> — ตัวอย่างคำนวณทีละขั้น</li>
          <li>💡 <b>Use Case</b> — เคสการใช้งานจริงในโรงงาน</li>
        </ul>
        <h3>Volumes</h3>
        <ol>${VOLUMES.map((v) => `<li><b>${L(v.title)}</b> — ${v.formulas.length} formulas</li>`).join("")}</ol>
        <h3>Technology</h3>
        <p>HTML · CSS · JavaScript ล้วน · ไม่มี framework · รองรับ Dark/Light mode · Responsive · WCAG-friendly · Print-friendly · SEO-ready</p>
        <p style="color:var(--text-4);font-size:13px;font-style:italic">Status: Vol 1 (Yarn Engineering) มีเนื้อหาครบทั้ง 4 ส่วน แล้ว — เล่ม 2–8 จะเติมทีละเล่ม</p>
      </div>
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

/* ============================================================
   LEARN / ARTICLES
   ============================================================ */
const ARTICLE_CATS = {
  fibres:   {th:"เส้นใย",        en:"Fibres",        color:"var(--cat-yarn)"},
  process:  {th:"กระบวนการผลิต", en:"Process",       color:"var(--cat-dye)"},
  fabrics:  {th:"ประเภทผ้า",     en:"Fabric Types",  color:"var(--cat-knit)"},
  testing:  {th:"การทดสอบ",      en:"Testing & QC",  color:"var(--cat-qc)"}
};
const findArticle = (id) => (ARTICLES || []).find((a) => a.id === id);
const findFormulaById = (fid) => {
  for (const v of VOLUMES) {
    const f = v.formulas.find((x) => x.id === fid);
    if (f) return { v, f };
  }
  return null;
};

function viewLearn() {
  const total = (ARTICLES || []).length;
  const counts = {};
  (ARTICLES || []).forEach((a) => { counts[a.category] = (counts[a.category] || 0) + 1; });

  shell(`
    <a class="back" href="#/">${ICONS.back} หน้าแรก</a>
    <div class="vol-head-page">
      <span class="vol-badge">Learn</span>
      <h1>เรียนรู้วิศวกรรมสิ่งทอ</h1>
      <p class="vol-en">Textile engineering knowledge base · bilingual</p>
      <p class="vol-desc">${total} articles across ${Object.keys(ARTICLE_CATS).length} topics — fundamentals, processes, fabrics, and testing.</p>
    </div>

    <div class="gloss-controls">
      <input id="learnSearch" placeholder="${ICONS.search.replace(/<svg[^>]*>|<\/svg>/g,'').trim()} ค้นหาบทความ..." autocomplete="off">
      <select id="learnCat">
        <option value="">— ทุกหมวด —</option>
        ${Object.entries(ARTICLE_CATS).map(([k,c]) =>
          `<option value="${k}">${c.th} / ${c.en} (${counts[k]||0})</option>`).join("")}
      </select>
    </div>
    <div id="learnList" class="article-grid"></div>
  `);

  const render = () => {
    const q = (document.getElementById("learnSearch").value || "").toLowerCase().trim();
    const cat = document.getElementById("learnCat").value;
    const filtered = (ARTICLES || [])
      .filter((a) => !cat || a.category === cat)
      .filter((a) => !q || (L(a.title)+" "+a.title.en+" "+L(a.excerpt)+" "+a.tags.join(" ")).toLowerCase().includes(q));
    document.getElementById("learnList").innerHTML = filtered.length === 0
      ? `<p class="empty">ไม่พบบทความที่ตรง</p>`
      : filtered.map((a) => {
        const c = ARTICLE_CATS[a.category] || {th:"",en:"",color:"var(--primary-500)"};
        return `
        <a class="article-card cat-${a.category}" href="#/article/${a.id}" style="--cat-color:${c.color}">
          <div class="art-cover"></div>
          <div class="art-body">
            <span class="art-cat">${L(c)}</span>
            <h3>${L(a.title)}</h3>
            <p class="art-en">${a.title.en}</p>
            <p class="art-excerpt">${L(a.excerpt)}</p>
            <div class="art-meta">
              <span>⏱ ${a.readTime} min</span>
              ${a.related && a.related.length ? `<span class="art-related">🧮 ${a.related.length} calcs</span>` : ""}
            </div>
          </div>
        </a>`;
      }).join("");
  };
  document.getElementById("learnSearch").addEventListener("input", render);
  document.getElementById("learnCat").addEventListener("change", render);
  render();
}

function viewArticle(id) {
  const a = findArticle(id);
  if (!a) return viewNotFound();
  const c = ARTICLE_CATS[a.category] || {th:"",en:"",color:"var(--primary-500)"};

  // Render body as sections (markdown-ish: {h, p, list})
  const renderBody = (sections) => sections.map((s) => {
    let html = `<h2>${esc(s.h)}</h2>`;
    if (s.p) html += `<p>${esc(s.p)}</p>`;
    if (s.list) html += `<ul>${s.list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    return html;
  }).join("");

  // Related calculators cross-link
  const relatedHTML = a.related && a.related.length ? (() => {
    const items = a.related.map((fid) => {
      const r = findFormulaById(fid);
      return r ? `<a class="related-calc" href="#/vol/${r.v.n}/${fid}">
        <span class="f-id">${fid}</span>
        <span>${L(r.f.name)}</span>
      </a>` : "";
    }).filter(Boolean).join("");
    return items ? `
      <section class="block calc">
        <h2><span class="ico">${ICONS.calc}</span> เครื่องคำนวณที่เกี่ยวข้อง / Related Calculators</h2>
        <div class="related-grid">${items}</div>
      </section>` : "";
  })() : "";

  // Prev/Next
  const idx = ARTICLES.findIndex((x) => x.id === id);
  const prev = ARTICLES[idx - 1];
  const next = ARTICLES[idx + 1];

  shell(`
    <a class="back" href="#/learn">${ICONS.back} เรียนรู้</a>
    <article class="article-page" style="--cat-color:${c.color}">
      <div class="article-cover" style="background:linear-gradient(135deg, ${c.color}, var(--primary-500))">
        <span class="art-cover-cat">${L(c)}</span>
      </div>
      <div class="article-prose">
        <h1>${L(a.title)}</h1>
        <p class="article-en">${a.title.en}</p>
        <div class="article-meta-row">
          <span>📅 ${a.date}</span>
          <span>⏱ ${a.readTime} นาที</span>
          <span>📂 ${L(c)}</span>
          ${a.tags && a.tags.length ? `<span class="article-tags">${a.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}</span>` : ""}
        </div>
        <div class="prose">
          ${renderBody(lang === "en" && a.body.en ? a.body.en : a.body.th)}
        </div>
      </div>
    </article>

    ${relatedHTML}

    <nav class="formula-nav">
      ${prev ? `<a class="back-btn" href="#/article/${prev.id}">${ICONS.back} <strong>${L(prev.title)}</strong></a>` : `<span></span>`}
      ${next ? `<a class="next-btn" href="#/article/${next.id}"><strong>${L(next.title)}</strong> ${ICONS.arrow}</a>` : `<span></span>`}
    </nav>
  `);
}

/* ---------- Router ---------- */
function router() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  if (parts.length === 0) return viewHome();
  if (parts[0] === "vol") {
    if (parts.length === 1) return viewHome();
    if (parts.length === 2) return viewVol(parts[1]);
    return viewFormula(parts[1], parts[2]);
  }
  if (parts[0] === "learn") return viewLearn();
  if (parts[0] === "article" && parts[1]) return viewArticle(parts[1]);
  if (parts[0] === "glossary") return viewGlossary();
  if (parts[0] === "about") return viewAbout();
  return viewNotFound();
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);
