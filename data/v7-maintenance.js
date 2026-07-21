/* ============================================================
   เล่ม 7: Maintenance & CMMS / การบำรุงรักษา  (30 สูตร)
   ============================================================ */
VOL7 = {
  id:"v7", n:7,
  title:{th:"การบำรุงรักษาเครื่องจักร (Maintenance & CMMS)", en:"Maintenance & CMMS"},
  desc:{th:"MTBF MTTR การพร้อมใช้งาน การสึกหรอ การหล่อลื่น TPM ต้นทุนการซ่อม",
        en:"MTBF, MTTR, availability, wear, lubrication, TPM, cost"},
  formulas:[
  // 1
  {id:"m7.1", name:{th:"MTBF (Mean Time Between Failures)",en:"MTBF"},
   eq:"MTBF = Uptime ÷ Number of failures",
   inputs:[
     {key:"u",label:{th:"Uptime",en:"Uptime"},unit:"h",default:720},
     {key:"n",label:{th:"Failures",en:"Failures"},unit:"",default:4}
   ],
   out:{key:"mtbf",unit:"h",label:{th:"MTBF",en:"MTBF"}},
   calc:i=>i.u/i.n,
   notes:{th:"สูง = ดี",en:"Higher = better"}},

  // 2
  {id:"m7.2", name:{th:"MTTR (Mean Time To Repair)",en:"MTTR"},
   eq:"MTTR = Total repair time ÷ Number of failures",
   inputs:[
     {key:"r",label:{th:"Repair time",en:"Repair"},unit:"h",default:8},
     {key:"n",label:{th:"Failures",en:"Failures"},unit:"",default:4}
   ],
   out:{key:"mttr",unit:"h",label:{th:"MTTR",en:"MTTR"}},
   calc:i=>i.r/i.n,
   notes:{th:"ต่ำ = ดี",en:"Lower = better"}},

  // 3
  {id:"m7.3", name:{th:"Availability %",en:"Availability %"},
   eq:"A% = MTBF ÷ (MTBF + MTTR) × 100",
   inputs:[
     {key:"mtbf",label:{th:"MTBF",en:"MTBF"},unit:"h",default:180},
     {key:"mttr",label:{th:"MTTR",en:"MTTR"},unit:"h",default:2}
   ],
   out:{key:"a",unit:"%",label:{th:"Avail",en:"Avail"}},
   calc:i=>i.mtbf/(i.mtbf+i.mttr)*100,notes:{}},

  // 4
  {id:"m7.4", name:{th:"Reliability (Exponential)",en:"Reliability"},
   eq:"R(t) = e^(−t/MTBF)",
   inputs:[
     {key:"t",label:{th:"t",en:"Time"},unit:"h",default:100},
     {key:"mtbf",label:{th:"MTBF",en:"MTBF"},unit:"h",default:200}
   ],
   out:{key:"r",unit:"",label:{th:"R",en:"R"}},
   calc:i=>Math.exp(-i.t/i.mtbf),notes:{}},

  // 5
  {id:"m7.5", name:{th:"Failure Rate (λ)",en:"Failure Rate"},
   eq:"λ = Failures ÷ Operating time",
   inputs:[
     {key:"n",label:{th:"Failures",en:"Failures"},unit:"",default:4},
     {key:"t",label:{th:"Operating",en:"Operating"},unit:"h",default:720}
   ],
   out:{key:"lam",unit:"/h",label:{th:"λ",en:"λ"}},
   calc:i=>i.n/i.t,notes:{}},

  // 6
  {id:"m7.6", name:{th:"Maintainability",en:"Maintainability"},
   eq:"M(t) = 1 − e^(−t/MTTR)",
   inputs:[
     {key:"t",label:{th:"t",en:"Time"},unit:"h",default:1},
     {key:"mttr",label:{th:"MTTR",en:"MTTR"},unit:"h",default:2}
   ],
   out:{key:"m",unit:"",label:{th:"M",en:"M"}},
   calc:i=>1-Math.exp(-i.t/i.mttr),notes:{}},

  // 7
  {id:"m7.7", name:{th:"OEE",en:"OEE"},
   eq:"OEE = A × P × Q",
   inputs:[
     {key:"a",label:{th:"A%",en:"A"},unit:"%",default:90},
     {key:"p",label:{th:"P%",en:"P"},unit:"%",default:95},
     {key:"q",label:{th:"Q%",en:"Q"},unit:"%",default:98}
   ],
   out:{key:"oee",unit:"%",label:{th:"OEE",en:"OEE"}},
   calc:i=>i.a*i.p*i.q/10000,notes:{}},

  // 8
  {id:"m7.8", name:{th:"Planned Maintenance Ratio",en:"Planned Maint Ratio"},
   eq:"PMR% = PM hours ÷ Total maint hours × 100",
   inputs:[
     {key:"pm",label:{th:"PM hrs",en:"PM"},unit:"h",default:200},
     {key:"t",label:{th:"Total",en:"Total"},unit:"h",default:400}
   ],
   out:{key:"r",unit:"%",label:{th:"PMR",en:"PMR"}},
   calc:i=>i.pm/i.t*100,
   notes:{th:"85%+ = ดี",en:"85%+ = good"}},

  // 9
  {id:"m7.9", name:{th:"Schedule Compliance",en:"Schedule Compliance"},
   eq:"SC% = PM done on time ÷ PM scheduled × 100",
   inputs:[
     {key:"d",label:{th:"Done",en:"Done"},unit:"",default:180},
     {key:"s",label:{th:"Scheduled",en:"Scheduled"},unit:"",default:200}
   ],
   out:{key:"sc",unit:"%",label:{th:"SC",en:"SC"}},
   calc:i=>i.d/i.s*100,notes:{}},

  // 10
  {id:"m7.10", name:{th:"PM Compliance %",en:"PM Compliance"},
   eq:"PM% = PM completed ÷ PM planned × 100",
   inputs:[
     {key:"c",label:{th:"Completed",en:"Completed"},unit:"",default:95},
     {key:"p",label:{th:"Planned",en:"Planned"},unit:"",default:100}
   ],
   out:{key:"pm",unit:"%",label:{th:"PM%",en:"PM%"}},
   calc:i=>i.c/i.p*100,notes:{}},

  // 11 — Wear
  {id:"m7.11", name:{th:"Wear Rate (mm/h)",en:"Wear Rate"},
   eq:"Wear = (d₀ − d₁) ÷ t",
   inputs:[
     {key:"d0",label:{th:"d₀",en:"Initial"},unit:"mm",default:10},
     {key:"d1",label:{th:"d₁",en:"Final"},unit:"mm",default:9.5},
     {key:"t",label:{th:"t",en:"Time"},unit:"h",default:500}
   ],
   out:{key:"w",unit:"mm/h",label:{th:"Wear",en:"Wear"}},
   calc:i=>(i.d0-i.d1)/i.t,notes:{}},

  // 12
  {id:"m7.12", name:{th:"Bearing Life (L10)",en:"Bearing L10 Life"},
   desc:{th:"ล้านรอบ",en:"Million revs"},
   eq:"L10 = (C/P)^p",
   inputs:[
     {key:"C",label:{th:"Dynamic C",en:"C"},unit:"N",default:22000},
     {key:"P",label:{th:"Load P",en:"P"},unit:"N",default:2500},
     {key:"p",label:{th:"p (ball=3)",en:"p"},unit:"",default:3}
   ],
   out:{key:"l",unit:"M rev",label:{th:"L10",en:"L10"}},
   calc:i=>Math.pow(i.C/i.P,i.p),notes:{}},

  // 13
  {id:"m7.13", name:{th:"Bearing Life (hours)",en:"Bearing Life Hours"},
   eq:"L_h = L10 × 10⁶ ÷ (60 × RPM)",
   inputs:[
     {key:"L10",label:{th:"L10",en:"L10"},unit:"M rev",default:500},
     {key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:1500}
   ],
   out:{key:"L",unit:"h",label:{th:"Hours",en:"Hours"}},
   calc:i=>i.L10*1e6/(60*i.RPM),notes:{}},

  // 14 — Lubrication
  {id:"m7.14", name:{th:"Grease Volume",en:"Grease Volume"},
   eq:"V = D(out dia mm) × B(width mm) × k",
   inputs:[
     {key:"D",label:{th:"OD",en:"Outer dia"},unit:"mm",default:80},
     {key:"B",label:{th:"Width",en:"Width"},unit:"mm",default:20},
     {key:"k",label:{th:"k",en:"k factor"},unit:"",default:0.005}
   ],
   out:{key:"v",unit:"g",label:{th:"Grease",en:"Grease"}},
   calc:i=>i.D*i.B*i.k,notes:{}},

  // 15
  {id:"m7.15", name:{th:"Relubrication Interval",en:"Relube Interval"},
   eq:"t = base × factor (RPM, temp)",
   inputs:[
     {key:"b",label:{th:"Base",en:"Base"},unit:"h",default:2000},
     {key:"f",label:{th:"Factor",en:"Factor"},unit:"",default:0.7}
   ],
   out:{key:"t",unit:"h",label:{th:"Interval",en:"Interval"}},
   calc:i=>i.b*i.f,notes:{}},

  // 16 — Vibration
  {id:"m7.16", name:{th:"Vibration RMS (mm/s)",en:"Vibration RMS"},
   eq:"V_rms = peak ÷ √2",
   inputs:[{key:"pk",label:{th:"Peak",en:"Peak"},unit:"mm/s",default:7}],
   out:{key:"v",unit:"mm/s",label:{th:"RMS",en:"RMS"}},
   calc:i=>i.pk/Math.sqrt(2),
   notes:{th:"ISO 10816 ขีดจำกัด ตามขนาด",en:"ISO 10816 limits"}},

  // 17
  {id:"m7.17", name:{th:"Vibration Frequency",en:"Vibration Frequency"},
   eq:"f = RPM ÷ 60",
   inputs:[{key:"RPM",label:{th:"RPM",en:"RPM"},unit:"rpm",default:1500}],
   out:{key:"f",unit:"Hz",label:{th:"f",en:"f"}},
   calc:i=>i.RPM/60,notes:{}},

  // 18 — Temperature
  {id:"m7.18", name:{th:"Bearing Temperature Rise",en:"Bearing Temp Rise"},
   eq:"ΔT = T_bearing − T_ambient",
   inputs:[
     {key:"Tb",label:{th:"T ลูกปืน",en:"Bearing"},unit:"°C",default:65},
     {key:"Ta",label:{th:"T สิ่งแวดล้อม",en:"Ambient"},unit:"°C",default:30}
   ],
   out:{key:"dt",unit:"°C",label:{th:"ΔT",en:"dT"}},
   calc:i=>i.Tb-i.Ta,
   notes:{th:">40°C ตรวจสอบ",en:"Check if > 40°C"}},

  // 19 — Power/energy
  {id:"m7.19", name:{th:"Motor Efficiency",en:"Motor Efficiency"},
   eq:"η% = P_out ÷ P_in × 100",
   inputs:[
     {key:"Po",label:{th:"P out",en:"Out"},unit:"kW",default:7.5},
     {key:"Pi",label:{th:"P in",en:"In"},unit:"kW",default:9}
   ],
   out:{key:"e",unit:"%",label:{th:"η",en:"η"}},
   calc:i=>i.Po/i.Pi*100,notes:{}},

  // 20
  {id:"m7.20", name:{th:"Motor Power (3-phase)",en:"3-phase Power"},
   eq:"P = √3 × V × I × cosφ",
   inputs:[
     {key:"V",label:{th:"V",en:"V"},unit:"V",default:380},
     {key:"I",label:{th:"I",en:"I"},unit:"A",default:15},
     {key:"pf",label:{th:"cosφ",en:"PF"},unit:"",default:0.85}
   ],
   out:{key:"P",unit:"W",label:{th:"P",en:"P"}},
   calc:i=>Math.sqrt(3)*i.V*i.I*i.pf,notes:{}},

  // 21 — Cost
  {id:"m7.21", name:{th:"Maintenance Cost % of Sales",en:"Maint Cost % Sales"},
   eq:"MC% = Maint cost ÷ Sales × 100",
   inputs:[
     {key:"c",label:{th:"Maint cost",en:"Cost"},unit:"$",default:500000},
     {key:"s",label:{th:"Sales",en:"Sales"},unit:"$",default:20000000}
   ],
   out:{key:"mc",unit:"%",label:{th:"MC%",en:"MC%"}},
   calc:i=>i.c/i.s*100,notes:{}},

  // 22
  {id:"m7.22", name:{th:"Cost per Unit (Maint)",en:"Maint Cost per Unit"},
   eq:"CPU = Maint cost ÷ Units produced",
   inputs:[
     {key:"c",label:{th:"Cost",en:"Cost"},unit:"$",default:1000},
     {key:"u",label:{th:"Units",en:"Units"},unit:"",default:10000}
   ],
   out:{key:"cpu",unit:"$/unit",label:{th:"CPU",en:"CPU"}},
   calc:i=>i.c/i.u,notes:{}},

  // 23
  {id:"m7.23", name:{th:"Spare Parts Inventory Turn",en:"Spare Parts Turn"},
   eq:"Turn = Issues ÷ Avg inventory",
   inputs:[
     {key:"i",label:{th:"Issues",en:"Issues"},unit:"$",default:300000},
     {key:"a",label:{th:"Avg inv",en:"Avg"},unit:"$",default:100000}
   ],
   out:{key:"t",unit:"×/yr",label:{th:"Turn",en:"Turn"}},
   calc:i=>i.i/i.a,notes:{}},

  // 24
  {id:"m7.24", name:{th:"Stock-out Risk",en:"Stock-out Risk"},
   eq:"Risk% = (stockouts ÷ requests) × 100",
   inputs:[
     {key:"s",label:{th:"Stockouts",en:"Stockouts"},unit:"",default:5},
     {key:"r",label:{th:"Requests",en:"Requests"},unit:"",default:200}
   ],
   out:{key:"r",unit:"%",label:{th:"Risk",en:"Risk"}},
   calc:i=>i.s/i.r*100,notes:{}},

  // 25 — TPM
  {id:"m7.25", name:{th:"Autonomous Maintenance Coverage",en:"AM Coverage"},
   eq:"AM% = AM tasks done ÷ Total AM tasks × 100",
   inputs:[
     {key:"d",label:{th:"Done",en:"Done"},unit:"",default:850},
     {key:"t",label:{th:"Total",en:"Total"},unit:"",default:1000}
   ],
   out:{key:"am",unit:"%",label:{th:"AM%",en:"AM%"}},
   calc:i=>i.d/i.t*100,notes:{}},

  // 26
  {id:"m7.26", name:{th:"Kaizen/Improvement Rate",en:"Improvement Rate"},
   eq:"IR = Suggestions ÷ Employees",
   inputs:[
     {key:"s",label:{th:"Suggestions",en:"Sugg"},unit:"",default:50},
     {key:"e",label:{th:"Employees",en:"Emp"},unit:"",default:100}
   ],
   out:{key:"ir",unit:"/emp",label:{th:"IR",en:"IR"}},
   calc:i=>i.s/i.e,notes:{}},

  // 27 — Downtime
  {id:"m7.27", name:{th:"Downtime %",en:"Downtime %"},
   eq:"DT% = Downtime ÷ Available time × 100",
   inputs:[
     {key:"d",label:{th:"Downtime",en:"Down"},unit:"min",default:120},
     {key:"a",label:{th:"Available",en:"Avail"},unit:"min",default:480}
   ],
   out:{key:"dt",unit:"%",label:{th:"DT%",en:"DT%"}},
   calc:i=>i.d/i.a*100,notes:{}},

  // 28
  {id:"m7.28", name:{th:"Mean Downtime",en:"Mean Downtime"},
   eq:"MDT = Total downtime ÷ Number of stoppages",
   inputs:[
     {key:"d",label:{th:"Downtime",en:"Down"},unit:"h",default:20},
     {key:"n",label:{th:"Stops",en:"Stops"},unit:"",default:10}
   ],
   out:{key:"mdt",unit:"h",label:{th:"MDT",en:"MDT"}},
   calc:i=>i.d/i.n,notes:{}},

  // 29
  {id:"m7.29", name:{th:"Backlog (Maintenance)",en:"Maintenance Backlog"},
   eq:"Backlog = Outstanding hrs ÷ Available crew-hrs/week",
   inputs:[
     {key:"o",label:{th:"Outstanding",en:"Outstanding"},unit:"h",default:600},
     {key:"a",label:{th:"Crew-hrs/wk",en:"Crew"},unit:"h/wk",default:400}
   ],
   out:{key:"b",unit:"weeks",label:{th:"Backlog",en:"Backlog"}},
   calc:i=>i.o/i.a,
   notes:{th:"เหมาะสม 2–4 wk",en:"Ideal 2–4 wk"}},

  // 30
  {id:"m7.30", name:{th:"Energy Use per Machine",en:"Energy per Machine"},
   eq:"E = Power × Hours × Load",
   inputs:[
     {key:"P",label:{th:"Power",en:"Power"},unit:"kW",default:7.5},
     {key:"h",label:{th:"Hours",en:"Hours"},unit:"h",default:24},
     {key:"l",label:{th:"Load",en:"Load"},unit:"",default:0.8}
   ],
   out:{key:"E",unit:"kWh/day",label:{th:"Energy",en:"Energy"}},
   calc:i=>i.P*i.h*i.l,notes:{}}
  ]
};
