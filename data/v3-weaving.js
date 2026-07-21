/* ============================================================
   เล่ม 3: Weaving / เครื่องทอผ้า  (30 สูตร)
   ============================================================ */
VOL3 = {
  id:"v3", n:3,
  title:{th:"เครื่องทอผ้า (Weaving)", en:"Weaving"},
  desc:{th:"เตรียมเส้นด้าย การพันและขนาด (sizing) การทอ ผลผลิต เศษผ้า ความหนาแน่น",
        en:"Preparation, sizing, weaving, production, waste, density"},
  formulas:[
  // 1
  {id:"w3.1", name:{th:"Warp Weight",en:"Warp Weight"},
   eq:"W(kg) = (EPI × W(in) × L(m) × Tex) ÷ (39.37 × 1000)",
   inputs:[
     {key:"EPI",label:{th:"EPI",en:"EPI"},unit:"/in",default:100},
     {key:"W",label:{th:"ความกว้าง",en:"Width"},unit:"in",default:60},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"m",default:1000},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"W",unit:"kg",label:{th:"เส้นด้ายยืน",en:"Warp wt"}},
   calc:i=>i.EPI*i.W*i.L*i.Tex/(39.37*1000),notes:{}},

  // 2
  {id:"w3.2", name:{th:"Weft Weight",en:"Weft Weight"},
   eq:"W(kg) = (PPI × W(in) × L(yd) × Tex) ÷ (840 × Ne × 36 × 1)",
   inputs:[
     {key:"PPI",label:{th:"PPI",en:"PPI"},unit:"/in",default:60},
     {key:"W",label:{th:"กว้าง + fringe",en:"Reed width"},unit:"in",default:64},
     {key:"L",label:{th:"ความยาว",en:"Length"},unit:"yd",default:1100},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"W",unit:"kg",label:{th:"เส้นด้ายพุ่ง",en:"Weft wt"}},
   calc:i=>i.PPI*i.W*i.L*0.9144*i.Tex/(1000*39.37),notes:{}},

  // 3
  {id:"w3.3", name:{th:"Total Fabric Weight",en:"Total Fabric Weight"},
   eq:"Total = Warp + Weft",
   inputs:[
     {key:"wp",label:{th:"Warp kg",en:"Warp"},unit:"kg",default:30},
     {key:"wf",label:{th:"Weft kg",en:"Weft"},unit:"kg",default:20}
   ],
   out:{key:"t",unit:"kg",label:{th:"น้ำหนักรวม",en:"Total"}},
   calc:i=>i.wp+i.wf,notes:{}},

  // 4
  {id:"w3.4", name:{th:"GSM ของผ้าทอ",en:"Woven Fabric GSM"},
   eq:"GSM = (EPI×Tex_warp + PPI×Tex_weft) ÷ 25.4",
   inputs:[
     {key:"EPI",label:{th:"EPI",en:"EPI"},unit:"/in",default:100},
     {key:"Tw",label:{th:"Tex warp",en:"Warp Tex"},unit:"tex",default:20},
     {key:"PPI",label:{th:"PPI",en:"PPI"},unit:"/in",default:60},
     {key:"Tf",label:{th:"Tex weft",en:"Weft Tex"},unit:"tex",default:25}
   ],
   out:{key:"gsm",unit:"g/m²",label:{th:"GSM",en:"GSM"}},
   calc:i=>(i.EPI*i.Tw+i.PPI*i.Tf)/25.4,notes:{}},

  // 5
  {id:"w3.5", name:{th:"Cover Factor (Woven)",en:"Woven Cover Factor"},
   eq:"Kc = (EPI/√Ne_warp) + (PPI/√Ne_weft)",
   inputs:[
     {key:"EPI",label:{th:"EPI",en:"EPI"},unit:"/in",default:100},
     {key:"New",label:{th:"Ne warp",en:"Warp Ne"},unit:"Ne",default:40},
     {key:"PPI",label:{th:"PPI",en:"PPI"},unit:"/in",default:60},
     {key:"Nef",label:{th:"Ne weft",en:"Weft Ne"},unit:"Ne",default:30}
   ],
   out:{key:"K",unit:"",label:{th:"Cover factor",en:"Cover"}},
   calc:i=>i.EPI/Math.sqrt(i.New)+i.PPI/Math.sqrt(i.Nef),notes:{}},

  // 6
  {id:"w3.6", name:{th:"Weave Crimp % (Warp)",en:"Warp Crimp %"},
   eq:"C% = (L_yarn − L_fabric) ÷ L_fabric × 100",
   inputs:[
     {key:"Ly",label:{th:"ความยาวเส้นด้าย",en:"Yarn length"},unit:"cm",default:105},
     {key:"Lf",label:{th:"ความยาวผ้า",en:"Fabric length"},unit:"cm",default:100}
   ],
   out:{key:"c",unit:"%",label:{th:"Crimp",en:"Crimp"}},
   calc:i=>(i.Ly-i.Lf)/i.Lf*100,notes:{}},

  // 7
  {id:"w3.7", name:{th:"Weft Crimp %",en:"Weft Crimp %"},
   eq:"C% = (Reed width − Cloth width) ÷ Cloth width × 100",
   inputs:[
     {key:"R",label:{th:"Reed width",en:"Reed width"},unit:"in",default:64},
     {key:"C",label:{th:"Cloth width",en:"Cloth width"},unit:"in",default:60}
   ],
   out:{key:"c",unit:"%",label:{th:"Crimp",en:"Crimp"}},
   calc:i=>(i.R-i.C)/i.C*100,notes:{}},

  // 8
  {id:"w3.8", name:{th:"Ends per Dent",en:"Ends per Dent"},
   eq:"Ends/dent = Total ends ÷ (Reed width × Reed count)",
   inputs:[
     {key:"te",label:{th:"Ends ทั้งหมด",en:"Total ends"},unit:"",default:6000},
     {key:"R",label:{th:"Reed width",en:"Reed width"},unit:"in",default:64},
     {key:"rc",label:{th:"Reed count",en:"Reed count"},unit:"dents/in",default:100}
   ],
   out:{key:"e",unit:"/dent",label:{th:"Ends/dent",en:"Ends/dent"}},
   calc:i=>i.te/(i.R*i.rc),notes:{}},

  // 9
  {id:"w3.9", name:{th:"Total Ends จาก EPI",en:"Total Ends"},
   eq:"Ends = EPI × Reed width",
   inputs:[
     {key:"EPI",label:{th:"EPI",en:"EPI"},unit:"/in",default:100},
     {key:"W",label:{th:"Reed width",en:"Reed width"},unit:"in",default:64}
   ],
   out:{key:"e",unit:"",label:{th:"Ends",en:"Ends"}},
   calc:i=>i.EPI*i.W,notes:{}},

  // 10
  {id:"w3.10", name:{th:"Reed Count (Stockport)",en:"Reed Count (Stockport)"},
   desc:{th:"dents per 2 inch",en:"Dents per 2 in"},
   eq:"Reed# = dents per 2 inches",
   inputs:[{key:"d",label:{th:"Dents/2in",en:"Dents/2in"},unit:"",default:120}],
   out:{key:"r",unit:"",label:{th:"Reed #",en:"Reed"}},
   calc:i=>i.d,notes:{}},

  // 11
  {id:"w3.11", name:{th:"Warp Beam Length (Take-up)",en:"Warp Length with Take-up"},
   eq:"L_warp = L_fabric × (1 + Crimp%)",
   inputs:[
     {key:"Lf",label:{th:"ความยาวผ้า",en:"Fabric length"},unit:"m",default:1000},
     {key:"c",label:{th:"Crimp%",en:"Crimp"},unit:"%",default:5}
   ],
   out:{key:"Lw",unit:"m",label:{th:"Warp length",en:"Warp length"}},
   calc:i=>i.Lf*(1+i.c/100),notes:{}},

  // 12
  {id:"w3.12", name:{th:"Woven Production (m)",en:"Weaving Production (Length)"},
   eq:"P(m/h) = PPM × 60 ÷ (PPI × 39.37)",
   inputs:[
     {key:"PPM",label:{th:"Pick/min",en:"PPM"},unit:"ppm",default:650},
     {key:"PPI",label:{th:"PPI",en:"PPI"},unit:"/in",default:60}
   ],
   out:{key:"P",unit:"m/h",label:{th:"ผลผลิต",en:"Production"}},
   calc:i=>i.PPM*60/(i.PPI*39.37),notes:{}},

  // 13
  {id:"w3.13", name:{th:"Production with Efficiency",en:"Production with Efficiency"},
   eq:"P_act = P_theo × η",
   inputs:[
     {key:"Pt",label:{th:"P ทฤษฎี",en:"Theo"},unit:"m/h",default:16.4},
     {key:"e",label:{th:"Efficiency",en:"Efficiency"},unit:"%",default:90}
   ],
   out:{key:"Pa",unit:"m/h",label:{th:"ผลผลิตจริง",en:"Actual"}},
   calc:i=>i.Pt*i.e/100,notes:{}},

  // 14
  {id:"w3.14", name:{th:"Loom Production (kg/h)",en:"Loom Production (kg)"},
   eq:"kg/h = P(m/h) × W(m) × GSM ÷ 1000",
   inputs:[
     {key:"P",label:{th:"P m/h",en:"Prod m/h"},unit:"m/h",default:15},
     {key:"W",label:{th:"W",en:"Width"},unit:"m",default:1.5},
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180}
   ],
   out:{key:"k",unit:"kg/h",label:{th:"kg/h",en:"kg/h"}},
   calc:i=>i.P*i.W*i.gsm/1000,notes:{}},

  // 15
  {id:"w3.15", name:{th:"Sizing Solution Add-on %",en:"Size Add-on %"},
   desc:{th:"% น้ำยางบนเส้นด้ายยืน",en:"Size paste on warp"},
   eq:"Add-on% = (W_sized − W_unsized) ÷ W_unsized × 100",
   inputs:[
     {key:"Ws",label:{th:"หลัง size",en:"Sized"},unit:"kg",default:105},
     {key:"Wu",label:{th:"ก่อน size",en:"Unsized"},unit:"kg",default:100}
   ],
   out:{key:"a",unit:"%",label:{th:"Add-on",en:"Add-on"}},
   calc:i=>(i.Ws-i.Wu)/i.Wu*100,notes:{}},

  // 16
  {id:"w3.16", name:{th:"Size Pick-up %",en:"Size Pick-up %"},
   eq:"SPU% = W_size_solids ÷ W_warp × 100",
   inputs:[
     {key:"Ws",label:{th:"น้ำยาแห้ง",en:"Size solids"},unit:"kg",default:8},
     {key:"Ww",label:{th:"น้ำหนักยืน",en:"Warp"},unit:"kg",default:100}
   ],
   out:{key:"s",unit:"%",label:{th:"SPU",en:"SPU"}},
   calc:i=>i.Ws/i.Ww*100,notes:{}},

  // 17
  {id:"w3.17", name:{th:"Warp Sheet Density (Cone Count)",en:"Warp Creel Density"},
   eq:"Cones = Total ends ÷ Section ends/cone",
   inputs:[
     {key:"te",label:{th:"Ends ทั้งหมด",en:"Total ends"},unit:"",default:6000},
     {key:"e",label:{th:"Ends/cone",en:"Ends/cone"},unit:"",default:1}
   ],
   out:{key:"c",unit:"",label:{th:"Cones",en:"Cones"}},
   calc:i=>i.te/i.e,notes:{}},

  // 18
  {id:"w3.18", name:{th:"Section Warping Length",en:"Section Warping Length"},
   eq:"L = L_fabric × (1 + c%) + waste",
   inputs:[
     {key:"Lf",label:{th:"L ผ้า",en:"Fabric length"},unit:"m",default:1000},
     {key:"c",label:{th:"Crimp%",en:"Crimp"},unit:"%",default:5},
     {key:"w",label:{th:"เศษ",en:"Waste"},unit:"m",default:20}
   ],
   out:{key:"L",unit:"m",label:{th:"L ยืน",en:"Warp length"}},
   calc:i=>i.Lf*(1+i.c/100)+i.w,notes:{}},

  // 19
  {id:"w3.19", name:{th:"Take-up %",en:"Take-up %"},
   eq:"Take-up% = (L_warp − L_cloth) ÷ L_warp × 100",
   inputs:[
     {key:"Lw",label:{th:"L ยืน",en:"Warp"},unit:"m",default:1050},
     {key:"Lc",label:{th:"L ผ้า",en:"Cloth"},unit:"m",default:1000}
   ],
   out:{key:"t",unit:"%",label:{th:"Take-up",en:"Take-up"}},
   calc:i=>(i.Lw-i.Lc)/i.Lw*100,notes:{}},

  // 20
  {id:"w3.20", name:{th:"Loom Efficiency %",en:"Loom Efficiency"},
   eq:"η% = Actual picks ÷ Theoretical picks × 100",
   inputs:[
     {key:"a",label:{th:"Pick จริง",en:"Actual"},unit:"picks",default:540},
     {key:"t",label:{th:"Pick ทฤษฎี",en:"Theoretical"},unit:"picks",default:600}
   ],
   out:{key:"e",unit:"%",label:{th:"Efficiency",en:"Efficiency"}},
   calc:i=>i.a/i.t*100,notes:{}},

  // 21
  {id:"w3.21", name:{th:"Waste % in Sizing",en:"Sizing Waste %"},
   eq:"Waste% = (Yarn in − sized out) ÷ Yarn in × 100",
   inputs:[
     {key:"in",label:{th:"Yarn เข้า",en:"Yarn in"},unit:"kg",default:1000},
     {key:"out",label:{th:"Yarn ออก",en:"Sized out"},unit:"kg",default:980}
   ],
   out:{key:"w",unit:"%",label:{th:"Waste",en:"Waste"}},
   calc:i=>(i.in-i.out)/i.in*100,notes:{}},

  // 22
  {id:"w3.22", name:{th:"Beam Weight (Yarn + Beam)",en:"Beam Weight"},
   eq:"W_total = W_yarn + W_beam",
   inputs:[
     {key:"wy",label:{th:"Yarn kg",en:"Yarn"},unit:"kg",default:350},
     {key:"wb",label:{th:"Beam kg",en:"Beam"},unit:"kg",default:120}
   ],
   out:{key:"W",unit:"kg",label:{th:"น้ำหนักรวม",en:"Total"}},
   calc:i=>i.wy+i.wb,notes:{}},

  // 23
  {id:"w3.23", name:{th:"Warp Length per Beam (m)",en:"Warp Length per Beam"},
   eq:"L = Volume × Density × 1000 ÷ Tex",
   inputs:[
     {key:"V",label:{th:"ปริมาตร",en:"Volume"},unit:"m³",default:0.05},
     {key:"d",label:{th:"Density",en:"Density"},unit:"kg/m³",default:750},
     {key:"Tex",label:{th:"Tex",en:"Tex"},unit:"tex",default:20}
   ],
   out:{key:"L",unit:"m",label:{th:"L ยืน",en:"Warp L"}},
   calc:i=>i.V*i.d*1000/i.Tex*1000,notes:{}},

  // 24
  {id:"w3.24", name:{th:"Denting Plan",en:"Denting Plan"},
   eq:"Dents = Ends ÷ Ends/dent",
   inputs:[
     {key:"e",label:{th:"Ends",en:"Ends"},unit:"",default:6000},
     {key:"ed",label:{th:"Ends/dent",en:"Ends/dent"},unit:"",default:2}
   ],
   out:{key:"d",unit:"dents",label:{th:"Dents",en:"Dents"}},
   calc:i=>i.e/i.ed,notes:{}},

  // 25
  {id:"w3.25", name:{th:"Loom Stop/100 Picks",en:"Stops per 100 Picks"},
   eq:"Stops = Stops × 100 ÷ Total picks",
   inputs:[
     {key:"s",label:{th:"จำนวนหยุด",en:"Stops"},unit:"",default:10},
     {key:"t",label:{th:"Pick ทั้งหมด",en:"Total picks"},unit:"",default:50000}
   ],
   out:{key:"s100",unit:"/100",label:{th:"Stops/100",en:"Stops/100"}},
   calc:i=>i.s*100/i.t,notes:{}},

  // 26
  {id:"w3.26", name:{th:"Speed (PPM) จาก RPM × Pattern",en:"PPM from RPM"},
   eq:"PPM = RPM × Insertions/rev",
   inputs:[
     {key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:650},
     {key:"i",label:{th:"Insertions/rev",en:"Ins/rev"},unit:"",default:1}
   ],
   out:{key:"p",unit:"ppm",label:{th:"PPM",en:"PPM"}},
   calc:i=>i.RPM*i.i,notes:{}},

  // 27
  {id:"w3.27", name:{th:"Yarn Required for Order",en:"Yarn Required for Order"},
   eq:"Y(kg) = Fabric(kg) × (1 + waste%)",
   inputs:[
     {key:"f",label:{th:"ผ้า",en:"Fabric"},unit:"kg",default:1000},
     {key:"w",label:{th:"Waste%",en:"Waste"},unit:"%",default:5}
   ],
   out:{key:"y",unit:"kg",label:{th:"Yarn req",en:"Yarn"}},
   calc:i=>i.f*(1+i.w/100),notes:{}},

  // 28
  {id:"w3.28", name:{th:"Projectile/Air-jet Insertion Rate",en:"Insertion Rate"},
   eq:"IR(m/min) = PPM × W(m)",
   inputs:[
     {key:"PPM",label:{th:"PPM",en:"PPM"},unit:"ppm",default:700},
     {key:"W",label:{th:"W",en:"Width"},unit:"m",default:1.9}
   ],
   out:{key:"ir",unit:"m/min",label:{th:"IR",en:"Insertion"}},
   calc:i=>i.PPM*i.W,notes:{}},

  // 29
  {id:"w3.29", name:{th:"Weaving Production Cost",en:"Weaving Cost"},
   eq:"Cost = Loom rate × time ÷ Production",
   inputs:[
     {key:"lr",label:{th:"Rate",en:"Rate"},unit:"$/h",default:8},
     {key:"P",label:{th:"P",en:"Prod"},unit:"m/h",default:15}
   ],
   out:{key:"c",unit:"$/m",label:{th:"Cost",en:"Cost"}},
   calc:i=>i.lr/i.P,notes:{}},

  // 30
  {id:"w3.30", name:{th:"Cloth Cover %",en:"Cloth Cover %"},
   eq:"Cover% = (K_warp + K_weft − K_warp×K_weft/28) × 100",
   inputs:[
     {key:"kw",label:{th:"K warp",en:"K warp"},unit:"",default:15},
     {key:"kf",label:{th:"K weft",en:"K weft"},unit:"",default:11}
   ],
   out:{key:"c",unit:"%",label:{th:"Cover",en:"Cover"}},
   calc:i=>(i.kw+i.kf-i.kw*i.kf/28)*100,notes:{}}
  ]
};
