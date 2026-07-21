# 🚀 Deploy ขึ้นเว็บฟรี (GitHub Pages)

คู่มือทีละขั้น เอาเว็บ Knitting Calc ขึ้น GitHub Pages **ฟรี 100% URL ถาวร**

---

## ✅ ข้อดีของ GitHub Pages
- ฟรีตลอดชาติ ไม่จำกัดเวลา
- URL ถาวร (เช่น `https://username.github.io/knitting-calc`)
- 100 GB traffic/เดือน
- รองรับ HTTPS อัตโนมัติ
- แชร์ URL ให้คนในโรงงาน/ลูกค้าเข้าได้เลย

---

## 📋 ขั้นตอน

### ขั้นที่ 1: สมัคร GitHub (ถ้ายังไม่มี)
1. เปิด https://github.com/signup
2. กรอก username, email, password → สมัครฟรี
3. ยืนยัน email

### ขั้นที่ 2: สร้าง repository ใหม่
1. คลิก **+** มุมขวาบน → **New repository**
2. ตั้งชื่อ repo: `knitting-calc` (หรือชื่ออะไรก็ได้ แต่ถ้าต้องการ URL สั้น ใช้ชื่อ `<username>.github.io` จะได้ `https://<username>.github.io`)
3. เลือก **Public**
4. คลิก **Create repository**

### ขั้นที่ 3: อัปโหลดไฟล์ (วิธีง่าย — ลากไฟล์)

**วิธี A: ลากผ่านเว็บ (ไม่ต้องลงโปรแกรม)**
1. เปิด repo ที่สร้าง → คลิก **Add file → Upload files**
2. ลากไฟล์ทั้งหมดจากโฟลเดอร์ `Caculater Knitting\` ไปใส่:
   - `index.html`, `styles.css`, `app.js`
   - โฟลเดอร์ `data/` (ทั้งโฟลเดอร์)
   - `README.md`, `DEPLOY.md`
3. พิมพ์ commit message: `initial commit`
4. คลิก **Commit changes**

**วิธี B: ใช้ GitHub Desktop (แนะนำถ้าจะอัปเดตบ่อย)**
1. ดาวน์โหลด https://desktop.github.com
2. Sign in ด้วย GitHub account
3. File → New repository → Add local repository → เลือกโฟลเดอร์
4. Publish repository → Publish

**วิธี C: ใช้ git ใน command line**
```bash
cd "C:\Users\kitsa\Documents\Caculater Knitting"
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/<USERNAME>/knitting-calc.git
git push -u origin main
```
> แทน `<USERNAME>` ด้วย GitHub username ของคุณ

### ขั้นที่ 4: เปิด GitHub Pages
1. ใน repo → คลิกแท็บ **Settings**
2. เมนูซ้าย → **Pages** (ในหมวด Code and automation)
3. ที่ **Source** เลือก:
   - Branch: `main`
   - Folder: `/ (root)`
4. คลิก **Save**

### ขั้นที่ 5: รอ 2–3 นาที แล้วเข้าเว็บ
- ระบบจะ build ให้ใน 1–3 นาที
- ตรวจสอบได้ที่ Settings → Pages (จะมีข้อความ "Your site is live")
- URL: **`https://<USERNAME>.github.io/knitting-calc/`**

> ถ้าตั้งชื่อ repo เป็น `<USERNAME>.github.io` URL จะเป็น `https://<USERNAME>.github.io/` (สั้นกว่า)

---

## 🔄 อัปเดตเว็บหลังแก้ไข

เมื่อแก้ไขไฟล์แล้วต้องการอัปเดตบนเว็บ:

**วิธี GitHub Desktop:** Commit → Push origin
**วิธี git:**
```bash
git add .
git commit -m "update formulas"
git push
```
GitHub Pages จะอัปเดตอัตโนมัติภายใน 1–2 นาที

---

## 🌐 ใช้โดเมนเฉพาะ (ถ้าต้องการ)

ถ้ามีโดเมนเช่น `calc.myfactory.com`:
1. ซื้อโดเมน (Namecheap, GoDaddy ~฿300/ปี)
2. สร้างไฟล์ `CNAME` ใน repo ใส่ชื่อโดเมน
3. ตั้ง DNS record CNAME ชี้ไป `<USERNAME>.github.io`
4. รอ 24 ชม. → ใช้โดเมนเฉพาะได้

---

## ❓ ปัญหาที่พบบ่อย

**Q: เข้าเว็บแล้วเป็น 404**
A: รอ 5 นาที หรือเช็คว่าชื่อไฟล์เป็น `index.html` และอยู่ที่ root ของ repo

**Q: คำนวณไม่ได้ จอว่าง**
A: ตรวจว่าไฟล์ `data/*.js` ทั้งหมดอัปโหลดขึ้นไปหมด ต้องมีโฟลเดอร์ `data/`

**Q: ภาษาไทยเพี้ยน**
A: ตรวจว่าไฟล์บันทึกเป็น UTF-8 (เปิดใน VS Code → ตรวจมุมขวาล่าง)

**Q: เพิ่มสูตรใหม่เองได้ไหม**
A: ได้ — แก้ในไฟล์ `data/v*-*.js` ตาม schema ใน README.md

---

## 🆘 ช่วยเหลือเพิ่มเติม

- เอกสาร GitHub Pages ทางการ: https://docs.github.com/en/pages
- หรือถามใน GitHub Community: https://github.com/orgs/community/discussions
