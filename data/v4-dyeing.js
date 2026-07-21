/* ============================================================
   เล่ม 4: Dyeing & Finishing / การย้อมและฟินิชชิ่ง  (40 สูตร)
   ============================================================ */
VOL4 = {
  id:"v4", n:4,
  title:{th:"การย้อมและฟินิชชิ่ง (Dyeing & Finishing)", en:"Dyeing & Finishing"},
  desc:{th:"Liquor ratio, สี % owf, pH, สารเคมี, ฟินิช, shrinkage, การอบ",
        en:"Liquor ratio, % owf, pH, chemicals, finishing, shrinkage, curing"},
  formulas:[
  // 1
  {id:"d4.1", name:{th:"Liquor Ratio (MLR)",en:"Material-to-Liquor Ratio"},
   eq:"MLR = 1 : (V_water ÷ W_fabric)",
   inputs:[
     {key:"V",label:{th:"ปริมาตรน้ำ",en:"Water"},unit:"L",default:5000},
     {key:"W",label:{th:"น้ำหนักผ้า",en:"Fabric"},unit:"kg",default:250}
   ],
   out:{key:"r",unit:"",label:{th:"MLR",en:"MLR (1:x)"}},
   calc:i=>i.V/i.W,notes:{}},

  // 2
  {id:"d4.2", name:{th:"Dye Quantity (% owf)",en:"Dye Quantity (% owf)"},
   desc:{th:"% น้ำหนักสีต่อน้ำหนักผ้า",en:"Percentage on weight of fabric"},
   eq:"Dye(g) = W_fabric(g) × %owf ÷ 100",
   inputs:[
     {key:"W",label:{th:"W ผ้า",en:"Fabric"},unit:"kg",default:250},
     {key:"owf",label:{th:"% owf",en:"% owf"},unit:"%",default:2}
   ],
   out:{key:"d",unit:"kg",label:{th:"ปริมาณสี",en:"Dye"}},
   calc:i=>i.W*i.owf/100,notes:{}},

  // 3
  {id:"d4.3", name:{th:"Salt Quantity (g/L)",en:"Salt (g/L)"},
   eq:"Salt(kg) = Concentration(g/L) × V(L) ÷ 1000",
   inputs:[
     {key:"c",label:{th:"ความเข้มข้น",en:"Conc"},unit:"g/L",default:40},
     {key:"V",label:{th:"ปริมาตร",en:"Volume"},unit:"L",default:5000}
   ],
   out:{key:"s",unit:"kg",label:{th:"Salt",en:"Salt"}},
   calc:i=>i.c*i.V/1000,notes:{}},

  // 4
  {id:"d4.4", name:{th:"Soda Ash Quantity",en:"Soda Ash"},
   eq:"Soda(kg) = Conc(g/L) × V(L) ÷ 1000",
   inputs:[
     {key:"c",label:{th:"Conc",en:"Conc"},unit:"g/L",default:15},
     {key:"V",label:{th:"V",en:"Volume"},unit:"L",default:5000}
   ],
   out:{key:"s",unit:"kg",label:{th:"Soda Ash",en:"Soda ash"}},
   calc:i=>i.c*i.V/1000,notes:{}},

  // 5
  {id:"d4.5", name:{th:"Total Water Required",en:"Total Bath Volume"},
   eq:"V = W × MLR",
   inputs:[
     {key:"W",label:{th:"W ผ้า",en:"Fabric"},unit:"kg",default:250},
     {key:"MLR",label:{th:"MLR",en:"MLR"},unit:"",default:20}
   ],
   out:{key:"V",unit:"L",label:{th:"น้ำ",en:"Water"}},
   calc:i=>i.W*i.MLR,notes:{}},

  // 6
  {id:"d4.6", name:{th:"Dye Bath Volume Adjustment",en:"Bath Volume Adjustment"},
   eq:"V_add = V_target − V_present",
   inputs:[
     {key:"Vt",label:{th:"V เป้าหมาย",en:"Target"},unit:"L",default:5000},
     {key:"Vp",label:{th:"V ปัจจุบัน",en:"Present"},unit:"L",default:4500}
   ],
   out:{key:"V",unit:"L",label:{th:"V เพิ่ม",en:"Add"}},
   calc:i=>i.Vt-i.Vp,notes:{}},

  // 7
  {id:"d4.7", name:{th:"Shade Depth (K/S)",en:"Shade Depth K/S"},
   desc:{th:"Kubelka-Munk",en:"Colour strength"},
   eq:"K/S = (1 − R)² ÷ (2 × R)",
   inputs:[{key:"R",label:{th:"Reflectance",en:"Reflectance"},unit:"",default:0.15}],
   out:{key:"ks",unit:"",label:{th:"K/S",en:"K/S"}},
   calc:i=>Math.pow(1-i.R,2)/(2*i.R),notes:{}},

  // 8
  {id:"d4.8", name:{th:"Colour Difference (ΔE)",en:"Colour Difference ΔE CMC"},
   desc:{th:"ระยะสี Lab",en:"Lab distance"},
   eq:"ΔE = √(ΔL² + Δa² + Δb²)",
   inputs:[
     {key:"dL",label:{th:"ΔL",en:"dL"},unit:"",default:1.2},
     {key:"da",label:{th:"Δa",en:"da"},unit:"",default:0.5},
     {key:"db",label:{th:"Δb",en:"db"},unit:"",default:0.8}
   ],
   out:{key:"de",unit:"",label:{th:"ΔE",en:"dE"}},
   calc:i=>Math.sqrt(i.dL*i.dL+i.da*i.da+i.db*i.db),
   notes:{th:"ΔE < 1 ใกล้เคียงมาก",en:"ΔE<1 = very close"}},

  // 9
  {id:"d4.9", name:{th:"pH from H⁺",en:"pH"},
   eq:"pH = −log₁₀[H⁺]",
   inputs:[{key:"H",label:{th:"[H⁺] mol/L",en:"[H+]"},unit:"mol/L",default:0.0001}],
   out:{key:"pH",unit:"",label:{th:"pH",en:"pH"}},
   calc:i=>-Math.log10(i.H),notes:{}},

  // 10
  {id:"d4.10", name:{th:"[H⁺] from pH",en:"[H⁺] from pH"},
   eq:"[H⁺] = 10^−pH",
   inputs:[{key:"pH",label:{th:"pH",en:"pH"},unit:"",default:7}],
   out:{key:"H",unit:"mol/L",label:{th:"[H⁺]",en:"[H+]"}},
   calc:i=>Math.pow(10,-i.pH),notes:{}},

  // 11
  {id:"d4.11", name:{th:"Temperature (°C → °F)",en:"°C to °F"},
   eq:"°F = °C × 9/5 + 32",
   inputs:[{key:"C",label:{th:"°C",en:"°C"},unit:"°C",default:100}],
   out:{key:"F",unit:"°F",label:{th:"°F",en:"°F"}},
   calc:i=>i.C*9/5+32,notes:{}},

  // 12
  {id:"d4.12", name:{th:"Dye Fixation %",en:"Dye Fixation %"},
   eq:"Fix% = (Dye fixed ÷ Dye applied) × 100",
   inputs:[
     {key:"df",label:{th:"Dye fixed",en:"Fixed"},unit:"g",default:4.5},
     {key:"da",label:{th:"Dye applied",en:"Applied"},unit:"g",default:5}
   ],
   out:{key:"f",unit:"%",label:{th:"Fixation",en:"Fixation"}},
   calc:i=>i.df/i.da*100,notes:{}},

  // 13
  {id:"d4.13", name:{th:"Exhaustion %",en:"Dye Exhaustion %"},
   eq:"Exh% = (Dye_initial − Dye_final) ÷ Dye_initial × 100",
   inputs:[
     {key:"di",label:{th:"Dye เริ่มต้น",en:"Initial"},unit:"g/L",default:5},
     {key:"df",label:{th:"Dye เหลือ",en:"Final"},unit:"g/L",default:0.5}
   ],
   out:{key:"e",unit:"%",label:{th:"Exhaustion",en:"Exhaustion"}},
   calc:i=>(i.di-i.df)/i.di*100,notes:{}},

  // 14
  {id:"d4.14", name:{th:"Wash Fastness Rating",en:"Wash Fastness Rating"},
   eq:"Rating = Σ(grade×staining) ÷ n",
   inputs:[
     {key:"g1",label:{th:"Grade 1",en:"G1"},unit:"",default:4},
     {key:"g2",label:{th:"Grade 2",en:"G2"},unit:"",default:4},
     {key:"g3",label:{th:"Grade 3",en:"G3"},unit:"",default:3}
   ],
   out:{key:"r",unit:"",label:{th:"Avg",en:"Avg"}},
   calc:i=>(i.g1+i.g2+i.g3)/3,
   notes:{th:"5 = ดีมาก, 1 = แย่",en:"5 best, 1 worst"}},

  // 15
  {id:"d4.15", name:{th:"Drying Time (Convective)",en:"Drying Time"},
   eq:"t = (W_water × Lv) ÷ (h × A × ΔT)",
   inputs:[
     {key:"W",label:{th:"W น้ำ",en:"Water"},unit:"kg",default:5},
     {key:"Lv",label:{th:"Latent heat",en:"Latent heat"},unit:"kJ/kg",default:2260},
     {key:"h",label:{th:"h coef",en:"h"},unit:"kJ/m²·K·h",default:120},
     {key:"A",label:{th:"Area",en:"Area"},unit:"m²",default:10},
     {key:"dT",label:{th:"ΔT",en:"dT"},unit:"K",default:80}
   ],
   out:{key:"t",unit:"h",label:{th:"เวลาอบ",en:"Drying time"}},
   calc:i=>(i.W*i.Lv)/(i.h*i.A*i.dT),notes:{}},

  // 16
  {id:"d4.16", name:{th:"Moisture After Drying",en:"Moisture After Drying"},
   eq:"M% = (W_final − W_dry) ÷ W_dry × 100",
   inputs:[
     {key:"Wf",label:{th:"W หลังอบ",en:"Final"},unit:"kg",default:108},
     {key:"Wd",label:{th:"W แห้ง",en:"Dry"},unit:"kg",default:100}
   ],
   out:{key:"m",unit:"%",label:{th:"Moisture",en:"Moisture"}},
   calc:i=>(i.Wf-i.Wd)/i.Wd*100,notes:{}},

  // 17
  {id:"d4.17", name:{th:"Stenter Overfeed %",en:"Stenter Overfeed %"},
   desc:{th:"ควบคุมการหดตัว",en:"Shrinkage control"},
   eq:"OF% = (L_in − L_out) ÷ L_in × 100",
   inputs:[
     {key:"Li",label:{th:"L เข้า",en:"In"},unit:"m",default:100},
     {key:"Lo",label:{th:"L ออก",en:"Out"},unit:"m",default:96}
   ],
   out:{key:"o",unit:"%",label:{th:"Overfeed",en:"Overfeed"}},
   calc:i=>(i.Li-i.Lo)/i.Li*100,notes:{}},

  // 18
  {id:"d4.18", name:{th:"Stenter Speed (m/min)",en:"Stenter Speed"},
   eq:"v = Length ÷ Residence time",
   inputs:[
     {key:"L",label:{th:"ความยาว chamber",en:"Chamber"},unit:"m",default:30},
     {key:"t",label:{th:"เวลาอยู่",en:"Residence"},unit:"min",default:2}
   ],
   out:{key:"v",unit:"m/min",label:{th:"Speed",en:"Speed"}},
   calc:i=>i.L/i.t,notes:{}},

  // 19
  {id:"d4.19", name:{th:"Curing Temperature × Time",en:"Curing Recipe"},
   desc:{th:"เทียบผล cross-linking",en:"Equivalence"},
   eq:"Effect ∝ T × t",
   inputs:[
     {key:"T",label:{th:"T",en:"Temp"},unit:"°C",default:150},
     {key:"t",label:{th:"t",en:"Time"},unit:"min",default:5}
   ],
   out:{key:"e",unit:"",label:{th:"Cure Index",en:"Index"}},
   calc:i=>i.T*i.t,
   notes:{th:"150°C×5min ≈ 180°C×2min",en:"Trade-off"}},

  // 20
  {id:"d4.20", name:{th:"Resin Add-on %",en:"Resin Add-on %"},
   eq:"Add-on% = W_resin ÷ W_fabric × 100",
   inputs:[
     {key:"Wr",label:{th:"W resin",en:"Resin"},unit:"g",default:30},
     {key:"Wf",label:{th:"W fabric",en:"Fabric"},unit:"g",default:1000}
   ],
   out:{key:"a",unit:"%",label:{th:"Add-on",en:"Add-on"}},
   calc:i=>i.Wr/i.Wf*100,notes:{}},

  // 21
  {id:"d4.21", name:{th:"WPU (Wet Pick-up) %",en:"Wet Pick-up %"},
   eq:"WPU% = (W_wet − W_dry) ÷ W_dry × 100",
   inputs:[
     {key:"Ww",label:{th:"W เปียก",en:"Wet"},unit:"g",default:180},
     {key:"Wd",label:{th:"W แห้ง",en:"Dry"},unit:"g",default:100}
   ],
   out:{key:"w",unit:"%",label:{th:"WPU",en:"WPU"}},
   calc:i=>(i.Ww-i.Wd)/i.Wd*100,notes:{}},

  // 22
  {id:"d4.22", name:{th:"Softener Concentration",en:"Softener Conc"},
   eq:"C(g/L) = W_softener(g) ÷ V_bath(L)",
   inputs:[
     {key:"W",label:{th:"W softener",en:"Softener"},unit:"g",default:500},
     {key:"V",label:{th:"V bath",en:"Bath"},unit:"L",default:500}
   ],
   out:{key:"c",unit:"g/L",label:{th:"Conc",en:"Conc"}},
   calc:i=>i.W/i.V,notes:{}},

  // 23
  {id:"d4.23", name:{th:"Finishing Recipe Cost",en:"Finishing Cost"},
   eq:"Cost = Σ(chemical × price)",
   inputs:[
     {key:"r",label:{th:"Resin ฿",en:"Resin"},unit:"฿",default:5},
     {key:"s",label:{th:"Softener ฿",en:"Softener"},unit:"฿",default:3},
     {key:"c",label:{th:"Catalyst ฿",en:"Catalyst"},unit:"฿",default:1}
   ],
   out:{key:"t",unit:"฿/kg",label:{th:"Cost/kg",en:"Cost/kg"}},
   calc:i=>i.r+i.s+i.c,notes:{}},

  // 24
  {id:"d4.24", name:{th:"Shade % for Sample",en:"Shade % for Sample"},
   desc:{th:"% สำหรับ lab dip",en:"Lab dip %"},
   eq:"Dye(mL) = %owf × W(g) ÷ (stock% × 10)",
   inputs:[
     {key:"owf",label:{th:"% owf",en:"% owf"},unit:"%",default:2},
     {key:"W",label:{th:"W sample",en:"Sample"},unit:"g",default:5},
     {key:"st",label:{th:"Stock%",en:"Stock"},unit:"%",default:1}
   ],
   out:{key:"d",unit:"mL",label:{th:"Dye vol",en:"Dye vol"}},
   calc:i=>i.owf*i.W/(i.st*10),notes:{}},

  // 25
  {id:"d4.25", name:{th:"Water Hardness (mg/L CaCO₃)",en:"Water Hardness"},
   eq:"Hardness = Ca×2.497 + Mg×4.118",
   inputs:[
     {key:"Ca",label:{th:"Ca mg/L",en:"Ca"},unit:"mg/L",default:40},
     {key:"Mg",label:{th:"Mg mg/L",en:"Mg"},unit:"mg/L",default:10}
   ],
   out:{key:"h",unit:"mg/L CaCO₃",label:{th:"Hardness",en:"Hardness"}},
   calc:i=>i.Ca*2.497+i.Mg*4.118,
   notes:{th:"<60 นุ่ม, >180 แข็ง",en:"<60 soft, >180 hard"}},

  // 26
  {id:"d4.26", name:{th:"Salt Concentration Final",en:"Final Salt Conc"},
   eq:"C_final = (C₁V₁ + C₂V₂) ÷ (V₁+V₂)",
   inputs:[
     {key:"C1",label:{th:"C₁",en:"C1"},unit:"g/L",default:40},
     {key:"V1",label:{th:"V₁",en:"V1"},unit:"L",default:5000},
     {key:"C2",label:{th:"C₂",en:"C2"},unit:"g/L",default:0},
     {key:"V2",label:{th:"V₂",en:"V2"},unit:"L",default:1000}
   ],
   out:{key:"c",unit:"g/L",label:{th:"C final",en:"C final"}},
   calc:i=>(i.C1*i.V1+i.C2*i.V2)/(i.V1+i.V2),notes:{}},

  // 27
  {id:"d4.27", name:{th:"Steam Consumption (kg)",en:"Steam Consumption"},
   eq:"Steam(kg) = Q(kJ) ÷ Lv",
   inputs:[
     {key:"Q",label:{th:"Q",en:"Heat"},unit:"kJ",default:2260000},
     {key:"Lv",label:{th:"Latent heat",en:"Latent"},unit:"kJ/kg",default:2260}
   ],
   out:{key:"s",unit:"kg",label:{th:"Steam",en:"Steam"}},
   calc:i=>i.Q/i.Lv,notes:{}},

  // 28
  {id:"d4.28", name:{th:"Heat Energy (kJ)",en:"Heat Required"},
   eq:"Q = m × Cp × ΔT",
   inputs:[
     {key:"m",label:{th:"m",en:"Mass"},unit:"kg",default:5000},
     {key:"Cp",label:{th:"Cp",en:"Cp"},unit:"kJ/kg·K",default:4.18},
     {key:"dT",label:{th:"ΔT",en:"dT"},unit:"K",default:80}
   ],
   out:{key:"Q",unit:"kJ",label:{th:"Q",en:"Q"}},
   calc:i=>i.m*i.Cp*i.dT,notes:{}},

  // 29
  {id:"d4.29", name:{th:"Dyeing Time Calculation",en:"Dyeing Time"},
   eq:"t = (Ramp + Hold + Cool) × stages",
   inputs:[
     {key:"ramp",label:{th:"Ramp",en:"Ramp"},unit:"min",default:30},
     {key:"hold",label:{th:"Hold",en:"Hold"},unit:"min",default:45},
     {key:"cool",label:{th:"Cool",en:"Cool"},unit:"min",default:20}
   ],
   out:{key:"t",unit:"min",label:{th:"Time",en:"Time"}},
   calc:i=>i.ramp+i.hold+i.cool,notes:{}},

  // 30
  {id:"d4.30", name:{th:"Production per Shift (Dyeing)",en:"Dyeing Production"},
   eq:"Batches = Shift(min) ÷ Cycle(min)",
   inputs:[
     {key:"s",label:{th:"Shift",en:"Shift"},unit:"min",default:480},
     {key:"c",label:{th:"Cycle",en:"Cycle"},unit:"min",default:180}
   ],
   out:{key:"b",unit:"batches",label:{th:"Batches",en:"Batches"}},
   calc:i=>i.s/i.c,notes:{}},

  // 31
  {id:"d4.31", name:{th:"Padding Solution Concentration",en:"Padding Conc"},
   eq:"C_pad = C_bath × WPU%",
   inputs:[
     {key:"Cb",label:{th:"C bath",en:"Bath"},unit:"g/L",default:50},
     {key:"WPU",label:{th:"WPU%",en:"WPU"},unit:"%",default:80}
   ],
   out:{key:"c",unit:"g/kg",label:{th:"C pad",en:"C pad"}},
   calc:i=>i.Cb*i.WPU/100,notes:{}},

  // 32
  {id:"d4.32", name:{th:"Yield % of Fabric",en:"Fabric Yield %"},
   desc:{th:"% น้ำหนักหลังฟินิช",en:"Weight after finish"},
   eq:"Y% = W_out ÷ W_in × 100",
   inputs:[
     {key:"Wo",label:{th:"W ออก",en:"Out"},unit:"kg",default:960},
     {key:"Wi",label:{th:"W เข้า",en:"In"},unit:"kg",default:1000}
   ],
   out:{key:"y",unit:"%",label:{th:"Yield",en:"Yield"}},
   calc:i=>i.Wo/i.Wi*100,notes:{}},

  // 33
  {id:"d4.33", name:{th:"Bath Temperature Ramp Rate",en:"Ramp Rate"},
   eq:"Ramp = ΔT ÷ t",
   inputs:[
     {key:"dT",label:{th:"ΔT",en:"dT"},unit:"°C",default:80},
     {key:"t",label:{th:"t",en:"Time"},unit:"min",default:30}
   ],
   out:{key:"r",unit:"°C/min",label:{th:"Ramp",en:"Ramp"}},
   calc:i=>i.dT/i.t,notes:{}},

  // 34
  {id:"d4.34", name:{th:"pH of Mixture",en:"pH of Mixture"},
   desc:{th:"Approximate dilution",en:"Dilution"},
   eq:"pH₂ = pH₁ − log₁₀(V_total ÷ V_acid)",
   inputs:[
     {key:"pH1",label:{th:"pH 1",en:"pH1"},unit:"",default:2},
     {key:"Va",label:{th:"V acid",en:"Acid"},unit:"L",default:1},
     {key:"Vt",label:{th:"V total",en:"Total"},unit:"L",default:100}
   ],
   out:{key:"pH",unit:"",label:{th:"pH ผสม",en:"pH mix"}},
   calc:i=>i.pH1-Math.log10(i.Vt/i.Va),notes:{}},

  // 35
  {id:"d4.35", name:{th:"Brightness Index (ISO)",en:"Brightness"},
   eq:"B% = Reflectance at 457nm × 100",
   inputs:[{key:"R",label:{th:"R 457nm",en:"R 457"},unit:"",default:0.85}],
   out:{key:"b",unit:"%",label:{th:"Brightness",en:"Brightness"}},
   calc:i=>i.R*100,notes:{}},

  // 36
  {id:"d4.36", name:{th:"Migration Index",en:"Migration Index"},
   eq:"MI = (C_top − C_bottom) ÷ (C_top + C_bottom) × 100",
   inputs:[
     {key:"Ct",label:{th:"C หน้า",en:"Top"},unit:"",default:5.5},
     {key:"Cb",label:{th:"C หลัง",en:"Bottom"},unit:"",default:4.5}
   ],
   out:{key:"mi",unit:"%",label:{th:"MI",en:"MI"}},
   calc:i=>(i.Ct-i.Cb)/(i.Ct+i.Cb)*100,notes:{}},

  // 37
  {id:"d4.37", name:{th:"Solidity of Shade (Rubbing)",en:"Rubbing Fastness"},
   eq:"Grade = 5 − (ΔE_stained ÷ 1.5)",
   inputs:[{key:"de",label:{th:"ΔE stained",en:"dE"},unit:"",default:3}],
   out:{key:"g",unit:"",label:{th:"Grade",en:"Grade"}},
   calc:i=>Math.max(1,5-i.de/1.5),notes:{}},

  // 38
  {id:"d4.38", name:{th:"Light Fastness (Blue Scale)",en:"Light Fastness"},
   eq:"Grade = Log(exposure hrs ÷ base)",
   inputs:[{key:"h",label:{th:"Hours",en:"Exposure hrs"},unit:"h",default:40}],
   out:{key:"g",unit:"",label:{th:"Grade",en:"Grade"}},
   calc:i=>Math.min(8,Math.max(1,Math.log2(i.h/5))),
   notes:{th:"1–8 (8 = ดีมาก)",en:"1–8"}},

  // 39
  {id:"d4.39", name:{th:"Cost of Dye per kg Fabric",en:"Dye Cost per kg"},
   eq:"Cost = Σ(Dye kg × Price/kg)",
   inputs:[
     {key:"d",label:{th:"Dye kg",en:"Dye kg"},unit:"kg",default:0.05},
     {key:"p",label:{th:"Price",en:"Price"},unit:"$/kg",default:50}
   ],
   out:{key:"c",unit:"$/kg fabric",label:{th:"Cost",en:"Cost"}},
   calc:i=>i.d*i.p,notes:{}},

  // 40
  {id:"d4.40", name:{th:"Water Consumption per kg",en:"Water/kg"},
   eq:"Water(kg) = Σ(bath × MLR)",
   inputs:[
     {key:"baths",label:{th:"จำนวน bath",en:"Baths"},unit:"",default:5},
     {key:"MLR",label:{th:"MLR",en:"MLR"},unit:"",default:10}
   ],
   out:{key:"w",unit:"L/kg",label:{th:"Water",en:"Water"}},
   calc:i=>i.baths*i.MLR,notes:{}}
  ]
};
