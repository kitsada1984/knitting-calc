/* ============================================================
   เล่ม 6: Production Planning / การวางแผนการผลิต  (30 สูตร)
   ============================================================ */
VOL6 = {
  id:"v6", n:6,
  title:{th:"การวางแผนการผลิต (Production Planning)", en:"Production Planning"},
  desc:{th:"ปริมาณการสั่งผลิต Lead time กำลังการผลิต Takt time กำหนดการ WIP",
        en:"Order qty, lead time, capacity, takt, scheduling, WIP"},
  formulas:[
  // 1
  {id:"p6.1", name:{th:"Order Requirement (Fabric)",en:"Fabric Required"},
   eq:"Fabric(m) = Garments × consumption(garment) × (1 + waste%)",
   inputs:[
     {key:"g",label:{th:"จำนวนเสื้อ",en:"Garments"},unit:"",default:10000},
     {key:"c",label:{th:"การใช้/ตัว",en:"Consumption"},unit:"m",default:1.5},
     {key:"w",label:{th:"Waste%",en:"Waste"},unit:"%",default:5}
   ],
   out:{key:"f",unit:"m",label:{th:"ผ้า",en:"Fabric"}},
   calc:i=>i.g*i.c*(1+i.w/100),notes:{}},

  // 2
  {id:"p6.2", name:{th:"Yarn Requirement",en:"Yarn Requirement"},
   eq:"Yarn(kg) = Fabric(kg) × (1 + waste%)",
   inputs:[
     {key:"f",label:{th:"ผ้า",en:"Fabric"},unit:"kg",default:1500},
     {key:"w",label:{th:"Waste%",en:"Waste"},unit:"%",default:8}
   ],
   out:{key:"y",unit:"kg",label:{th:"เส้นด้าย",en:"Yarn"}},
   calc:i=>i.f*(1+i.w/100),notes:{}},

  // 3
  {id:"p6.3", name:{th:"Machine-hours Required",en:"Machine-Hours"},
   eq:"MH = Output ÷ Rate",
   inputs:[
     {key:"o",label:{th:"ผลผลิต",en:"Output"},unit:"kg",default:1000},
     {key:"r",label:{th:"อัตรา",en:"Rate"},unit:"kg/h",default:15}
   ],
   out:{key:"mh",unit:"h",label:{th:"ชม.-เครื่อง",en:"M-hrs"}},
   calc:i=>i.o/i.r,notes:{}},

  // 4
  {id:"p6.4", name:{th:"Number of Machines Needed",en:"Machines Needed"},
   eq:"N = MH ÷ (Days × Hours × η)",
   inputs:[
     {key:"mh",label:{th:"MH",en:"M-hrs"},unit:"h",default:200},
     {key:"d",label:{th:"วัน",en:"Days"},unit:"",default:10},
     {key:"h",label:{th:"ชม./วัน",en:"Hrs/day"},unit:"h",default:24},
     {key:"e",label:{th:"η%",en:"Efficiency"},unit:"%",default:85}
   ],
   out:{key:"n",unit:"",label:{th:"เครื่อง",en:"Machines"}},
   calc:i=>Math.ceil(i.mh/(i.d*i.h*i.e/100)),notes:{}},

  // 5
  {id:"p6.5", name:{th:"Lead Time",en:"Lead Time"},
   eq:"LT = Procurement + Process + Buffer",
   inputs:[
     {key:"p",label:{th:"จัดซื้อ",en:"Procurement"},unit:"days",default:7},
     {key:"pr",label:{th:"ผลิต",en:"Process"},unit:"days",default:14},
     {key:"b",label:{th:"Buffer",en:"Buffer"},unit:"days",default:3}
   ],
   out:{key:"lt",unit:"days",label:{th:"Lead time",en:"Lead time"}},
   calc:i=>i.p+i.pr+i.b,notes:{}},

  // 6
  {id:"p6.6", name:{th:"Cycle Time",en:"Cycle Time"},
   eq:"CT = Available time ÷ Output",
   inputs:[
     {key:"t",label:{th:"เวลาทำงาน",en:"Time"},unit:"min",default:480},
     {key:"o",label:{th:"Output",en:"Output"},unit:"",default:400}
   ],
   out:{key:"ct",unit:"min/unit",label:{th:"Cycle",en:"Cycle"}},
   calc:i=>i.t/i.o,notes:{}},

  // 7
  {id:"p6.7", name:{th:"Takt Time",en:"Takt Time"},
   eq:"Takt = Available time ÷ Demand",
   inputs:[
     {key:"t",label:{th:"เวลาทำงาน",en:"Time"},unit:"s",default:28800},
     {key:"d",label:{th:"Demand",en:"Demand"},unit:"",default:400}
   ],
   out:{key:"tk",unit:"s/unit",label:{th:"Takt",en:"Takt"}},
   calc:i=>i.t/i.d,notes:{}},

  // 8
  {id:"p6.8", name:{th:"Throughput",en:"Throughput"},
   eq:"TP = Good units ÷ Time",
   inputs:[
     {key:"g",label:{th:"Good",en:"Good units"},unit:"",default:380},
     {key:"t",label:{th:"Time",en:"Time"},unit:"h",default:8}
   ],
   out:{key:"tp",unit:"units/h",label:{th:"Throughput",en:"Throughput"}},
   calc:i=>i.g/i.t,notes:{}},

  // 9
  {id:"p6.9", name:{th:"Capacity Utilization %",en:"Capacity Utilization"},
   eq:"U% = Actual ÷ Maximum × 100",
   inputs:[
     {key:"a",label:{th:"Actual",en:"Actual"},unit:"kg",default:850},
     {key:"m",label:{th:"Max",en:"Max"},unit:"kg",default:1000}
   ],
   out:{key:"u",unit:"%",label:{th:"Utilization",en:"Util"}},
   calc:i=>i.a/i.m*100,notes:{}},

  // 10
  {id:"p6.10", name:{th:"Daily Production Target",en:"Daily Target"},
   eq:"Target = Order ÷ Days",
   inputs:[
     {key:"o",label:{th:"Order",en:"Order"},unit:"kg",default:50000},
     {key:"d",label:{th:"Days",en:"Days"},unit:"",default:30}
   ],
   out:{key:"t",unit:"kg/day",label:{th:"Target",en:"Target"}},
   calc:i=>i.o/i.d,notes:{}},

  // 11
  {id:"p6.11", name:{th:"Daily Production Available",en:"Daily Capacity"},
   eq:"Cap = Machines × Hours × Rate × η",
   inputs:[
     {key:"n",label:{th:"Machines",en:"Machines"},unit:"",default:20},
     {key:"h",label:{th:"Hours",en:"Hours"},unit:"h",default:24},
     {key:"r",label:{th:"Rate",en:"Rate"},unit:"kg/h",default:15},
     {key:"e",label:{th:"η%",en:"η"},unit:"%",default:85}
   ],
   out:{key:"c",unit:"kg/day",label:{th:"Capacity",en:"Capacity"}},
   calc:i=>i.n*i.h*i.r*i.e/100,notes:{}},

  // 12
  {id:"p6.12", name:{th:"Schedule Achievement %",en:"Schedule Achievement"},
   eq:"SA% = Output ÷ Scheduled × 100",
   inputs:[
     {key:"o",label:{th:"Actual",en:"Output"},unit:"",default:9500},
     {key:"s",label:{th:"Scheduled",en:"Scheduled"},unit:"",default:10000}
   ],
   out:{key:"sa",unit:"%",label:{th:"SA%",en:"SA%"}},
   calc:i=>i.o/i.s*100,notes:{}},

  // 13
  {id:"p6.13", name:{th:"On-Time Delivery %",en:"OTD %"},
   eq:"OTD% = On-time orders ÷ Total orders × 100",
   inputs:[
     {key:"o",label:{th:"On-time",en:"On-time"},unit:"",default:90},
     {key:"t",label:{th:"Total",en:"Total"},unit:"",default:100}
   ],
   out:{key:"otd",unit:"%",label:{th:"OTD",en:"OTD"}},
   calc:i=>i.o/i.t*100,notes:{}},

  // 14
  {id:"p6.14", name:{th:"WIP (Work in Process)",en:"WIP"},
   eq:"WIP = Throughput × Cycle Time",
   inputs:[
     {key:"tp",label:{th:"Throughput",en:"Throughput"},unit:"u/h",default:50},
     {key:"ct",label:{th:"Cycle",en:"Cycle"},unit:"h",default:8}
   ],
   out:{key:"w",unit:"units",label:{th:"WIP",en:"WIP"}},
   calc:i=>i.tp*i.ct,notes:{}},

  // 15
  {id:"p6.15", name:{th:"Flow Time (Little's Law)",en:"Flow Time"},
   eq:"L = λ × W",
   inputs:[
     {key:"lam",label:{th:"Arrival rate",en:"λ"},unit:"u/h",default:50},
     {key:"W",label:{th:"W (Wait)",en:"W"},unit:"h",default:2}
   ],
   out:{key:"L",unit:"units",label:{th:"L",en:"L"}},
   calc:i=>i.lam*i.W,notes:{}},

  // 16
  {id:"p6.16", name:{th:"Stock Cover Days",en:"Stock Cover Days"},
   eq:"Cover = Stock ÷ Usage/day",
   inputs:[
     {key:"s",label:{th:"Stock",en:"Stock"},unit:"kg",default:5000},
     {key:"u",label:{th:"Usage",en:"Usage"},unit:"kg/day",default:500}
   ],
   out:{key:"c",unit:"days",label:{th:"Cover",en:"Cover"}},
   calc:i=>i.s/i.u,notes:{}},

  // 17
  {id:"p6.17", name:{th:"Safety Stock",en:"Safety Stock"},
   eq:"SS = Z × σ × √LT",
   inputs:[
     {key:"Z",label:{th:"Z (95% = 1.65)",en:"Z"},unit:"",default:1.65},
     {key:"sd",label:{th:"σ demand",en:"σ"},unit:"u/day",default:50},
     {key:"lt",label:{th:"LT",en:"Lead time"},unit:"days",default:7}
   ],
   out:{key:"ss",unit:"",label:{th:"SS",en:"SS"}},
   calc:i=>i.Z*i.sd*Math.sqrt(i.lt),notes:{}},

  // 18
  {id:"p6.18", name:{th:"Reorder Point",en:"Reorder Point"},
   eq:"ROP = (Demand × LT) + SS",
   inputs:[
     {key:"d",label:{th:"Demand",en:"Demand"},unit:"u/day",default:500},
     {key:"lt",label:{th:"LT",en:"LT"},unit:"days",default:7},
     {key:"ss",label:{th:"SS",en:"SS"},unit:"",default:300}
   ],
   out:{key:"r",unit:"",label:{th:"ROP",en:"ROP"}},
   calc:i=>i.d*i.lt+i.ss,notes:{}},

  // 19
  {id:"p6.19", name:{th:"EOQ",en:"Economic Order Quantity"},
   eq:"EOQ = √(2DS ÷ H)",
   inputs:[
     {key:"D",label:{th:"Demand/yr",en:"D"},unit:"u",default:120000},
     {key:"S",label:{th:"Order cost",en:"S"},unit:"$",default:50},
     {key:"H",label:{th:"Hold cost",en:"H"},unit:"$/u/yr",default:2}
   ],
   out:{key:"eoq",unit:"u",label:{th:"EOQ",en:"EOQ"}},
   calc:i=>Math.sqrt(2*i.D*i.S/i.H),notes:{}},

  // 20
  {id:"p6.20", name:{th:"Labour Productivity",en:"Labour Productivity"},
   eq:"LP = Output ÷ Labour-hours",
   inputs:[
     {key:"o",label:{th:"Output",en:"Output"},unit:"kg",default:1000},
     {key:"l",label:{th:"Labour-h",en:"Labour-h"},unit:"h",default:400}
   ],
   out:{key:"lp",unit:"kg/h",label:{th:"Productivity",en:"Prod"}},
   calc:i=>i.o/i.l,notes:{}},

  // 21
  {id:"p6.21", name:{th:"Manpower Required",en:"Manpower Required"},
   eq:"MP = Workload ÷ (Hours × skill)",
   inputs:[
     {key:"w",label:{th:"ภาระงาน",en:"Workload"},unit:"h",default:800},
     {key:"h",label:{th:"ชม./คน",en:"Hrs"},unit:"h",default:40},
     {key:"s",label:{th:"Skill",en:"Skill"},unit:"",default:1}
   ],
   out:{key:"mp",unit:"",label:{th:"คน",en:"People"}},
   calc:i=>Math.ceil(i.w/(i.h*i.s)),notes:{}},

  // 22
  {id:"p6.22", name:{th:"OEE (Production)",en:"OEE"},
   eq:"OEE = A × P × Q",
   inputs:[
     {key:"a",label:{th:"Avail%",en:"A"},unit:"%",default:90},
     {key:"p",label:{th:"Perf%",en:"P"},unit:"%",default:85},
     {key:"q",label:{th:"Qual%",en:"Q"},unit:"%",default:98}
   ],
   out:{key:"o",unit:"%",label:{th:"OEE",en:"OEE"}},
   calc:i=>i.a*i.p*i.q/10000,notes:{}},

  // 23
  {id:"p6.23", name:{th:"Takt-balanced Stations",en:"Stations for Takt"},
   eq:"N = Σ(task time) ÷ Takt",
   inputs:[
     {key:"tt",label:{th:"Σ task time",en:"Sum task"},unit:"s",default:120},
     {key:"t",label:{th:"Takt",en:"Takt"},unit:"s",default:30}
   ],
   out:{key:"n",unit:"",label:{th:"Stations",en:"Stations"}},
   calc:i=>Math.ceil(i.tt/i.t),notes:{}},

  // 24
  {id:"p6.24", name:{th:"Line Balancing Efficiency",en:"Line Balance"},
   eq:"η% = Σ(t) ÷ (N × CT_max) × 100",
   inputs:[
     {key:"s",label:{th:"Σ(t)",en:"Sum"},unit:"s",default:120},
     {key:"n",label:{th:"N",en:"Stations"},unit:"",default:5},
     {key:"ct",label:{th:"CT max",en:"CT max"},unit:"s",default:30}
   ],
   out:{key:"e",unit:"%",label:{th:"Balance",en:"Balance"}},
   calc:i=>i.s/(i.n*i.ct)*100,notes:{}},

  // 25
  {id:"p6.25", name:{th:"Man-hour Cost",en:"Man-hour Cost"},
   eq:"Cost = Wage × Hours × People",
   inputs:[
     {key:"w",label:{th:"Wage",en:"Wage"},unit:"$/h",default:8},
     {key:"h",label:{th:"Hours",en:"Hours"},unit:"h",default:8},
     {key:"p",label:{th:"People",en:"People"},unit:"",default:10}
   ],
   out:{key:"c",unit:"$",label:{th:"Cost",en:"Cost"}},
   calc:i=>i.w*i.h*i.p,notes:{}},

  // 26
  {id:"p6.26", name:{th:"Changeover Time (SMED)",en:"Changeover Time"},
   eq:"CO = Setup + Adjust + Run-in",
   inputs:[
     {key:"s",label:{th:"Setup",en:"Setup"},unit:"min",default:30},
     {key:"a",label:{th:"Adjust",en:"Adjust"},unit:"min",default:15},
     {key:"r",label:{th:"Run-in",en:"Run-in"},unit:"min",default:10}
   ],
   out:{key:"co",unit:"min",label:{th:"Changeover",en:"Changeover"}},
   calc:i=>i.s+i.a+i.r,notes:{}},

  // 27
  {id:"p6.27", name:{th:"Batch Size (EPQ)",en:"Economic Production Qty"},
   eq:"EPQ = √(2DS ÷ H) × √(p ÷ (p−d))",
   inputs:[
     {key:"D",label:{th:"D",en:"Demand"},unit:"u",default:12000},
     {key:"S",label:{th:"S",en:"Setup"},unit:"$",default:100},
     {key:"H",label:{th:"H",en:"Hold"},unit:"$/u",default:2},
     {key:"p",label:{th:"p prod rate",en:"p"},unit:"u/day",default:200},
     {key:"d",label:{th:"d demand",en:"d"},unit:"u/day",default:50}
   ],
   out:{key:"epq",unit:"u",label:{th:"EPQ",en:"EPQ"}},
   calc:i=>Math.sqrt(2*i.D*i.S/i.H)*Math.sqrt(i.p/(i.p-i.d)),notes:{}},

  // 28
  {id:"p6.28", name:{th:"On-hand Inventory",en:"On-hand Inventory"},
   eq:"OH = Receipts − Issues + Initial",
   inputs:[
     {key:"r",label:{th:"รับเข้า",en:"Receipts"},unit:"kg",default:500},
     {key:"i",label:{th:"ตัดออก",en:"Issues"},unit:"kg",default:300},
     {key:"init",label:{th:"ต้นงวด",en:"Initial"},unit:"kg",default:1000}
   ],
   out:{key:"oh",unit:"kg",label:{th:"คงคลัง",en:"On-hand"}},
   calc:i=>i.r-i.i+i.init,notes:{}},

  // 29
  {id:"p6.29", name:{th:"Inventory Turnover",en:"Inventory Turnover"},
   eq:"Turn = COGS ÷ Avg Inventory",
   inputs:[
     {key:"c",label:{th:"COGS",en:"COGS"},unit:"$",default:5000000},
     {key:"inv",label:{th:"Avg inv",en:"Avg inv"},unit:"$",default:500000}
   ],
   out:{key:"t",unit:"×/yr",label:{th:"Turn",en:"Turn"}},
   calc:i=>i.c/i.inv,notes:{}},

  // 30
  {id:"p6.30", name:{th:"Service Level (Fill Rate)",en:"Service Level"},
   eq:"SL% = Orders filled ÷ Total orders × 100",
   inputs:[
     {key:"o",label:{th:"Orders filled",en:"Filled"},unit:"",default:980},
     {key:"t",label:{th:"Total",en:"Total"},unit:"",default:1000}
   ],
   out:{key:"sl",unit:"%",label:{th:"SL%",en:"SL%"}},
   calc:i=>i.o/i.t*100,notes:{}}
  ]
};
