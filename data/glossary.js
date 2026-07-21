/* ============================================================
   Glossary / พจนานุกรมวิศวกรรมสิ่งทอ  (~70 คำ)
   schema: {term, abbr, th, en, cat}
   cat: yarn, knitting, weaving, dyeing, qc, planning, maint, costing, general
   ============================================================ */
GLOSSARY = [
  // Yarn numbering & basic
  {term:"Cotton Count", abbr:"Ne", th:"เลขเส้นด้ายฝ้าย (ระบบอ้อม) — จำนวน hank 840 หลา/ปอนด์ ค่าสูง=เส้นเล็ก", en:"Indirect cotton count: 840-yd hanks per pound. Higher = finer.", cat:"yarn"},
  {term:"Tex", abbr:"tex", th:"หน่วยเลขเส้นด้ายระบบตรง — กรัมต่อ 1,000 เมตร ค่าสูง=เส้นใหญ่", en:"Direct count: grams per 1000 m. Higher = coarser.", cat:"yarn"},
  {term:"Decitex", abbr:"dtex", th:"กรัมต่อ 10,000 เมตร = Tex×10 ใช้กับ filament", en:"Grams per 10000 m = Tex×10. Used for filament.", cat:"yarn"},
  {term:"Denier", abbr:"den", th:"กรัมต่อ 9,000 เมตร ใช้กับ filament/ไหม", en:"Grams per 9000 m. Used for filament/silk.", cat:"yarn"},
  {term:"Metric Count", abbr:"Nm", th:"เมตรต่อกรัม ระบบอ้อมแบบ metric", en:"Metres per gram. Indirect metric system.", cat:"yarn"},
  {term:"Hank", abbr:"", th:"หน่วยความยาวเส้นด้ายฝ้าย = 840 หลา = 768 เมตร", en:"Cotton yarn length unit = 840 yd = 768 m.", cat:"yarn"},
  {term:"Lea", abbr:"", th:"หน่วยความยาว = 120 หลา = 109.7 เมตร ใช้ในการทดสอบ", en:"120 yd = 109.7 m, used in yarn testing.", cat:"yarn"},
  {term:"Staple Length", abbr:"", th:"ความยาวเส้นใย สำหรับฝ้าย 20–40 mm", en:"Fibre length. Cotton typically 20–40 mm.", cat:"yarn"},
  {term:"Spun Yarn", abbr:"", th:"เส้นด้ายจากเส้นใยสั้น มี twist", en:"Yarn from short staple fibres with twist.", cat:"yarn"},
  {term:"Filament Yarn", abbr:"", th:"เส้นด้ายจากเส้นใยต่อเนื่องยาว (man-made)", en:"Yarn from continuous filaments (man-made).", cat:"yarn"},

  // Twist & strength
  {term:"Twist Per Inch", abbr:"TPI", th:"จำนวนรอบบิดต่อนิ้ว", en:"Twists per inch.", cat:"yarn"},
  {term:"Twist Per Metre", abbr:"TPM", th:"จำนวนรอบบิดต่อเมตร", en:"Twists per metre.", cat:"yarn"},
  {term:"Twist Multiplier", abbr:"TM", th:"พารามิเตอร์ควบคุมความแข็งของเส้นด้าย TM=TPI/√Ne", en:"Yarn hardness parameter TM=TPI/√Ne.", cat:"yarn"},
  {term:"Twist Factor", abbr:"αₘ", th:"Twist multiplier ระบบเมตริก = TPM×√Tex", en:"Metric twist multiplier = TPM×√Tex.", cat:"yarn"},
  {term:"Tenacity", abbr:"", th:"ความแข็งแรงต่อ Tex หน่วย g/tex", en:"Strength per Tex, in g/tex.", cat:"yarn"},
  {term:"CSP", abbr:"CSP", th:"Count Strength Product = Lea Strength × Ne", en:"Count Strength Product = Lea Strength × Ne.", cat:"yarn"},
  {term:"Lea Strength", abbr:"", th:"แรงขาดของเส้นด้ายยาว 1 lea (ปอนด์)", en:"Breaking load of 1-lea yarn (pounds).", cat:"yarn"},
  {term:"Elongation", abbr:"", th:"% ที่เส้นด้ายยืดก่อนขาด", en:"% extension before break.", cat:"yarn"},

  // Quality / imperfections
  {term:"Coefficient of Variation", abbr:"CV%", th:"% ความแปรปรวน ใช้วัดความสม่ำเสมอ", en:"% variation, used to measure evenness.", cat:"qc"},
  {term:"Imperfection Index", abbr:"IPI", th:"ผลรวม Thin+Thick+Neps ต่อ km", en:"Sum of thin+thick+neps per km.", cat:"qc"},
  {term:"Neps", abbr:"", th:"ปมเส้นใยเล็กๆ บนเส้นด้าย", en:"Small fibre knots on yarn.", cat:"qc"},
  {term:"Thin Place", abbr:"", th:"จุดที่เส้นด้ายบางผิดปกติ", en:"Yarn section abnormally thin.", cat:"qc"},
  {term:"Thick Place", abbr:"", th:"จุดที่เส้นด้ายหนาผิดปกติ", en:"Yarn section abnormally thick.", cat:"qc"},
  {term:"Hairiness", abbr:"H", th:"ความยาวรวมขนที่ยื่นออก/เมตร", en:"Total protruding fibre length per metre.", cat:"qc"},
  {term:"Uster Statistics", abbr:"", th:"มาตรฐานเปรียบเทียบคุณภาพเส้นด้ายโลก", en:"Global yarn quality benchmark.", cat:"qc"},
  {term:"Yarn Realization", abbr:"YR%", th:"% เส้นด้ายที่ได้จากวัตถุดิบ", en:"% yarn output from raw material.", cat:"yarn"},

  // Moisture
  {term:"Moisture Regain", abbr:"R%", th:"% น้ำเทียบน้ำหนักแห้ง (ฝ้าย 8.5%)", en:"% water vs oven-dry weight (cotton 8.5%).", cat:"yarn"},
  {term:"Moisture Content", abbr:"C%", th:"% น้ำเทียบน้ำหนักรวม", en:"% water vs total weight.", cat:"yarn"},
  {term:"Conditioned Weight", abbr:"", th:"น้ำหนักปรับตาม regain มาตรฐาน", en:"Weight adjusted to standard regain.", cat:"yarn"},

  // Blend
  {term:"Blend Ratio", abbr:"", th:"สัดส่วนผสมเส้นใย โดยน้ำหนัก", en:"Fibre blend proportion by weight.", cat:"yarn"},
  {term:"TC", abbr:"TC", th:"Terylene/Cotton blend โพลีสูงกว่าฝ้าย", en:"Polyester/Cotton blend, polyester majority.", cat:"yarn"},
  {term:"CVC", abbr:"CVC", th:"Chief Value Cotton ฝ้ายสูงกว่าโพลี", en:"Cotton-majority blend.", cat:"yarn"},

  // Knitting
  {term:"Wales", abbr:"", th:"เส้น loop แนวตั้งในผ้าถัก", en:"Vertical loops in knit fabric.", cat:"knitting"},
  {term:"Courses", abbr:"", th:"เส้น loop แนวนอนในผ้าถัก", en:"Horizontal loops in knit fabric.", cat:"knitting"},
  {term:"Wales Per Centimetre", abbr:"WPC", th:"จำนวน wales ต่อเซนติเมตร", en:"Wales per cm.", cat:"knitting"},
  {term:"Courses Per Centimetre", abbr:"CPC", th:"จำนวน courses ต่อเซนติเมตร", en:"Courses per cm.", cat:"knitting"},
  {term:"Stitch Length", abbr:"l", th:"ความยาวเส้นด้ายต่อ 1 loop (mm)", en:"Yarn length per loop (mm).", cat:"knitting"},
  {term:"Stitch Density", abbr:"K", th:"จำนวน loop ต่อ cm² = WPC×CPC", en:"Loops per cm² = WPC×CPC.", cat:"knitting"},
  {term:"GSM", abbr:"GSM", th:"น้ำหนักผ้า กรัมต่อตารางเมตร", en:"Fabric weight, grams per square metre.", cat:"knitting"},
  {term:"Machine Gauge", abbr:"G", th:"จำนวนเข็มต่อนิ้วของเครื่องถัก", en:"Needles per inch on knitting machine.", cat:"knitting"},
  {term:"Feeder", abbr:"F", th:"ช่องป้อนเส้นด้ายในเครื่องถักวงกลม", en:"Yarn feed slot on circular machine.", cat:"knitting"},
  {term:"Needle", abbr:"", th:"เข็มถัก (latch/tufting)", en:"Knitting needle (latch/tufting).", cat:"knitting"},
  {term:"Cam", abbr:"", th:"เฟืองนำเข็ม ควบคุม stitch", en:"Needle guide track, controls stitch.", cat:"knitting"},
  {term:"Loop Length", abbr:"", th:"= Stitch length ความยาว loop 1 รอบ", en:"= Stitch length, single loop yarn length.", cat:"knitting"},
  {term:"Tightness Factor", abbr:"TF", th:"ความหนาแน่นผ้า = √Tex/l", en:"Fabric tightness = √Tex/l.", cat:"knitting"},
  {term:"Cover Factor", abbr:"CF", th:"% การปกคลุมผืนผ้า", en:"% of fabric area covered.", cat:"knitting"},
  {term:"Lycra", abbr:"", th:"เส้นใยยืดหยุ่น (elastane/Spandex)", en:"Elastic fibre (elastane/Spandex).", cat:"knitting"},
  {term:"Plating", abbr:"", th:"การถักเส้นด้าย 2 ชั้น หน้า/หลัง", en:"Two-yarn knit, face/back.", cat:"knitting"},
  {term:"Rib", abbr:"", th:"โครงสร้างถัก 1×1 หรือ 2×2 หนากว่า plain", en:"1×1 or 2×2 knit structure, heavier than plain.", cat:"knitting"},
  {term:"Interlock", abbr:"", th:"โครงสร้าง 2 ชั้น interlock หนาแน่น", en:"Double-layer interlock structure.", cat:"knitting"},
  {term:"Jacquard", abbr:"", th:"ลายถักเลือกเข็ม", en:"Pattern knit via needle selection.", cat:"knitting"},
  {term:"Run-in", abbr:"", th:"ความยาวเส้นด้ายที่ป้อนต่อรอบ", en:"Yarn length fed per revolution.", cat:"knitting"},

  // Weaving
  {term:"Ends Per Inch", abbr:"EPI", th:"จำนวนเส้นยืนต่อนิ้ว", en:"Warp ends per inch.", cat:"weaving"},
  {term:"Picks Per Inch", abbr:"PPI", th:"จำนวนเส้นพุ่งต่อนิ้ว", en:"Weft picks per inch.", cat:"weaving"},
  {term:"Warp", abbr:"", th:"เส้นด้ายยืน (แนวยาว)", en:"Lengthwise yarn.", cat:"weaving"},
  {term:"Weft", abbr:"", th:"เส้นด้ายพุ่ง (แนวขวาง)", en:"Crosswise yarn.", cat:"weaving"},
  {term:"Reed", abbr:"", th:"หวีเครื่องทอ กำหนดความถี่เส้นยืน", en:"Weaving comb, sets warp density.", cat:"weaving"},
  {term:"Dent", abbr:"", th:"ช่องหวี ใส่เส้นยืน 1–4 เส้น", en:"Reed slot, holds 1–4 warp ends.", cat:"weaving"},
  {term:"Crimp", abbr:"", th:"% ที่เส้นด้ายยืด-หดจากการทอ", en:"% yarn extension from weaving.", cat:"weaving"},
  {term:"Sizing", abbr:"", th:"เคลือบเส้นยืนเพื่อเพิ่มความแข็งแรง", en:"Warp coating to add strength.", cat:"weaving"},
  {term:"Take-up", abbr:"", th:"% ที่เส้นยืนสั้นลงจากผ้า", en:"% warp shortening into fabric.", cat:"weaving"},
  {term:"Loom", abbr:"", th:"เครื่องทอผ้า", en:"Weaving machine.", cat:"weaving"},
  {term:"Drop Wire", abbr:"", th:"อุปกรณ์ตัดไฟเมื่อเส้นยืนขาด", en:"Stops loom when warp breaks.", cat:"weaving"},
  {term:"Heald", abbr:"", th:"เชือกยกเส้นยืนสร้าง shed", en:"Heddle lifting warp to form shed.", cat:"weaving"},

  // Dyeing
  {term:"Material Liquor Ratio", abbr:"MLR", th:"อัตราส่วน ผ้า:น้ำยา (1:10–1:20)", en:"Fabric:liquor ratio (1:10–1:20).", cat:"dyeing"},
  {term:"On Weight of Fabric", abbr:"owf", th:"% สีเทียบน้ำหนักผ้า", en:"% dye vs fabric weight.", cat:"dyeing"},
  {term:"Shade", abbr:"", th:"% ความเข้มสี", en:"% colour depth.", cat:"dyeing"},
  {term:"Exhaustion", abbr:"", th:"% สีที่เกาะเส้นใย", en:"% dye absorbed by fibre.", cat:"dyeing"},
  {term:"Fixation", abbr:"", th:"% สีที่ติดถาวร", en:"% dye permanently fixed.", cat:"dyeing"},
  {term:"Affinity", abbr:"", th:"แนวโน้มสีเข้าเส้นใย", en:"Dye attraction to fibre.", cat:"dyeing"},
  {term:"Mordant", abbr:"", th:"สารช่วยยึดสี", en:"Dye-fixing auxiliary.", cat:"dyeing"},
  {term:"pH", abbr:"pH", th:"ความเป็นกรด-ด่าง (0–14)", en:"Acidity/alkalinity (0–14).", cat:"dyeing"},
  {term:"Kubelka-Munk", abbr:"K/S", th:"ค่าความเข้มของสีจากการสะท้อน", en:"Colour strength from reflectance.", cat:"dyeing"},
  {term:"Colour Difference", abbr:"ΔE", th:"ระยะห่างระหว่างสีใน Lab", en:"Distance between colours in Lab.", cat:"dyeing"},
  {term:"Lab Colour Space", abbr:"L*a*b*", th:"พื้นที่สี L=สว่าง a=แดง/เขียว b=เหลือง/น้ำเงิน", en:"Colour space: L=lightness, a=red/grn, b=yel/blu.", cat:"dyeing"},
  {term:"Metamerism", abbr:"", th:"สีดูเหมือนกันในแสงหนึ่ง แต่ต่างในอีกแสง", en:"Colours match in one light, differ in another.", cat:"dyeing"},
  {term:"Reactive Dye", abbr:"", th:"สีย้อมที่ทำปฏิกิริยาเคมีกับเส้นใย", en:"Dye that reacts chemically with fibre.", cat:"dyeing"},
  {term:"Disperse Dye", abbr:"", th:"สีย้อมสำหรับเส้นใยสังเคราะห์", en:"Dye for synthetic fibres.", cat:"dyeing"},
  {term:"Vat Dye", abbr:"", th:"สีย้อมที่ละลายในรูป reduced", en:"Dye applied in reduced form.", cat:"dyeing"},
  {term:"Wet Pick-up", abbr:"WPU", th:"% น้ำยาที่ผ้าดูด", en:"% liquor absorbed by fabric.", cat:"dyeing"},
  {term:"Padding", abbr:"", th:"การบีบเส้นด้ายผ่านน้ำยา", en:"Squeezing yarn through liquor.", cat:"dyeing"},

  // Finishing
  {term:"Stenter", abbr:"", th:"เครื่องขึงผ้าด้วยความร้อน", en:"Heat fabric-stretching machine.", cat:"dyeing"},
  {term:"Overfeed", abbr:"OF", th:"% เส้นด้ายเกินป้อนเข้า stenter คุม shrinkage", en:"% yarn fed beyond stenter rate.", cat:"dyeing"},
  {term:"Calender", abbr:"", th:"เครื่องรีดผ้าให้เรียบ/เงา", en:"Roller press for smooth/glossy finish.", cat:"dyeing"},
  {term:"Brushing", abbr:"", th:"การดึงขนให้ฟู", en:"Raising fibre surface.", cat:"dyeing"},
  {term:"Sanforizing", abbr:"", th:"กระบวนการคุม shrinkage", en:"Shrinkage-control process.", cat:"dyeing"},
  {term:"Resin Finish", abbr:"", th:"เคลือบ resin ให้ผ้าแข็ง/กันยับ", en:"Resin coating for stiffness/wrinkle resistance.", cat:"dyeing"},
  {term:"Softener", abbr:"", th:"สารทำให้ผ้านุ่ม", en:"Fabric softening agent.", cat:"dyeing"},
  {term:"Curing", abbr:"", th:"อบให้สารเคมีทำปฏิกิริยา", en:"Heat-treat to set chemicals.", cat:"dyeing"},

  // Fastness
  {term:"Wash Fastness", abbr:"", th:"ความคงทนสีต่อการซัก", en:"Colour resistance to washing.", cat:"qc"},
  {term:"Light Fastness", abbr:"", th:"ความคงทนสีต่อแสง (1–8)", en:"Colour resistance to light (1–8).", cat:"qc"},
  {term:"Rubbing Fastness", abbr:"", th:"ความคงทนสีต่อการเสียดสี", en:"Colour resistance to rubbing.", cat:"qc"},
  {term:"Perspiration Fastness", abbr:"", th:"ความคงทนสีต่อเหงื่อ", en:"Colour resistance to perspiration.", cat:"qc"},

  // QC & testing
  {term:"Acceptable Quality Level", abbr:"AQL", th:"ระดับคุณภาพที่ยอมรับ (MIL-STD-105)", en:"Acceptable quality level (MIL-STD-105).", cat:"qc"},
  {term:"DPMO", abbr:"DPMO", th:"Defects Per Million Opportunities", en:"Defects per million opportunities.", cat:"qc"},
  {term:"Cp", abbr:"Cp", th:"Process Capability = (USL-LSL)/6σ", en:"Process capability index.", cat:"qc"},
  {term:"Cpk", abbr:"Cpk", th:"Process Capability accounting mean shift", en:"Process capability with mean shift.", cat:"qc"},
  {term:"Tensile Strength", abbr:"", th:"แรงดึงขาดสูงสุด", en:"Maximum breaking force.", cat:"qc"},
  {term:"Tearing Strength", abbr:"", th:"แรงขาดหน้าจีบ", en:"Force to continue a tear.", cat:"qc"},
  {term:"Bursting Strength", abbr:"", th:"แรงดันทะลุผ้าถัก", en:"Pressure to burst knit fabric.", cat:"qc"},
  {term:"Pilling", abbr:"", th:"การเกิดก้อนขนบนผ้าจากการเสียดสี", en:"Fibre balls from rubbing.", cat:"qc"},
  {term:"Air Permeability", abbr:"AP", th:"อัตราการผ่านของอากาศ", en:"Air flow rate through fabric.", cat:"qc"},
  {term:"Dimensional Change", abbr:"DC%", th:"% การเปลี่ยนขนาดหลังซัก", en:"% size change after washing.", cat:"qc"},
  {term:"Spray Test", abbr:"", th:"ทดสอบความต้านน้ำ", en:"Water repellency test.", cat:"qc"},
  {term:"4-Point System", abbr:"", th:"ระบบตรวจผ้าตาม ASTM D5430", en:"Fabric inspection per ASTM D5430.", cat:"qc"},

  // Planning
  {term:"Lead Time", abbr:"LT", th:"ระยะเวลาตั้งแต่สั่งถึงส่งมอบ", en:"Order-to-delivery time.", cat:"planning"},
  {term:"Cycle Time", abbr:"CT", th:"เวลาต่อหน่วยผลผลิต", en:"Time per unit.", cat:"planning"},
  {term:"Takt Time", abbr:"Takt", th:"อัตราการผลิตที่ต้องการตาม demand", en:"Required production rate per demand.", cat:"planning"},
  {term:"Throughput", abbr:"TP", th:"ผลผลิตต่อหน่วยเวลา", en:"Output per time unit.", cat:"planning"},
  {term:"On-Time Delivery", abbr:"OTD", th:"% ส่งตรงเวลา", en:"% delivered on time.", cat:"planning"},
  {term:"Work in Process", abbr:"WIP", th:"งานระหว่างผลิต", en:"Work in process.", cat:"planning"},
  {term:"Economic Order Quantity", abbr:"EOQ", th:"ปริมาณสั่งซื้อที่ประหยัดที่สุด", en:"Optimal order quantity.", cat:"planning"},
  {term:"Safety Stock", abbr:"SS", th:"สต็อกสำรอง", en:"Buffer inventory.", cat:"planning"},
  {term:"Reorder Point", abbr:"ROP", th:"จุดสั่งซื้อใหม่", en:"Reorder trigger level.", cat:"planning"},
  {term:"Inventory Turnover", abbr:"", th:"จำนวนรอบการหมุนเวียนสต็อก/ปี", en:"Stock turns per year.", cat:"planning"},
  {term:"Bill of Materials", abbr:"BOM", th:"รายการวัตถุดิบต่อชิ้น", en:"Materials list per item.", cat:"planning"},
  {term:"Just-in-Time", abbr:"JIT", th:"ระบบผลิตแบบทันเวลา", en:"Just-in-time production.", cat:"planning"},

  // Maintenance
  {term:"Mean Time Between Failures", abbr:"MTBF", th:"เวลาเฉลี่ยระหว่างการเสีย", en:"Avg time between failures.", cat:"maint"},
  {term:"Mean Time To Repair", abbr:"MTTR", th:"เวลาเฉลี่ยในการซ่อม", en:"Avg repair time.", cat:"maint"},
  {term:"Overall Equipment Effectiveness", abbr:"OEE", th:"ประสิทธิภาพเครื่องจักรรวม A×P×Q", en:"Overall equipment effectiveness A×P×Q.", cat:"maint"},
  {term:"Total Productive Maintenance", abbr:"TPM", th:"การบำรุงรักษาแบบครบวงจร", en:"Total productive maintenance.", cat:"maint"},
  {term:"Computerized Maintenance Management System", abbr:"CMMS", th:"ระบบบำรุงรักษาควบคุมด้วยคอมพิวเตอร์", en:"Computerized maintenance management system.", cat:"maint"},
  {term:"Preventive Maintenance", abbr:"PM", th:"การบำรุงรักษาป้องกัน", en:"Scheduled preventive maintenance.", cat:"maint"},
  {term:"Availability", abbr:"A%", th:"% เวลาที่เครื่องพร้อมใช้", en:"% machine uptime.", cat:"maint"},
  {term:"L10 Life", abbr:"L10", th:"อายุการใช้งานลูกปืน 90% รอด", en:"Bearing life, 90% survival.", cat:"maint"},
  {term:"Vibration", abbr:"", th:"การสั่นสะเทือน (mm/s RMS)", en:"Vibration (mm/s RMS).", cat:"maint"},
  {term:"Lubrication", abbr:"", th:"การหล่อลื่น", en:"Lubrication.", cat:"maint"},

  // Costing
  {term:"Cost of Goods Sold", abbr:"COGS", th:"ต้นทุนสินค้าขาย", en:"Cost of goods sold.", cat:"costing"},
  {term:"Cost of Goods Manufactured", abbr:"COGM", th:"ต้นทุนสินค้าที่ผลิต", en:"Cost of goods manufactured.", cat:"costing"},
  {term:"Free On Board", abbr:"FOB", th:"ราคาส่งมอบที่ท่าเรือ", en:"Free on board price.", cat:"costing"},
  {term:"Cut & Make", abbr:"CM", th:"ต้นทุนตัด+เย็บ", en:"Cut and make cost.", cat:"costing"},
  {term:"Prime Cost", abbr:"", th:"ต้นทุนตรง = DM+DL", en:"Direct cost = DM+DL.", cat:"costing"},
  {term:"Factory Overhead", abbr:"FOH", th:"โอเวอร์เฮดโรงงาน", en:"Factory overhead.", cat:"costing"},
  {term:"Markup", abbr:"", th:"% เพิ่มจากต้นทุนเป็นราคา", en:"% added to cost for price.", cat:"costing"},
  {term:"Margin", abbr:"", th:"% กำไรจากยอดขาย", en:"% profit on sales.", cat:"costing"},
  {term:"Break-even Point", abbr:"BEP", th:"จุดคุ้มทุน", en:"Break-even point.", cat:"costing"},
  {term:"Contribution Margin", abbr:"CM", th:"ราคา-ต้นทุนผันแปร", en:"Price minus variable cost.", cat:"costing"},
  {term:"Return on Investment", abbr:"ROI", th:"ผลตอบแทนต่อการลงทุน", en:"Return on investment.", cat:"costing"},
  {term:"Payback Period", abbr:"PB", th:"ระยะเวลาคืนทุน", en:"Investment payback time.", cat:"costing"},
  {term:"Variance", abbr:"", th:"ผลต่าง actual vs standard", en:"Actual vs standard difference.", cat:"costing"},

  // General / fibre
  {term:"Cotton", abbr:"", th:"เส้นใยฝ้าย จากเมล็ดฝ้าย", en:"Cotton fibre from seed.", cat:"general"},
  {term:"Polyester", abbr:"PET", th:"เส้นใยสังเคราะห์จาก PET", en:"Synthetic fibre from PET.", cat:"general"},
  {term:"Viscose", abbr:"", th:"เส้นใยเซลลูโลสสังเคราะห์ (rayon)", en:"Regenerated cellulose (rayon).", cat:"general"},
  {term:"Nylon", abbr:"PA", th:"เส้นใยสังเคราะห์ polyamide", en:"Synthetic polyamide fibre.", cat:"general"},
  {term:"Acrylic", abbr:"", th:"เส้นใยสังเคราะห์คล้ายขนสัตว์", en:"Synthetic wool-like fibre.", cat:"general"},
  {term:"Spandex", abbr:"", th:"= Lycra/elastane เส้นใยยืด", en:"= Lycra/elastane, elastic.", cat:"general"}
];
