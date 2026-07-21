/* ============================================================
   เล่ม 2: Circular Knitting / เครื่องถักวงกลม  (60 สูตร)
   ============================================================ */
VOL2 = {
  id:"v2", n:2,
  title:{th:"เครื่องถักวงกลม (Circular Knitting)", en:"Circular Knitting"},
  desc:{th:"เครื่องถักวงกลม — ความเร็ว ผลผลิต GSM ความหนา ความยาวรอบ การเดินสี การตั้งเครื่อง",
        en:"Machine speed, production, GSM, thickness, loop length, cam setting"},
  formulas:[
  // 1 Machine speed & production
  {id:"k2.1", name:{th:"Machine Speed (RPM) → Needle/Min",en:"Needles/min"},
   desc:{th:"จำนวนเข็ม/นาที = RPM × Feeders × Needles",en:"Stitch rate per minute"},
   eq:"Stitch/min = RPM × F(feeders)",
   inputs:[
     {key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:28},
     {key:"F",label:{th:"จำนวน Feeder",en:"Feeders"},unit:"",default:90}
   ],
   out:{key:"s",unit:"st/min",label:{th:"Stitch/min",en:"Stitch/min"}},
   calc:i=>i.RPM*i.F,notes:{}},

  // 2
  {id:"k2.2", name:{th:"Theoretical Production",en:"Theoretical Production"},
   desc:{th:"สมมุติไม่หยุด",en:"No stoppage"},
   eq:"P(kg/h) = (N × L × RPM × F × 60) ÷ (Tex × 10⁶)",
   inputs:[
     {key:"N",label:{th:"Needles",en:"Needles"},unit:"",default:1800},
     {key:"L",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3},
     {key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:28},
     {key:"F",label:{th:"Feeders",en:"Feeders"},unit:"",default:90},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"P",unit:"kg/h",label:{th:"ผลผลิตทฤษฎี",en:"Theoretical"}},
   calc:i=>i.N*i.L*i.RPM*i.F*60/(i.Tex*1e6),notes:{}},

  // 3
  {id:"k2.3", name:{th:"Actual Production (efficiency)",en:"Actual Production"},
   eq:"P_act = P_theo × η%",
   inputs:[
     {key:"Pt",label:{th:"P ทฤษฎี",en:"Theo. prod"},unit:"kg/h",default:16},
     {key:"eff",label:{th:"Efficiency",en:"Efficiency"},unit:"%",default:85}
   ],
   out:{key:"Pa",unit:"kg/h",label:{th:"ผลผลิตจริง",en:"Actual"}},
   calc:i=>i.Pt*i.eff/100,notes:{}},

  // 4
  {id:"k2.4", name:{th:"Efficiency %",en:"Machine Efficiency"},
   eq:"η% = (Actual run time ÷ Available time) × 100",
   inputs:[
     {key:"run",label:{th:"เวลาทำงาน",en:"Run time"},unit:"min",default:480},
     {key:"av",label:{th:"เวลาทั้งหมด",en:"Available"},unit:"min",default:600}
   ],
   out:{key:"e",unit:"%",label:{th:"Efficiency",en:"Efficiency"}},
   calc:i=>i.run/i.av*100,notes:{}},

  // 5
  {id:"k2.5", name:{th:"Machines Stopped (Stoppage) %",en:"Stoppage %"},
   eq:"Stop% = 100 − η%",
   inputs:[{key:"e",label:{th:"Efficiency",en:"Efficiency"},unit:"%",default:85}],
   out:{key:"s",unit:"%",label:{th:"Stoppage",en:"Stoppage"}},
   calc:i=>100-i.e,notes:{}},

  // 6 — GSM / weight
  {id:"k2.6", name:{th:"GSM (Gram/m²)",en:"GSM"},
   desc:{th:"น้ำหนักผ้า 1 ตร.ม.",en:"Fabric weight per square metre"},
   eq:"GSM = W(g) ÷ (L(m) × W_fab(m))",
   inputs:[
     {key:"W",label:{th:"น้ำหนักตัวอย่าง",en:"Sample weight"},unit:"g",default:5},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:0.1},
     {key:"Wf",label:{th:"ความกว้าง",en:"Width"},unit:"m",default:0.1}
   ],
   out:{key:"gsm",unit:"g/m²",label:{th:"GSM",en:"GSM"}},
   calc:i=>i.W/(i.L*i.Wf),notes:{}},

  // 7
  {id:"k2.7", name:{th:"GSM จาก Loop length & Tex",en:"GSM Theoretical"},
   eq:"GSM = (Tex × L) ÷ (w × c) ",
   inputs:[
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20},
     {key:"L",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3},
     {key:"w",label:{th:"Wales spacing",en:"Wale pitch"},unit:"mm",default:0.5},
     {key:"c",label:{th:"Course spacing",en:"Course pitch"},unit:"mm",default:0.6}
   ],
   out:{key:"gsm",unit:"g/m²",label:{th:"GSM ทฤษฎี",en:"GSM"}},
   calc:i=>(i.Tex*i.L)/(i.w*i.c),notes:{}},

  // 8
  {id:"k2.8", name:{th:"GSM Cutter (รูปวงกลม)",en:"GSM from Circular Cut"},
   desc:{th:"ตัวตัด 100 cm²",en:"100 cm² cutter"},
   eq:"GSM = W(g) × 100",
   inputs:[{key:"W",label:{th:"น้ำหนัก 100cm²",en:"100cm² wt"},unit:"g",default:1.8}],
   out:{key:"gsm",unit:"g/m²",label:{th:"GSM",en:"GSM"}},
   calc:i=>i.W*100,notes:{}},

  // 9
  {id:"k2.9", name:{th:"GSM แปลง → ออนซ์/หลา²",en:"GSM → oz/yd²"},
   eq:"oz/yd² = GSM ÷ 33.906",
   inputs:[{key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180}],
   out:{key:"oz",unit:"oz/yd²",label:{th:"oz/yd²",en:"oz/yd²"}},
   calc:i=>i.gsm/33.906,notes:{}},

  // 10
  {id:"k2.10", name:{th:"GSM แปลง oz/yd² → GSM",en:"oz/yd² → GSM"},
   eq:"GSM = oz/yd² × 33.906",
   inputs:[{key:"oz",label:{th:"oz/yd²",en:"oz/yd²"},unit:"oz/yd²",default:5.3}],
   out:{key:"gsm",unit:"g/m²",label:{th:"GSM",en:"GSM"}},
   calc:i=>i.oz*33.906,notes:{}},

  // 11 — Wales/Courses
  {id:"k2.11", name:{th:" Wales per cm (WPC)",en:"Wales per cm"},
   eq:"WPC = Wales ÷ 5 cm",
   inputs:[
     {key:"w",label:{th:"จำนวน Wales/5cm",en:"Wales in 5cm"},unit:"",default:25},
     {key:"L",label:{th:"ความยาววัด",en:"Length"},unit:"cm",default:5}
   ],
   out:{key:"wpc",unit:"/cm",label:{th:"WPC",en:"WPC"}},
   calc:i=>i.w/i.L,notes:{}},

  // 12
  {id:"k2.12", name:{th:"Courses per cm (CPC)",en:"Courses per cm"},
   eq:"CPC = Courses ÷ 5 cm",
   inputs:[
     {key:"c",label:{th:"จำนวน Courses/5cm",en:"Courses in 5cm"},unit:"",default:30},
     {key:"L",label:{th:"ความยาววัด",en:"Length"},unit:"cm",default:5}
   ],
   out:{key:"cpc",unit:"/cm",label:{th:"CPC",en:"CPC"}},
   calc:i=>i.c/i.L,notes:{}},

  // 13
  {id:"k2.13", name:{th:"Stitch Density (K)",en:"Stitch Density"},
   eq:"K = WPC × CPC",
   inputs:[
     {key:"wpc",label:{th:"WPC",en:"WPC"},unit:"/cm",default:5},
     {key:"cpc",label:{th:"CPC",en:"CPC"},unit:"/cm",default:6}
   ],
   out:{key:"K",unit:"/cm²",label:{th:"Density",en:"Density"}},
   calc:i=>i.wpc*i.cpc,notes:{}},

  // 14
  {id:"k2.14", name:{th:"Stitch Length (Loop Length)",en:"Stitch Length"},
   eq:"l = (gsm × w × c) ÷ Tex  (in mm)",
   inputs:[
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180},
     {key:"w",label:{th:"Wale pitch",en:"Wale pitch"},unit:"mm",default:0.5},
     {key:"c",label:{th:"Course pitch",en:"Course pitch"},unit:"mm",default:0.6},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"l",unit:"mm",label:{th:"Loop length",en:"Loop length"}},
   calc:i=>i.gsm*i.w*i.c/i.Tex,notes:{}},

  // 15
  {id:"k2.15", name:{th:"Tightness Factor (K)",en:"Tightness Factor"},
   desc:{th:"ความหนาแน่นผ้า",en:"Fabric tightness"},
   eq:"K = √Tex ÷ l(mm)",
   inputs:[
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20},
     {key:"l",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3}
   ],
   out:{key:"k",unit:"",label:{th:"Tightness",en:"TF"}},
   calc:i=>Math.sqrt(i.Tex)/i.l,
   notes:{th:"ทั่วไป 1.4–1.6",en:"Typical 1.4–1.6"}},

  // 16
  {id:"k2.16", name:{th:"Cover Factor",en:"Cover Factor"},
   eq:"CF = (WPC + CPC) × √Tex / 30",
   inputs:[
     {key:"wpc",label:{th:"WPC",en:"WPC"},unit:"/cm",default:5},
     {key:"cpc",label:{th:"CPC",en:"CPC"},unit:"/cm",default:6},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"cf",unit:"",label:{th:"Cover Factor",en:"CF"}},
   calc:i=>(i.wpc+i.cpc)*Math.sqrt(i.Tex)/30,notes:{}},

  // 17 — machine spec
  {id:"k2.17", name:{th:"Machine Gauge (Needles/inch)",en:"Machine Gauge"},
   desc:{th:"จำนวนเข็ม/นิ้ว",en:"Needles per inch"},
   eq:"G = N ÷ (π × D(in))",
   inputs:[
     {key:"N",label:{th:"Total needles",en:"Needles"},unit:"",default:1224},
     {key:"D",label:{th:"เส้นผ่าน Dia",en:"Diameter"},unit:"in",default:26}
   ],
   out:{key:"G",unit:"npi",label:{th:"Gauge",en:"Gauge"}},
   calc:i=>i.N/(Math.PI*i.D),notes:{}},

  // 18
  {id:"k2.18", name:{th:"Total Needles from Gauge",en:"Needles from Gauge"},
   eq:"N = π × D(in) × G",
   inputs:[
     {key:"D",label:{th:"Dia",en:"Diameter"},unit:"in",default:30},
     {key:"G",label:{th:"Gauge",en:"Gauge"},unit:"npi",default:24}
   ],
   out:{key:"N",unit:"",label:{th:"Needles",en:"Needles"}},
   calc:i=>Math.PI*i.D*i.G,notes:{}},

  // 19
  {id:"k2.19", name:{th:"Circumference (m) จาก Dia(in)",en:"Machine Circumference"},
   eq:"C(m) = π × D(in) × 0.0254",
   inputs:[{key:"D",label:{th:"Dia",en:"Diameter"},unit:"in",default:30}],
   out:{key:"C",unit:"m",label:{th:"เส้นรอบ",en:"Circumference"}},
   calc:i=>Math.PI*i.D*0.0254,notes:{}},

  // 20
  {id:"k2.20", name:{th:"Course/min จาก Feeders",en:"Courses per minute"},
   eq:"Course/min = RPM × F",
   inputs:[
     {key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:28},
     {key:"F",label:{th:"Feeders",en:"Feeders"},unit:"",default:90}
   ],
   out:{key:"cm",unit:"c/min",label:{th:"Course/min",en:"Course/min"}},
   calc:i=>i.RPM*i.F,notes:{}},

  // 21
  {id:"k2.21", name:{th:"Fabric Length (m/h)",en:"Fabric Length per hour"},
   eq:"L = Course/min × 60 ÷ CPC",
   inputs:[
     {key:"cm",label:{th:"Course/min",en:"Course/min"},unit:"",default:2520},
     {key:"cpc",label:{th:"CPC",en:"CPC"},unit:"/cm",default:12}
   ],
   out:{key:"L",unit:"m/h",label:{th:"ความยาว/ชม.",en:"Length/h"}},
   calc:i=>i.cm*60/i.cpc/100,notes:{}},

  // 22
  {id:"k2.22", name:{th:"Fabric Weight per Roll",en:"Fabric Weight per Roll"},
   eq:"W(kg) = GSM × L(m) × W(m) ÷ 1000",
   inputs:[
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:50},
     {key:"Wf",label:{th:"ความกว้าง",en:"Width"},unit:"m",default:1.5}
   ],
   out:{key:"W",unit:"kg",label:{th:"น้ำหนัก",en:"Weight"}},
   calc:i=>i.gsm*i.L*i.Wf/1000,notes:{}},

  // 23 — yarn consumption
  {id:"k2.23", name:{th:"Yarn Consumption per kg Fabric",en:"Yarn per kg Fabric"},
   eq:"Yarn(kg) = Fabric(kg) × (1 + Wastage%)",
   inputs:[
     {key:"fw",label:{th:"น้ำหนักผ้า",en:"Fabric wt"},unit:"kg",default:1},
     {key:"w",label:{th:"เปอร์เซ็นต์เสีย",en:"Wastage"},unit:"%",default:3}
   ],
   out:{key:"y",unit:"kg",label:{th:"เส้นด้ายที่ต้องการ",en:"Yarn req"}},
   calc:i=>i.fw*(1+i.w/100),notes:{}},

  // 24
  {id:"k2.24", name:{th:"Yarn Length per Course",en:"Yarn Length per Course"},
   eq:"Y_c = l × N_needles",
   inputs:[
     {key:"l",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3},
     {key:"N",label:{th:"Needles",en:"Needles"},unit:"",default:2000}
   ],
   out:{key:"yc",unit:"m",label:{th:"เส้นด้าย/Course",en:"Yarn/course"}},
   calc:i=>i.l*i.N/1000,notes:{}},

  // 25 — yarn length per roll
  {id:"k2.25", name:{th:"Yarn Length Required (m)",en:"Total Yarn Length"},
   eq:"L_y = Fabric(m) × GSM × W_fab(m) × 1000 ÷ Tex",
   inputs:[
     {key:"Lf",label:{th:"ความยาวผ้า",en:"Fabric length"},unit:"m",default:50},
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180},
     {key:"Wf",label:{th:"ความกว้างผ้า",en:"Fabric width"},unit:"m",default:1.5},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"Ly",unit:"m",label:{th:"ความยาวเส้นด้าย",en:"Yarn length"}},
   calc:i=>i.Lf*i.gsm*i.Wf*1000/i.Tex,notes:{}},

  // 26 — fabric width
  {id:"k2.26", name:{th:"Tubular Fabric Width",en:"Tubular Fabric Width"},
   desc:{th:"ความกว้างก่อนตัด",en:"Before slitting"},
   eq:"W(m) = π × D(in) × 0.0254",
   inputs:[{key:"D",label:{th:"Dia",en:"Diameter"},unit:"in",default:30}],
   out:{key:"W",unit:"m",label:{th:"ความกว้างท่อน",en:"Tubular width"}},
   calc:i=>Math.PI*i.D*0.0254,notes:{}},

  // 27
  {id:"k2.27", name:{th:"Open Width (หลัง slitting)",en:"Open Width"},
   eq:"W_open = 2 × W_tubular × (1 − shrinkage)",
   inputs:[
     {key:"Wt",label:{th:"ความกว้างท่อน",en:"Tubular"},unit:"m",default:1.2},
     {key:"s",label:{th:"การหดตัว",en:"Shrinkage"},unit:"%",default:8}
   ],
   out:{key:"Wo",unit:"m",label:{th:"ความกว้างเปิด",en:"Open width"}},
   calc:i=>2*i.Wt*(1-i.s/100),notes:{}},

  // 28 — shrinkage
  {id:"k2.28", name:{th:"Length Shrinkage %",en:"Length Shrinkage"},
   eq:"Sh% = (L₀ − L₁) ÷ L₀ × 100",
   inputs:[
     {key:"L0",label:{th:"ความยาวก่อน",en:"Before"},unit:"cm",default:100},
     {key:"L1",label:{th:"ความยาวหลัง",en:"After"},unit:"cm",default:94}
   ],
   out:{key:"s",unit:"%",label:{th:"Shrinkage",en:"Shrinkage"}},
   calc:i=>(i.L0-i.L1)/i.L0*100,notes:{}},

  // 29
  {id:"k2.29", name:{th:"Width Shrinkage %",en:"Width Shrinkage"},
   eq:"Sh% = (W₀ − W₁) ÷ W₀ × 100",
   inputs:[
     {key:"W0",label:{th:"กว้างก่อน",en:"Before"},unit:"cm",default:180},
     {key:"W1",label:{th:"กว้างหลัง",en:"After"},unit:"cm",default:165}
   ],
   out:{key:"s",unit:"%",label:{th:"Shrinkage",en:"Shrinkage"}},
   calc:i=>(i.W0-i.W1)/i.W0*100,notes:{}},

  // 30 — GSM adjust
  {id:"k2.30", name:{th:"GSM ปรับตาม Loop length",en:"GSM Adjust by Loop Length"},
   eq:"GSM₂ = GSM₁ × (l₂ ÷ l₁)",
   inputs:[
     {key:"g1",label:{th:"GSM เดิม",en:"Old GSM"},unit:"g/m²",default:180},
     {key:"l1",label:{th:"Loop เดิม",en:"Old loop"},unit:"mm",default:3},
     {key:"l2",label:{th:"Loop ใหม่",en:"New loop"},unit:"mm",default:2.8}
   ],
   out:{key:"g2",unit:"g/m²",label:{th:"GSM ใหม่",en:"New GSM"}},
   calc:i=>i.g1*(i.l2/i.l1),notes:{}},

  // 31
  {id:"k2.31", name:{th:"Yarn Run-in (mm/rev)",en:"Yarn Run-in"},
   desc:{th:"ปริมาณเส้นด้ายต่อรอบ",en:"Yarn fed per revolution"},
   eq:"Run-in = L_loop × N_feeders_per_rev",
   inputs:[
     {key:"l",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3},
     {key:"n",label:{th:"Feeder/rev",en:"Feeds/rev"},unit:"",default:1}
   ],
   out:{key:"r",unit:"mm/rev",label:{th:"Run-in",en:"Run-in"}},
   calc:i=>i.l*i.n,notes:{}},

  // 32
  {id:"k2.32", name:{th:"Fabric Thickness (Theoretical)",en:"Fabric Thickness"},
   eq:"t(mm) = (Tex ÷ 280.2)² × 4",
   inputs:[{key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}],
   out:{key:"t",unit:"mm",label:{th:"ความหนา",en:"Thickness"}},
   calc:i=>Math.pow(i.Tex/280.2,2)*4,notes:{}},

  // 33 — fabric faults
  {id:"k2.33", name:{th:"Faults per m²",en:"Faults per Square Metre"},
   eq:"F/m² = Total faults ÷ Area(m²)",
   inputs:[
     {key:"f",label:{th:"Faults ทั้งหมด",en:"Faults"},unit:"",default:8},
     {key:"a",label:{th:"พื้นที่",en:"Area"},unit:"m²",default:50}
   ],
   out:{key:"fpm",unit:"/m²",label:{th:"Faults/m²",en:"Faults/m²"}},
   calc:i=>i.f/i.a,notes:{}},

  // 34
  {id:"k2.34", name:{th:"Penalty Points (4-Point System)",en:"4-Point System"},
   desc:{th:"ASTM D5430",en:"Per 100 yd²"},
   eq:"PP = Σ(points × fault size)",
   inputs:[
     {key:"p3",label:{th:"3-9 inch",en:"3-9 in"},unit:"pts",default:5},
     {key:"p9",label:{th:"9-inch+",en:"9 in+"},unit:"pts",default:2}
   ],
   out:{key:"pp",unit:"pts",label:{th:"Total points",en:"Total"}},
   calc:i=>i.p3*1+i.p9*4,notes:{}},

  // 35 — Colour / striping
  {id:"k2.35", name:{th:"Striping Feeders Required",en:"Striping Feeders"},
   eq:"Feeders = Colours × Feeds_per_course",
   inputs:[
     {key:"c",label:{th:"จำนวนสี",en:"Colours"},unit:"",default:4},
     {key:"f",label:{th:"Feeds/course",en:"Feeds/course"},unit:"",default:1}
   ],
   out:{key:"F",unit:"",label:{th:"Feeders",en:"Feeders"}},
   calc:i=>i.c*i.f,notes:{}},

  // 36
  {id:"k2.36", name:{th:"Section Length per Colour (m)",en:"Section Length per Colour"},
   eq:"L = Length_total ÷ No_colours",
   inputs:[
     {key:"Lt",label:{th:"ความยาวรวม",en:"Total length"},unit:"m",default:100},
     {key:"n",label:{th:"จำนวนสี",en:"No. of colours"},unit:"",default:4}
   ],
   out:{key:"L",unit:"m",label:{th:"ความยาว/สี",en:"Length/colour"}},
   calc:i=>i.Lt/i.n,notes:{}},

  // 37 — production target
  {id:"k2.37", name:{th:"Production Target (kg/day)",en:"Production Target"},
   eq:"Target = P(kg/h) × Hours × η",
   inputs:[
     {key:"P",label:{th:"ผลผลิต",en:"Output"},unit:"kg/h",default:15},
     {key:"h",label:{th:"ชั่วโมง",en:"Hours"},unit:"h",default:24},
     {key:"e",label:{th:"Efficiency",en:"Efficiency"},unit:"%",default:85}
   ],
   out:{key:"t",unit:"kg/day",label:{th:"เป้าหมาย",en:"Target"}},
   calc:i=>i.P*i.h*i.e/100,notes:{}},

  // 38 — OEE
  {id:"k2.38", name:{th:"OEE",en:"OEE"},
   eq:"OEE = Avail% × Perf% × Qual%",
   inputs:[
     {key:"a",label:{th:"Availability",en:"Avail"},unit:"%",default:90},
     {key:"p",label:{th:"Performance",en:"Perf"},unit:"%",default:95},
     {key:"q",label:{th:"Quality",en:"Quality"},unit:"%",default:98}
   ],
   out:{key:"oee",unit:"%",label:{th:"OEE",en:"OEE"}},
   calc:i=>i.a*i.p*i.q/10000,notes:{}},

  // 39
  {id:"k2.39", name:{th:"Availability %",en:"Availability"},
   eq:"A% = (Run time ÷ Planned time) × 100",
   inputs:[
     {key:"r",label:{th:"Run time",en:"Run time"},unit:"min",default:450},
     {key:"p",label:{th:"Planned time",en:"Planned"},unit:"min",default:480}
   ],
   out:{key:"a",unit:"%",label:{th:"Availability",en:"Availability"}},
   calc:i=>i.r/i.p*100,notes:{}},

  // 40
  {id:"k2.40", name:{th:"Performance %",en:"Performance"},
   eq:"P% = (Actual cycle ÷ Ideal cycle) × 100",
   inputs:[
     {key:"a",label:{th:"Actual",en:"Actual"},unit:"s",default:2.2},
     {key:"id",label:{th:"Ideal",en:"Ideal"},unit:"s",default:2.0}
   ],
   out:{key:"p",unit:"%",label:{th:"Performance",en:"Performance"}},
   calc:i=>i.id/i.a*100,notes:{}},

  // 41
  {id:"k2.41", name:{th:"Quality Rate %",en:"Quality Rate"},
   eq:"Q% = Good ÷ Total × 100",
   inputs:[
     {key:"g",label:{th:"Good",en:"Good"},unit:"",default:950},
     {key:"t",label:{th:"Total",en:"Total"},unit:"",default:1000}
   ],
   out:{key:"q",unit:"%",label:{th:"Quality",en:"Quality"}},
   calc:i=>i.g/i.t*100,notes:{}},

  // 42 — Conversion
  {id:"k2.42", name:{th:"kg จาก GSM/Length/Width",en:"kg from GSM"},
   eq:"kg = GSM × L(m) × W(m) ÷ 1000",
   inputs:[
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180},
     {key:"L",label:{th:"L",en:"Length"},unit:"m",default:100},
     {key:"W",label:{th:"W",en:"Width"},unit:"m",default:1.5}
   ],
   out:{key:"kg",unit:"kg",label:{th:"น้ำหนัก",en:"Weight"}},
   calc:i=>i.gsm*i.L*i.W/1000,notes:{}},

  // 43
  {id:"k2.43", name:{th:"Length จาก kg",en:"Length from kg"},
   eq:"L = kg × 1000 ÷ (GSM × W)",
   inputs:[
     {key:"kg",label:{th:"kg",en:"Weight"},unit:"kg",default:50},
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180},
     {key:"W",label:{th:"Width",en:"Width"},unit:"m",default:1.5}
   ],
   out:{key:"L",unit:"m",label:{th:"Length",en:"Length"}},
   calc:i=>i.kg*1000/(i.gsm*i.W),notes:{}},

  // 44 — Time
  {id:"k2.44", name:{th:"Time per Roll",en:"Time per Roll"},
   eq:"t = Roll length ÷ Production rate",
   inputs:[
     {key:"L",label:{th:"ความยาวม้วน",en:"Roll length"},unit:"m",default:50},
     {key:"r",label:{th:"อัตราผลิต",en:"Rate"},unit:"m/h",default:200}
   ],
   out:{key:"t",unit:"h",label:{th:"เวลา/ม้วน",en:"Time/roll"}},
   calc:i=>i.L/i.r,notes:{}},

  // 45
  {id:"k2.45", name:{th:"Rolls per Shift",en:"Rolls per Shift"},
   eq:"Rolls = Shift hours ÷ time/roll",
   inputs:[
     {key:"h",label:{th:"ชั่วโมงกะ",en:"Shift hrs"},unit:"h",default:8},
     {key:"t",label:{th:"เวลา/ม้วน",en:"Time/roll"},unit:"h",default:0.4}
   ],
   out:{key:"r",unit:"",label:{th:"ม้วน/กะ",en:"Rolls/shift"}},
   calc:i=>i.h/i.t,notes:{}},

  // 46 — Cam setting
  {id:"k2.46", name:{th:"Stitch Cam Depth (mm)",en:"Stitch Cam Depth"},
   desc:{th:"การตั้งมุม cam",en:"Cam angle setting"},
   eq:"d_cam = Loop length × k (machine factor)",
   inputs:[
     {key:"l",label:{th:"Loop length",en:"Loop length"},unit:"mm",default:3},
     {key:"k",label:{th:"k factor",en:"k factor"},unit:"",default:0.7}
   ],
   out:{key:"d",unit:"mm",label:{th:"Cam depth",en:"Cam depth"}},
   calc:i=>i.l*i.k,notes:{}},

  // 47
  {id:"k2.47", name:{th:"Yarn Tension (g)",en:"Yarn Tension"},
   desc:{th:"ความตึงเส้นด้าย",en:"Yarn tension in grams"},
   eq:"T = Tex × factor",
   inputs:[
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20},
     {key:"f",label:{th:"Factor",en:"Factor"},unit:"",default:1.5}
   ],
   out:{key:"T",unit:"g",label:{th:"Tension",en:"Tension"}},
   calc:i=>i.Tex*i.f,notes:{}},

  // 48 — interlock, rib
  {id:"k2.48", name:{th:"Rib GSM เทียบ Plain",en:"Rib vs Plain GSM"},
   desc:{th:"Rib 1×1 ≈ 1.5× plain",en:"Rib is heavier"},
   eq:"GSM_rib = GSM_plain × Structure Factor",
   inputs:[
     {key:"gp",label:{th:"GSM plain",en:"Plain GSM"},unit:"g/m²",default:120},
     {key:"f",label:{th:"Structure factor",en:"Factor"},unit:"",default:1.5}
   ],
   out:{key:"gr",unit:"g/m²",label:{th:"GSM Rib",en:"Rib GSM"}},
   calc:i=>i.gp*i.f,notes:{}},

  // 49
  {id:"k2.49", name:{th:"Plain → Interlock GSM",en:"Plain → Interlock"},
   eq:"GSM_interlock = GSM_plain × 2.1",
   inputs:[{key:"gp",label:{th:"GSM plain",en:"Plain GSM"},unit:"g/m²",default:120}],
   out:{key:"gi",unit:"g/m²",label:{th:"GSM Interlock",en:"Interlock GSM"}},
   calc:i=>i.gp*2.1,notes:{}},

  // 50 — Lycra
  {id:"k2.50", name:{th:"Lycra % in Fabric",en:"Lycra % Composition"},
   eq:"Lycra% = W_lycra ÷ W_total × 100",
   inputs:[
     {key:"wl",label:{th:"น้ำหนัก Lycra",en:"Lycra wt"},unit:"g",default:5},
     {key:"wt",label:{th:"น้ำหนักรวม",en:"Total wt"},unit:"g",default:100}
   ],
   out:{key:"p",unit:"%",label:{th:"%Lycra",en:"%Lycra"}},
   calc:i=>i.wl/i.wt*100,notes:{}},

  // 51
  {id:"k2.51", name:{th:"Lycra Draft %",en:"Lycra Draft %"},
   eq:"Draft% = (L_unstretched − L_fabric) ÷ L_unstretched × 100",
   inputs:[
     {key:"Lu",label:{th:"L ก่อนยืด",en:"Unstretched"},unit:"cm",default:50},
     {key:"Lf",label:{th:"L ในผ้า",en:"In fabric"},unit:"cm",default:200}
   ],
   out:{key:"d",unit:"%",label:{th:"Draft",en:"Draft"}},
   calc:i=>(i.Lf-i.Lu)/i.Lu*100,notes:{}},

  // 52 — cost
  {id:"k2.52", name:{th:"Knitting Cost per kg",en:"Knitting Cost per kg"},
   eq:"Cost = Machine rate ÷ Production",
   inputs:[
     {key:"mr",label:{th:"Rate/ชม.",en:"Machine rate"},unit:"฿/h",default:120},
     {key:"P",label:{th:"ผลผลิต",en:"Production"},unit:"kg/h",default:15}
   ],
   out:{key:"c",unit:"฿/kg",label:{th:"ต้นทุน",en:"Cost"}},
   calc:i=>i.mr/i.P,notes:{}},

  // 53 — Power
  {id:"k2.53", name:{th:"Power Consumption per kg",en:"kWh per kg"},
   eq:"kWh/kg = kW ÷ P",
   inputs:[
     {key:"kw",label:{th:"กำลังไฟ",en:"Power"},unit:"kW",default:5.5},
     {key:"P",label:{th:"ผลผลิต",en:"Production"},unit:"kg/h",default:15}
   ],
   out:{key:"e",unit:"kWh/kg",label:{th:"พลังงาน",en:"Energy"}},
   calc:i=>i.kw/i.P,notes:{}},

  // 54 — Stitch density relationship
  {id:"k2.54", name:{th:"Course/Wale Ratio",en:"Course/Wale Ratio"},
   eq:"C/W = CPC ÷ WPC",
   inputs:[
     {key:"cpc",label:{th:"CPC",en:"CPC"},unit:"/cm",default:15},
     {key:"wpc",label:{th:"WPC",en:"WPC"},unit:"/cm",default:12}
   ],
   out:{key:"r",unit:"",label:{th:"C/W Ratio",en:"C/W"}},
   calc:i=>i.cpc/i.wpc,notes:{}},

  // 55
  {id:"k2.55", name:{th:"Yarn Diameter Fit (Needle Hook)",en:"Needle Hook Capacity"},
   desc:{th:"7–9 ด้าย/ห้องแนะนำ",en:"Yarns per hook"},
   eq:"Capacity = hook_area ÷ yarn_section_area",
   inputs:[
     {key:"dh",label:{th:"Hook dia",en:"Hook dia"},unit:"mm",default:0.6},
     {key:"dy",label:{th:"Yarn dia",en:"Yarn dia"},unit:"mm",default:0.18}
   ],
   out:{key:"cap",unit:"",label:{th:"จำนวนเส้นด้าย",en:"Capacity"}},
   calc:i=>Math.pow(i.dh/i.dy,2)*0.7,notes:{}},

  // 56 — count for gauge
  {id:"k2.56", name:{th:"Yarn Count for Gauge (Rule of Thumb)",en:"Count for Gauge"},
   eq:"Ne ≈ G² ÷ 4",
   inputs:[{key:"G",label:{th:"Gauge",en:"Gauge"},unit:"npi",default:24}],
   out:{key:"Ne",unit:"Ne",label:{th:"Ne แนะนำ",en:"Suggested Ne"}},
   calc:i=>(i.G*i.G)/4,notes:{}},

  // 57
  {id:"k2.57", name:{th:"Yarn Tex สำหรับ Gauge",en:"Tex for Gauge"},
   eq:"Tex ≈ 1500 ÷ G",
   inputs:[{key:"G",label:{th:"Gauge",en:"Gauge"},unit:"npi",default:18}],
   out:{key:"Tex",unit:"tex",label:{th:"Tex แนะนำ",en:"Suggested"}},
   calc:i=>1500/i.G,notes:{}},

  // 58 — Plating
  {id:"k2.58", name:{th:"Plating Yarn Ratio",en:"Plating Ratio"},
   desc:{th:"อัตราเส้นหน้า/เส้นหลัง",en:"Face/back yarn ratio"},
   eq:"Ratio = L_face ÷ L_back",
   inputs:[
     {key:"lf",label:{th:"L หน้า",en:"Face length"},unit:"mm",default:3.2},
     {key:"lb",label:{th:"L หลัง",en:"Back length"},unit:"mm",default:2.8}
   ],
   out:{key:"r",unit:"",label:{th:"Plating ratio",en:"Ratio"}},
   calc:i=>i.lf/i.lb,notes:{}},

  // 59 — Jacquared
  {id:"k2.59", name:{th:"Jacquard Needle Selection %",en:"Jacquard Selection %"},
   eq:"Selected% = Active needles ÷ Total × 100",
   inputs:[
     {key:"a",label:{th:"Active needles",en:"Active"},unit:"",default:1200},
     {key:"t",label:{th:"Total needles",en:"Total"},unit:"",default:1800}
   ],
   out:{key:"p",unit:"%",label:{th:"% เลือก",en:"% selected"}},
   calc:i=>i.a/i.t*100,notes:{}},

  // 60 — Burshing/raising
  {id:"k2.60", name:{th:"Raising Production (m/min)",en:"Raising Production"},
   eq:"P = Fabric speed × Cycles",
   inputs:[
     {key:"v",label:{th:"Fabric speed",en:"Speed"},unit:"m/min",default:15},
     {key:"c",label:{th:"Cycles (passes)",en:"Cycles"},unit:"",default:1}
   ],
   out:{key:"P",unit:"m/min",label:{th:"Raising rate",en:"Raising rate"}},
   calc:i=>i.v*i.c,notes:{}}
  ]
};
