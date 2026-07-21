/* ============================================================
   เล่ม 5: QC Laboratory / ห้องทดสอบคุณภาพ  (30 สูตร)
   ============================================================ */
VOL5 = {
  id:"v5", n:5,
  title:{th:"การตรวจสอบคุณภาพ (QC Laboratory)", en:"QC Laboratory"},
  desc:{th:"ทดสอบผ้า เส้นด้าย สี ความคงทน ค่าเฉลี่ย SD, CV% AQL สถิติ",
        en:"Fabric & yarn testing, colourfastness, stats, AQL sampling"},
  formulas:[
  // 1 — Stats
  {id:"q5.1", name:{th:"ค่าเฉลี่ย (Mean)",en:"Mean"},
   eq:"x̄ = Σx ÷ n",
   inputs:[
     {key:"sum",label:{th:"ผลรวม",en:"Sum"},unit:"",default:250},
     {key:"n",label:{th:"จำนวน",en:"Count"},unit:"",default:10}
   ],
   out:{key:"m",unit:"",label:{th:"Mean",en:"Mean"}},
   calc:i=>i.sum/i.n,notes:{}},

  // 2
  {id:"q5.2", name:{th:"Standard Deviation",en:"Standard Deviation"},
   eq:"σ = √(Σ(x−x̄)² / (n−1))",
   inputs:[
     {key:"s",label:{th:"Σ(x−x̄)²",en:"Sum sq diff"},unit:"",default:15},
     {key:"n",label:{th:"n",en:"n"},unit:"",default:10}
   ],
   out:{key:"sd",unit:"",label:{th:"SD",en:"SD"}},
   calc:i=>Math.sqrt(i.s/(i.n-1)),notes:{}},

  // 3
  {id:"q5.3", name:{th:"Coefficient of Variation %",en:"CV %"},
   eq:"CV% = σ ÷ x̄ × 100",
   inputs:[
     {key:"sd",label:{th:"SD",en:"SD"},unit:"",default:1.3},
     {key:"m",label:{th:"Mean",en:"Mean"},unit:"",default:25}
   ],
   out:{key:"cv",unit:"%",label:{th:"CV%",en:"CV%"}},
   calc:i=>i.sd/i.m*100,notes:{}},

  // 4
  {id:"q5.4", name:{th:"Range",en:"Range"},
   eq:"R = Max − Min",
   inputs:[
     {key:"mx",label:{th:"Max",en:"Max"},unit:"",default:30},
     {key:"mn",label:{th:"Min",en:"Min"},unit:"",default:20}
   ],
   out:{key:"r",unit:"",label:{th:"Range",en:"Range"}},
   calc:i=>i.mx-i.mn,notes:{}},

  // 5
  {id:"q5.5", name:{th:"Variance",en:"Variance"},
   eq:"σ² = Σ(x−x̄)² / n",
   inputs:[
     {key:"s",label:{th:"Σ(x−x̄)²",en:"Sum sq"},unit:"",default:15},
     {key:"n",label:{th:"n",en:"n"},unit:"",default:10}
   ],
   out:{key:"v",unit:"",label:{th:"σ²",en:"Variance"}},
   calc:i=>i.s/i.n,notes:{}},

  // 6 — Tensile
  {id:"q5.6", name:{th:"Tensile Strength (Grab)",en:"Tensile Strength"},
   eq:"σ = F ÷ A",
   inputs:[
     {key:"F",label:{th:"แรง",en:"Force"},unit:"N",default:500},
     {key:"A",label:{th:"พื้นที่",en:"Area"},unit:"mm²",default:50}
   ],
   out:{key:"s",unit:"N/mm²",label:{th:"Strength",en:"Strength"}},
   calc:i=>i.F/i.A,notes:{}},

  // 7
  {id:"q5.7", name:{th:"Tearing Strength",en:"Tear Strength"},
   eq:"Tear = F_avg × factor",
   inputs:[
     {key:"F",label:{th:"F หน้าจีบ",en:"Force"},unit:"N",default:20},
     {key:"f",label:{th:"Factor",en:"Factor"},unit:"",default:2}
   ],
   out:{key:"t",unit:"N",label:{th:"Tear",en:"Tear"}},
   calc:i=>i.F*i.f,notes:{}},

  // 8
  {id:"q5.8", name:{th:"Bursting Strength (Diaphragm)",en:"Bursting Strength"},
   eq:"P(kPa) = F ÷ Area",
   inputs:[
     {key:"F",label:{th:"F",en:"Force"},unit:"N",default:800},
     {key:"A",label:{th:"A",en:"Area"},unit:"cm²",default:10}
   ],
   out:{key:"p",unit:"kPa",label:{th:"Burst",en:"Burst"}},
   calc:i=>i.F/i.A*10,notes:{}},

  // 9
  {id:"q5.9", name:{th:"Pilling Grade",en:"Pilling Grade"},
   eq:"Grade = Σ(grade×sample) ÷ n",
   inputs:[
     {key:"g1",label:{th:"G1",en:"G1"},unit:"",default:4},
     {key:"g2",label:{th:"G2",en:"G2"},unit:"",default:3},
     {key:"g3",label:{th:"G3",en:"G3"},unit:"",default:4}
   ],
   out:{key:"g",unit:"",label:{th:"Pilling",en:"Pilling"}},
   calc:i=>(i.g1+i.g2+i.g3)/3,notes:{}},

  // 10
  {id:"q5.10", name:{th:"Pilling Rating (5-grade)",en:"Pilling (5-grade)"},
   eq:"Rating = 5 − (n_pills × factor)",
   inputs:[
     {key:"n",label:{th:"Pills",en:"Pills"},unit:"",default:5},
     {key:"f",label:{th:"Factor",en:"Factor"},unit:"",default:0.3}
   ],
   out:{key:"r",unit:"",label:{th:"Rating",en:"Rating"}},
   calc:i=>Math.max(1,5-i.n*i.f),notes:{}},

  // 11 — Color difference
  {id:"q5.11", name:{th:"ΔE (CIELAB)",en:"ΔE CIELAB"},
   eq:"ΔE = √(ΔL² + Δa² + Δb²)",
   inputs:[
     {key:"dL",label:{th:"ΔL",en:"dL"},unit:"",default:0.8},
     {key:"da",label:{th:"Δa",en:"da"},unit:"",default:0.6},
     {key:"db",label:{th:"Δb",en:"db"},unit:"",default:0.4}
   ],
   out:{key:"de",unit:"",label:{th:"ΔE",en:"dE"}},
   calc:i=>Math.sqrt(i.dL**2+i.da**2+i.db**2),
   notes:{th:"<1 = close",en:"<1 = close"}},

  // 12
  {id:"q5.12", name:{th:"ΔE CMC (2:1)",en:"ΔE CMC"},
   eq:"ΔE_CMC = ΔE × factor(CMC ratio)",
   inputs:[
     {key:"de",label:{th:"ΔE",en:"dE"},unit:"",default:1.2},
     {key:"f",label:{th:"Factor",en:"Factor"},unit:"",default:1.0}
   ],
   out:{key:"d",unit:"",label:{th:"ΔE CMC",en:"dE CMC"}},
   calc:i=>i.de*i.f,notes:{}},

  // 13
  {id:"q5.13", name:{th:"Metamerism Index",en:"Metamerism Index"},
   eq:"MI = ΔE_D65 − ΔE_A",
   inputs:[
     {key:"a",label:{th:"ΔE D65",en:"D65"},unit:"",default:0.5},
     {key:"b",label:{th:"ΔE A",en:"A"},unit:"",default:1.2}
   ],
   out:{key:"m",unit:"",label:{th:"MI",en:"MI"}},
   calc:i=>Math.abs(i.a-i.b),
   notes:{th:"MI<0.5 = ใช้ได้",en:"MI<0.5 = OK"}},

  // 14 — Wash fastness
  {id:"q5.14", name:{th:"Wash Fastness (Grey Scale)",en:"Wash Fastness"},
   eq:"Grade = 5 − (ΔE_stain ÷ 2)",
   inputs:[{key:"de",label:{th:"ΔE stain",en:"dE stain"},unit:"",default:2.5}],
   out:{key:"g",unit:"",label:{th:"Grade",en:"Grade"}},
   calc:i=>Math.max(1,5-i.de/2),notes:{}},

  // 15
  {id:"q5.15", name:{th:"Perspiration Fastness",en:"Perspiration Fastness"},
   eq:"Grade = (Acid + Alkali) ÷ 2",
   inputs:[
     {key:"a",label:{th:"Acid",en:"Acid"},unit:"",default:4},
     {key:"b",label:{th:"Alkali",en:"Alkali"},unit:"",default:3}
   ],
   out:{key:"g",unit:"",label:{th:"Grade",en:"Grade"}},
   calc:i=>(i.a+i.b)/2,notes:{}},

  // 16 — Dimensional stability
  {id:"q5.16", name:{th:"Dimensional Change %",en:"Dimensional Change"},
   eq:"DC% = (L_after − L_before) ÷ L_before × 100",
   inputs:[
     {key:"La",label:{th:"L หลัง",en:"After"},unit:"cm",default:98},
     {key:"Lb",label:{th:"L ก่อน",en:"Before"},unit:"cm",default:100}
   ],
   out:{key:"dc",unit:"%",label:{th:"DC%",en:"DC%"}},
   calc:i=>(i.La-i.Lb)/i.Lb*100,notes:{}},

  // 17
  {id:"q5.17", name:{th:"Shrinkage (Length) %",en:"Shrinkage %"},
   eq:"Shrink% = (B − A) ÷ B × 100",
   inputs:[
     {key:"B",label:{th:"ก่อนซัก",en:"Before"},unit:"cm",default:50},
     {key:"A",label:{th:"หลังซัก",en:"After"},unit:"cm",default:47}
   ],
   out:{key:"s",unit:"%",label:{th:"Shrinkage",en:"Shrinkage"}},
   calc:i=>(i.B-i.A)/i.B*100,notes:{}},

  // 18 — Air/water permeability
  {id:"q5.18", name:{th:"Air Permeability",en:"Air Permeability"},
   eq:"AP = Q ÷ A (at ΔP)",
   inputs:[
     {key:"Q",label:{th:"Air flow",en:"Q"},unit:"cm³/s",default:200},
     {key:"A",label:{th:"A",en:"Area"},unit:"cm²",default:20}
   ],
   out:{key:"ap",unit:"cm³/cm²·s",label:{th:"AP",en:"AP"}},
   calc:i=>i.Q/i.A,notes:{}},

  // 19
  {id:"q5.19", name:{th:"Water Vapour Transmission",en:"WVT"},
   eq:"WVT = ΔW ÷ (A × t)",
   inputs:[
     {key:"dW",label:{th:"W เปลี่ยน",en:"dW"},unit:"g",default:2},
     {key:"A",label:{th:"A",en:"Area"},unit:"m²",default:0.005},
     {key:"t",label:{th:"t",en:"Time"},unit:"h",default:24}
   ],
   out:{key:"w",unit:"g/m²·h",label:{th:"WVT",en:"WVT"}},
   calc:i=>i.dW/(i.A*i.t),notes:{}},

  // 20
  {id:"q5.20", name:{th:"Spray Test Rating",en:"Spray Test"},
   eq:"Rating = 100 − (% wet)",
   inputs:[{key:"w",label:{th:"wet%",en:"Wet"},unit:"%",default:20}],
   out:{key:"r",unit:"%",label:{th:"Rating",en:"Rating"}},
   calc:i=>100-i.w,notes:{}},

  // 21 — GSM check
  {id:"q5.21", name:{th:"GSM (GSM Cutter 100cm²)",en:"GSM Check"},
   eq:"GSM = W(g) × 100",
   inputs:[{key:"W",label:{th:"W 100cm²",en:"100cm² wt"},unit:"g",default:1.85}],
   out:{key:"g",unit:"g/m²",label:{th:"GSM",en:"GSM"}},
   calc:i=>i.W*100,notes:{}},

  // 22
  {id:"q5.22", name:{th:"GSM Tolerance",en:"GSM Tolerance"},
   eq:"Tol = (Actual − Spec) ÷ Spec × 100",
   inputs:[
     {key:"a",label:{th:"Actual",en:"Actual"},unit:"g/m²",default:182},
     {key:"s",label:{th:"Spec",en:"Spec"},unit:"g/m²",default:180}
   ],
   out:{key:"t",unit:"%",label:{th:"Tol%",en:"Tol"}},
   calc:i=>(i.a-i.s)/i.s*100,notes:{}},

  // 23 — AQL sampling
  {id:"q5.23", name:{th:"Sample Size (AQL)",en:"Sample Size (AQL 2.5)"},
   desc:{th:"MIL-STD-105E Level II",en:"Single normal"},
   eq:"n = table_lookup(Lot, AQL)",
   inputs:[
     {key:"lot",label:{th:"Lot size",en:"Lot"},unit:"",default:1000}
   ],
   out:{key:"n",unit:"",label:{th:"Sample size",en:"n"}},
   calc:i=>{ if(i.lot<=8)return 5; if(i.lot<=50)return 8; if(i.lot<=280)return 32; if(i.lot<=1200)return 80; if(i.lot<=3200)return 125; if(i.lot<=10000)return 200; return 315;},
   notes:{th:"AQL 2.5 single normal Level II",en:"AQL 2.5 Level II"}},

  // 24
  {id:"q5.24", name:{th:"Acceptance / Rejection (AQL)",en:"Accept/Reject"},
   desc:{th:"AQL 2.5",en:"AQL 2.5 limits"},
   eq:"Result = defects ≤ Acc?",
   inputs:[
     {key:"n",label:{th:"Sample size",en:"n"},unit:"",default:80},
     {key:"d",label:{th:"Defects",en:"Defects"},unit:"",default:5}
   ],
   out:{key:"r",unit:"",label:{th:"Result",en:"Result"}},
   calc:i=>{
     const acc = {5:0,8:0,13:1,20:1,32:2,50:3,80:5,125:7,200:10,315:14,500:21}[i.n] ?? 5;
     return i.d<=acc ? "ACCEPT" : "REJECT";
   },notes:{}},

  // 25 — Defect rate
  {id:"q5.25", name:{th:"Defect Rate %",en:"Defect Rate"},
   eq:"DR% = Defects ÷ Total × 100",
   inputs:[
     {key:"d",label:{th:"Defects",en:"Defects"},unit:"",default:15},
     {key:"t",label:{th:"Total",en:"Total"},unit:"",default:1000}
   ],
   out:{key:"r",unit:"%",label:{th:"DR%",en:"DR%"}},
   calc:i=>i.d/i.t*100,notes:{}},

  // 26
  {id:"q5.26", name:{th:"DPMO",en:"Defects per Million"},
   eq:"DPMO = Defects × 10⁶ ÷ (units × opps)",
   inputs:[
     {key:"d",label:{th:"Defects",en:"Defects"},unit:"",default:10},
     {key:"u",label:{th:"Units",en:"Units"},unit:"",default:1000},
     {key:"o",label:{th:"Opportunities",en:"Opps"},unit:"",default:5}
   ],
   out:{key:"dpmo",unit:"dpmo",label:{th:"DPMO",en:"DPMO"}},
   calc:i=>i.d*1e6/(i.u*i.o),notes:{}},

  // 27
  {id:"q5.27", name:{th:"Cp",en:"Process Capability Cp"},
   eq:"Cp = (USL − LSL) ÷ (6σ)",
   inputs:[
     {key:"USL",label:{th:"USL",en:"USL"},unit:"",default:200},
     {key:"LSL",label:{th:"LSL",en:"LSL"},unit:"",default:160},
     {key:"sd",label:{th:"σ",en:"σ"},unit:"",default:5}
   ],
   out:{key:"cp",unit:"",label:{th:"Cp",en:"Cp"}},
   calc:i=>(i.USL-i.LSL)/(6*i.sd),
   notes:{th:"Cp ≥ 1.33 ดี",en:"Cp≥1.33 = good"}},

  // 28
  {id:"q5.28", name:{th:"Cpk",en:"Cpk"},
   eq:"Cpk = min((USL−x̄),(x̄−LSL)) ÷ 3σ",
   inputs:[
     {key:"USL",label:{th:"USL",en:"USL"},unit:"",default:200},
     {key:"LSL",label:{th:"LSL",en:"LSL"},unit:"",default:160},
     {key:"m",label:{th:"x̄",en:"Mean"},unit:"",default:180},
     {key:"sd",label:{th:"σ",en:"σ"},unit:"",default:5}
   ],
   out:{key:"cpk",unit:"",label:{th:"Cpk",en:"Cpk"}},
   calc:i=>Math.min((i.USL-i.m),(i.m-i.LSL))/(3*i.sd),notes:{}},

  // 29
  {id:"q5.29", name:{th:"Colour Matching Function (XYZ)",en:"XYZ Tristimulus"},
   eq:"X = Σ(R·S·x̄·Δλ)",
   inputs:[
     {key:"R",label:{th:"R",en:"R"},unit:"",default:0.5},
     {key:"S",label:{th:"S",en:"S"},unit:"",default:100},
     {key:"x",label:{th:"x̄",en:"x bar"},unit:"",default:1.0},
     {key:"dl",label:{th:"Δλ",en:"dl"},unit:"nm",default:10}
   ],
   out:{key:"X",unit:"",label:{th:"X",en:"X"}},
   calc:i=>i.R*i.S*i.x*i.dl,notes:{}},

  // 30
  {id:"q5.30", name:{th:"Four-Point Inspection",en:"4-Point Inspection"},
   desc:{th:"ASTM D5430 — 100 yd²",en:"Per 100 sq yd"},
   eq:"Pts/100yd² = Total points × 100 × 36 ÷ (W_in × L_yd)",
   inputs:[
     {key:"p",label:{th:"คะแนนรวม",en:"Total pts"},unit:"",default:20},
     {key:"W",label:{th:"กว้าง",en:"Width"},unit:"in",default:60},
     {key:"L",label:{th:"ยาว",en:"Length"},unit:"yd",default:100}
   ],
   out:{key:"pp",unit:"pts/100yd²",label:{th:"คะแนน",en:"Points"}},
   calc:i=>i.p*100*36/(i.W*i.L),
   notes:{th:"ผ่านถ้า <40 คะแนน",en:"Pass < 40"}}
  ]
};
