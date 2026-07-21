# 🧶 Knitting Engineering Calculator

คู่มือสูตรวิศวกรรมสิ่งทอสำหรับโรงงานถัก-ทอ-ย้อม — 290 สูตร ใน 8 เล่ม

Textile engineering formula handbook for knitting/weaving/dyeing mills — 290 formulas across 8 volumes, each with **theory + live calculator + worked example + use case**, bilingual TH-EN.

## ✨ ฟีเจอร์

- 🔢 **290 สูตร** ครอบคลุมทุกแผนกในโรงงานสิ่งทอ
- 🧮 **เครื่องคำนวณสด** — ใส่ค่า ผลลัพธ์อัปเดตทันที
- 📖 **ทฤษฎี** — ที่มา/หลักการ ต่อสูตร
- ✏️ **Worked Example** — ตัวอย่างคำนวณทีละขั้น
- 💡 **Use Case** — เคสการใช้งานจริงในโรงงาน
- 🌐 **สองภาษา** TH-EN สลับได้
- 📚 **Glossary** 140+ คำศัพท์พร้อมค้นหา
- 🔗 **URL แชร์ได้** — แต่ละสูตรมี URL เฉพาะ
- 📱 **Responsive** — ใช้ได้บนมือถือ/แท็บเล็ต
- 🖨️ **Print-friendly** — พิมพ์เป็นคู่มือ PDF ได้

## 📚 เนื้อหา 8 เล่ม

| เล่ม | หัวข้อ | จำนวนสูตร |
|------|--------|----------|
| 1 | Yarn Engineering (เส้นด้าย) | 40 |
| 2 | Circular Knitting (เครื่องถักวงกลม) | 60 |
| 3 | Weaving (เครื่องทอผ้า) | 30 |
| 4 | Dyeing & Finishing (ย้อม + ฟินิช) | 40 |
| 5 | QC Laboratory (ห้องทดสอบ) | 30 |
| 6 | Production Planning (วางแผนผลิต) | 30 |
| 7 | Maintenance & CMMS (บำรุงรักษา) | 30 |
| 8 | Costing (ต้นทุน) | 30 |

> **สถานะ:** เล่ม 1 (Yarn Engineering) มีเนื้อหาครบทั้ง 4 ส่วน (theory/calc/example/useCase) แล้ว เล่ม 2–8 ใช้งานคำนวณได้ปกติ และจะเติมเนื้อหาทีละเล่ม

## 🚀 วิธีใช้งาน

### ใช้ส่วนตัว
ดับเบิ้ลคลิก `index.html` เปิดในเบราว์เซอร์ได้เลย (offline ได้)

### เผยแพร่ออนไลน์
อ่านวิธี deploy ฟรีบน GitHub Pages ได้ใน [`DEPLOY.md`](DEPLOY.md)

## 🛠️ เทคโนโลยี

HTML + CSS + JavaScript ล้วน — ไม่ต้องติดตั้ง framework, ไม่ต้อง server, ไม่ต้อง login

```
.
├── index.html              หน้าหลัก
├── styles.css              สไตล์
├── app.js                  hash router + render
└── data/
    ├── v1-yarn.js          40 สูตร + theory/example/useCase
    ├── v2-knitting.js      60 สูตร
    ├── v3-weaving.js       30 สูตร
    ├── v4-dyeing.js        40 สูตร
    ├── v5-qc.js            30 สูตร
    ├── v6-planning.js      30 สูตร
    ├── v7-maintenance.js   30 สูตร
    ├── v8-costing.js       30 สูตร
    └── glossary.js         140+ คำศัพท์
```

## 📝 Schema ของแต่ละสูตร

```js
{
  id: "y1.1",                              // รหัส
  name: {th:"...", en:"..."},              // ชื่อ 2 ภาษา
  desc: {th:"...", en:"..."},              // คำอธิบาย
  eq: "Ne = L ÷ (840 × W)",                // สมการ
  inputs: [{key, label, unit, default}],   // ตัวแปร
  out: {key, unit, label},                 // ผลลัพธ์
  calc: (i) => i.L/(840*i.W),              // ฟังก์ชันคำนวณ
  notes: {th:"...", en:"..."},             // หมายเหตุ
  theory: {th:"...", en:"..."},            // ทฤษฎี (เล่ม 1+)
  example: {given:{}, steps:[], answer},   // ตัวอย่างคำนวณ (เล่ม 1+)
  useCase: {th:"...", en:"..."}            // เคสใช้งาน (เล่ม 1+)
}
```

## 📄 License

MIT — ใช้งานได้อิสระ ดัดแปลงได้
