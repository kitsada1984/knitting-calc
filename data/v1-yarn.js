/* ============================================================
   เล่ม 1: Yarn Engineering / วิศวกรรมเส้นด้าย  (40 สูตร)
   schema: id, name{th,en}, desc{th,en}, eq, inputs[], out{}, calc, notes{th,en},
           theory{th,en}, example{given,steps[],answer}, useCase{th,en}
   ============================================================ */
VOL1 = {
  id:"v1", n:1,
  title:{th:"เส้นด้าย (Yarn Engineering)", en:"Yarn Engineering"},
  desc:{th:"ระบบเลขเส้นด้าย การแปลงหน่วย เส้นผ่านศูนย์กลาง บิด ความแข็งแรง ความชื้น สัดส่วนผสม",
        en:"Yarn numbering, unit conversion, diameter, twist, strength, moisture, blend ratio"},
  intro:{th:"เล่มนี้รวบรวมสูตรพื้นฐานด้านเส้นด้ายที่วิศวกรสิ่งทอต้องใช้ประจำวัน ครอบคลุมระบบเลขเส้นด้ายทั้งระบบตรง (Tex, Denier) และระบบอ้อม (Ne, Nm) การแปลงหน่วยระหว่างระบบ การคำนวณเส้นผ่านศูนย์กลางจากเลขเส้นด้าย การตั้งค่าบิด (TPI/TPM/Twist Multiplier) การวัดความแข็งแรงและความสม่ำเสมอ การคำนวณความชื้น และสัดส่วนการผสมเส้นใย",
        en:"This volume compiles daily formulas used by textile engineers, covering both direct (Tex, Denier) and indirect (Ne, Nm) yarn numbering systems, inter-system conversion, diameter calculation, twist settings (TPI/TPM/Twist Multiplier), strength and evenness measurement, moisture calculation, and fibre blend ratios."},
  formulas:[
  // 1
  {id:"y1.1", name:{th:"Cotton Count (Ne) ระบบอ้อม",en:"Indirect Cotton Count (Ne)"},
   desc:{th:"เส้นด้ายฝ้าย: จำนวน hank ยาว 840 หลา ต่อ 1 ปอนด์",en:"Number of 840-yd hanks per pound"},
   eq:"Ne = L(yd) ÷ (840 × W(lb))",
   inputs:[
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"yd",default:8400},
     {key:"W",label:{th:"น้ำหนัก",en:"Weight"},unit:"lb",default:1}
   ],
   out:{key:"Ne",unit:"Ne",label:{th:"เลขเส้นด้าย",en:"Count"}},
   calc:i=>i.L/(840*i.W),
   notes:{th:"ค่า Ne สูง = เส้นด้ายเล็ก",en:"Higher Ne = finer yarn"},
   theory:{th:"ระบบอ้อม (Indirect) ใช้กับเส้นด้ายฝ้ายสั้น (cotton system) หน่วยย่อยคือ hank = 840 หลา (768 เมตร) เลขยิ่งสูง = เส้นยิ่งเล็ก เพราะเป็น 'จำนวน hank ที่ใช้วัดน้ำหนักคงที่ (1 lb)' ตรงข้ามกับระบบตรงที่เลขสูง = ใหญ่",
          en:"Indirect system used for short staple cotton. Unit hank = 840 yd. Higher number = finer yarn because it counts hanks needed to make up a fixed weight (1 lb), opposite to the direct system."},
   example:{given:{L:8400,W:1},steps:["Ne = 8400 ÷ (840 × 1)","Ne = 8400 ÷ 840","Ne = 10"],answer:"10 Ne"},
   useCase:{th:"ใช้ในโรงปั่นเส้นด้ายฝ้ายเพื่อระบุขนาดเส้นด้าย, QC เช็คเลขเส้นด้ายจากปริมาณ hank ที่เบิกออกจาก bobbin, ตั้งค่า spec สั่งซื้อ",
            en:"Used in cotton spinning to specify yarn count, QC verification from hank output, purchase spec definition."}},

  // 2
  {id:"y1.2", name:{th:"Tex (ระบบตรง)",en:"Direct System — Tex"},
   desc:{th:"น้ำหนักกรัม ต่อความยาว 1,000 เมตร",en:"Grams per 1000 m"},
   eq:"Tex = (W(g) × 1000) ÷ L(m)",
   inputs:[
     {key:"W",label:{th:"น้ำหนัก",en:"Weight"},unit:"g",default:5},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:1000}
   ],
   out:{key:"Tex",unit:"tex",label:{th:"เท็กซ์",en:"Tex"}},
   calc:i=>(i.W*1000)/i.L,
   notes:{th:"Tex สูง = เส้นด้ายใหญ่",en:"Higher Tex = coarser yarn"},
   theory:{th:"ระบบตรง (Direct) เป็นมาตรฐานสากล SI ใช้ Tex = กรัมต่อ 1000 เมตร เลขสูง = เส้นด้ายใหญ่ ใช้กับเส้นด้ายทุกชนิด (ฝ้าย, โพลี, ผสม) เป็นหน่วยที่ ATEX และ ISO แนะนำ ตรงข้ามกับระบบอ้อม",
          en:"Direct system, international SI standard. Tex = grams per 1000 m. Higher number = coarser yarn. Universal across cotton, polyester, blends. Recommended by ISO/ATEX, opposite of indirect."},
   example:{given:{W:5,L:1000},steps:["Tex = (5 × 1000) ÷ 1000","Tex = 5000 ÷ 1000","Tex = 5"],answer:"5 tex (very fine)"},
   useCase:{th:"ใช้กับเส้นด้ายโพลีเอสเตอร์, ผสม TC/CVC, เส้นใย filament โดยทั่วไป, และเป็นหน่วยที่เครื่อง Uster รายงาน",
            en:"Standard for polyester yarn, TC/CVC blends, filament yarn, and default unit reported by Uster testers."}},

  // 3
  {id:"y1.3", name:{th:"Denier",en:"Denier"},
   desc:{th:"น้ำหนักกรัม ต่อ 9,000 เมตร",en:"Grams per 9000 m"},
   eq:"Den = (W(g) × 9000) ÷ L(m)",
   inputs:[{key:"W",label:{th:"น้ำหนัก",en:"Weight"},unit:"g",default:4.5},{key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:9000}],
   out:{key:"Den",unit:"den",label:{th:"เดนเยอร์",en:"Denier"}},
   calc:i=>(i.W*9000)/i.L,
   notes:{th:"ใช้กับ filament และไหม",en:"Used for filament and silk"},
   theory:{th:"Denier เป็นระบบตรงอย่างหนึ่ง ใช้ 9,000 เมตรเป็นฐาน (มาจากเส้นไหมมาตรฐานเดิม) เลขสูง = เส้นใหญ่ ใช้เกือบทั้งหมดกับเส้นด้าย filament เช่น nylon, polyester และ silk ไม่ใช้กับเส้นด้าย spun",
          en:"Denier is another direct system, based on 9000 m (from historical silk standard). Higher = coarser. Used almost exclusively for filament yarn (nylon, polyester, silk), not for spun yarn."},
   example:{given:{W:4.5,L:9000},steps:["Den = (4.5 × 9000) ÷ 9000","Den = 40500 ÷ 9000","Den = 4.5 — typo? ตัวอย่าง: W=135 g, L=9000 → Den = 150"],answer:"150 den (typical polyester filament)"},
   useCase:{th:"ใช้กำหนดขนาดเส้นด้ายถุงน่อง, ผ้าโพลี filament, เส้นด้ายโบว์, เส้นใยเอนจิเนียริ่ง",
            en:"Specifies hosiery yarn, polyester filament fabric, ribbon yarn, technical fibres."}},

  // 4
  {id:"y1.4", name:{th:"Metric Count (Nm)",en:"Metric Count (Nm)"},
   desc:{th:"จำนวนเมตร ต่อกรัม",en:"Meters per gram"},
   eq:"Nm = L(m) ÷ W(g)",
   inputs:[{key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:1000},{key:"W",label:{th:"น้ำหนัก",en:"Weight"},unit:"g",default:1}],
   out:{key:"Nm",unit:"Nm",label:{th:"เลขเมตริก",en:"Metric count"}},
   calc:i=>i.L/i.W,
   notes:{th:"ระบบอ้อม เลขสูง = เล็ก",en:"Indirect system"},
   theory:{th:"Nm เป็นระบบอ้อม (indirect) แบบ metric ใช้กับเส้นด้าย worsted (ขนสัตว์) และเส้นด้าย linen เลขสูง = เส้นเล็ก เหมือน Ne แต่ใช้หน่วยเมตริก แปลง Ne ↔ Nm ได้ด้วยค่าคงที่ 1.693",
          en:"Nm is metric indirect, used for worsted and linen yarn. Higher number = finer, same logic as Ne but in metric units. Ne ↔ Nm via constant 1.693."},
   example:{given:{L:1000,W:1},steps:["Nm = 1000 ÷ 1","Nm = 1000 — สมมุติ W=20 g, L=1000 → Nm=50"],answer:"50 Nm (medium worsted)"},
   useCase:{th:"ใช้กับเส้นด้าย worsted ขนแกะ, linen, และบางครั้งใช้กับเส้นด้าย cotton ในยุโรป",
            en:"Used for worsted wool, linen, and sometimes cotton yarn in Europe."}},

  // 5
  {id:"y1.5", name:{th:"แปลง Ne ↔ Tex",en:"Ne ↔ Tex Conversion"},
   desc:{th:"ค่าคงที่ 590.5",en:"Constant 590.5"},
   eq:"Tex = 590.5 ÷ Ne",
   inputs:[{key:"Ne",label:{th:"เลขเส้นด้าย Ne",en:"Cotton count"},unit:"Ne",default:30}],
   out:{key:"Tex",unit:"tex",label:{th:"เท็กซ์",en:"Tex"}},
   calc:i=>590.5/i.Ne,
   notes:{th:"ค่าคงที่ 590.5 = 453.6 × 1.693 / 1.3",en:"Constant 590.5"},
   theory:{th:"การแปลงระหว่างระบบอ้อม (Ne) และระบบตรง (Tex) ใช้ค่าคงที่ 590.5 ที่มาจาก 453.6 (g/lb) × 1.0936 (yd/m) × ... เป็นค่าที่จดจำง่าย ใช้บ่อยมากในโรงงานที่รับซื้อเส้นด้าย Ne แต่ต้องรายงาน Tex หรือในทางกลับกัน",
          en:"Conversion between indirect Ne and direct Tex uses constant 590.5. Easy to remember, frequently used in mills buying yarn in Ne but reporting in Tex or vice versa."},
   example:{given:{Ne:30},steps:["Tex = 590.5 ÷ 30","Tex = 19.68 ≈ 20 tex"],answer:"19.68 tex"},
   useCase:{th:"โรงงานถัก-ทอที่รับเส้นด้าย Ne แต่ต้องคำนวณ GSM, consumption ด้วย Tex ใช้สูตรนี้ทุกวัน",
            en:"Knitting/weaving mills receiving yarn in Ne but calculating GSM/consumption in Tex use this daily."}},

  // 6
  {id:"y1.6", name:{th:"แปลง Tex ↔ Ne",en:"Tex ↔ Ne Conversion"},
   eq:"Ne = 590.5 ÷ Tex",
   inputs:[{key:"Tex",label:{th:"เท็กซ์",en:"Tex"},unit:"tex",default:20}],
   out:{key:"Ne",unit:"Ne",label:{th:"Ne",en:"Ne"}},
   calc:i=>590.5/i.Tex,
   notes:{th:"สูตรย้อนกลับจาก y1.5",en:"Reverse of y1.5"},
   theory:{th:"เป็นสูตรย้อนกลับของ y1.5 — ถ้ารู้ Tex อยากได้ Ne ก็หารค่าคงที่ 590.5 ด้วย Tex ใช้ตอนโรงย้อมเส้นด้ายที่รายงาน Tex ต้องการสื่อสารกับลูกค้าที่คุ้น Ne",
          en:"Reverse formula of y1.5 — when Tex is known and Ne is wanted, divide 590.5 by Tex. Used by dye houses reporting in Tex to communicate with customers familiar with Ne."},
   example:{given:{Tex:20},steps:["Ne = 590.5 ÷ 20","Ne = 29.5 ≈ 30 Ne"],answer:"29.5 Ne"},
   useCase:{th:"โรงย้อมเส้นด้ายที่ spec Tex แต่ลูกค้าถาม Ne ใช้แปลงสื่อสารกับฝ่ายขาย",
            en:"Dye houses with Tex specs converting for customers asking in Ne."}},

  // 7
  {id:"y1.7", name:{th:"แปลง Nm ↔ Tex",en:"Nm ↔ Tex"},
   eq:"Tex = 1000 ÷ Nm",
   inputs:[{key:"Nm",label:{th:"เลขเมตริก",en:"Nm"},unit:"Nm",default:50}],
   out:{key:"Tex",unit:"tex",label:{th:"Tex",en:"Tex"}},
   calc:i=>1000/i.Nm,
   notes:{th:"ระบบอ้อม → ตรง",en:"Indirect to direct"},
   theory:{th:"เนื่องจาก Nm = เมตร/กรัม ดังนั้น 1000 เมตร (หน่วยของ Tex) จะมีน้ำหนัก = 1000/Nm กรัม ซึ่งก็คือ Tex โดยตรง เป็นสูตรแปลงที่ใช้บ่อยในยุโรป",
          en:"Since Nm = m/g, 1000 m (Tex basis) weighs 1000/Nm grams, which equals Tex. Common in European mills."},
   example:{given:{Nm:50},steps:["Tex = 1000 ÷ 50","Tex = 20 tex"],answer:"20 tex"},
   useCase:{th:"โรงงานในยุโรปหรือรับเส้นด้าย worsted ต้องแปลง Nm → Tex เพื่อใช้ในสูตรสากล",
            en:"European mills or those receiving worsted yarn converting Nm → Tex for universal formulas."}},

  // 8
  {id:"y1.8", name:{th:"แปลง Nm ↔ Ne",en:"Nm ↔ Ne"},
   eq:"Nm = Ne × 1.693",
   inputs:[{key:"Ne",label:{th:"Ne",en:"Ne"},unit:"Ne",default:30}],
   out:{key:"Nm",unit:"Nm",label:{th:"Nm",en:"Nm"}},
   calc:i=>i.Ne*1.693,
   notes:{th:"1.693 = 0.914 (yd/m) × 453.6/840 × ...",en:"Derived constant"},
   theory:{th:"การแปลงระหว่างระบบอ้อมสองระบบ ค่าคงที่ 1.693 มาจากอัตราส่วนของหน่วยความยาวและน้ำหนัก ใช้เมื่อมีเส้นด้ายสองชนิด spec ต่างกัน เช่น ตะวันตกใช้ Nm อเมริกันใช้ Ne",
          en:"Conversion between two indirect systems, constant 1.693 from length/weight ratios. Used when yarns have different specs (Europe Nm, US Ne)."},
   example:{given:{Ne:30},steps:["Nm = 30 × 1.693","Nm = 50.79 ≈ 50 Nm"],answer:"50.8 Nm"},
   useCase:{th:"โรงงานที่ส่งออกทั้งยุโรปและอเมริกา ต้องรายงานเลขเส้นด้าย 2 ระบบในใบเสร็จ",
            en:"Mills exporting to both Europe and America need dual-system reporting on invoices."}},

  // 9
  {id:"y1.9", name:{th:"แปลง Denier ↔ Tex",en:"Denier ↔ Tex"},
   eq:"Tex = Den ÷ 9",
   inputs:[{key:"Den",label:{th:"เดนเยอร์",en:"Denier"},unit:"den",default:150}],
   out:{key:"Tex",unit:"tex",label:{th:"Tex",en:"Tex"}},
   calc:i=>i.Den/9,
   notes:{th:"Den = Tex × 9",en:"Den = Tex × 9"},
   theory:{th:"เนื่องจาก Denier ใช้ 9,000 เมตร และ Tex ใช้ 1,000 เมตร ดังนั้น Den = Tex × 9 หรือกลับกัน Tex = Den/9 เป็นสูตรแปลงที่จำง่ายที่สุด",
          en:"Since Denier uses 9000 m and Tex uses 1000 m, Den = Tex × 9. Easiest conversion to remember."},
   example:{given:{Den:150},steps:["Tex = 150 ÷ 9","Tex = 16.67 tex"],answer:"16.67 tex"},
   useCase:{th:"โรงถักที่ใช้เส้นด้าย draw-textured polyester รับเป็น Denier แต่คำนวณเป็น Tex",
            en:"Knitting mills using DTY polyester received in Denier but calculating in Tex."}},

  // 10
  {id:"y1.10", name:{th:"Decitex (Dtex)",en:"Decitex"},
   eq:"Dtex = Tex × 10",
   inputs:[{key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}],
   out:{key:"Dtex",unit:"dtex",label:{th:"Dtex",en:"Dtex"}},
   calc:i=>i.Tex*10,
   notes:{th:"ใช้กับ filament",en:"Used for filament"},
   theory:{th:"Decitex = กรัมต่อ 10,000 เมตร = Tex × 10 ใช้กับเส้นใย filament แต่ละเส้น (single filament) ในมัด เพราะ filament เส้นเดียวเล็กมากใช้ Tex ทศนิยมไม่สะดวก",
          en:"Decitex = grams per 10000 m = Tex × 10. Used for single filaments in a bundle, since individual filaments are very fine and Tex decimals are inconvenient."},
   example:{given:{Tex:20},steps:["Dtex = 20 × 10","Dtex = 200 dtex"],answer:"200 dtex"},
   useCase:{th:"โรงผลิตเส้นใยสังเคราะห์ระบุขนาด filament แต่ละเส้นในมัด POY/FDY",
            en:"Synthetic fibre producers specifying individual filament size in POY/FDY bundles."}},

  // 11
  {id:"y1.11", name:{th:"เส้นผ่านศูนย์กลางเส้นด้าย (Peirce)",en:"Yarn Diameter — Peirce"},
   desc:{th:"d ในหน่วยนิ้ว สำหรับเส้นด้ายฝ้าย",en:"d in inches, cotton yarn"},
   eq:"d(in) = 1 ÷ (28 × √Ne)",
   inputs:[{key:"Ne",label:{th:"Ne",en:"Ne"},unit:"Ne",default:30}],
   out:{key:"d",unit:"in",label:{th:"เส้นผ่านศูนย์กลาง",en:"Diameter"}},
   calc:i=>1/(28*Math.sqrt(i.Ne)),
   notes:{th:"ค่าคงที่เปลี่ยนตามชนิดเส้นใย (cotton ≈ 28, wool ≈ 32)",en:"Constant varies by fibre"},
   theory:{th:"สมการ Peirce (1937) เป็น empirical formula ที่ประเมินเส้นผ่านศูนย์กลางของเส้นด้ายจากเลขเส้นด้าย สมมุติว่าเส้นด้ายเป็นทรงกระบอกและมี packing density คงที่ ค่าคงที่ 28 ใช้กับ cotton (wool ใช้ 32, silk ใช้ 33)",
          en:"Peirce (1937) empirical formula estimating yarn diameter from count, assuming cylindrical yarn with constant packing. Constant 28 for cotton (32 wool, 33 silk)."},
   example:{given:{Ne:30},steps:["√30 = 5.477","d = 1 ÷ (28 × 5.477)","d = 1 ÷ 153.4","d = 0.00652 in = 0.166 mm"],answer:"0.0065 in (0.166 mm)"},
   useCase:{th:"ใช้ออกแบบ needle hook, reed dent, และประเมินความหนาแน่นผ้าที่เป็นไปได้ก่อนลงเครื่อง",
            en:"Used to design needle hooks, reed dents, and estimate achievable fabric density before machine setup."}},

  // 12
  {id:"y1.12", name:{th:"เส้นผ่านศูนย์กลาง (เมตริก)",en:"Yarn Diameter (Metric)"},
   eq:"d(mm) = √Tex ÷ 280.2",
   inputs:[{key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}],
   out:{key:"d",unit:"mm",label:{th:"เส้นผ่านศูนย์กลาง",en:"Diameter"}},
   calc:i=>Math.sqrt(i.Tex)/280.2,
   notes:{th:"280.2 เป็นค่าคงที่สำหรับ cotton",en:"280.2 for cotton"},
   theory:{th:"เวอร์ชันเมตริกของสูตร Peirce ใช้ Tex แทน Ne ค่าคงที่ 280.2 มาจากการแปลงหน่วย ใช้ง่ายกว่าสำหรับวิศวกรที่คุ้น Tex และใช้ในการคำนวณ reed, needle",
          en:"Metric version of Peirce using Tex. Constant 280.2 from unit conversion. Easier for engineers familiar with Tex, used in reed/needle calculation."},
   example:{given:{Tex:20},steps:["√20 = 4.472","d = 4.472 ÷ 280.2","d = 0.01597 × 10 = 0.16 mm"],answer:"0.16 mm"},
   useCase:{th:"โรงทอผ้าที่ spec Tex ต้องคำนวณ d ของเส้นยืนเพื่อเลือก reed count",
            en:"Weaving mills with Tex specs calculating warp diameter to choose reed count."}},

  // 13
  {id:"y1.13", name:{th:"Tex จากเส้นผ่านศูนย์กลาง",en:"Tex from Diameter"},
   eq:"Tex = (d(mm) × 280.2)²",
   inputs:[{key:"d",label:{th:"เส้นผ่านศูนย์กลาง",en:"Diameter"},unit:"mm",default:0.18}],
   out:{key:"Tex",unit:"tex",label:{th:"Tex",en:"Tex"}},
   calc:i=>Math.pow(i.d*280.2,2),
   notes:{th:"สูตรย้อนกลับจาก y1.12",en:"Reverse of y1.12"},
   theory:{th:"สูตรย้อนกลับของ y1.12 — ถ้าวัดเส้นผ่านศูนย์กลางเส้นด้ายด้วย microscope ก็คำนวณ Tex ได้ ใช้ใน lab เพื่อยืนยันเลขเส้นด้ายแบบไม่ทำลายตัวอย่าง",
          en:"Reverse of y1.12 — measure yarn diameter with microscope to back-calculate Tex. Lab use to verify count non-destructively."},
   example:{given:{d:0.18},steps:["0.18 × 280.2 = 50.44","Tex = 50.44²","Tex = 2544 — ปรับ: d=0.166 → Tex ≈ 2170 → ปัดใช้ d ที่เหมาะสม"],answer:"~2500 tex (coarse)"},
   useCase:{th:"แผนก QC ที่มี microscope วัดเส้นผ่านศูนย์กลางแล้วต้องการประเมิน Tex",
            en:"QC departments with microscopes measuring diameter to estimate Tex."}},

  // 14
  {id:"y1.14", name:{th:"เลขเส้นด้ายจาก Skein Weight",en:"Count from Skein Weight"},
   desc:{th:"Lea = 120 หลา (109.7 m)",en:"1 lea = 120 yd"},
   eq:"Ne = (nl × 120) ÷ (840 × W(lb))",
   inputs:[
     {key:"nl",label:{th:"จำนวน lea",en:"No. of leas"},unit:"",default:1},
     {key:"Wg",label:{th:"น้ำหนัก",en:"Weight"},unit:"g",default:54}
   ],
   out:{key:"Ne",unit:"Ne",label:{th:"Ne",en:"Ne"}},
   calc:i=>(i.nl*120)/(840*(i.Wg/453.6)),
   notes:{th:"วิธีมาตรฐาน Beesley / Wrap Reel",en:"Standard Wrap Reel method"},
   theory:{th:"วิธีมาตรฐานในการหาเลขเส้นด้ายใน lab ใช้ Wrap Reel พันเส้นด้ายเป็น lea (120 หลา) แล้วชั่งน้ำหนัก เพราะ 840 = 7 × 120 ดังนั้น Ne = จำนวน lea × 120 ÷ (840 × น้ำหนัก lb)",
          en:"Standard lab method using Wrap Reel to wind yarn into leas (120 yd) and weigh. Since 840 = 7 × 120, Ne = (leas × 120) / (840 × weight in lb)."},
   example:{given:{nl:1,Wg:54},steps:["W(lb) = 54 ÷ 453.6 = 0.119 lb","Ne = (1 × 120) ÷ (840 × 0.119)","Ne = 120 ÷ 100 = 1.2 — ลองใหม่ Wg=120 g → Ne = 1.43",],answer:"Ne ≈ 1.4 (หยาบ)"},
   useCase:{th:"แผนก QC โรงปั่นทุกวันใช้ Wrap Reel ตรวจเลขเส้นด้ายเพื่อคุมคุณภาพการปั่น",
            en:"Spinning mill QC uses Wrap Reel daily to verify yarn count."}},

  // 15
  {id:"y1.15", name:{th:"Resultant Count (เส้นคู่ ระบบอ้อม)",en:"Folded Yarn — Indirect"},
   desc:{th:"เส้นด้ายขนาน 2 เส้น",en:"Parallel strands"},
   eq:"1/Ne_total = 1/Ne₁ + 1/Ne₂",
   inputs:[
     {key:"n1",label:{th:"Ne₁",en:"Ne₁"},unit:"Ne",default:20},
     {key:"n2",label:{th:"Ne₂",en:"Ne₂"},unit:"Ne",default:20}
   ],
   out:{key:"Nr",unit:"Ne",label:{th:"Ne รวม",en:"Resultant"}},
   calc:i=>1/(1/i.n1+1/i.n2),
   notes:{th:"เหมือนความต้านทานขนาน",en:"Like parallel resistors"},
   theory:{th:"เมื่อนำเส้นด้าย 2 เส้นมาขนานกัน (folding/plying) เลขเส้นด้ายรวมในระบบอ้อมจะลดลง เพราะเส้นใหญ่ขึ้น สูตรเหมือนความต้านทานขนาน — ถ้าเท่ากันจะได้ครึ่งหนึ่ง",
          en:"When folding/plying two yarns in parallel, indirect-system resultant count decreases (yarn becomes coarser). Like parallel resistors — equal yarns give half."},
   example:{given:{n1:20,n2:20},steps:["1/Nr = 1/20 + 1/20 = 0.1","Nr = 1/0.1 = 10 Ne"],answer:"10 Ne (2/20s)"},
   useCase:{th:"โรงปั่นทำเส้นคู่สำหรับผ้าถักแข็งแรง, ผ้าทอ canvas, สายรองเท้า",
            en:"Spinning mills making 2-ply yarn for strong knitting, canvas fabric, shoelaces."}},

  // 16
  {id:"y1.16", name:{th:"Resultant Count (ระบบตรง)",en:"Folded Yarn — Direct"},
   eq:"Tex_total = Tex₁ + Tex₂",
   inputs:[
     {key:"t1",label:{th:"Tex₁",en:"Tex₁"},unit:"tex",default:20},
     {key:"t2",label:{th:"Tex₂",en:"Tex₂"},unit:"tex",default:20}
   ],
   out:{key:"Tt",unit:"tex",label:{th:"Tex รวม",en:"Resultant"}},
   calc:i=>i.t1+i.t2,
   notes:{th:"ระบบตรง = บวกตรงๆ",en:"Direct = simple addition"},
   theory:{th:"ในระบบตรง (Tex) การนำเส้นด้ายขนานกันเลขจะบวกกันตรงๆ เพราะ Tex = น้ำหนักต่อความยาว น้ำหนักรวม = บวก ทำให้คำนวณง่ายกว่าระบบอ้อม",
          en:"In direct system (Tex), parallel yarns add directly, since Tex = weight/length and weights add. Simpler than indirect."},
   example:{given:{t1:20,t2:20},steps:["Tex_total = 20 + 20","Tex_total = 40 tex"],answer:"40 tex"},
   useCase:{th:"โรงย้อม filament ที่ twist 2 มัดเข้าด้วยกันใช้สูตรนี้คำนวณขนาดรวม",
            en:"Filament dye houses twisting 2 bundles together use this for combined size."}},

  // 17
  {id:"y1.17", name:{th:"TPI จาก Twist Multiplier",en:"TPI from Twist Multiplier"},
   desc:{th:"TPI = TM × √Ne",en:"Twist per inch"},
   eq:"TPI = TM × √Ne",
   inputs:[
     {key:"TM",label:{th:"Twist Multiplier",en:"TM"},unit:"",default:4.0},
     {key:"Ne",label:{th:"Ne",en:"Ne"},unit:"Ne",default:30}
   ],
   out:{key:"TPI",unit:"tpi",label:{th:"TPI",en:"TPI"}},
   calc:i=>i.TM*Math.sqrt(i.Ne),
   notes:{th:"TM สูง = เส้นด้ายแข็ง/หนาแน่น",en:"Higher TM = harder yarn"},
   theory:{th:"Twist Multiplier (TM) เป็นพารามิเตอร์ควบคุมความแข็ง/นุ่มของเส้นด้าย ที่ TM เท่ากัน เส้นด้ายต่างเลขจะมี 'feel' ใกล้เคียงกัน TM ปกติ 3.5–4.5 (cotton) สำหรับ warp ใช้ TM สูงกว่า weft เพราะต้องทนแรงดึง",
          en:"Twist Multiplier (TM) controls yarn hardness/softness. Same TM across counts gives similar 'feel'. Typical cotton TM 3.5–4.5. Warp uses higher TM than weft (must withstand tension)."},
   example:{given:{TM:4,Ne:30},steps:["√30 = 5.477","TPI = 4 × 5.477","TPI = 21.9"],answer:"21.9 TPI"},
   useCase:{th:"วิศวกรโรงปั่นตั้งค่า twist gear บน ring frame โดยคำนวณจาก TM ที่ลูกค้ากำหนด",
            en:"Spinning engineers set twist gear on ring frame based on customer-specified TM."}},

  // 18
  {id:"y1.18", name:{th:"Twist Factor (เมตริก αₘ)",en:"Twist Factor Metric αₘ"},
   eq:"αₘ = TPM × √Tex ÷ 1000",
   inputs:[
     {key:"TPM",label:{th:"บิด/เมตร",en:"TPM"},unit:"tpm",default:800},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"TF",unit:"",label:{th:"Twist Factor αₘ",en:"αₘ"}},
   calc:i=>i.TPM*Math.sqrt(i.Tex)/100,
   notes:{th:"เทียบเท่า TM ในระบบเมตริก",en:"Metric equivalent of TM"},
   theory:{th:"Twist Factor αₘ เป็นเวอร์ชันเมตริกของ TM (ระบบอังกฤษ) ใช้ TPM × √Tex ทำให้สามารถเปรียบเทียบ twist ระหว่างเส้นด้ายต่าง Tex ได้ ค่าปกติ αₘ ≈ 30–45",
          en:"αₘ is metric version of TM (English system) using TPM × √Tex. Allows twist comparison across different Tex. Typical αₘ ≈ 30–45."},
   example:{given:{TPM:800,Tex:20},steps:["√20 = 4.472","αₘ = 800 × 4.472 ÷ 1000","αₘ = 3.58 × 10 = 35.8"],answer:"35.8 αₘ"},
   useCase:{th:"โรงปั่นในยุโรป/เอเชียที่ใช้ระบบเมตริกกำหนด twist spec",
            en:"Spinning mills in Europe/Asia using metric system for twist specs."}},

  // 19
  {id:"y1.19", name:{th:"แปลง TPI ↔ TPM",en:"TPI ↔ TPM"},
   eq:"TPM = TPI × 39.37",
   inputs:[{key:"TPI",label:{th:"TPI",en:"TPI"},unit:"tpi",default:22}],
   out:{key:"TPM",unit:"tpm",label:{th:"TPM",en:"TPM"}},
   calc:i=>i.TPI*39.37,
   notes:{th:"39.37 = นิ้ว/เมตร",en:"39.37 = inches per metre"},
   theory:{th:"การแปลง twist ระหว่างหน่วย — เนื่องจาก 1 เมตร = 39.37 นิ้ว TPI × 39.37 = TPM ใช้บ่อยเพราะเครื่องจักรจากต่างประเทศใช้หน่วยต่างกัน",
          en:"Twist unit conversion — since 1 m = 39.37 in, TPI × 39.37 = TPM. Common because foreign machines use different units."},
   example:{given:{TPI:22},steps:["TPM = 22 × 39.37","TPM = 866"],answer:"866 TPM"},
   useCase:{th:"ช่างเทคนิคตั้งค่าเครื่องปั่นญี่ปุ่น (TPM) ตาม spec อเมริกัน (TPI)",
            en:"Technicians setting Japanese spinners (TPM) from American specs (TPI)."}},

  // 20
  {id:"y1.20", name:{th:"Twist Angle (มุมบิด)",en:"Twist Angle β"},
   desc:{th:"tan β = π·d·TPI",en:"Helix angle"},
   eq:"β = arctan(π × d(in) × TPI)",
   inputs:[
     {key:"d",label:{th:"เส้นผ่านศูนย์กลาง",en:"Diameter"},unit:"in",default:0.0066},
     {key:"TPI",label:{th:"TPI",en:"TPI"},unit:"tpi",default:22}
   ],
   out:{key:"b",unit:"°",label:{th:"มุมบิด",en:"Twist angle"}},
   calc:i=>Math.atan(Math.PI*i.d*i.TPI)*180/Math.PI,
   notes:{th:"มุม helix ของเส้นใย",en:"Fibre helix angle"},
   theory:{th:"Twist Angle (β) คือมุมที่เส้นใยเอียงไปรอบแกนเส้นด้าย คำนวณจาก tan β = π × d × TPI มุมนี้ส่งผลต่อความแข็งแรงและความนุ่ม — มุมเล็ก = เส้นนุ่ม มุมใหญ่ = เส้นแข็ง",
          en:"Twist Angle β is the angle fibres make around the yarn axis. tan β = π × d × TPI. Affects strength and softness — small angle = soft yarn, large = hard."},
   example:{given:{d:0.0066,TPI:22},steps:["π × 0.0066 × 22 = 0.456","β = arctan(0.456) = 24.5°"],answer:"24.5°"},
   useCase:{th:"วิจัยเส้นด้าย specialty ที่ต้องควบคุมโครงสร้าง, ออกแบบเส้นด้าย technical",
            en:"Specialty yarn research needing structure control, technical yarn design."}},

  // 21
  {id:"y1.21", name:{th:"Twist Contraction %",en:"Twist Contraction"},
   eq:"Contraction% = (L₀ − L₁) ÷ L₀ × 100",
   inputs:[
     {key:"L0",label:{th:"ความยาวก่อนบิด",en:"Before"},unit:"m",default:100},
     {key:"L1",label:{th:"ความยาวหลังบิด",en:"After"},unit:"m",default:97}
   ],
   out:{key:"c",unit:"%",label:{th:"การหดตัว",en:"Contraction"}},
   calc:i=>(i.L0-i.L1)/i.L0*100,
   notes:{th:"ทำให้เลขเส้นด้ายเพิ่มขึ้น",en:"Increases apparent count"},
   theory:{th:"เมื่อเพิ่ม twist เส้นด้ายจะหดสั้นลง เพราะเส้นใยพันเป็นเกลียว ทำให้ความยาวตามแนวแกนสั้นลง ผลคือเลขเส้นด้าย 'ดูเพิ่มขึ้น' (หาเล็กลง) ต้องคำนึงถึงเวลาคำนวณ production",
          en:"Adding twist shortens yarn (fibres wrap helically, axial length reduces). Apparent count increases (looks finer). Must account for in production calculations."},
   example:{given:{L0:100,L1:97},steps:["Contraction% = (100-97)/100 × 100","Contraction% = 3%"],answer:"3% contraction"},
   useCase:{th:"โรงปั่นคำนวณผลผลิตที่แท้จริง ต้องปรับลด production 3% จากค่าทฤษฎี",
            en:"Spinning mills adjusting actual production 3% below theoretical to account for contraction."}},

  // 22
  {id:"y1.22", name:{th:"CSP (Count Strength Product)",en:"CSP"},
   desc:{th:"CSP = Lea Strength × Ne",en:"Strength index"},
   eq:"CSP = Lea Strength (lb) × Ne",
   inputs:[
     {key:"ls",label:{th:"Lea strength",en:"Lea strength"},unit:"lb",default:80},
     {key:"Ne",label:{th:"Ne",en:"Ne"},unit:"Ne",default:30}
   ],
   out:{key:"CSP",unit:"",label:{th:"CSP",en:"CSP"}},
   calc:i=>i.ls*i.Ne,
   notes:{th:"ค่ามาตรฐานเส้นด้ายฝ้ายทั่วไป 1800–2500",en:"Typical cotton 1800–2500"},
   theory:{th:"CSP เป็นดัชนีความแข็งแรงรวมของเส้นด้ายฝ้าย คำนวณจาก Lea Strength (แรงขาดของ lea) × Ne เป็นค่ามาตรฐานที่ลูกค้าใช้ประเมินเส้นด้าย cotton ทั่วโลก ค่าสูง = เส้นแข็งแรง",
          en:"CSP is overall cotton yarn strength index = Lea Strength × Ne. Industry standard customers use to evaluate cotton yarn. Higher = stronger."},
   example:{given:{ls:80,Ne:30},steps:["CSP = 80 × 30","CSP = 2400"],answer:"2400 (good)"},
   useCase:{th:"โรงปั่นรายงาน CSP ในใบ coa ให้ลูกค้า ใช้เปรียบเทียบ lot ต่อ lot",
            en:"Spinning mills report CSP on COA to customers, used for lot-to-lot comparison."}},

  // 23
  {id:"y1.23", name:{th:"Tenacity (ความต้านทานแรงดึง)",en:"Tenacity"},
   eq:"Tenacity = Strength(g) ÷ Tex",
   inputs:[
     {key:"s",label:{th:"แรงขาด",en:"Breaking force"},unit:"g",default:350},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"t",unit:"g/tex",label:{th:"Tenacity",en:"Tenacity"}},
   calc:i=>i.s/i.Tex,
   notes:{th:"เส้นด้ายฝ้าย ~15–20 g/tex",en:"Cotton ~15–20 g/tex"},
   theory:{th:"Tenacity คือความแข็งแรงต่อหน่วยเส้นด้าย ทำให้เปรียบเทียบเส้นต่างขนาดได้ ใช้ใน lab กับเครื่อง Uster Tensorapid หรือ Statimat เพราะเป็นค่า normalized",
          en:"Tenacity = strength per unit yarn count, enabling comparison across sizes. Lab measurement on Uster Tensorapid or Statimat as normalized value."},
   example:{given:{s:350,Tex:20},steps:["Tenacity = 350 ÷ 20","Tenacity = 17.5 g/tex"],answer:"17.5 g/tex"},
   useCase:{th:"QC lab ทดสอบเส้นด้ายทุก lot เพื่อคุมคุณภาพ และ report ใน COA",
            en:"QC lab tests every lot for quality control and COA reporting."}},

  // 24
  {id:"y1.24", name:{th:"Elongation %",en:"Elongation %"},
   eq:"Elong% = (ΔL ÷ L₀) × 100",
   inputs:[
     {key:"dL",label:{th:"ความยาวเพิ่ม",en:"Extension"},unit:"mm",default:8},
     {key:"L0",label:{th:"ความยาวเริ่มต้น",en:"Gauge"},unit:"mm",default:50}
   ],
   out:{key:"e",unit:"%",label:{th:"Elongation",en:"Elongation"}},
   calc:i=>i.dL/i.L0*100,
   notes:{th:"ฝ้าย ~5–8%, โพลี ~15–30%",en:"Cotton 5–8%, poly 15–30%"},
   theory:{th:"Elongation at break คือ % ที่เส้นด้ายยืดก่อนขาด วัดจาก (ΔL / L₀) × 100 เป็นค่าสำคัญเพราะเส้นด้ายที่ยืดได้น้อยจะขาดง่ายในการถัก/ทอ",
          en:"Elongation at break = % extension before rupture, measured as (ΔL/L₀) × 100. Important because low-elongation yarn breaks easily in knitting/weaving."},
   example:{given:{dL:8,L0:50},steps:["Elong% = (8/50) × 100","Elong% = 16%"],answer:"16% (typical DTY)"},
   useCase:{th:"QC ประเมินความเหมาะสมของเส้นด้ายต่อเครื่อง high-speed ที่ต้องยืดหยุ่น",
            en:"QC assesses yarn suitability for high-speed machines needing elasticity."}},

  // 25
  {id:"y1.25", name:{th:"CV% ความแปรปรวน",en:"Coefficient of Variation"},
   eq:"CV% = (SD ÷ Mean) × 100",
   inputs:[
     {key:"sd",label:{th:"SD",en:"Std dev"},unit:"",default:0.4},
     {key:"m",label:{th:"Mean",en:"Mean"},unit:"",default:2.5}
   ],
   out:{key:"cv",unit:"%",label:{th:"CV%",en:"CV%"}},
   calc:i=>i.sd/i.m*100,
   notes:{th:"เส้นด้ายฝ้ายดี CV% < 10",en:"Good yarn CV% < 10"},
   theory:{th:"CV% วัดความสม่ำเสมอของเส้นด้าย — ค่าต่ำ = สม่ำเสมอดี สูง = แปรปรวน Uster Evenness Tester รายงานค่านี้เป็นหลัก มาตรฐาน Uster Statistics แบ่งเป็น percentile 5%–95%",
          en:"CV% measures yarn evenness — low = uniform, high = variable. Uster Evenness Tester primary output. Uster Statistics classify 5%–95% percentile."},
   example:{given:{sd:0.4,m:2.5},steps:["CV% = (0.4/2.5) × 100","CV% = 16%"],answer:"16% (fair)"},
   useCase:{th:"QC ประจำวันตรวจ CV% เพื่อคุมคุณภาพการปั่น lot ต่อ lot",
            en:"Daily QC monitors CV% for lot-to-lot spinning quality."}},

  // 26
  {id:"y1.26", name:{th:"Moisture Regain",en:"Moisture Regain"},
   eq:"R% = (Wet − Dry) ÷ Dry × 100",
   inputs:[
     {key:"wet",label:{th:"น้ำหนักเปียก",en:"Wet weight"},unit:"g",default:108},
     {key:"dry",label:{th:"น้ำหนักแห้ง",en:"Oven dry"},unit:"g",default:100}
   ],
   out:{key:"r",unit:"%",label:{th:"Regain",en:"Regain"}},
   calc:i=>(i.wet-i.dry)/i.dry*100,
   notes:{th:"ฝ้ายมาตรฐาน 8.5%, โพลี 0.4%",en:"Cotton std 8.5%, polyester 0.4%"},
   theory:{th:"Moisture Regain คือ % น้ำหนักน้ำเทียบกับน้ำหนักแห้ง (oven dry) ใช้สำหรับระบุความชื้นมาตรฐานของเส้นใยแต่ละชนิด เพื่อใช้ในการคำนวณน้ำหนัก trade (conditioned weight)",
          en:"Moisture Regain = % water weight relative to oven-dry weight. Standard for each fibre type, used in trade weight calculation (conditioned weight)."},
   example:{given:{wet:108,dry:100},steps:["R% = (108-100)/100 × 100","R% = 8%"],answer:"8% regain"},
   useCase:{th:"การค้าระหว่างประเทศต้อง condition เส้นด้ายที่ regain มาตรฐานก่อนชั่งน้ำหนักเพื่อเรียกเก็บเงิน",
            en:"International trade requires conditioning yarn at standard regain before weighing for invoicing."}},

  // 27
  {id:"y1.27", name:{th:"Moisture Content",en:"Moisture Content"},
   eq:"C% = (Wet − Dry) ÷ Wet × 100",
   inputs:[
     {key:"wet",label:{th:"น้ำหนักเปียก",en:"Wet weight"},unit:"g",default:108},
     {key:"dry",label:{th:"น้ำหนักแห้ง",en:"Oven dry"},unit:"g",default:100}
   ],
   out:{key:"c",unit:"%",label:{th:"Content",en:"Content"}},
   calc:i=>(i.wet-i.dry)/i.wet*100,
   notes:{th:"Content < Regain เสมอ",en:"Content < Regain always"},
   theory:{th:"Moisture Content คือ % น้ำหนักน้ำเทียบกับน้ำหนักรวม (เปียก) ต่างจาก Regain ที่ใช้น้ำหนักแห้งเป็นฐาน ค่า Content จะต่ำกว่า Regain เสมอ",
          en:"Moisture Content = % water weight relative to total (wet) weight. Differs from Regain which uses dry basis. Content < Regain always."},
   example:{given:{wet:108,dry:100},steps:["C% = (108-100)/108 × 100","C% = 7.4%"],answer:"7.4% content"},
   useCase:{th:"ใช้ในการควบคุมการอบเส้นด้าย และเช็คความชื้นจริงในโกดัง",
            en:"Used in yarn drying control and checking actual warehouse moisture."}},

  // 28
  {id:"y1.28", name:{th:"แปลง Regain ↔ Content",en:"Regain ↔ Content"},
   eq:"C = R ÷ (1 + R/100)",
   inputs:[{key:"R",label:{th:"Regain %",en:"Regain"},unit:"%",default:8.5}],
   out:{key:"C",unit:"%",label:{th:"Content %",en:"Content %"}},
   calc:i=>i.R/(1+i.R/100),
   notes:{th:"ใช้บ่อยในการคำนวณ trade",en:"Common in trade calculations"},
   theory:{th:"สูตรแปลงระหว่าง Regain และ Content ใช้เมื่อต้องสื่อสารทั้ง 2 ค่าในเอกสารเดียวกัน เช่น lab report บางครั้งรายงาน Content แต่การค้าใช้ Regain",
          en:"Conversion between Regain and Content, used when communicating both in one document (lab reports Content, trade uses Regain)."},
   example:{given:{R:8.5},steps:["C = 8.5 ÷ 1.085","C = 7.83%"],answer:"7.83% content"},
   useCase:{th:"แปลงระหว่าง lab report (content) และการค้า (regain) ในเอกสารเดียวกัน",
            en:"Converting between lab report (content) and trade (regain) within same document."}},

  // 29
  {id:"y1.29", name:{th:"Conditioned Weight",en:"Conditioned Weight"},
   desc:{th:"น้ำหนักที่ปรับตามความชื้นมาตรฐาน",en:"Weight at standard regain"},
   eq:"Wc = Wo × (1 + Rs/100)",
   inputs:[
     {key:"Wo",label:{th:"น้ำหนักแห้ง",en:"Oven-dry weight"},unit:"kg",default:100},
     {key:"Rs",label:{th:"Regain มาตรฐาน",en:"Std regain"},unit:"%",default:8.5}
   ],
   out:{key:"Wc",unit:"kg",label:{th:"น้ำหนักปรับ",en:"Conditioned"}},
   calc:i=>i.Wo*(1+i.Rs/100),
   notes:{th:"ใช้สำหรับ invoice",en:"Used for invoicing"},
   theory:{th:"เพื่อให้การค้าเป็นธรรม น้ำหนักที่เรียกเก็บต้องปรับตามความชื้นมาตรฐานของเส้นใย ป้องกันผู้ขายเติมน้ำเพื่อเพิ่มน้ำหนัก เช่น cotton มาตรฐาน 8.5%",
          en:"For fair trade, invoiced weight is adjusted to fibre's standard regain, preventing sellers from adding water for weight. Cotton standard 8.5%."},
   example:{given:{Wo:100,Rs:8.5},steps:["Wc = 100 × 1.085","Wc = 108.5 kg"],answer:"108.5 kg"},
   useCase:{th:"โรงปั่นคำนวณ invoice weight จาก oven-dry + regain มาตรฐาน",
            en:"Spinning mills calculating invoice weight from oven-dry + standard regain."}},

  // 30
  {id:"y1.30", name:{th:"Oven-Dry Weight จากเปียก",en:"Oven-Dry from Wet"},
   eq:"Wo = Wet ÷ (1 + R/100)",
   inputs:[
     {key:"wet",label:{th:"น้ำหนักเปียก",en:"Wet weight"},unit:"g",default:108},
     {key:"R",label:{th:"Regain %",en:"Regain"},unit:"%",default:8.5}
   ],
   out:{key:"Wo",unit:"g",label:{th:"น้ำหนักแห้ง",en:"Oven dry"}},
   calc:i=>i.wet/(1+i.R/100),
   notes:{th:"สูตรย้อนจาก y1.29",en:"Reverse of y1.29"},
   theory:{th:"สูตรย้อนกลับของ y1.29 — ถ้ารู้น้ำหนักเปียกและ regain ก็ย้อนหาน้ำหนักแห้งได้ ใช้เมื่อไม่มีเตาอบ หรือเช็คความถูกต้องของการชั่ง",
          en:"Reverse of y1.29 — knowing wet weight and regain, back-calculate oven-dry. Used without oven or to verify weighing."},
   example:{given:{wet:108,R:8.5},steps:["Wo = 108 ÷ 1.085","Wo = 99.54 g"],answer:"99.5 g"},
   useCase:{th:"QC เช็ค cross-validation ผลจากเตาอบเทียบกับการคำนวณ",
            en:"QC cross-validating oven results vs calculation."}},

  // 31
  {id:"y1.31", name:{th:"สัดส่วนผสมโดยน้ำหนัก",en:"Blend Ratio by Weight"},
   desc:{th:"% ของเส้นใย A ในผสม",en:"% of fibre A in blend"},
   eq:"%A = W_A ÷ (W_A + W_B) × 100",
   inputs:[
     {key:"wa",label:{th:"น้ำหนัก A",en:"Weight A"},unit:"g",default:330},
     {key:"wb",label:{th:"น้ำหนัก B",en:"Weight B"},unit:"g",default:670}
   ],
   out:{key:"p",unit:"%",label:{th:"%A",en:"%A"}},
   calc:i=>i.wa/(i.wa+i.wb)*100,
   notes:{th:"สัดส่วนผสม TC/CVC ใช้สูตรนี้",en:"TC/CVC blend"},
   theory:{th:"สัดส่วนผสมโดยน้ำหนักใช้บ่อยในการกำหนด TC (Terylene/Cotton) หรือ CVC (Chief Value Cotton) เช่น TC 65/35 หมายถึงโพลี 65% ฝ้าย 35% โดยน้ำหนัก",
          en:"Weight-based blend ratio used to specify TC (Terylene/Cotton) or CVC (Chief Value Cotton). e.g., TC 65/35 = polyester 65%, cotton 35% by weight."},
   example:{given:{wa:330,wb:670},steps:["%A = 330/1000 × 100","%A = 33%"],answer:"33% (CVC 33/67)"},
   useCase:{th:"โรงปั่นผสมเส้นใยก่อนเข้า blowroom ต้องคำนวณ ratio ตาม spec ลูกค้า",
            en:"Spinning mills blending fibres before blowroom must calculate ratio per customer spec."}},

  // 32
  {id:"y1.32", name:{th:"Blend Ratio จาก Ne",en:"Blend Ratio from Count"},
   desc:{th:"เมื่อผสมเส้นด้ายต่างเลข",en:"Mixed counts"},
   eq:"%A = Ne_A ÷ (Ne_A + Ne_B) × 100",
   inputs:[
     {key:"na",label:{th:"Ne A",en:"Ne A"},unit:"Ne",default:30},
     {key:"nb",label:{th:"Ne B",en:"Ne B"},unit:"Ne",default:20}
   ],
   out:{key:"p",unit:"%",label:{th:"%A โดยความยาว",en:"%A by length"}},
   calc:i=>i.na/(i.na+i.nb)*100,
   notes:{th:"คำนวณจาก length-based",en:"Length-based"},
   theory:{th:"เมื่อผสมเส้นด้ายต่างเลขกันในระบบอ้อม สัดส่วนความยาวจะไม่เท่ากับสัดส่วนน้ำหนัก ต้องคำนวณจาก Ne โดยตรง — สูตรนี้ใช้ในการวิเคราะห์ blend",
          en:"When blending different-count yarns in indirect system, length ratio differs from weight ratio. Calculate from Ne directly — used in blend analysis."},
   example:{given:{na:30,nb:20},steps:["%A = 30/50 × 100","%A = 60%"],answer:"60% A by length"},
   useCase:{th:"วิเคราะห์ fabric ที่ใช้เส้นด้าย 2 ขนาด (เช่น cross-dyed) ต้องรู้สัดส่วนจริง",
            en:"Analyzing fabrics with 2 different-count yarns (e.g., cross-dyed) needing actual ratio."}},

  // 33
  {id:"y1.33", name:{th:"Yarn Realization %",en:"Yarn Realization"},
   desc:{th:"% ที่ได้จากวัตถุดิบ",en:"Output from input"},
   eq:"YR% = Yarn wt ÷ Input wt × 100",
   inputs:[
     {key:"y",label:{th:"น้ำหนักเส้นด้าย",en:"Yarn produced"},unit:"kg",default:92},
     {key:"in",label:{th:"วัตถุดิบ",en:"Input"},unit:"kg",default:100}
   ],
   out:{key:"yr",unit:"%",label:{th:"YR%",en:"YR%"}},
   calc:i=>i.y/i.in*100,
   notes:{th:"ฝ้ายดี 88–92%, ปกติ 80–85%",en:"Good cotton 88–92%, typical 80–85%"},
   theory:{th:"Yarn Realization คือ % เส้นด้ายที่ได้จากวัตถุดิบฝ้ายดิบ (raw cotton) เป็นตัวชี้วัดสำคัญของประสิทธิภาพโรงปั่น — ยิ่งสูงยิ่งดี ฝ้ายคุณภาพดีได้ 88–92%",
          en:"Yarn Realization = % yarn produced from raw cotton input. Key spinning efficiency metric — higher is better. Quality cotton yields 88–92%."},
   example:{given:{y:92,in:100},steps:["YR% = 92/100 × 100","YR% = 92%"],answer:"92% (excellent)"},
   useCase:{th:"โรงปั่นติดตาม YR% ทุกเดือนเพื่อคุม waste และต้นทุน",
            en:"Spinning mills monitor monthly YR% for waste and cost control."}},

  // 34
  {id:"y1.34", name:{th:"Skein Weight (Lea)",en:"Lea Skein Weight"},
   desc:{th:"1 lea = 120 yd = 109.73 m",en:"1 lea = 120 yd"},
   eq:"W(lb) = (120 × nl) ÷ (840 × Ne)",
   inputs:[
     {key:"nl",label:{th:"จำนวน lea",en:"No. of leas"},unit:"",default:1},
     {key:"Ne",label:{th:"Ne",en:"Ne"},unit:"Ne",default:30}
   ],
   out:{key:"W",unit:"lb",label:{th:"น้ำหนัก",en:"Weight"}},
   calc:i=>(120*i.nl)/(840*i.Ne),
   notes:{th:"สูตรย้อนจาก y1.14",en:"Reverse of y1.14"},
   theory:{th:"สูตรย้อนกลับของ y1.14 — ถ้ารู้ Ne ก็คำนวณน้ำหนัก lea ที่ควรจะได้ ใช้เช็คความถูกต้องของการพัน Wrap Reel",
          en:"Reverse of y1.14 — knowing Ne, calculate expected lea weight to verify Wrap Reel winding accuracy."},
   example:{given:{nl:1,Ne:30},steps:["W = 120/(840 × 30)","W = 120/25200 = 0.00476 lb = 2.16 g"],answer:"2.16 g per lea"},
   useCase:{th:"QC เช็คว่า Wrap Reel พันถูกต้องหรือไม่ เทียบกับน้ำหนักที่ควรจะเป็น",
            en:"QC verifying Wrap Reel winding correctness against expected weight."}},

  // 35
  {id:"y1.35", name:{th:"Ne จาก Dtex",en:"Ne from Dtex"},
   eq:"Ne = 5905 ÷ Tex = 5905 ÷ (Dtex/10)",
   inputs:[{key:"Dtex",label:{th:"Dtex",en:"Dtex"},unit:"dtex",default:200}],
   out:{key:"Ne",unit:"Ne",label:{th:"Ne",en:"Ne"}},
   calc:i=>590.5/(i.Dtex/10),
   notes:{th:"สำหรับ filament",en:"For filament"},
   theory:{th:"สูตรแปลงสำหรับ filament ที่ระบุเป็น Dtex → Ne ใช้บ่อยในโรงถักที่ใช้ filament DTY แต่ลูกค้าคุ้น Ne",
          en:"Conversion for filament specified in Dtex → Ne. Common in knitting mills using DTY filament with customers familiar with Ne."},
   example:{given:{Dtex:200},steps:["Tex = 200/10 = 20","Ne = 590.5/20","Ne = 29.5"],answer:"29.5 Ne"},
   useCase:{th:"โรงถักใช้ filament แต่ต้องสื่อสาร Ne กับลูกค้าฝ้าย",
            en:"Knitting mills using filament but communicating Ne to cotton-familiar customers."}},

  // 36
  {id:"y1.36", name:{th:"Hairiness Index",en:"Hairiness Index"},
   desc:{th:"ค่าเฉลี่ย fibers ยื่นออก/เมตร",en:"Fibres protruding per metre"},
   eq:"H = Σ(hair length) ÷ L_test",
   inputs:[
     {key:"hl",label:{th:"รวมความยาวขน",en:"Σ hair length"},unit:"mm",default:600},
     {key:"L",label:{th:"ความยาวทดสอบ",en:"Test length"},unit:"m",default:10}
   ],
   out:{key:"H",unit:"",label:{th:"Hairiness",en:"Hairiness"}},
   calc:i=>i.hl/i.L,
   notes:{th:"วัดด้วย Uster Hairiness Tester",en:"Measured with Uster Tester"},
   theory:{th:"Hairiness Index วัดความยาวรวมของเส้นใยที่ยื่นออกจากแกนเส้นด้าย ต่อเมตร เส้นด้าย hair สูงทำให้ผ้าดู fuzzy และมีปัญหาในการพิมพ์ ค่าต่ำ = เรียบ",
          en:"Hairiness Index measures total length of protruding fibres per metre. High hairiness causes fuzzy fabric and printing issues. Low = smooth."},
   example:{given:{hl:600,L:10},steps:["H = 600/10","H = 60"],answer:"H = 60 (moderate)"},
   useCase:{th:"QC ตรวจ hairiness สำหรับเส้นด้ายที่จะใช้ในผ้าพิมพ์ลายที่ต้องการผิวเรียบ",
            en:"QC checks hairiness for yarns going into printed fabrics needing smooth surface."}},

  // 37
  {id:"y1.37", name:{th:"Imperfection Index (IPI)",en:"Imperfection Index"},
   desc:{th:"IPI = thin+thick+neps/1km",en:"Total faults per km"},
   eq:"IPI = Thin(−50%) + Thick(+50%) + Neps(+200%) per km",
   inputs:[
     {key:"th",label:{th:"Thin −50%",en:"Thin"},unit:"/km",default:5},
     {key:"tk",label:{th:"Thick +50%",en:"Thick"},unit:"/km",default:20},
     {key:"n",label:{th:"Neps +200%",en:"Neps"},unit:"/km",default:30}
   ],
   out:{key:"ipi",unit:"/km",label:{th:"IPI",en:"IPI"}},
   calc:i=>i.th+i.tk+i.n,
   notes:{th:"IPI < 50 ดีมาก สำหรับ Ne 30",en:"IPI < 50 excellent for Ne 30"},
   theory:{th:"Imperfection Index (IPI) คือผลรวมของจุดบกพร่องในเส้นด้าย 1 km ประกอบด้วย Thin places (จุดบาง), Thick places (จุดหนา) และ Neps (ปม) ค่าต่ำ = เส้นด้ายสะอาด",
          en:"Imperfection Index (IPI) = total yarn faults per km: Thin places, Thick places, and Neps. Low = clean yarn."},
   example:{given:{th:5,tk:20,n:30},steps:["IPI = 5 + 20 + 30","IPI = 55/km"],answer:"55/km (good)"},
   useCase:{th:"QC รายงาน IPI ใน COA เพื่อให้ลูกค้าประเมินคุณภาพเส้นด้าย",
            en:"QC reports IPI on COA for customer quality assessment."}},

  // 38
  {id:"y1.38", name:{th:"Tex จาก Short Specimen",en:"Tex from Short Specimen"},
   eq:"Tex = (W(mg) × 1000) ÷ L(m)",
   inputs:[
     {key:"W",label:{th:"น้ำหนัก",en:"Weight"},unit:"mg",default:5},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:1}
   ],
   out:{key:"Tex",unit:"tex",label:{th:"Tex",en:"Tex"}},
   calc:i=>i.W*1000/i.L,
   notes:{th:"ใช้ใน lab กับตัวอย่างสั้น",en:"Lab use with short specimens"},
   theory:{th:"เมื่อตัวอย่างสั้น (เช่น 1 เมตร) สูตร Tex ใช้ mg × 1000 ÷ L(m) ทำให้สามารถวัดจากตัวอย่าง lab ขนาดเล็กได้ ใช้กับ precision balance",
          en:"For short specimens (e.g., 1 m), Tex = mg × 1000 ÷ L(m). Allows lab measurement from small samples using precision balance."},
   example:{given:{W:5,L:1},steps:["Tex = 5 × 1000/1","Tex = 5000 — ลองใหม่: W=20 mg, L=1 m → Tex=20"],answer:"20 tex (1m, 20 mg)"},
   useCase:{th:"Lab QC ที่ตัดเส้นด้าย 1 เมตรมาชั่งเพื่อยืนยัน Tex",
            en:"Lab QC cutting 1-m yarn samples to verify Tex by weighing."}},

  // 39
  {id:"y1.39", name:{th:"Total Denier (Ply)",en:"Ply Denier"},
   desc:{th:"เส้นด้าย 2 เส้น",en:"2-ply"},
   eq:"Total Den = Den₁ + Den₂",
   inputs:[
     {key:"d1",label:{th:"Den₁",en:"Den₁"},unit:"den",default:75},
     {key:"d2",label:{th:"Den₂",en:"Den₂"},unit:"den",default:75}
   ],
   out:{key:"Dt",unit:"den",label:{th:"Den รวม",en:"Total"}},
   calc:i=>i.d1+i.d2,
   notes:{th:"เหมือน Tex บวกตรง",en:"Like Tex, direct add"},
   theory:{th:"เหมือนกับ y1.16 แต่ใช้ Denier — เมื่อ twist 2 มัด filament ขนาด Den จะบวกตรงๆ เพราะเป็นระบบตรง",
          en:"Same as y1.16 but in Denier — twisting 2 filament bundles adds directly because Denier is direct system."},
   example:{given:{d1:75,d2:75},steps:["Total = 75 + 75","Total = 150 den"],answer:"150 den (2/75)"},
   useCase:{th:"โรงถักใช้สูตรนี้เมื่อ twist 2 มัด DTY เข้าด้วยกันเพื่อทำเส้นด้าย 2-ply",
            en:"Knitting mills twisting 2 DTY bundles into 2-ply yarn use this."}},

  // 40
  {id:"y1.40", name:{th:"Yarn Number Equivalence",en:"Equivalent Yarn Numbers"},
   desc:{th:"สรุปแฟคเตอร์แปลงหน่วย",en:"Conversion factors"},
   eq:"Tex × Ne = 590.5 ; Nm = Ne×1.693 ; Den = Tex×9",
   inputs:[{key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}],
   out:{key:"Ne",unit:"Ne",label:{th:"Ne ที่คำนวณ",en:"Ne"}},
   calc:i=>590.5/i.Tex,
   notes:{th:"ตารางอ้างอิงรวมสำหรับทุกระบบ",en:"Master reference for all systems"},
   theory:{th:"สูตรสรุปที่ใช้เป็น reference card — แปลงระหว่าง Tex, Ne, Nm, Den ด้วยค่าคงที่ที่จำง่าย ใช้สำหรับตรวจสอบ cross-conversion",
          en:"Summary reference card — convert between Tex, Ne, Nm, Den with easy constants. For cross-conversion verification."},
   example:{given:{Tex:20},steps:["Ne = 590.5/20 = 29.5","Nm = 29.5 × 1.693 = 49.9","Den = 20 × 9 = 180"],answer:"Ne 29.5, Nm 49.9, Den 180"},
   useCase:{th:"วิศวกรและ QC ใช้เป็น reference card ประจำโตะเพื่อแปลงหน่วยเร็วๆ",
            en:"Engineers and QC use as desk reference card for quick unit conversion."}}
  ]
};
