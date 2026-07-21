/* ============================================================
   เล่ม 8: Costing / การคำนวณต้นทุน  (30 สูตร)
   ============================================================ */
VOL8 = {
  id:"v8", n:8,
  title:{th:"การคำนวณต้นทุน (Costing)", en:"Costing"},
  desc:{th:"ต้นทุนเส้นด้าย ผ้า แรงงาน โอเวอร์เฮด กำไร ราคาขาย ต้นทุนมาตรฐาน",
        en:"Yarn, fabric, labour, overhead, profit, selling price, std cost"},
  formulas:[
  // 1
  {id:"c8.1", name:{th:"Yarn Cost per kg Fabric",en:"Yarn Cost per kg"},
   eq:"Cost = Yarn price × Consumption",
   inputs:[
     {key:"p",label:{th:"ราคาเส้นด้าย",en:"Price"},unit:"$/kg",default:4},
     {key:"c",label:{th:"การใช้/ผ้า",en:"Consumption"},unit:"kg/kg",default:1.08}
   ],
   out:{key:"y",unit:"$/kg fabric",label:{th:"ต้นทุนเส้นด้าย",en:"Yarn cost"}},
   calc:i=>i.p*i.c,notes:{}},

  // 2
  {id:"c8.2", name:{th:"Knitting Cost per kg",en:"Knitting Cost"},
   eq:"Cost = Machine rate ÷ Production",
   inputs:[
     {key:"r",label:{th:"Rate",en:"Rate"},unit:"$/h",default:5},
     {key:"p",label:{th:"P",en:"Prod"},unit:"kg/h",default:15}
   ],
   out:{key:"k",unit:"$/kg",label:{th:"Knit cost",en:"Knit"}},
   calc:i=>i.r/i.p,notes:{}},

  // 3
  {id:"c8.3", name:{th:"Dyeing Cost per kg",en:"Dyeing Cost"},
   eq:"Cost = (Dye + Chemical + Energy + Labour) ÷ Fabric",
   inputs:[
     {key:"d",label:{th:"Dye",en:"Dye"},unit:"$",default:50},
     {key:"c",label:{th:"Chem",en:"Chem"},unit:"$",default:30},
     {key:"e",label:{th:"Energy",en:"Energy"},unit:"$",default:20},
     {key:"l",label:{th:"Labour",en:"Labour"},unit:"$",default:10},
     {key:"f",label:{th:"Fabric",en:"Fabric"},unit:"kg",default:100}
   ],
   out:{key:"cost",unit:"$/kg",label:{th:"Dye cost",en:"Dye cost"}},
   calc:i=>(i.d+i.c+i.e+i.l)/i.f,notes:{}},

  // 4
  {id:"c8.4", name:{th:"Finishing Cost per kg",en:"Finishing Cost"},
   eq:"Cost = Σ(Finishing ops × rate)",
   inputs:[
     {key:"s",label:{th:"Stenter",en:"Stenter"},unit:"$",default:0.3},
     {key:"b",label:{th:"Brush",en:"Brush"},unit:"$",default:0.1},
     {key:"c",label:{th:"Calender",en:"Calender"},unit:"$",default:0.05}
   ],
   out:{key:"f",unit:"$/kg",label:{th:"Finish cost",en:"Finish"}},
   calc:i=>i.s+i.b+i.c,notes:{}},

  // 5
  {id:"c8.5", name:{th:"Direct Material Cost",en:"Direct Material"},
   eq:"DM = Σ(Raw material × Price)",
   inputs:[
     {key:"y",label:{th:"Yarn",en:"Yarn"},unit:"$",default:4.5},
     {key:"d",label:{th:"Dye",en:"Dye"},unit:"$",default:0.8},
     {key:"c",label:{th:"Chem",en:"Chem"},unit:"$",default:0.3}
   ],
   out:{key:"dm",unit:"$/kg",label:{th:"DM",en:"DM"}},
   calc:i=>i.y+i.d+i.c,notes:{}},

  // 6
  {id:"c8.6", name:{th:"Direct Labour Cost",en:"Direct Labour"},
   eq:"DL = Rate × Hours per kg",
   inputs:[
     {key:"r",label:{th:"Rate",en:"Rate"},unit:"$/h",default:4},
     {key:"h",label:{th:"Hours/kg",en:"Hrs/kg"},unit:"h",default:0.2}
   ],
   out:{key:"dl",unit:"$/kg",label:{th:"DL",en:"DL"}},
   calc:i=>i.r*i.h,notes:{}},

  // 7
  {id:"c8.7", name:{th:"Prime Cost",en:"Prime Cost"},
   eq:"Prime = DM + DL",
   inputs:[
     {key:"dm",label:{th:"DM",en:"DM"},unit:"$/kg",default:5.6},
     {key:"dl",label:{th:"DL",en:"DL"},unit:"$/kg",default:0.8}
   ],
   out:{key:"pc",unit:"$/kg",label:{th:"Prime",en:"Prime"}},
   calc:i=>i.dm+i.dl,notes:{}},

  // 8
  {id:"c8.8", name:{th:"Factory Overhead",en:"Factory Overhead"},
   eq:"FOH = Indirect materials + Indirect labour + Other",
   inputs:[
     {key:"im",label:{th:"Ind. mat",en:"Ind mat"},unit:"$",default:20000},
     {key:"il",label:{th:"Ind. lab",en:"Ind lab"},unit:"$",default:50000},
     {key:"o",label:{th:"Other",en:"Other"},unit:"$",default:80000}
   ],
   out:{key:"foh",unit:"$",label:{th:"FOH",en:"FOH"}},
   calc:i=>i.im+i.il+i.o,notes:{}},

  // 9
  {id:"c8.9", name:{th:"Overhead Absorption Rate",en:"OH Absorption"},
   eq:"OAR = FOH ÷ Allocation base",
   inputs:[
     {key:"foh",label:{th:"FOH",en:"FOH"},unit:"$",default:150000},
     {key:"b",label:{th:"Base (DLH)",en:"Base"},unit:"h",default:50000}
   ],
   out:{key:"oar",unit:"$/h",label:{th:"OAR",en:"OAR"}},
   calc:i=>i.foh/i.b,notes:{}},

  // 10
  {id:"c8.10", name:{th:"Factory Cost",en:"Factory Cost"},
   eq:"FC = Prime + FOH allocated",
   inputs:[
     {key:"pc",label:{th:"Prime",en:"Prime"},unit:"$/kg",default:6.4},
     {key:"foh",label:{th:"FOH/kg",en:"FOH/kg"},unit:"$/kg",default:3}
   ],
   out:{key:"fc",unit:"$/kg",label:{th:"Factory",en:"Factory"}},
   calc:i=>i.pc+i.foh,notes:{}},

  // 11
  {id:"c8.11", name:{th:"Cost of Goods Manufactured",en:"COGM"},
   eq:"COGM = WIP_begin + FC − WIP_end",
   inputs:[
     {key:"wb",label:{th:"WIP begin",en:"WIP begin"},unit:"$",default:10000},
     {key:"fc",label:{th:"FC",en:"FC"},unit:"$",default:90000},
     {key:"we",label:{th:"WIP end",en:"WIP end"},unit:"$",default:12000}
   ],
   out:{key:"cogm",unit:"$",label:{th:"COGM",en:"COGM"}},
   calc:i=>i.wb+i.fc-i.we,notes:{}},

  // 12
  {id:"c8.12", name:{th:"COGS",en:"COGS"},
   eq:"COGS = FG_begin + COGM − FG_end",
   inputs:[
     {key:"fb",label:{th:"FG begin",en:"FG begin"},unit:"$",default:5000},
     {key:"cogm",label:{th:"COGM",en:"COGM"},unit:"$",default:88000},
     {key:"fe",label:{th:"FG end",en:"FG end"},unit:"$",default:8000}
   ],
   out:{key:"cogs",unit:"$",label:{th:"COGS",en:"COGS"}},
   calc:i=>i.fb+i.cogm-i.fe,notes:{}},

  // 13
  {id:"c8.13", name:{th:"Admin & Selling OH",en:"Admin/Selling OH"},
   eq:"ASOH = Admin + Selling + Distribution",
   inputs:[
     {key:"a",label:{th:"Admin",en:"Admin"},unit:"$",default:20000},
     {key:"s",label:{th:"Selling",en:"Selling"},unit:"$",default:15000},
     {key:"d",label:{th:"Dist",en:"Dist"},unit:"$",default:10000}
   ],
   out:{key:"oh",unit:"$",label:{th:"ASOH",en:"ASOH"}},
   calc:i=>i.a+i.s+i.d,notes:{}},

  // 14
  {id:"c8.14", name:{th:"Total Cost",en:"Total Cost"},
   eq:"TC = Factory + Admin/Selling",
   inputs:[
     {key:"fc",label:{th:"Factory",en:"Factory"},unit:"$/kg",default:9.4},
     {key:"as",label:{th:"AS/kg",en:"AS/kg"},unit:"$/kg",default:1.5}
   ],
   out:{key:"tc",unit:"$/kg",label:{th:"Total",en:"Total"}},
   calc:i=>i.fc+i.as,notes:{}},

  // 15
  {id:"c8.15", name:{th:"Profit Margin %",en:"Profit Margin %"},
   eq:"Margin% = Profit ÷ Selling × 100",
   inputs:[
     {key:"p",label:{th:"Profit",en:"Profit"},unit:"$",default:3},
     {key:"s",label:{th:"Selling",en:"Selling"},unit:"$",default:15}
   ],
   out:{key:"m",unit:"%",label:{th:"Margin",en:"Margin"}},
   calc:i=>i.p/i.s*100,notes:{}},

  // 16
  {id:"c8.16", name:{th:"Markup %",en:"Markup %"},
   eq:"Markup% = Profit ÷ Cost × 100",
   inputs:[
     {key:"p",label:{th:"Profit",en:"Profit"},unit:"$",default:3},
     {key:"c",label:{th:"Cost",en:"Cost"},unit:"$",default:12}
   ],
   out:{key:"mk",unit:"%",label:{th:"Markup",en:"Markup"}},
   calc:i=>i.p/i.c*100,notes:{}},

  // 17
  {id:"c8.17", name:{th:"Selling Price (Cost-plus)",en:"Selling Price"},
   eq:"SP = Cost × (1 + Markup%)",
   inputs:[
     {key:"c",label:{th:"Cost",en:"Cost"},unit:"$/kg",default:12},
     {key:"m",label:{th:"Markup%",en:"Markup"},unit:"%",default:25}
   ],
   out:{key:"sp",unit:"$/kg",label:{th:"SP",en:"SP"}},
   calc:i=>i.c*(1+i.m/100),notes:{}},

  // 18
  {id:"c8.18", name:{th:"Break-even Quantity",en:"Break-even Units"},
   eq:"BEP = Fixed cost ÷ (Price − Variable)",
   inputs:[
     {key:"f",label:{th:"Fixed",en:"Fixed"},unit:"$",default:100000},
     {key:"p",label:{th:"Price",en:"Price"},unit:"$/u",default:20},
     {key:"v",label:{th:"Variable",en:"Variable"},unit:"$/u",default:12}
   ],
   out:{key:"bep",unit:"units",label:{th:"BEP",en:"BEP"}},
   calc:i=>i.f/(i.p-i.v),notes:{}},

  // 19
  {id:"c8.19", name:{th:"Break-even Revenue",en:"Break-even Revenue"},
   eq:"BER = BEP × Price",
   inputs:[
     {key:"bep",label:{th:"BEP",en:"BEP"},unit:"u",default:12500},
     {key:"p",label:{th:"Price",en:"Price"},unit:"$/u",default:20}
   ],
   out:{key:"ber",unit:"$",label:{th:"BER",en:"BER"}},
   calc:i=>i.bep*i.p,notes:{}},

  // 20
  {id:"c8.20", name:{th:"Contribution Margin",en:"Contribution Margin"},
   eq:"CM = Price − Variable cost",
   inputs:[
     {key:"p",label:{th:"Price",en:"Price"},unit:"$/u",default:20},
     {key:"v",label:{th:"Variable",en:"Variable"},unit:"$/u",default:12}
   ],
   out:{key:"cm",unit:"$/u",label:{th:"CM",en:"CM"}},
   calc:i=>i.p-i.v,notes:{}},

  // 21
  {id:"c8.21", name:{th:"Contribution Ratio",en:"Contribution Ratio"},
   eq:"CR% = CM ÷ Price × 100",
   inputs:[
     {key:"cm",label:{th:"CM",en:"CM"},unit:"$/u",default:8},
     {key:"p",label:{th:"Price",en:"Price"},unit:"$/u",default:20}
   ],
   out:{key:"cr",unit:"%",label:{th:"CR",en:"CR"}},
   calc:i=>i.cm/i.p*100,notes:{}},

  // 22
  {id:"c8.22", name:{th:"Fabric Cost per Garment",en:"Fabric per Garment"},
   eq:"Cost = Consumption × Fabric price",
   inputs:[
     {key:"c",label:{th:"Consumption",en:"Consumption"},unit:"m",default:1.5},
     {key:"p",label:{th:"$/m",en:"Price"},unit:"$/m",default:3}
   ],
   out:{key:"cst",unit:"$/garment",label:{th:"Cost",en:"Cost"}},
   calc:i=>i.c*i.p,notes:{}},

  // 23
  {id:"c8.23", name:{th:"Garment FOB",en:"FOB Price"},
   eq:"FOB = CM + Trims + Overhead + Profit",
   inputs:[
     {key:"cm",label:{th:"CM",en:"CM"},unit:"$",default:2.5},
     {key:"t",label:{th:"Trims",en:"Trims"},unit:"$",default:0.8},
     {key:"o",label:{th:"OH",en:"OH"},unit:"$",default:0.7},
     {key:"p",label:{th:"Profit",en:"Profit"},unit:"$",default:1}
   ],
   out:{key:"fob",unit:"$/pc",label:{th:"FOB",en:"FOB"}},
   calc:i=>i.cm+i.t+i.o+i.p,notes:{}},

  // 24
  {id:"c8.24", name:{th:"CM per Garment",en:"CM (Cut-Make)"},
   eq:"CM = Labour + Overhead ÷ Output",
   inputs:[
     {key:"l",label:{th:"Labour",en:"Labour"},unit:"$/day",default:500},
     {key:"o",label:{th:"OH",en:"OH"},unit:"$/day",default:300},
     {key:"op",label:{th:"Output",en:"Output"},unit:"pc/day",default:500}
   ],
   out:{key:"cm",unit:"$/pc",label:{th:"CM",en:"CM"}},
   calc:i=>(i.l+i.o)/i.op,notes:{}},

  // 25
  {id:"c8.25", name:{th:"Standard Cost vs Actual",en:"Cost Variance"},
   eq:"Variance = Actual − Standard",
   inputs:[
     {key:"a",label:{th:"Actual",en:"Actual"},unit:"$/kg",default:13.5},
     {key:"s",label:{th:"Std",en:"Std"},unit:"$/kg",default:12}
   ],
   out:{key:"v",unit:"$/kg",label:{th:"Variance",en:"Variance"}},
   calc:i=>i.a-i.s,
   notes:{th:"+ = เกินงบประมาณ",en:"+ = over budget"}},

  // 26
  {id:"c8.26", name:{th:"Price Variance",en:"Price Variance"},
   eq:"PV = (AP − SP) × AQ",
   inputs:[
     {key:"ap",label:{th:"Actual price",en:"AP"},unit:"$/kg",default:4.2},
     {key:"sp",label:{th:"Std price",en:"SP"},unit:"$/kg",default:4},
     {key:"aq",label:{th:"AQ",en:"AQ"},unit:"kg",default:1000}
   ],
   out:{key:"pv",unit:"$",label:{th:"PV",en:"PV"}},
   calc:i=>(i.ap-i.sp)*i.aq,notes:{}},

  // 27
  {id:"c8.27", name:{th:"Usage Variance",en:"Usage Variance"},
   eq:"UV = (AQ − SQ) × SP",
   inputs:[
     {key:"aq",label:{th:"AQ",en:"AQ"},unit:"kg",default:1050},
     {key:"sq",label:{th:"SQ",en:"SQ"},unit:"kg",default:1000},
     {key:"sp",label:{th:"SP",en:"SP"},unit:"$/kg",default:4}
   ],
   out:{key:"uv",unit:"$",label:{th:"UV",en:"UV"}},
   calc:i=>(i.aq-i.sq)*i.sp,notes:{}},

  // 28
  {id:"c8.28", name:{th:"ROI",en:"ROI"},
   eq:"ROI% = (Gain − Cost) ÷ Cost × 100",
   inputs:[
     {key:"g",label:{th:"Gain",en:"Gain"},unit:"$",default:12000},
     {key:"c",label:{th:"Cost",en:"Cost"},unit:"$",default:10000}
   ],
   out:{key:"roi",unit:"%",label:{th:"ROI",en:"ROI"}},
   calc:i=>(i.g-i.c)/i.c*100,notes:{}},

  // 29
  {id:"c8.29", name:{th:"Payback Period",en:"Payback Period"},
   eq:"PB = Investment ÷ Annual savings",
   inputs:[
     {key:"inv",label:{th:"Investment",en:"Invest"},unit:"$",default:50000},
     {key:"s",label:{th:"Savings/yr",en:"Savings"},unit:"$/yr",default:12500}
   ],
   out:{key:"pb",unit:"years",label:{th:"Payback",en:"Payback"}},
   calc:i=>i.inv/i.s,notes:{}},

  // 30
  {id:"c8.30", name:{th:"Cost per Square Metre",en:"Cost per m²"},
   eq:"$/m² = $/kg × GSM ÷ 1000",
   inputs:[
     {key:"k",label:{th:"$/kg",en:"$/kg"},unit:"$/kg",default:12},
     {key:"gsm",label:{th:"GSM",en:"GSM"},unit:"g/m²",default:180}
   ],
   out:{key:"m",unit:"$/m²",label:{th:"$/m²",en:"$/m²"}},
   calc:i=>i.k*i.gsm/1000,notes:{}}
  ]
};
