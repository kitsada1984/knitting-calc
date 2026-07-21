/* ============================================================
   Articles / บทความความรู้สิ่งทอ  (~30 บทความ, TH+EN)
   schema:
     { id, title{th,en}, excerpt{th,en}, category, tags[],
       readTime(min), date, body{ th:[{h,p,list?}], en:[{h,p,list?}] },
       related:[formula-id] }
   categories: fibres | process | fabrics | testing
   ============================================================ */
ARTICLES = [

/* ============= FIBRES ============= */
{
  id:"fibre-yarn-fabric",
  title:{th:"Fibre · Yarn · Fabric — ความแตกต่างคืออะไร", en:"Fibre vs Yarn vs Fabric"},
  excerpt:{th:"สามคำพื้นฐานที่คนในวงการสิ่งทอต้องเข้าใจให้ชัด", en:"The three foundational terms every textile professional must master."},
  category:"fibres", tags:["fundamentals","fibre"], readTime:4, date:"2026-07-21",
  body:{
    th:[
      {h:"นิยามพื้นฐาน", p:"Fibre คือเส้นใยเดี่ยวที่เป็นหน่วยเล็กที่สุดของสิ่งทอ อาจมาจากธรรมชาติ (ฝ้าย, ขนสัตว์) หรือสังเคราะห์ขึ้น (โพลีเอสเตอร์, ไนลอน) Yarn คือเส้นด้ายที่เกิดจากการนำ fibre มาปั่นบิดเข้าด้วยกันจนเป็นเส้นต่อเนื่อง ส่วน Fabric คือ 'ผ้า' ที่เกิดจากการนำ yarn มาจัดเรียงทอ ถัก หรืออัดเป็นแผ่น"},
      {h:"ลำดับชั้นของสิ่งทอ", p:"ลำดับการสร้างผ้าเสมอเป็น: Fibre → Yarn → Fabric ไม่สามารถข้ามขั้นตอนได้ ยกเว้น nonwoven ที่อัด fibre เป็นผ้าโดยตรง แต่ละขั้นตอนกำหนดคุณสมบัติสุดท้ายของผ้า คุณภาพ fibre ต่ำ = yarn อ่อน = fabric ขาดง่าย"},
      {h:"ตัวอย่างในชีวิตจริง", p:"เสื้อยืดฝ้าย 100% — เริ่มจาก fibre ฝ้าย (สั้น 20-40 mm) → ปั่นเป็น yarn 30 Ne → ถักเป็น jersey fabric ที่เราเห็นเป็นเสื้อ การระบุ spec จึงต้องบอกทั้ง 3 ระดับ เช่น '100% cotton, 30/1 Ne, single jersey 180 GSM'"},
      {h:"ทำไมต้องเข้าใจความแตกต่าง", p:"เพราะการแก้ปัญหาผ้าต้องรู้ว่าปัญหาอยู่ที่ระดับไหน — ผ้าหยาบผิดปกติอาจเป็นที่ fibre (short staple), ผ้าขาดง่ายอาจเป็นที่ yarn (twist ต่ำ), ผ้าผิดโครงสร้างเป็นที่ fabric (weave ผิด) การวินิจฉัยถูกจุดประหยัดเวลาแก้ปัญหา"}],
    en:[
      {h:"Basic Definitions", p:"Fibre is the smallest textile unit — natural (cotton, wool) or synthetic (polyester, nylon). Yarn is a continuous strand formed by spinning fibres together with twist. Fabric is the sheet made by weaving, knitting, or bonding yarns."},
      {h:"Textile Hierarchy", p:"Production always follows: Fibre → Yarn → Fabric. The only exception is nonwoven, which bonds fibres directly. Each stage defines final fabric properties — poor fibre quality = weak yarn = fragile fabric."},
      {h:"Real-World Example", p:"A 100% cotton t-shirt starts as cotton fibre (20-40 mm) → spun into 30 Ne yarn → knitted into jersey fabric. Specs must state all three levels: '100% cotton, 30/1 Ne, single jersey 180 GSM'."},
      {h:"Why the Distinction Matters", p:"Problem-solving requires knowing which level failed — rough fabric may be fibre (short staple), easy tearing may be yarn (low twist), wrong structure is fabric (weave error). Correct diagnosis saves time."}]
  },
  related:["y1.1","y1.2"]
},

{
  id:"cotton-fibre",
  title:{th:"ฝ้าย (Cotton) — ราชาแห่งเส้นใยธรรมชาติ", en:"Cotton — King of Natural Fibres"},
  excerpt:{th:"ทำไมฝ้ายยังครองใจผู้บริโภคหลังจากหลายพันปี", en:"Why cotton still dominates after millennia."},
  category:"fibres", tags:["natural","cotton","cellulose"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"ที่มาและโครงสร้าง", p:"ฝ้ายเป็นเส้นใยเซลลูโลสที่เกิดจากเมล็ดของต้นฝ้าย (Gossypium) เส้นใยเป็นท่อกลวงยุบตัว ทำให้ซับน้ำได้ดี (regain 8.5%) และนุ่มสบายผิว ความยาวเส้นใย (staple length) เป็นตัวกำหนดคุณภาพ — ยาว = เส้นด้ายแข็งแรงและเรียบ"},
      {h:"การจำแนกตามความยาว", p:"Short staple (< 21 mm) — ใช้ทำเส้นด้ายหยาบ 20s ลงมา Medium (22-28 mm) — เส้นด้าย 30-40s Long staple (29-34 mm) — เส้นด้าย 40-80s Extra long (> 35 mm) — Egyptian/Pima ใช้ทำเส้นด้าย fine 80s+ และผ้าหรูหรา"},
      {h:"สมบัติเด่น", p:"✓ นุ่ม ระบายอากาศ ดูดน้ำดี ✓ ทนความร้อน รีดง่าย ✗ ยืดหยุ่นน้อย ยับง่าย ✗ ขาดง่ายถ้าเปียกน้ำเล็กน้อย ✓ ย้อมสีง่าย สีติดถาวร (สำหรับ reactive dye)"},
      {h:"เกรดฝ้ายทั่วโลก", p:"US, China, India, Pakistan, Brazil เป็นผู้ผลิตหลัก ราคากำหนดโดย staple length, grade (colour + leaf content), และ micronaire (ความละเอียดสุก) ฝ้าย organic ราคาสูงกว่า 30-50% เพราะผลผลิตน้อยและ cert ยุ่งยาก"},
      {h:"ข้อจำกัดที่ต้องรู้", p:"ฝ้ายชักร่วน (neps) บนเส้นด้ายทำให้ผ้ามีจุดขาวในการย้อมสีเข้ม ต้องคัดแยกในขั้น carding และ combing ฝ้ายคุณภาพต่ำต้องใช้ chemical softener เยอะกว่า ทำให้ต้นทุนฟินิชสูง"}],
    en:[
      {h:"Origin & Structure", p:"Cotton is a cellulosic seed fibre from the Gossypium plant. Hollow collapsed tubes give excellent moisture absorption (8.5% regain) and skin comfort. Staple length defines quality — longer = stronger, smoother yarn."},
      {h:"Classification by Length", p:"Short staple (<21 mm): coarse yarn ≤20s. Medium (22-28 mm): 30-40s. Long (29-34 mm): 40-80s. Extra-long (>35 mm): Egyptian/Pima, fine yarn 80s+ for luxury fabrics."},
      {h:"Key Properties", p:"✓ Soft, breathable, absorbent ✓ Heat-tolerant, easy ironing ✗ Low elasticity, wrinkles ✗ Slightly weaker when wet ✓ Easy dyeing with permanent reactive dyes."},
      {h:"Global Grades", p:"Major producers: US, China, India, Pakistan, Brazil. Price set by staple length, grade (colour + leaf), and micronaire. Organic commands 30-50% premium due to low yield and certification cost."},
      {h:"Important Limitations", p:"Cotton neps on yarn cause white specks in dark shades — must be removed in carding/combing. Low-quality cotton needs more softener, raising finishing cost."}]
  },
  related:["y1.1","y1.26","y1.31"]
},

{
  id:"polyester-fibre",
  title:{th:"โพลีเอสเตอร์ (Polyester) — เส้นใยแห่งอนาคต", en:"Polyester — Fibre of the Future"},
  excerpt:{th:"เส้นใยสังเคราะห์ที่ครองโลกเพราะราคา ความแข็งแรง และความคุ้มค่า", en:"The synthetic fibre dominating the market for cost, strength, and durability."},
  category:"fibres", tags:["synthetic","polyester"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"โครงสร้างและการผลิต", p:"PET (polyethylene terephthalate) ทำจากน้ำมัน ผ่านกระบวนการ melt spinning — หลอมโพลีเมอร์ อัดผ่าน spinneret เย็นตัวเป็น filament แล้วตัดเป็น staple หรือใช้เป็น filament ต่อเนื่อง สามารถ recycle จากขวดพลาสติกได้ (rPET) ทำให้เป็นเส้นใยยั่งยืนมากขึ้น"},
      {h:"ประเภทของโพลีเอสเตอร์", p:"Staple (PSF) — ตัดสั้น ใช้ผสมฝ้ายเป็น TC/CVC Filament (FDY) — เส้นต่อเนื่องเรียบ มักใช้ลินning Draw Textured (DTY) — ผ่าน heat+twist ทำให้ยืดหยุ่น นุ่นุ่ม ใช้กับเสื้อผ้า sportswear High Tenacity — แข็งแรงพิเศษ ใช้ทำเชือก ผ้าใบ"},
      {h:"สมบัติเด่น", p:"✓ แข็งแรง ทนการขัดถู ✓ ไม่ดูดน้ำ (regain 0.4%) แห้งเร็ว ✓ ไม่ยับ ไม่หดตัว ✓ ทนแสง UV ✓ ราคาถูก ✗ ระบายอากาศไม่ดี ร้อน ✗ ติดไฟลามได้ ✗ ดูดกลิ่น ร้อนเหนียวเหนอะหนะในฤดูร้อน"},
      {h:"การใช้ผสม (Blending)", p:"ทำไมต้องผสมกับฝ้าย — ฝ้ายเติมความนุ่มและการระบายอากาศที่โพลีขาด โพลีเติมความแข็งแรง ไม่ยับ และราคาถูก สัดส่วน TC 65/35 = โพลี 65% ฝ้าย 35% เป็น standard เสื้อยืด ส่วน CVC (ฝ้ายเป็นหลัก) ให้ความรู้สึก 'ฝ้าย' มากกว่า"},
      {h:"ปัญหาที่พบบ่อย", p:"Pilling — โพลีเส้นใยแข็งแรง เมื่อหลุดออกมาเป็น fuzz บนผ้าจะไม่หลุดออกเหมือนฝ้าย กลายเป็นก้อน pill ต้องใช้ anti-pilling finish หรือผสมฝ้ายสูงขึ้น"}],
    en:[
      {h:"Structure & Production", p:"PET (polyethylene terephthalate) is petroleum-based, made via melt spinning — polymer melted, extruded through spinneret, cooled into filament, then cut to staple or used continuous. Recyclable from plastic bottles (rPET) for sustainability."},
      {h:"Polyester Types", p:"Staple (PSF): cut short, blended with cotton for TC/CVC. Filament (FDY): smooth continuous, used for linings. Draw Textured (DTY): heat+twist processed for stretch/softness, sportswear. High Tenacity: extra strong for ropes, canvas."},
      {h:"Key Properties", p:"✓ Strong, abrasion-resistant ✓ Hydrophobic (0.4% regain), quick dry ✓ Wrinkle/shrink resistant ✓ UV-tolerant ✓ Cheap ✗ Poor breathability, hot ✗ Flammable (melts) ✗ Holds odour in hot humid weather."},
      {h:"Blending", p:"Why blend with cotton — cotton adds softness and breathability polyester lacks; polyester adds strength, wrinkle resistance, lower cost. TC 65/35 (poly 65/cotton 35) is the standard t-shirt blend. CVC (cotton-majority) feels more 'cotton-like'."},
      {h:"Common Issues", p:"Pilling — polyester's strong fibres, when loosened as fuzz, don't fall off like cotton but form pills. Requires anti-pilling finish or higher cotton blend."}]
  },
  related:["y1.9","y1.31"]
},

{
  id:"viscose-fibre",
  title:{th:"Viscose/Rayon — เส้นใยเซลลูโลสสังเคราะห์", en:"Viscose/Rayon — Regenerated Cellulose"},
  excerpt:{th:"นุ่มเหมือนฝ้าย แต่ผลิตจากเยื่อไม้ ให้สัมผัสหรูหรา", en:"Soft like cotton, made from wood pulp, offers luxury feel."},
  category:"fibres", tags:["regenerated","cellulose"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"กระบวนการผลิต", p:"Viscose ทำจากเยื่อไม้ (wood pulp) มักเป็นไม้ยูคาลิปตัสหรือไม้สน ผ่านกระบวนการ chemical dissolution — ละลายเซลลูโลสด้วย sodium hydroxide และ carbon disulfide แล้วอัดผ่าน spinneret เข้าสู่ acid bath ให้กลายเป็นเส้นใยใหม่ เรียกว่า 'regenerated cellulose'"},
      {h:"ความแตกต่างจากฝ้าย", p:"เคมีเหมือนฝ้าย (cellulose) แต่โครงสร้างสั้นกว่า ทำให้นุ่มกว่า ย้อมสีเข้มกว่า (high colour yield) และมันวาวกว่าเล็กน้อย ราคาถูกกว่าฝ้าย long-staple จึงใช้แทนฝ้ายในเสื้อผ้า high-street ที่ต้องการสัมผัสนุ่มในราคาประหยัด"},
      {h:"สมบัติเด่น", p:"✓ นุ่ม ย้อมสีเข้ม สีจึงสดใสกว่าฝ้าย ✓ ระบายอากาศดีกว่าโพลีเอสเตอร์ ✓ มีความหนาและ draping ที่สวยงาม ✓ ราคาประหยัดกว่าฝ้าย ✗ แข็งแรงลดลงมากเมื่อเปียก (lose 30-50% strength) ✗ หดตัวเมื่อแช่น้ำ ✗ ยับง่ายกว่าฝ้าย"},
      {h:"โมเดิร์น variants", p:"Lyocell (Tencel®) — ใช้ solvent ปิด loop ไม่พิษเหมือน viscose เดิม อุตสาหกรรมเคมียั่งยืนขึ้น Modal — ใช้ไม้ beech เส้นใยเล็ก นุ่มกว่า viscose ทั่วไป ใช้ในชุดชั้นในสุภาพสตรี Bamboo viscose — ทำจากไม้ไผ่ มี antibacterial claim (แต่ข้อโต้แย้งมี)"}],
    en:[
      {h:"Production", p:"Viscose is made from wood pulp (eucalyptus or pine) via chemical dissolution — cellulose dissolved in sodium hydroxide and carbon disulfide, extruded through spinneret into acid bath to regenerate fibre."},
      {h:"Difference from Cotton", p:"Chemically cellulose like cotton, but shorter structure = softer, higher colour yield, slightly lustrous. Cheaper than long-staple cotton, used as substitute in high-street apparel needing soft feel at lower cost."},
      {h:"Key Properties", p:"✓ Soft, deep colour yield (brighter than cotton) ✓ More breathable than polyester ✓ Beautiful drape ✓ Cheaper than cotton ✗ Loses 30-50% strength when wet ✗ Shrinks in water ✗ Wrinkles more than cotton."},
      {h:"Modern Variants", p:"Lyocell (Tencel®): closed-loop solvent, less toxic. Modal: beech wood, finer and softer than regular viscose, used in lingerie. Bamboo viscose: from bamboo, claims antibacterial (contested)."}]
  },
  related:["y1.31"]
},

{
  id:"nylon-fibre",
  title:{th:"Nylon (Polyamide) — เส้นใยแข็งแรงที่ทนสึก", en:"Nylon (Polyamide) — The Tough Fibre"},
  excerpt:{th:"เส้นใยแรงสูง ใช้ใน activewear ถุงเท้า เชือก และอุตสาหกรรม", en:"High-strength fibre for activewear, hosiery, ropes, and industrial use."},
  category:"fibres", tags:["synthetic","nylon","polyamide"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"ประวัติและการใช้งาน", p:"Nylon เป็นเส้นใยสังเคราะห์เส้นแรกของโลก คิดค้นโดย DuPont ในทศวรรษ 1930 เริ่มใช้แทนไหมในถุงเท้า และขยายไปใช้ใน parachutes เชือก ฟันยาง ปัจจุบันใช้ใน activewear, swimwear, ผ้าร่ม, กระเป๋า และเส้นใย technical"},
      {h:"คุณสมบัติเด่น", p:"✓ แข็งแรงมาก (tenacity 5-8 g/d) ✓ ทนการขัดถูยอดเยี่ยม ✓ ยืดหยุ่นสูง (recovery ดี) ✓ เบา ✓ ทนสารเคมีและน้ำมัน ✓ ทนความร้อนปานกลาง ✗ ดูดความชื้นน้อย ✗ ไวต่อแสง UV ถ้าไม่ stabilise ✗ สีจางเร็วกว่าโพลีเอสเตอร์"},
      {h:"เกรดทั่วไป", p:"Nylon 6 — ใช้กันมากในเอเชีย ทอดีกว่าเล็กน้อย Nylon 6,6 — แข็งแรงและทนความร้อนสูงกว่า เป็น standard ของอเมริกา เกรด high-tenacity ใช้ใน tyre cord, ฟันยาง อุตสาหกรรม"},
      {h:"เปรียบเทียบกับโพลีเอสเตอร์", p:"Nylon นุ่มกว่า ยืดหยุ่นกว่า และรู้สึกเย็นกว่า — เหมาะกับ activewear, ถุงเท้า โพลีเอสเตอร์แข็งแรง ทน UV ดีกว่า ย้อมสีเสถียรกว่า — เหมาะกับเสื้อยืด ผ้าหลาง ราคาโพลีต่ำกว่า nylon 20-30%"},
      {h:"การใช้งานเฉพาะ", p:"ผ้า swimwear — nylon+spandex 25% ให้ความยืด ทนคลอรีน ผ้า tights — nylon 80% + spandex 20% เป็น standard เชือกไนลอน — high tenacity, ทน load"}],
    en:[
      {h:"History & Uses", p:"Nylon was the world's first synthetic fibre, invented by DuPont in the 1930s. Replaced silk in hosiery, expanded to parachutes, ropes, toothbrush bristles. Now used in activewear, swimwear, umbrellas, bags, technical fibres."},
      {h:"Key Properties", p:"✓ Very strong (tenacity 5-8 g/d) ✓ Outstanding abrasion resistance ✓ High elasticity (good recovery) ✓ Lightweight ✓ Resists chemicals and oils ✓ Moderate heat tolerance ✗ Low moisture absorption ✗ UV-sensitive unless stabilised ✗ Colours fade faster than polyester."},
      {h:"Common Grades", p:"Nylon 6 — popular in Asia, slightly better dyeability. Nylon 6,6 — stronger and more heat-resistant, US standard. High-tenacity grades for tyre cord, bristles, industrial."},
      {h:"Comparison with Polyester", p:"Nylon is softer, more elastic, cooler feel — ideal for activewear, hosiery. Polyester is stronger, better UV, more stable dye — better for t-shirts, lining. Polyester is 20-30% cheaper."},
      {h:"Specific Applications", p:"Swimwear: nylon+spandex for stretch and chlorine resistance. Tights: nylon 80% + spandex 20% standard. Nylon rope: high tenacity for load."}]
  },
  related:[]
},

{
  id:"acrylic-fibre",
  title:{th:"Acrylic — ขนสังเคราะห์แทนขนแกะ", en:"Acrylic — Synthetic Wool Alternative"},
  excerpt:{th:"ให้ความอบอุ่นเหมือนขนสัตว์ ราคาถูก แต่มีข้อจำกัด", en:"Warmth of wool at lower cost, with limitations."},
  category:"fibres", tags:["synthetic","acrylic"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"โครงสร้าง", p:"Acrylic (polyacrylonitrile) เป็นเส้นใยสังเคราะห์ที่ออกแบบให้เลียนแบบขนแกะ (wool) ในเรื่องความอบอุ่น ความนุ่ม และความทน แต่ราคาถูกกว่าขนแกะจริงมาก ใช้ในเสื้อสเวตเตอร์, หมวก, ผ้าห่ม, พรม"},
      {h:"คุณสมบัติเด่น", p:"✓ อบอุ่น นุ่ม เบา ✓ ทน moths, mildew ✓ ไม่หดตัวเหมือนขนแกะ ✓ ย้อมสีสดใส ✓ ราคาประหยัด ✗ ไม่ระบายอากาศเท่าขนแกะ ✓ แต่ร้อนเหนียวเหนอะหนะ ✗ static สูง ✗ Pilling หนัก ✗ ติดไฟลาม"},
      {h:"เปรียบเทียบกับขนแกะ", p:"ขนแกะ: อบอุ่นกว่า ระบายอากาศดีกว่า ทนไฟ, ย่อยสลายได้, แพงมาก Acrylic: อบอุ่นใกล้เคียง นุ่ม แต่ระบายอากาศน้อยกว่า ติดไฟ, ราคาถูก 70-80% การผสม 'acrylic/wool 50/50' ให้ความสมดุลที่ดี"},
      {h:"Modacrylic", p:"เป็น acrylic ที่ผสม copolymer เพื่อให้ทนไฟ — ใช้ในเสื้อกันไฟ, ผ้าม่านห้องโรงแรม, ผ้าคลุมเตา มีคุณสมบัติ flame-retardant"},
      {h:"ปัญหาการใช้งาน", p:"Pilling คือปัญหาหลัก — acrylic แข็งแรง เส้นใยที่หลุดจะไม่หลุดออกจากผ้า ต้องใช้ anti-pilling treatment หรือผสม wool เพิ่ม static ทำให้ดูดฝุ่น ต้องใช้ anti-static finish"}],
    en:[
      {h:"Structure", p:"Acrylic (polyacrylonitrile) is engineered to mimic wool — warmth, softness, durability — at a fraction of the cost. Used in sweaters, hats, blankets, carpets."},
      {h:"Key Properties", p:"✓ Warm, soft, lightweight ✓ Resists moths, mildew ✓ Doesn't shrink like wool ✓ Bright dyeing ✓ Cost-effective ✗ Less breathable than wool ✓ Hot and stuffy ✗ High static ✗ Heavy pilling ✗ Flammable."},
      {h:"Compared to Wool", p:"Wool: warmer, more breathable, fire-resistant, biodegradable, expensive. Acrylic: similar warmth, softer, but less breathable, flammable, 70-80% cheaper. Acrylic/wool 50/50 blend offers good balance."},
      {h:"Modacrylic", p:"Acrylic blended with copolymer for flame resistance — used in fire-resistant clothing, hotel curtains, furnace covers."},
      {h:"Usage Issues", p:"Pilling is the main problem — strong fibres don't shed. Requires anti-pilling treatment or wool blending. High static attracts dust, needs anti-static finish."}]
  },
  related:[]
},

{
  id:"blend-tc-cvc",
  title:{th:"TC vs CVC — ผสมอย่างไรให้เหมาะกับงาน", en:"TC vs CVC — How to Choose the Right Blend"},
  excerpt:{th:"ความแตกต่างของโพลี/ฝ้าย 65/35 vs ฝ้าย/โพลี 60/40 และเมื่อไรใช้อะไร", en:"Differences between poly/cotton 65/35 vs cotton/poly 60/40 and when to use each."},
  category:"fibres", tags:["blend","tc","cvc"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"นิยาม", p:"TC (Terylene/Cotton) = โพลีเอสเตอร์เป็นเส้นใยหลัก (≥50%) ผสมกับฝ้าย CVC (Chief Value Cotton) = ฝ้ายเป็นเส้นใยหลัก (≥50%) ผสมกับโพลีเอสเตอร์ ตัวอักษรย่อบอกว่าอะไรเป็นหลัก"},
      {h:"TC 65/35 — ทำไมเป็น standard", p:"โพลี 65% ฝ้าย 35% เป็นสัดส่วนที่คุ้มค่าที่สุด ให้ความแข็งแรง ไม่ยับ ไม่หด ทนการซัก ราคาถูก แต่ยังมีความนุ่มจากฝ้าย 35% เป็น standard ของเสื้อยืด ผ้าปูโต๊ะ ผ้าเช็ดตัว และ workwear ทั่วไป"},
      {h:"CVC 60/40 — เน้นความรู้สึกฝ้าย", p:"ฝ้าย 60% โพลี 40% ให้สัมผัสเหมือนฝ้ายมากกว่า ระบายอากาศดีกว่า นุ่มกว่า ทนความร้อนดีกว่า (สวมใส่สบายในเมืองร้อน) แต่ราคาสูงกว่าและยับมากกว่า TC เล็กน้อย ใช้ในเสื้อ premium, school uniform, เสื้อโปโล"},
      {h:"TC 80/20 / 90/10 — ใช้เมื่อไร", p:"เมื่อต้องการความแข็งแรงเป็นหลัก เช่น workwear หนัก, ผ้ากางเต็นท์, ผ้าใบ, ผ้าปูที่ต้องทนซักหนัก ฝ้ายน้อย = ไม่นุ่มแต่ทนทานมาก"},
      {h:"การคำนวณสัดส่วน", p:"ตอนปั่น ต้องคำนวณ weight blend ratio — ถ้าต้องการ TC 65/35 ต้องชั่งโพลี 65 kg + ฝ้าย 35 kg ต่อ 100 kg total แล้วนำไปผสมใน blowroom ก่อน carding การควบคุม ratio นี้สำคัญมาก เพราะผิดสัดส่วนจะมีผลต่อความรู้สึกผ้าและต้นทุน"}],
    en:[
      {h:"Definition", p:"TC (Terylene/Cotton) = polyester-majority (≥50%) blended with cotton. CVC (Chief Value Cotton) = cotton-majority (≥50%) blended with polyester. The first letter indicates the dominant fibre."},
      {h:"TC 65/35 — Why It's Standard", p:"Poly 65% / cotton 35% is the most cost-effective blend — strong, wrinkle-resistant, shrink-resistant, durable, cheap, yet retains softness from 35% cotton. Standard for t-shirts, tablecloths, towels, general workwear."},
      {h:"CVC 60/40 — Cotton Feel Priority", p:"Cotton 60% / poly 40% feels more cotton-like, better breathability, softer, more heat-tolerant (comfortable in hot climates). Higher cost, slightly more wrinkling. Used in premium t-shirts, school uniforms, polos."},
      {h:"TC 80/20 / 90/10 — When to Use", p:"When strength is the priority: heavy workwear, tent fabric, canvas, frequently-washed sheets. Low cotton = less softness but maximum durability."},
      {h:"Calculating Ratio", p:"At spinning, calculate weight blend ratio — TC 65/35 requires weighing poly 65 kg + cotton 35 kg per 100 kg total, blended in blowroom before carding. Ratio control is critical — wrong proportions affect fabric feel and cost."}]
  },
  related:["y1.31","y1.32"]
},

{
  id:"staple-length",
  title:{th:"Staple Length — หัวใจของคุณภาพเส้นด้าย", en:"Staple Length — The Heart of Yarn Quality"},
  excerpt:{th:"ทำไมฝ้าย long-staple แพงกว่า และใช้ทำอะไร", en:"Why long-staple cotton costs more and what it's used for."},
  category:"fibres", tags:["fibre","quality","cotton"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"Staple Length คืออะไร", p:"ความยาวเฉลี่ยของเส้นใยแต่ละเส้น วัดเป็นมิลลิเมตรหรือนิ้ว เป็นตัวกำหนดคุณภาพเส้นด้ายที่สำคัญที่สุด — ยิ่งยาว = เส้นใยทับซ้อนกันมาก = เส้นด้ายแข็งแรง เรียบ และ fine ได้"},
      {h:"การจำแนก", p:"Short (<21 mm / 13/16 in) — coarse yarn 20s ลงมา, ใช้ทำผ้าหยาบ Medium (22-28 mm / 7/8-1⅛ in) — เส้นด้าย 30-40s, เสื้อยืดทั่วไป Long (29-34 mm / 1⅛-1⅜ in) — เส้นด้าย 40-80s, เสื้อ premium Extra Long (≥35 mm / 1⅜ in+) — Egyptian, Pima, Supima, เส้นด้าย fine 80s+ ผ้าหรู"},
      {h:"ผลต่อเส้นด้าย", p:"เส้นใยยาว = ทับซ้อนกันมาก = แรงยึดระหว่างเส้นใยดีขึ้น (fibre cohesion) เส้นด้ายจึงแข็งแรงขึ้นที่ twist เท่ากัน สามารถลด twist ได้ = เส้นด้ายนุ่มขึ้น Hairiness น้อยลง (เพราะปลายเส้นใยฝังในแกน) และ evenness ดีขึ้น"},
      {h:"ตัวอย่างตลาด", p:"Egyptian cotton, Pima (US), Supima (trademark), Sea Island cotton = Extra Long Staple ราคาสูงมาก (3-10 เท่าฝ้ายทั่วไป) ใช้ในเสื้อเชิ้ตหรู, ผ้าปูที่นอนหรู, ผ้าขนหนูระดับโรงแรม 5 ดาว"},
      {h:"การวัด", p:"วัดด้วย Stelometer (manual), AFIS (auto), หรือ HVI (High Volume Instrument, standard) ค่าที่รายงาน: UHML (Upper Half Mean Length), UI (Uniformity Index) ค่า UI > 83 = uniform ดี"}],
    en:[
      {h:"What is Staple Length", p:"The average length of individual fibres, measured in mm or inches. The most important yarn quality factor — longer = more fibre overlap = stronger, smoother, finer yarn possible."},
      {h:"Classification", p:"Short (<21 mm): coarse yarn ≤20s, rough fabrics. Medium (22-28 mm): 30-40s, general t-shirts. Long (29-34 mm): 40-80s, premium wear. Extra Long (≥35 mm): Egyptian, Pima, Supima, fine 80s+, luxury fabrics."},
      {h:"Effect on Yarn", p:"Longer fibres = more overlap = better cohesion. Yarn is stronger at same twist. Lower twist possible = softer yarn. Less hairiness (fibre ends tucked in core), better evenness."},
      {h:"Market Examples", p:"Egyptian cotton, Pima (US), Supima (trademark), Sea Island = Extra Long Staple, very expensive (3-10x ordinary cotton). Used in luxury shirts, premium bedding, 5-star hotel towels."},
      {h:"Measurement", p:"Measured by Stelometer (manual), AFIS (auto), or HVI (High Volume Instrument, standard). Reported values: UHML (Upper Half Mean Length), UI (Uniformity Index). UI > 83 = good uniformity."}]
  },
  related:["y1.1","y1.22","y1.36"]
},

/* ============= PROCESS ============= */
{
  id:"spinning-overview",
  title:{th:"Spinning — ภาพรวมการปั่นเส้นด้าย", en:"Spinning — Yarn Production Overview"},
  excerpt:{th:"7 ขั้นตอนจาก fibre ดิบถึงเส้นด้ายเสร็จ", en:"7 stages from raw fibre to finished yarn."},
  category:"process", tags:["spinning","overview"], readTime:7, date:"2026-07-21",
  body:{
    th:[
      {h:"ภาพรวม", p:"Spinning คือกระบวนการแปลง fibre (สั้น, ไม่ต่อเนื่อง) ให้กลายเป็น yarn (เส้นต่อเนื่อง) โดยการจัดเรียง ดึง และบิดเส้นใยให้ยึดกัน เป็นกระบวนการที่ใช้เครื่องจักรหลายชนิดต่อเนื่องกัน ตั้งแต่รับวัตถุดิบจนถึงเส้นด้าย package"},
      {h:"7 ขั้นตอนหลัก", p:"1. Blowroom — เปิด bale, ผสม, ทำความสะอาดใหญ่ 2. Carding — แปรเส้นใยเป็น sliver ยกหากัน 3. Drawing — ลดความหนา sliver, ทำให้ parallel 4. Combing (optional) — คัด short fibre ออก (สำหรับเส้นด้าย fine) 5. Roving — ลดหนาต่อ, เพิ่ม twist เล็กน้อย 6. Spinning (Ring/OE) — บิด twist สุดท้าย 7. Winding — พันเป็น cone/cheese package"},
      {h:"การคำนวณสำคัญ", p:"Hank delivered (ต่อ hank input) = yarn realization Draft = weight input ÷ weight output Twist = TM × √Ne (cotton system) Production = speed × delivery × efficiency ทุกขั้นตอนมี draft และ production target ที่ต้องควบคุม"},
      {h:"Ring vs OE", p:"Ring spinning — เส้นด้ายแข็งแรงที่สุด ครอบคลุมทุกเลข แต่ช้า ใช้คนเยอะ OE (Open End/Rotor) — เร็วกว่า 3-5 เท่า ผลิตเส้นด้ายหยาบ (20s ลงมา) ใช้ทำผ้า denim, terry towel ราคาต่ำกว่า ring 15-20%"},
      {h:"การควบคุมคุณภาพ", p:"ทุกขั้นตอนมี online monitoring + lab test Lab test ประจำวัน: count, CV%, strength, hairiness, neps เปรียบเทียบกับ Uster Statistics percentile — ต้องอยู่ใน top 25% (5%-25%) เพื่อเป็น premium yarn"}],
    en:[
      {h:"Overview", p:"Spinning converts short, discontinuous fibre into continuous yarn through aligning, drafting, and twisting. Multi-machine process from raw material to packaged yarn."},
      {h:"7 Main Stages", p:"1. Blowroom — open bale, blend, coarse cleaning. 2. Carding — separate fibres into sliver. 3. Drawing — reduce sliver weight, parallelise. 4. Combing (optional) — remove short fibres for fine yarn. 5. Roving — further reduce, slight twist. 6. Spinning (Ring/OE) — final twist. 7. Winding — package into cone/cheese."},
      {h:"Key Calculations", p:"Hank delivered / hank input = yarn realization. Draft = input weight / output weight. Twist = TM × √Ne (cotton). Production = speed × delivery × efficiency. Every stage has draft and production targets to control."},
      {h:"Ring vs OE", p:"Ring: strongest yarn, all counts, but slow, labour-intensive. OE (Open End/Rotor): 3-5x faster, coarse yarn (≤20s), for denim, terry towels. 15-20% cheaper than ring."},
      {h:"Quality Control", p:"Each stage has online monitoring + lab testing. Daily lab tests: count, CV%, strength, hairiness, neps. Benchmarked against Uster Statistics percentile — must be in top 25% (5%-25%) for premium yarn."}]
  },
  related:["y1.1","y1.17","y1.33","y1.37"]
},

{
  id:"ring-vs-oe",
  title:{th:"Ring Spinning vs Open-End — เลือกอันไหน", en:"Ring vs Open-End Spinning — Which to Choose"},
  excerpt:{th:"ข้อดี-ข้อเสีย และการใช้งานที่เหมาะสมของสองเทคโนโลยี", en:"Pros/cons and ideal applications of both technologies."},
  category:"process", tags:["spinning","ring","oe"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"หลักการ Ring Spinning", p:"ใช้ spindle หมุน bobbin ดึง roving ผ่าน traveller ที่วิ่งรอบ ring สร้าง twist เส้นด้ายเกิดเป็น bobbin สมบูรณ์ กระบวนการนี้เป็นแบบดั้งเดิมกว่า 150 ปี แต่ยังคงให้เส้นด้ายคุณภาพสูงสุดในเชิง strength และ versatility"},
      {h:"หลักการ Open-End (Rotor)", p:"ใช้ rotor หมุนความเร็วสูง (100,000+ rpm) ป้อน sliver ถูกตีเป็น single fibre ด้วย opening roller แล้วเข้า rotor ที่ twist บนผนัง rotor ออกมาเป็น yarn โดยตรง ไม่ต้องผ่าน roving ขั้นตอนน้อยกว่า ผลผลิตสูง"},
      {h:"ข้อดี Ring", p:"✓ เส้นด้ายแข็งแรงสูงสุด ✓ ทำได้ทุกเลข (5s-200s) ✓ Hairiness ควบคุมได้ ✓ ความเรียบ สม่ำเสมอดี ✓ เหมาะกับ combed yarn, luxury และทอ/ถักเนื้อละเอียด"},
      {h:"ข้อดี OE", p:"✓ ผลผลิตสูง 3-5 เท่า ✓ เครื่องเล็ก ใช้พื้นที่น้อย ✓ ใช้คนน้อย ต้นทุนต่ำ ✓ ไม่ต้องผ่าน roving ลดขั้นตอน ✓ เหมาะกับเส้นด้ายหยาบ denim, towel, mattress ข้อจำกัด: เส้นด้าย hairy กว่า แข็งแรงน้อยกว่า ทำ fine yarn ไม่ได้"},
      {h:"การใช้งานจริง", p:"Denim ทุกวันนี้ 80% ใช้ OE เพราะต้องการเส้นด้ายหยาบ 7s-16s จำนวนมาก Terry towel ก็ OE เช่นกัน เสื้อยืด 30s ต้อง Ring เพราะต้องการความเรียบ เสื้อเชิ้ต 60s-100s ต้อง Ring + Combed อย่างเดียว"}],
    en:[
      {h:"Ring Spinning Principle", p:"Spindle rotates bobbin, drafts roving through a traveller running around a ring, creating twist. 150-year-old technology still produces the strongest and most versatile yarn."},
      {h:"Open-End (Rotor) Principle", p:"High-speed rotor (100,000+ rpm) is fed combed sliver, opened into single fibres, then twisted on rotor wall directly into yarn. Skips roving, higher output."},
      {h:"Ring Advantages", p:"✓ Highest yarn strength ✓ All counts (5s-200s) ✓ Hairiness controllable ✓ Smooth, even ✓ Ideal for combed yarn, luxury, fine weaving/knitting."},
      {h:"OE Advantages", p:"✓ 3-5x higher output ✓ Smaller machines, less space ✓ Less labour, lower cost ✓ No roving step ✓ Ideal for coarse denim/towel/mattress yarn. Limitations: hairier, weaker, can't produce fine yarn."},
      {h:"Real-World Use", p:"Modern denim uses 80% OE — needs large volumes of coarse 7s-16s. Terry towels also OE. T-shirts need Ring for smoothness. Shirts 60s-100s need Ring+Combed only."}]
  },
  related:["y1.22","y1.33"]
},

{
  id:"carding",
  title:{th:"Carding — 'หัวใจของโรงปั่น'", en:"Carding — 'The Heart of Spinning'"},
  excerpt:{th:"ขั้นตอนที่กำหนดคุณภาพเส้นด้ายมากที่สุด", en:"The stage that most defines yarn quality."},
  category:"process", tags:["spinning","carding"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"หน้าที่ของ carding", p:"Carding คือขั้นตอนที่รับ tuft จาก blowroom (สับสน, มีฝุ่น, มี neps) มาแปรเป็น sliver (เส้นยาวต่อเนื่อง, parallel, สะอาด) โดยผ่าน cylinder+flat ที่หมุนด้วยความเร็วสูง มี card clothing (เส้นลวดเล็ก) ที่แตะเส้นใยให้แยกกันและขจัด impurities"},
      {h:"ผลงานที่คาดหวัง", p:"ออกจาก card ต้องได้ sliver ที่: เส้นใย parallel กัน 70%+ ✓ ปริมาณ neps ลดลง 60-80% ✓ ฝุ่น short fibre ออก 30-50% ✓ Evenness CV% < 4 ✓ สะอาดจาก trash ✓ Sliver หนา uniform เพื่อ feed drawing"},
      {h:"พารามิเตอร์สำคัญ", p:"Production rate (kg/h) — ปกติ 30-80 Cylinder speed (rpm) — ปกติ 300-600 Doffer speed — ควบคุม sliver delivery Flat speed + setting — ควบคุม carding action Draft — ปกติ 80-150 Sliver hank — ปกติ 0.10-0.15"},
      {h:"ปัญหาที่พบบ่อย", p:"Neps มาก — ปรับ cylinder/flat setting ใกล้เกินไป ✓ Sliver uneven — เช็cke feed roller, autoleveller ✓ Web break — cohesiveness ต่ำ, เพิ่ม humidity ✓ Cylinder loading — ทำความสะอาด card clothing"},
      {h:"Auto-leveller", p:"เครื่อง card ทุกตัวปัจจุบันมี auto-leveller — sensor วัด sliver thickness ป้อนกลับปรับ draft roller ทันที ทำให้ sliver even ทำให้ขั้นตอนถัดไปควบคุมง่ายขึ้น ลด CV% ของเส้นด้ายสุดท้ายได้มาก"}],
    en:[
      {h:"Carding Function", p:"Receives tufts from blowroom (chaotic, dusty, with neps), converts to sliver (long, parallel, clean) via high-speed cylinder+flat with card clothing (fine wire teeth) separating fibres and removing impurities."},
      {h:"Expected Output", p:"Card sliver must have: 70%+ fibre parallelisation ✓ 60-80% nep reduction ✓ 30-50% short fibre/dust removal ✓ CV% < 4 ✓ Clean of trash ✓ Uniform sliver weight to feed drawing."},
      {h:"Key Parameters", p:"Production rate (kg/h): typically 30-80. Cylinder speed (rpm): 300-600. Doffer speed controls sliver delivery. Flat speed + setting controls carding action. Draft: typically 80-150. Sliver hank: typically 0.10-0.15."},
      {h:"Common Problems", p:"Excessive neps — adjust cylinder/flat setting (too close). Uneven sliver — check feed roller, autoleveller. Web break — low cohesiveness, increase humidity. Cylinder loading — clean card clothing."},
      {h:"Auto-leveller", p:"Modern cards all have auto-levellers — sensors measure sliver thickness, feedback to draft rollers in real-time, producing uniform sliver. Makes downstream control easier, significantly reduces final yarn CV%."}]
  },
  related:["y1.25","y1.37"]
},

{
  id:"drawing-roving",
  title:{th:"Drawing & Roving — เตรียมก่อนปั่น", en:"Drawing & Roving — Pre-spinning Preparation"},
  excerpt:{th:"ลดความหนา sliver ทีละน้อย เพื่อเตรียมเข้า ring frame", en:"Gradually reducing sliver weight to feed ring frame."},
  category:"process", tags:["spinning","drawing","roving"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"Drawing", p:"Drawing รับ card sliver 6-8 เส้น มาผสมขนานและ draft ลดความหนา ผ่าน multiple pairs of rollers ที่หมุนเร็วขึ้นทีละ pair เป้าหมาย: ทำให้ sliver parallel ขึ้น further reduce CV% ผสม sliver หลายเส้นเพื่อ even out ตัวทำไม่่แม่นยำ"},
      {h:"Pass การ Drawing", p:"ปกติ 2 pass: Draw Frame I → Draw Frame II ผลคือ CV% ลดลงจาก 4% → 2-2.5% ในบางกรณีใช้ 3 pass สำหรับเส้นด้าย fine บางโรงปั่นใช้ 'breaker drawing' หลัง carding แล้ว 'finisher drawing' ก่อน roving"},
      {h:"Roving", p:"Roving รับ drawn sliver และ draft ต่อให้เล็กลงอีก พร้อมใส่ twist เล็กน้อย (just enough twist ให้ไม่ขาด) เรียกว่า 'roving' ที่มี hank 0.7-1.5 เป้าหมาย: เตรียมให้พร้อม feed ring frame ที่จะ draft + twist เป็นเส้นด้ายสุดท้าย"},
      {h:"การคำนวณ draft", p:"Draft total = (input hank) ÷ (output hank) ตัวอย่าง: sliver 0.12 → roving 1.0 → draft = 1.0/0.12 = 8.33 ต้องคำนวณให้ตรง เพราะผิด draft = ผิด hank ทุกขั้นตอน"},
      {h:"Twist ใน roving", p:"Twist ใน roving น้อยมาก — TPI ปกติ 0.6-1.5 เพราะต้องพอขนาดให้ roving ไม่ขาดระหว่างเคลื่อนย้าย แต่ไม่มากเกินไปจน ring frame ดึง draft ต่อไม่ได้ Twist multiplier (TM) สำหรับ roving ปกติ 0.8-1.2"},
      {h:"Quality target", p:"Roving U% (evenness) < 4% Roving CV% < 6% Twist per inch ตรงตาม spec ± 5% Hank ตรง ± 2%"}],
    en:[
      {h:"Drawing", p:"Drawing takes 6-8 card slivers, parallels and drafts them through multiple roller pairs (each faster). Goals: improve parallelisation, further reduce CV%, blend slivers to even out unevenness."},
      {h:"Drawing Passes", p:"Typically 2 passes: Draw Frame I → Draw Frame II. CV% reduces from 4% to 2-2.5%. Sometimes 3 passes for fine yarn. Some mills use 'breaker drawing' after carding, 'finisher drawing' before roving."},
      {h:"Roving", p:"Roving takes drawn sliver, drafts finer, adds slight twist (just enough not to break). Output hank 0.7-1.5. Goal: prepare for ring frame which will draft+twist into final yarn."},
      {h:"Draft Calculation", p:"Total draft = input hank / output hank. Example: sliver 0.12 → roving 1.0 = draft 8.33. Must be precise — wrong draft = wrong hank everywhere downstream."},
      {h:"Roving Twist", p:"Roving twist is very low — TPI typically 0.6-1.5. Enough so roving doesn't break during handling, but not so much that ring frame can't draft further. Twist multiplier (TM) for roving typically 0.8-1.2."},
      {h:"Quality Target", p:"Roving U% < 4%, CV% < 6%, TPI within ±5% of spec, hank within ±2%."}]
  },
  related:["y1.17","y1.19"]
},

{
  id:"weaving-flow",
  title:{th:"Weaving Flow — จากเส้นด้ายถึงผ้าทอ", en:"Weaving Flow — From Yarn to Woven Fabric"},
  excerpt:{th:"ขั้นตอนเตรียมยืน พุ่ง และทอ", en:"Steps in warp prep, weft insertion, and weaving."},
  category:"process", tags:["weaving","process"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"ภาพรวม", p:"Weaving คือการสอดเส้นด้ายพุ่ง (weft) เข้า-ออกระหว่างเส้นด้ายยืน (warp) ที่ถูกยก-ลงสร้าง 'shed' ทำซ้ำจนเต็มผืน ก่อนหน้านี้ต้องเตรียม warp หลายขั้น ในขณะที่ weft ใช้ cone ตรงจากเส้นด้าย"},
      {h:"ขั้นตอน Warp Preparation", p:"1. Winding — พันเส้นยืนจาก cone เป็น bobbin ขนาด uniform 2. Warping (Section/Beam) — พันเส้นยืนเป็น beam ขนาดใหญ่ 3. Sizing — เคลือบ starch/PVA ป้องกันเส้นยืนขาดระหว่างทอ 4. Drawing-in — ส่งเส้นยืนเข้า heald shaft และ reed dent ตาม pattern"},
      {h:"การทอ (Loom)", p:"Loom ทำ 4 actions ต่อ cycle: 1. Shedding — heald shaft ยก-ลงสร้าง shed 2. Picking — สอด weft ผ่าน shed (ด้วย shuttle/projectile/rapier/air-jet/water-jet) 3. Beating-up — reed ดัน weft ให้ชนกัน 4. Take-up — ม้วนผ้าออกและปล่อย warp ลงมาแทน"},
      {h:"ประเภท Loom", p:"Shuttle — ดั้งเดิม เสียงดัง ช้า 200 PPM Projectile (Sulzer) — เร็วกว่า shuttle เงียบกว่า 360-450 PPM Rapier — ใช้ tape สอด weft, ยืดหยุ่น 600-800 PPM Air-jet — เร็วที่สุด 700-1500 PPM แต่ใช้ลม Pressure Water-jet — สำหรับเส้นด้าย hydrophobic (filament)"},
      {h:"Loom efficiency", p:"ปกติ 85-92% Stop reason หลักคือ warp break (60%) และ weft break (30%) RPM, PPI, และ warp tension เป็นพารามิเตอร์หลัก ต้อง optimization ให้ผลผลิตสูงสุดโดยไม่เพิ่ม stoppage"},
      {h:"เครื่องคำนวณ", p:"Production (m/h) = PPM × 60 / (PPI × 39.37) Efficiency = actual picks / theoretical picks × 100 Production target = P × hours × η"}],
    en:[
      {h:"Overview", p:"Weaving inserts weft yarn between raised/lowered warp yarns forming a 'shed'. Repeated until fabric complete. Warp requires extensive prep; weft uses cones directly."},
      {h:"Warp Preparation", p:"1. Winding — warp yarn onto uniform bobbins. 2. Warping (Section/Beam) — wind warp onto large beam. 3. Sizing — apply starch/PVA to prevent warp breakage. 4. Drawing-in — thread warp through heald shafts and reed dents per pattern."},
      {h:"Weaving (Loom)", p:"Each loom cycle: 1. Shedding — heald shafts raise/lower creating shed. 2. Picking — insert weft through shed (shuttle/projectile/rapier/air-jet/water-jet). 3. Beating-up — reed pushes weft tight. 4. Take-up — wind finished fabric, release fresh warp."},
      {h:"Loom Types", p:"Shuttle: traditional, noisy, slow 200 PPM. Projectile (Sulzer): faster, quieter 360-450 PPM. Rapier: flexible tape insertion 600-800 PPM. Air-jet: fastest 700-1500 PPM but uses compressed air. Water-jet: for hydrophobic filament yarn."},
      {h:"Loom Efficiency", p:"Typically 85-92%. Main stops: warp break (60%) and weft break (30%). RPM, PPI, warp tension are key parameters — must optimise for max output without increasing stops."},
      {h:"Calculator", p:"Production (m/h) = PPM × 60 / (PPI × 39.37). Efficiency = actual / theoretical picks × 100. Target = P × hours × η."}]
  },
  related:["w3.1","w3.12","w3.13"]
},

{
  id:"knitting-flow",
  title:{th:"Knitting Flow — การถักผ้าวงกลม", en:"Knitting Flow — Circular Knitting Process"},
  excerpt:{th:"หลักการถักแบบ loop และกระบวนการวงกลม", en:"Loop formation principle and circular process."},
  category:"process", tags:["knitting","circular","process"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"หลักการถัก", p:"Knitting ต่างจาก weaving คือใช้เส้นด้ายเส้นเดียวสร้าง 'loop' ที่ interlock กัน เป็นผ้าที่มีความยืดหยุ่นสูง ระบายอากาศดี นุ่ม แต่ก็หดตัว และ run (ladder) ได้ถ้าขาด เหมาะกับเสื้อผ้า body-fit"},
      {h:"Weft vs Warp Knitting", p:"Weft knitting — เส้นด้ายวิ่งขวาง สร้าง loop ทีละ course ทั่วไป 90% ของตลาด (เสื้อยืด, ถุงเท้า) Warp knitting — เส้นด้ายวิ่งตามยาว แต่ละ needle ได้เส้นของตัวเอง ผ้าเรียบ ไม่ run ใช้ใน lace, swimwear, tricot"},
      {h:"Circular Knitting Machine", p:"Needle ตั้งเป็นวงกลมรอบ cylinder หมุนต่อเนื่อง ในขณะที่ feeders ป้อนเส้นด้ายเข้า needle — แต่ละ feeder สร้าง 1 course ต่อ 1 รอบ ผ้าออกเป็นท่อน (tubular) ต่อเนื่อง เร็วมาก ผลผลิต 15-30 kg/h ต่อเครื่อง"},
      {h:"ส่วนประกอบหลัก", p:"Cylinder — ที่ตั้ง needle มี gauge (needles/inch) Dial — สำหรับโครงสร้าง Rib/Interlock Cam — track ที่ควบคุม needle movement Feeder — ป้อนเส้นด้าย มี 30-120 ตัว Fabric take-up — ม้วนผ้าออก ควบคุม tension"},
      {h:"โครงสร้างพื้นฐาน", p:"Plain (Single Jersey) — 1 set needles ผ้ายืด 4-way บาง Rib (1×1, 2×2) — 2 set needles หนา ไม่ม้วนขอบ Interlock — 2 set needles 2 rib interlock หนา แน่น Purl — 2 bed พลิก loop ผ้ายืดมาก หนา"},
      {h:"พารามิเตอร์", p:"Machine gauge (needles/inch) — 12-32 ทั่วไป Yarn count — Tex ≈ 1500/gauge (rule of thumb) Loop length (mm) — 2.5-4 Tightness factor = √Tex / l — 1.4-1.6 ปกติ"},
      {h:"เครื่องคำนวณ", p:"Production = N × L × RPM × F × 60 / (Tex × 10⁶) GSM = (Tex × l) / (wale × course spacing)"}],
    en:[
      {h:"Knitting Principle", p:"Unlike weaving, knitting uses a single yarn to form interlocking loops. Result: high elasticity, breathable, soft — but also shrinkable and can 'run' (ladder) if broken. Ideal for body-fit apparel."},
      {h:"Weft vs Warp Knitting", p:"Weft: yarn runs crosswise, forming loops course by course. 90% of market (t-shirts, hosiery). Warp: yarns run lengthwise, each needle has its own yarn. Smooth, doesn't run. Used in lace, swimwear, tricot."},
      {h:"Circular Knitting Machine", p:"Needles set in circle around rotating cylinder, feeders supply yarn — each feeder makes 1 course per revolution. Output is continuous tubular fabric. Very fast: 15-30 kg/h per machine."},
      {h:"Main Components", p:"Cylinder: holds needles, has gauge (needles/inch). Dial: for Rib/Interlock structures. Cam: tracks controlling needle movement. Feeder: yarn supply, 30-120 units. Fabric take-up: winds fabric, controls tension."},
      {h:"Basic Structures", p:"Plain (Single Jersey): 1 needle set, 4-way stretch, thin. Rib (1×1, 2×2): 2 needle sets, thick, no curl. Interlock: 2 needle sets interlocked, thick, dense. Purl: 2 beds, loops flipped, very stretchy, thick."},
      {h:"Parameters", p:"Machine gauge (npi): typically 12-32. Yarn count: Tex ≈ 1500/gauge (rule of thumb). Loop length (mm): 2.5-4. Tightness factor = √Tex / l: typically 1.4-1.6."},
      {h:"Calculator", p:"Production = N × L × RPM × F × 60 / (Tex × 10⁶). GSM = (Tex × l) / (wale × course spacing)."}]
  },
  related:["k2.1","k2.2","k2.6","k2.15"]
},

{
  id:"dyeing-overview",
  title:{th:"Dyeing — ภาพรวมการย้อมสีเส้นด้าย/ผ้า", en:"Dyeing — Yarn/Fabric Dyeing Overview"},
  excerpt:{th:"ประเภทสีย้อม ขั้นตอน และเมื่อไรย้อมที่ขั้นไหน", en:"Dye types, stages, and when to dye in the process."},
  category:"process", tags:["dyeing","overview"], readTime:7, date:"2026-07-21",
  body:{
    th:[
      {h:"เมื่อไรย้อมสี", p:"Solution dyeing (mass) — เติม pigment ตอนเป็น polymer ก่อน spin สีคงที่ที่สุด แต่จำกัดสี Fibre dyeing — ย้อม fibre ก่อนปั่น ใช้ทำ melange Yarn dyeing — ย้อมเส้นด้ายก่อนทอ ใช้ทำ stripe, check, pattern Fabric dyeing — ย้อมผ้าเสร็จ ทั่วไป 90% ของสีตลาด Garment dyeing — ย้อมเสื้อเสร็จ ใช้ใน fashion"},
      {h:"ประเภทสีย้อมตามเส้นใย", p:"Cotton (cellulose) — Reactive (สีติดถาวร), Vat, Direct, Sulphur Polyester — Disperse (หลอมเข้าเส้นใย) Nylon — Acid dye, Metal-complex Wool — Acid, Reactive Acrylic — Basic (cationic) dye Viscose — Reactive (เหมือนฝ้าย)"},
      {h:"กระบวนการ Reactive Dyeing (ฝ้าย)", p:"เป็นที่นิยมที่สุด ขั้นตอน: 1. Pre-treatment — scouring+bleaching ทำผ้าขาวสะอาด 2. Dyeing — ใส่ dye + salt (NaCl) ที่ 60°C, MLR 1:10 3. Fixing — ใส่ soda ash (Na₂CO₃) ให้สีเกาะถาวร 4. Washing — ล้าง unfixed dye ออก 5. Soaping — ล้าง deepen ด้วยสบู่ที่ร้อน"},
      {h:"Disperse Dyeing (Polyester)", p:"ต้องใช้ความร้อนสูง 130°C ใน pressurised jet dyeing machine เพื่อให้สี diffuse เข้าเส้นใย Carrier — ใช้ถ้าทำที่ 100°C แต่ทำให้สีไม่ติดถาวร ปัจจุบันใช้ HTHP (High Temp High Pressure) เกือบทั้งหมด"},
      {h:"พารามิเตอร์สำคัญ", p:"MLR (Material:Liquor) — 1:8 ถึง 1:20 Shade % owf — 0.5% (pastel) ถึง 5% (dark) pH — ฝ้าย reactive 10-11, โพลี disperse 4.5-5.5, wool acid 4-5 Salt (g/L) — ฝ้าย reactive 30-60 g/L Temperature — แล้วแต่ชนิดสี 60-130°C"},
      {h:"ปัญหาที่พบ", p:"Uneven dyeing (ชิ้นเข้ม/จาง) — circulation ไม่ดี หรือเร็วเกินไป Crease mark — ผ้ายับในเครื่อง Foam — ใส่ anti-foaming agent สีตก (low wash fastness) — ล้างไม่พอ หรือ fixing ไม่ดี"}],
    en:[
      {h:"When to Dye", p:"Solution (mass) dyeing: pigment added to polymer pre-spin. Most permanent but limited colours. Fibre dyeing: pre-spin, for melange. Yarn dyeing: pre-weave, for stripes/checks/patterns. Fabric dyeing: post-weave, 90% of market. Garment dyeing: post-sew, for fashion."},
      {h:"Dye Types by Fibre", p:"Cotton (cellulose): Reactive (permanent), Vat, Direct, Sulphur. Polyester: Disperse (diffuses into fibre). Nylon: Acid, Metal-complex. Wool: Acid, Reactive. Acrylic: Basic (cationic). Viscose: Reactive (like cotton)."},
      {h:"Reactive Dyeing (Cotton) Process", p:"Most popular. Steps: 1. Pre-treatment: scouring+bleaching. 2. Dyeing: dye + salt (NaCl) at 60°C, MLR 1:10. 3. Fixing: soda ash (Na₂CO₃) to fix permanently. 4. Washing: remove unfixed dye. 5. Soaping: hot soap to deepen."},
      {h:"Disperse Dyeing (Polyester)", p:"Requires high temperature 130°C in pressurised jet machine for dye to diffuse into fibre. Carrier: enables 100°C dyeing but reduces fastness. HTHP (High Temp High Pressure) is now standard."},
      {h:"Key Parameters", p:"MLR (Material:Liquor): 1:8 to 1:20. Shade % owf: 0.5% (pastel) to 5% (dark). pH: reactive cotton 10-11, disperse poly 4.5-5.5, acid wool 4-5. Salt (g/L): reactive cotton 30-60 g/L. Temperature: depends on dye, 60-130°C."},
      {h:"Common Problems", p:"Uneven dyeing (dark/light patches): poor circulation or too fast. Crease marks: fabric folds in machine. Foam: add anti-foaming agent. Low wash fastness: insufficient washing or poor fixing."}]
  },
  related:["d4.1","d4.2","d4.12","d4.13"]
},

{
  id:"finishing-overview",
  title:{th:"Finishing — ขั้นสุดท้ายของการผลิตผ้า", en:"Finishing — The Final Stage of Fabric Production"},
  excerpt:{th:"Mechanical + Chemical finishing ที่ทำให้ผ้าพร้อมใช้", en:"Mechanical + chemical finishing that prepares fabric for market."},
  category:"process", tags:["finishing","process"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"ทำไมต้อง finishing", p:"ผ้าหลังย้อมยังไม่พร้อมใช้ — หดตัว, ยับ, ไม่นุ่ม, สีตก, ดูดน้ำมาก, บาง ฯลฯ Finishing คือขั้นตอนสุดท้ายที่ปรับสมบัติผ้าให้ตรงกับการใช้งาน — ทั้งสัมผัส, การดูแล, และสมบัติพิเศษ"},
      {h:"Mechanical Finishing", p:"Calendering — รีดผ่าน roller ให้เรียบ/เงา Brushing — ดึงขนออกให้ฟู Raising — ดึงขน surface ครบผ้าทำให้นุ่มเหมือน flannel Sanforizing — ควบคุม shrinkage ผ่าน rubber belt + steam Compacting — สำหรับผ้าถัก ลด residual shrinkage"},
      {h:"Chemical Finishing", p:"Softener — ทำนุ่ม (silicone, fatty) Resin — ทำให้กันยับ หนาแข็ง (non-iron) Water repellent — ฟลูออโรคาร์บอนหรือ silicone Anti-microbial — silver ion, zinc pyrithione Flame retardant — สำหรับ contract market โรงแรม UV protection — สำหรับ outdoor wear"},
      {h:"กระบวนการ Stenter", p:"Stenter คือเครื่องหลักของ finishing — ขึงผ้าด้วย clip/pin ที่ร้อน 100-200°C ควบคุม: Width — ตั้งค่าความกว้าง Overfeed — คุม shrinkage Speed — คุมเวลา Temperature — ตามกระบวนการ"},
      {h:"Recipe ตัวอย่าง", p:"Soft finishing: silicone softener 20 g/L + non-iron resin (DMDHEU) 60 g/L + catalyst 15 g/L ที่ stenter 150°C × 3 min Water-repellent: fluorocarbon 40 g/L ที่ stenter 170°C × 1 min Sanforize: rubber belt + steam 100°C compacting"},
      {h:"QC หลัง finishing", p:"Test หลัก: Skewness, Shrinkage, Tensile strength, Tear strength, Pilling, Softness บางโรงเช็ค Colour fastness ใหม่ หลัง finish"}],
    en:[
      {h:"Why Finishing", p:"Post-dye fabric isn't ready — shrinks, wrinkles, not soft, colour may bleed, absorbs water, too thin, etc. Finishing is the final stage that adjusts fabric properties to match end-use: feel, care, special functions."},
      {h:"Mechanical Finishing", p:"Calendering: rollers for smooth/glossy. Brushing: raise fibres for fluff. Raising: full-surface fuzz for flannel-like softness. Sanforizing: shrinkage control via rubber belt + steam. Compacting: knit fabric shrinkage reduction."},
      {h:"Chemical Finishing", p:"Softener (silicone, fatty). Resin (DMDHEU) for non-iron. Water repellent (fluorocarbon/silicone). Anti-microbial (silver ion, zinc pyrithione). Flame retardant for hotels/contract. UV protection for outdoor wear."},
      {h:"Stenter Process", p:"Stenter is the main finishing machine — fabric held by clips/pins, heated 100-200°C. Controls: width, overfeed (shrinkage), speed (residence time), temperature per process."},
      {h:"Sample Recipes", p:"Soft: silicone softener 20 g/L + non-iron resin 60 g/L + catalyst 15 g/L at stenter 150°C × 3 min. Water-repellent: fluorocarbon 40 g/L at 170°C × 1 min. Sanforize: rubber belt + steam 100°C compacting."},
      {h:"QC After Finishing", p:"Main tests: skewness, shrinkage, tensile/tear strength, pilling, softness. Some mills recheck colour fastness post-finish."}]
  },
  related:["d4.15","d4.17","d4.20"]
},

{
  id:"pretreatment",
  title:{th:"Pretreatment — เตรียมผ้าก่อนย้อม", en:"Pretreatment — Preparing Fabric for Dyeing"},
  excerpt:{th:"Singeing, Desizing, Scouring, Bleaching, Mercerising", en:"Singeing, Desizing, Scouring, Bleaching, Mercerising."},
  category:"process", tags:["dyeing","pretreatment"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"ทำไมต้อง pretreatment", p:"ผ้าเข้าโรงย้อมดิบๆ มี size (จาก sizing), ไขมันธรรมชาติ, สีเหลืองจากฝ้าย, และ fuzz ทำให้ย้อมได้ไม่สม่ำเสมอ สีไม่ติดถาวร Pretreatment ทำให้ผ้าขาวสะอาด, สะอาดจาก size และ wax พร้อมย้อม"},
      {h:"ขั้นตอน Pretreatment", p:"1. Singeing — เผา fuzz ผ่าน gas flame เร็วๆ ให้ผิวเรียบ 2. Desizing — สลาย size ด้วย enzyme/acid/oxidant 3. Scouring — ต้มด้วย NaOH ละลาย wax, pectin ทำให้ hydrophilic 4. Bleaching — H₂O₂ หรือ hypochlorite ทำให้ขาว 5. (Optional) Mercerising — NaOH เข้มข้น ทำให้ฝ้ายแข็งแรง+ย้อมเข้ม"},
      {h:"Singeing", p:"ผ้าวิ่งผ่าน gas flame หรือ heated copper plate ที่ความเร็ว 60-150 m/min fuzz ถูกเผาออกโดยผ้าไม่ไหม้ ลด hairiness ของผ้า สำคัญมากสำหรับผ้าที่จะพิมพ์ลาย เพราะ fuzz ทำให้ลายไม่คม"},
      {h:"Desizing + Scouring", p:"Desizing มักใช้ enzyme (amylase) ที่ 60-70°C ละลาย starch size Scouring ใช้ NaOH 1-3% ที่ 100°C ละลาย wax, pectin, natural impurities ทำให้ผ้า 'hydrophilic' ดูดน้ำยาย้อมได้สม่ำเสมอ ถ้าข้ามขั้นนี้ = ย้อมเป็น patchy"},
      {h:"Bleaching", p:"ปกติใช้ H₂O₂ (hydrogen peroxide) ที่ pH 10.5-11.5, 95-100°C ทำลาย natural colour ของฝ้าย ผ้าออกมาขาว พร้อมย้อมสี pastel เครื่องคำนวณ peroxide concentration, pH, temperature ที่ละเอียดมาก เพราะเกินไป = ผ้าอ่อนแอ"},
      {h:"Mercerising (Optional)", p:"สำหรับเสื้อเชิ้ต premium — ผ่าน NaOH 25% ที่ 15-20°C ภายใต้ tension ทำให้เส้นใยฝ้ายบวม เปลี่ยน structure ผลคือ: ✓ แข็งแรงขึ้น 20-30% ✓ ย้อมเข้มขึ้น 25% (ประหยัดสี) ✓ เงาวาวขึ้น ✓ มัดสีติดถาวร"}],
    en:[
      {h:"Why Pretreatment", p:"Raw fabric entering dyeing has size, natural fats, yellow tint, fuzz — causing uneven dyeing and poor fastness. Pretreatment produces clean white hydrophilic fabric ready for dyeing."},
      {h:"Pretreatment Steps", p:"1. Singeing — burn fuzz through gas flame. 2. Desizing — remove size with enzyme/acid/oxidant. 3. Scouring — boil with NaOH to dissolve wax/pectin, make hydrophilic. 4. Bleaching — H₂O₂ or hypochlorite for whiteness. 5. (Optional) Mercerising — concentrated NaOH for strength+dye yield."},
      {h:"Singeing", p:"Fabric runs through gas flame or heated copper plate at 60-150 m/min. Fuzz burns off without damaging fabric. Reduces hairiness. Critical for print fabrics — fuzz causes blurry patterns."},
      {h:"Desizing + Scouring", p:"Desizing uses enzyme (amylase) at 60-70°C to dissolve starch size. Scouring uses NaOH 1-3% at 100°C to dissolve wax, pectin, impurities — makes fabric hydrophilic for even dye absorption. Skip this = patchy dyeing."},
      {h:"Bleaching", p:"Typically H₂O₂ at pH 10.5-11.5, 95-100°C. Destroys natural cotton colour. Fabric becomes white, ready for pastel shades. Precise control of peroxide/pH/temperature — excess weakens fabric."},
      {h:"Mercerising (Optional)", p:"For premium shirting — NaOH 25% at 15-20°C under tension. Cotton fibres swell, structure changes. Result: 20-30% stronger, 25% deeper dye (saves dye), glossier, better fastness."}]
  },
  related:["d4.7","d4.15"]
},

/* ============= FABRICS ============= */
{
  id:"woven-fabrics",
  title:{th:"Woven Fabrics — ผ้าทอ", en:"Woven Fabrics"},
  excerpt:{th:"โครงสร้าง ข้อดี ข้อจำกัด และการใช้งาน", en:"Structure, pros/cons, and applications."},
  category:"fabrics", tags:["woven","structure"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"หลักการ", p:"Woven fabric สร้างโดยสอดเส้นพุ่ง (weft) ขึ้น-ลงระหว่างเส้นยืน (warp) สลับกัน ทำให้ผ้ามีเส้นใยตั้งฉากกัน ไม่ยืด (ตามแนวยืน-พุ่ง) แต่ทได้รูปทรงคงที่ ทนทาน เหมาะกับกางเกง เสื้อเชิ้ต ผ้าปูที่นอน"},
      {h:"โครงสร้างพื้นฐาน 3 แบบ", p:"Plain weave — ขัดทับ 1:1 (ขัดหนึ่งเส้นข้ามหนึ่งเส้น) เช่น calico, poplin, canvas — แข็งแรง แต่หนา Twill weave — ขัด 2:1 หรือ 3:1 เป็นเส้นทแยง เช่น denim, gabardine — หนา ทน ย้อมสีสวย Satin weave — ขัด 4:1 หรือมากกว่า เส้นยืนลอยบนผิว เช่น satin, sateen — เงา นุ่ม แต่หลุดง่าย"},
      {h:"สมบัติเด่น", p:"✓ ไม่ยืด รูปทรงคงที่ ✓ ทนทานสูง ✓ ตัดเย็บง่าย ✓ ราคาต่อ GSM ถูกกว่า knit ✓ เหมาะกับงาน structured (กางเกง, เสื้อเชิ้ต, ผ้าปู) ✗ ไม่ยืดหยุ่น (ต้องการ spandex ถ้าต้องการ) ✗ ระบายอากาศน้อยกว่า knit ✗ ยับง่ายกว่า knit"},
      {h:"ตัวอย่างผ้าทอยอดนิยม", p:"Denim — twill cotton หนา 250-400 GSM กางเกงยีนส์ Poplin — plain weave 100-130 GSM เสื้อเชิ้ต Oxford — plain basket weave เสื้อโปโล Canvas — plain หนา 250-500 GSM กระเป๋า ผ้าใบ Twill — workwear หนา 200-300 GSM Sateen — เงา ใช้ทอชุดเครื่องนอน"},
      {h:"พารามิเตอร์ที่คำนวณ", p:"EPI (Ends Per Inch) — จำนวนเส้นยืน/นิ้ว PPI (Picks Per Inch) — จำนวนเส้นพุ่ง/นิ้ว Cover factor — ความปกคลุม Crimp % — การยืด-หดเส้นใยจากการขัด"}],
    en:[
      {h:"Principle", p:"Woven fabric created by interlacing weft yarns over/under warp yarns. Fibres perpendicular, non-stretch (in warp/weft directions), but dimensionally stable, durable. Ideal for trousers, shirts, bed linen."},
      {h:"3 Basic Structures", p:"Plain weave — 1:1 interlace (calico, poplin, canvas): strong but thick. Twill weave — 2:1 or 3:1 diagonal (denim, gabardine): thick, durable, beautiful dye. Satin weave — 4:1+ warp floats (satin, sateen): glossy, soft, but snags easily."},
      {h:"Key Properties", p:"✓ Non-stretch, dimensionally stable ✓ High durability ✓ Easy cutting/sewing ✓ Lower cost per GSM than knit ✓ Ideal for structured wear (trousers, shirts, bed linen) ✗ No stretch (needs spandex if required) ✗ Less breathable than knit ✗ Wrinkles more than knit."},
      {h:"Popular Woven Fabrics", p:"Denim: twill cotton 250-400 GSM for jeans. Poplin: plain 100-130 GSM for shirts. Oxford: plain basket weave for polos. Canvas: plain 250-500 GSM for bags/tents. Twill: workwear 200-300 GSM. Sateen: glossy for sleepwear."},
      {h:"Calculated Parameters", p:"EPI (Ends Per Inch): warp yarns per inch. PPI (Picks Per Inch): weft yarns per inch. Cover factor: area covered. Crimp %: yarn extension from interlacing."}]
  },
  related:["w3.4","w3.5","w3.10"]
},

{
  id:"knitted-fabrics",
  title:{th:"Knitted Fabrics — ผ้าถัก", en:"Knitted Fabrics"},
  excerpt:{th:"เส้นเดียวสร้าง loop — ยืดหยุ่น นุ่ม สบาย", en:"Single yarn forms loops — elastic, soft, comfortable."},
  category:"fabrics", tags:["knitting","structure"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"หลักการ", p:"Knit fabric สร้างโดยเส้นด้ายเส้นเดียวสร้าง interlocking loops ที่เกี่ยวกันเป็นผ้า ผลคือผ้ายืดหยุ่น นุ่ม ระบายอากาศ สบายสวมใส่ — เหมาะกับเสื้อยืด ชุดชั้นใน activewear เสื้อสเวตเตอร์"},
      {h:"Single Jersey", p:"โครงสร้างเบสิกที่สุด — 1 set needles สร้าง V-loop ด้านหน้า และ plain loop ด้านหลัง ผ้า: ✓ ยืด 4-way ✓ นุ่ม ✓ บาง (100-200 GSM) ✓ ราคาถูก ✗ ม้วนขอบ (curl) ✗ run ถ้าตัด ✗ ไม่ทรง (sag) ต้องการ spandex 2-5% เพื่อ recovery ดี"},
      {h:"Rib (1×1, 2×2)", p:"2 set needles สร้าง loop ทั้ง 2 ด้านเหมือนกัน ผ้า: ✓ ยืดมาก (high stretch) ✓ ไม่ม้วนขอบ ✓ หนากว่า jersey ✓ Recovery ดี ใช้ทำ: ขอบแขน, ขอบคอ, คอกลม, เสื้อยืดรัดรูป"},
      {h:"Interlock", p:"2 set needles สร้าง 2 rib interlock ทับซ้อนกัน ผ้า: ✓ หนาแน่น ✓ เสถียร ไม่ยืดมาก ✓ หน้า-หลังเหมือนกัน ✓ ทรงคงที่ ใช้ทำ: เสื้อโปโล, เสื้อยืดหนา, sleepwear, ชุดเด็ก ปกติ 200-280 GSM"},
      {h:"Purl / Flat Knit", p:"2 bed needles พลิก loop สลับ front/back ผ้า: ✓ ยืด 2-way มาก ✓ หนา ✓ นุ่ม ใช้ทำ: เสื้อสเวตเตอร์ hand-knit และ baby clothes"},
      {h:"พารามิเตอร์สำคัญ", p:"GSM (ปกติ 100-300) WPC/CPC (wales/courses per cm) Loop length (mm) Tightness factor = √Tex/l Yarn count — ปกติ Tex 14-30 สำหรับเสื้อยืด"}],
    en:[
      {h:"Principle", p:"Knit fabric formed when a single yarn creates interlocking loops. Result: elastic, soft, breathable, comfortable. Ideal for t-shirts, lingerie, activewear, sweaters."},
      {h:"Single Jersey", p:"Most basic structure — 1 needle set makes V-loops on face, plain loops on back. Properties: 4-way stretch, soft, thin (100-200 GSM), cheap. Limitations: curls at edges, runs if cut, sags without 2-5% spandex for recovery."},
      {h:"Rib (1×1, 2×2)", p:"2 needle sets, identical loops both sides. Very stretchy, no curl, thicker than jersey, excellent recovery. Used for cuffs, neckbands, crew necks, fitted tees."},
      {h:"Interlock", p:"2 needle sets creating 2 interlocked ribs. Thick, dense, stable (less stretch), same face/back, dimensionally stable. Used for polos, heavy tees, sleepwear, children's wear. Typically 200-280 GSM."},
      {h:"Purl / Flat Knit", p:"2 needle beds flipping loops front/back. Very 2-way stretchy, thick, soft. Used for hand-knit sweaters and baby clothes."},
      {h:"Key Parameters", p:"GSM (typically 100-300). WPC/CPC (wales/courses per cm). Loop length (mm). Tightness factor = √Tex/l. Yarn count typically Tex 14-30 for t-shirts."}]
  },
  related:["k2.6","k2.11","k2.12","k2.15"]
},

{
  id:"nonwoven-fabrics",
  title:{th:"Nonwoven Fabrics — ผ้าไม่ทอไม่ถัก", en:"Nonwoven Fabrics"},
  excerpt:{th:"อัด fibre ตรงเป็นผ้า ใช้ใน medical, filter, geotextile", en:"Direct fibre bonding for medical, filters, geotextiles."},
  category:"fabrics", tags:["nonwoven"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"หลักการ", p:"Nonwoven ไม่ใช้เส้นด้าย — อัด fibre หรือ filament ตรงเป็น sheet ด้วย mechanical, thermal, หรือ chemical bonding ผลิตได้เร็วมาก ราคาถูก แต่สมบัติจำกัด — ไม่ทน, ไม่ยืด, ใช้แล้วทิ้ง ใช้ใน medical, hygiene, filter, geotextile"},
      {h:"วิธีผลิตหลัก", p:"Spunbond — extrude filament ต่อเนื่องลงบน conveyor, อัด thermal Calender Meltblown — extrude filament ที่ hot air สูง เส้นเล็กมาก (micro) ใช้ทำ N95 mask SMS = Spunbond-Meltblown-Spunbond (3 layer) ที่ใช้ใน PPE"},
      {h:"Needlepunch", p:"ใช้ needle barbed แทง fibre ให้ interlock กัน — ไม่ใช้กาว ผ้าหนา ทน ใช้ทำ: พรม, พื้นรองเท้า, แผ่นกรอง หนา 200-1500 GSM"},
      {h:"Spunlace (Hydroentanglement)", p:"ใช้ high-pressure water jet ยิงให้ fibre interlock ผ้านุ่ม ไม่ใช้กาว ใช้ทำ: ผ้าเช็ดตัวเปียก (wet wipes), ผ้าปิดแผล, ผ้าทำความสะอาด"},
      {h:"Chemical Bonding", p:"ใช้ binder (acrylic, PVA) พัน fibre ติดกัน ราคาถูกที่สุด แต่แข็ง หนา ใช้ทำ interlining, ผ้ารองพื้น, ผ้าปูเตียงทิ้งได้"},
      {h:"ตลาดและการใช้งาน", p:"Medical: surgical gown, mask, drape, cap Hygiene: diaper, sanitary pad, adult incontinence Industrial: filter, geotextile, insulation Automotive: ฝาหลัง, ฝาเพดาน, ฝาประตู Consumer: wet wipes, dryer sheet, ผ้าเช็ดกระจก"}],
    en:[
      {h:"Principle", p:"Nonwovens don't use yarn — fibres or filaments bonded directly into sheet via mechanical, thermal, or chemical means. Very fast production, low cost, but limited properties — not durable, no stretch, often disposable. Used in medical, hygiene, filters, geotextiles."},
      {h:"Main Production Methods", p:"Spunbond: continuous filaments onto conveyor, thermal calender bonding. Meltblown: hot air extrusion creates microfibres for N95 masks. SMS = Spunbond-Meltblown-Spunbond 3-layer for PPE."},
      {h:"Needlepunch", p:"Barbed needles entangle fibres mechanically — no glue. Thick, durable. Used for carpets, shoe insoles, thick filters (200-1500 GSM)."},
      {h:"Spunlace (Hydroentanglement)", p:"High-pressure water jets entangle fibres. Soft, no glue. Used for wet wipes, wound dressings, cleaning cloths."},
      {h:"Chemical Bonding", p:"Binder (acrylic, PVA) glues fibres. Cheapest, but stiff and thick. Used for interlining, floor mats, disposable bed sheets."},
      {h:"Market & Uses", p:"Medical: surgical gowns, masks, drapes, caps. Hygiene: diapers, sanitary pads, adult incontinence. Industrial: filters, geotextiles, insulation. Automotive: trunk liners, headliners, door panels. Consumer: wet wipes, dryer sheets, glass cleaning cloths."}]
  },
  related:[]
},

{
  id:"weave-structures",
  title:{th:"Plain vs Twill vs Satin — 3 โครงสร้างทอพื้นฐาน", en:"Plain vs Twill vs Satin — 3 Basic Weaves"},
  excerpt:{th:"ขัดแต่ละแบบให้สมบัติต่างกันอย่างไร", en:"How each interlace pattern creates different properties."},
  category:"fabrics", tags:["woven","structure","weave"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"Plain Weave", p:"ขัดตรง 1:1 — เส้นยืนขึ้น-ลงสลับเส้นพุ่งทุกดวง เป็นโครงสร้างเบสิกและแข็งแรงที่สุด ตัวอย่าง: calico, muslin, poplin, canvas, taffeta, organza สมบัติ: แข็งแรง ทน ราคาถูก แต่หนาและไม่ draping ดี"},
      {h:"Twill Weave", p:"ขัดเฉียง — เส้นพุ่งข้าม 2+ เส้นยืนแล้วลง 1 สร้าง diagonal line ที่เห็นชัด ตัวอย่าง: denim, gabardine, herringbone, cavalier, drill สมบัติ: ทน หนา draping ดี ซ่อนรอยสกปรก ย้อมสีสวย ใช้กับ workwear, กางเกงยีนส์"},
      {h:"Satin Weave", p:"ขัดห่าง — เส้นยืนลอยบนผิว 4+ เส้นพุ่งก่อนข้าม ทำให้ผิวเรียบเงา ตัวอย่าง: satin, sateen, charmeuse, duchess สมบัติ: เงา นุ่ม draping ดีมาก แต่หลุดง่าย (snag) และยับ ใช้กับชุดราตรี ชุดเครื่องนอน"},
      {h:"Variations", p:"Basket weave — plain แต่ขัด 2:2 เหมือนตะกร้า (ตัวอย่าง: Oxford) Herringbone — twill ที่กลับทิศทำให้เป็นรูป V เหมือนกระดูกปลา (ตัวอย่าง: ผ้า suit) Houndstooth — twill ที่มี pattern สองสี (ตัวอย่าง: เสื้อทรง) Dobby — มี pattern เล็กที่ควบคุมด้วย dobby mechanism Jacquard — pattern ซับซ้อนควบคุมด้วย individual warp control"},
      {h:"พารามิเตอร์สำคัญ", p:"EPI/PPI ratio — ปกติ 1:1 แต่ twill อาจ 2:1 Cover factor — คำนวณจาก Kc = EPI/√Ne_warp + PPI/√Ne_weft Yarn crimp — plain สูงสุด เพราะขัดแน่น, satin ต่ำสุด เพราะ float ยาว"},
      {h:"เมื่อเลือกใช้อะไร", p:"เน้นความแข็งแรง → Plain (workwear, ผ้าปูโต๊ะ) เน้นความคงทน + ซ่อนรอย → Twill (denim, workwear) เน้นความหรู + draping → Satin (ชุดราตรี, ชุดเครื่องนอน)"}],
    en:[
      {h:"Plain Weave", p:"1:1 interlace — warp alternates over/under every weft. Most basic and strongest. Examples: calico, muslin, poplin, canvas, taffeta, organza. Properties: strong, durable, cheap, but thick and poor drape."},
      {h:"Twill Weave", p:"Diagonal interlace — weft crosses 2+ warps then under 1, creating visible diagonal line. Examples: denim, gabardine, herringbone, cavalry, drill. Properties: durable, thick, good drape, hides dirt, beautiful dye. Used in workwear, jeans."},
      {h:"Satin Weave", p:"Sparse interlace — warp floats over 4+ wefts before interlacing. Smooth glossy surface. Examples: satin, sateen, charmeuse, duchess. Properties: glossy, soft, excellent drape, but snags easily and wrinkles. Used in eveningwear, sleepwear."},
      {h:"Variations", p:"Basket: plain 2:2 like wickerwork (Oxford). Herringbone: twill reversing direction (suit fabric). Houndstooth: two-colour twill pattern. Dobby: small patterns via dobby mechanism. Jacquard: complex patterns via individual warp control."},
      {h:"Key Parameters", p:"EPI/PPI ratio: typically 1:1, but twill may be 2:1. Cover factor: Kc = EPI/√Ne_warp + PPI/√Ne_weft. Yarn crimp: plain highest (tight interlace), satin lowest (long floats)."},
      {h:"When to Use Each", p:"Strength priority → Plain (workwear, tablecloths). Durability + hides dirt → Twill (denim, workwear). Luxury + drape → Satin (eveningwear, sleepwear)."}]
  },
  related:["w3.4","w3.5","w3.10"]
},

{
  id:"jersey-fabric",
  title:{th:"Single Jersey — ผ้าถักพื้นฐานที่ใช้กันทุกวัน", en:"Single Jersey — The Everyday Knit Fabric"},
  excerpt:{th:"ทำไมเสื้อยืด 90% ใช้ jersey และมันคืออะไร", en:"Why 90% of t-shirts use jersey and what it is."},
  category:"fabrics", tags:["knitting","jersey"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"คืออะไร", p:"Single jersey คือโครงสร้าง knit พื้นฐานที่สุด — 1 set needle สร้าง loop ที่เห็นเป็น V ด้านหน้า (face) และ plain loop ด้านหลัง (back) ผลิตด้วย circular machine หรือ flat machine ทั่วไป 90% ของเสื้อยืดทั่วโลกใช้ jersey"},
      {h:"สมบัติเด่น", p:"✓ ยืด 4-way สบายสวมใส่ ✓ นุ่ม ระบายอากาศ ✓ บาง (120-200 GSM) ✓ ราคาถูก ✓ Drape ดี ✓ สวมใส่สบาย✓ ตัดเย็บง่าย ✗ ม้วนขอบ (curl) ต้องการ hem ✗ Run (ladder) ถ้าตัด ✗ ไม่ทรง sag ถ้าไม่มี spandex ✗ ทุบผ้าผิดด้านได้ง่าย"},
      {h:"การเพิ่ม Spandex (Lycra)", p:"เสื้อยืดที่ทรงดี ต้องใส่ spandex 2-5% — ป้อนเข้าเครื่องแบบ plating (2 ช่อง yarn) ผ่าน positive feeder ที่ draft spandex ออก 200-300% ผลคือผ้า recovery ดี ไม่ sag, รัดรูป แต่ต้นทุนสูงขึ้น 10-15%"},
      {h:" GSM ที่ใช้บ่อย", p:"120-150 GSM — เสื้อยืดฝ้ายบาง ฤดูร้อน 160-180 GSM — เสื้อยืดมาตรฐาน 180-200 GSM — เสื้อยืดหนา ฤดูหนาว 200-240 GSM — เสื้อผ้า premium 240+ GSM — sweatshirt, hoodie"},
      {h:"Yarn ที่ใช้", p:"30/1 Ne cotton — เสื้อยืดทั่วไป 20/1 Ne — เสื้อยืดหนา 40/1 Ne — เสื้อยืดฝ้ายดีบาง TC 30/1 — เสื้อยืดผสม 65/35 ราคาถูก CVC 30/1 — เสื้อยืดฝ้าย 60% ราคากลาง"},
      {h:"ปัญหาที่พบบ่อย", p:"Sagging — ใส่ spandex Bowing — skew จากการ setup feeder ผิด Drop — ทดสอบระหว่างการผลิต Striping — feeder colour หลุด Loop length — คุมด้วย stitch cam"}],
    en:[
      {h:"What It Is", p:"Single jersey is the most basic knit structure — 1 needle set creates V-loops on face and plain loops on back. Made on circular or flat machines. 90% of global t-shirts use jersey."},
      {h:"Key Properties", p:"4-way stretch comfortable, soft, breathable, thin (120-200 GSM), cheap, good drape, comfortable, easy cutting. Limitations: curls (needs hem), runs if cut, sags without spandex, easily inside-out."},
      {h:"Adding Spandex (Lycra)", p:"For good shape retention, add 2-5% spandex via plating (2 yarn feeders) with positive feeder drafting 200-300%. Result: good recovery, no sag, fitted. 10-15% cost premium."},
      {h:"Common GSM", p:"120-150 GSM: thin cotton summer tees. 160-180 GSM: standard tees. 180-200 GSM: thick winter tees. 200-240 GSM: premium apparel. 240+ GSM: sweatshirts, hoodies."},
      {h:"Yarns Used", p:"30/1 Ne cotton: standard tees. 20/1 Ne: thick tees. 40/1 Ne: fine premium cotton. TC 30/1: cheap 65/35 blend. CVC 30/1: mid-price 60% cotton."},
      {h:"Common Issues", p:"Sagging — add spandex. Bowing — skew from feeder setup. Drop test during production. Striping — colour feeder slip. Loop length — controlled by stitch cam."}]
  },
  related:["k2.6","k2.30","k2.50","k2.51"]
},

{
  id:"rib-interlock",
  title:{th:"Rib vs Interlock — ผ้าถักหนา", en:"Rib vs Interlock — Heavy Knits"},
  excerpt:{th:"2 โครงสร้างหนาที่ใช้ใน cuff, collar, และเสื้อ", en:"Two heavy structures for cuffs, collars, and apparel."},
  category:"fabrics", tags:["knitting","rib","interlock"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"Rib — ยืดสุดๆ", p:"Rib ใช้ 2 set needles (cylinder + dial) สร้าง loop สลับ front/back เป็น 1×1 (สลับทีละเส้น) หรือ 2×2 (สลับทีละคู่) ผ้า: ✓ ยืด 100%+ ✓ หนากว่า jersey ✓ Recovery ดีมาก ✓ หน้า-หลังเหมือนกัน ใช้: cuff, collar, waistband, เสื้อลูกไม้"},
      {h:"Interlock — หนาแน่น", p:"Interlock คือ 2 rib ที่ทับซ้อนกัน เส้นใยอยู่แน่นกว่า ผ้า: ✓ หนากว่า rib 2 เท่า ✓ แน่น เสถียร ✓ ยืดน้อยกว่า rib ✓ หน้า-หลังเหมือนกัน ✓ ทรงคงที่ ใช้: เสื้อโปโล, เสื้อยืดหนา, sleepwear, baby clothes ปกติ 200-280 GSM"},
      {h:"เปรียบเทียบ", p:"Jersey: 1 needle set, บาง, ยืดปานกลาง Rib: 2 needle set, หนา, ยืดมาก Interlock: 2 needle set × 2 rib, หนามาก, แน่น, ยืดน้อย ในเรื่องการทำ pattern ยากตามลำดับนี้ เพราะต้องควบคุม needles หลายตัวขึ้น"},
      {h:"Purl — ยืด 2-way สุด", p:"2 bed flat machine พลิก loop สลับ หน้า/หลัง สร้าง pattern horizontal rib ผ้า: ✓ ยืด 2-way มาก (ดีกว่า rib) ✓ หนา ✓ นุ่มมาก ใช้: เสื้อสเวตเตอร์ hand-knit, ผ้าเด็ก ผลิตช้ากว่า (flat machine) จึงมีราคาสูง"},
      {h:"การเลือกใช้", p:"เน้นความยืด → Rib (cuff, collar, waistband) เน้นความหนา แน่น → Interlock (เสื้อโปโล, sleepwear) เน้นความนุ่ม + ยืดมาก → Purl (เสื้อสเวตเตอร์, ผ้าเด็ก) เน้นความบาง ราคาถูก → Jersey (เสื้อยืดทั่วไป)"}],
    en:[
      {h:"Rib — Maximum Stretch", p:"Rib uses 2 needle sets (cylinder + dial) creating alternating front/back loops as 1×1 or 2×2. Properties: 100%+ stretch, thicker than jersey, excellent recovery, identical face/back. Uses: cuffs, collars, waistbands, lingerie."},
      {h:"Interlock — Dense & Heavy", p:"Interlock is 2 ribs overlaid, denser fibre packing. Properties: 2x thicker than rib, dense and stable, less stretch than rib, identical face/back, dimensionally stable. Uses: polos, heavy tees, sleepwear, baby clothes. Typically 200-280 GSM."},
      {h:"Comparison", p:"Jersey: 1 needle set, thin, moderate stretch. Rib: 2 needle sets, thick, very stretchy. Interlock: 2 needle sets × 2 ribs, very thick, dense, less stretch. Pattern complexity increases in this order as more needles must be controlled."},
      {h:"Purl — Maximum 2-Way Stretch", p:"2-bed flat machine flipping loops front/back creates horizontal rib pattern. Properties: very 2-way stretchy (better than rib), thick, very soft. Uses: hand-knit sweaters, baby wear. Slower (flat machine) so more expensive."},
      {h:"How to Choose", p:"Stretch priority → Rib (cuff, collar, waistband). Thickness/density → Interlock (polos, sleepwear). Softness+stretch → Purl (sweaters, baby wear). Thin/cheap → Jersey (general tees)."}]
  },
  related:["k2.48","k2.49"]
},

/* ============= TESTING ============= */
{
  id:"aql-sampling",
  title:{th:"AQL — ระบบตรวจสอบคุณภาพแบบสุ่ม", en:"AQL — Acceptable Quality Level Sampling"},
  excerpt:{th:"MIL-STD-105E ที่ใช้ตรวจ QC ทุกอุตสาหกรรม", en:"MIL-STD-105E used across all QC industries."},
  category:"testing", tags:["qc","aql","sampling"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"AQL คืออะไร", p:"AQL (Acceptable Quality Level) เป็นระบบตรวจสอบคุณภาพแบบ statistical sampling ที่บอกว่า จาก lot ขนาด N ตัว ควรสุ่มตรวจกี่ตัว และยอมรับได้กี่ defects มาตรฐานหลักคือ MIL-STD-105E (เทียบเท่า ISO 2859) ใช้ใน textile, garment, electronics, อาหาร"},
      {h:"พารามิเตอร์หลัก", p:"Lot size — จำนวนสินค้าทั้งหมด Inspection level — ปกติ Level II (general) AQL — ระดับคุณภาพที่ยอมรับ ปกติ 2.5 (major) + 4.0 (minor) Single sampling plan — ตรวจครั้งเดียวตัดสิน"},
      {h:"ตารางสุ่ม (AQL 2.5 Level II)", p:"Lot 51-90 → ตรวจ 13 (accept 1, reject 2) Lot 281-500 → ตรวจ 50 (accept 3, reject 4) Lot 1201-3200 → ตรวจ 125 (accept 7, reject 8) Lot 10001-35000 → ตรวจ 315 (accept 14, reject 15) Lot 150001-500000 → ตรวจ 800 (accept 21, reject 22)"},
      {h:"Defect classification", p:"Critical defect — เป็นอันตรายต่อผู้ใช้ (AQL 0) เช่น เข็มตำ Major defect — ใช้งานไม่ได้หรือเสียหายมาก (AQL 2.5) เช่น รอยขาด, สีผิด Minor defect — ไม่สำคัญมาก (AQL 4.0) เช่น ด้ายหลุด 1 เส้น"},
      {h:"การตัดสินใจ", p:"หลังตรวจ sample: Defects ≤ Accept → รับ lot ทั้งหมด Defects ≥ Reject → ส่ง lot กลับ Accept < Defects < Reject → (single plan) ส่งกลับ 100% inspection — ตรวจทุกตัว แล้วเอาที่ดีออกขาย"},
      {h:"ตัวอย่าง", p:"Lot 5000 ตัวเสื้อ AQL 2.5 Level II: sample size 200 ตัว Accept 10 defects, Reject 11 defects ถ้าตรวจพบ 9 → รับ lot ถ้าตรวจพบ 11 → ส่งกลับ"}],
    en:[
      {h:"What is AQL", p:"AQL (Acceptable Quality Level) is a statistical sampling QC system specifying how many items to inspect from a lot of size N, and how many defects are acceptable. Standard: MIL-STD-105E (= ISO 2859). Used in textile, garment, electronics, food."},
      {h:"Main Parameters", p:"Lot size — total items. Inspection level — typically Level II (general). AQL — acceptable quality level, typically 2.5 (major) + 4.0 (minor). Single sampling plan — one inspection decides."},
      {h:"Sampling Table (AQL 2.5 Level II)", p:"Lot 51-90: inspect 13 (accept 1, reject 2). Lot 281-500: inspect 50 (accept 3, reject 4). Lot 1201-3200: inspect 125 (accept 7, reject 8). Lot 10001-35000: inspect 315 (accept 14, reject 15). Lot 150001-500000: inspect 800 (accept 21, reject 22)."},
      {h:"Defect Classification", p:"Critical: user danger (AQL 0), e.g., needle puncture. Major: unusable/heavy damage (AQL 2.5), e.g., tear, wrong colour. Minor: minor issues (AQL 4.0), e.g., one loose thread."},
      {h:"Decision", p:"After inspection: Defects ≤ Accept → accept whole lot. Defects ≥ Reject → return lot. Accept < Defects < Reject → (single plan) return. 100% inspection — inspect all, sell only good ones."},
      {h:"Example", p:"Lot 5000 shirts, AQL 2.5 Level II: sample size 200. Accept 10 defects, reject 11. If 9 found → accept. If 11 found → return."}]
  },
  related:["q5.23","q5.24"]
},

{
  id:"iso-105-fastness",
  title:{th:"ISO 105 — มาตรฐาน Colour Fastness", en:"ISO 105 — Colour Fastness Standards"},
  excerpt:{th:"Wash, Rub, Light, Perspiration ทดสอบยังไง", en:"How to test wash, rub, light, perspiration fastness."},
  category:"testing", tags:["testing","fastness","iso"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"Colour Fastness คือ", p:"ความสามารถของสีที่จะไม่หลุด/เปลี่ยน เมื่อเจอสภาพต่างๆ — ซัก, ขัด, แสง, เหงื่อ, ความร้อน ISO 105 เป็นมาตรฐานสากลที่กำหนดวิธีทดสอบ แต่ละ test ให้คะแนน 1-5 (5=ดีมาก, 1=แย่มาก)"},
      {h:"Wash Fastness (ISO 105-C06)", p:"ทดสอบสีตกจากการซัก ทำซ้ำ 1-5 cycle ที่ 40°C หรือ 60°C ใช้ standard detergent + multifibre adjacent fabric ประเมิน: 1) การเปลี่ยนสีของผ้าทดสอบ (grey scale 1-5) 2) การ stain บน multifibre (grey scale 1-5) ค่าดี: 4+ สำหรับ garment, 3-4 สำหรับ lining"},
      {h:"Rubbing Fastness (ISO 105-X12)", p:"ทดสอบสีตกจากการเสียดสี ใช้ crockmeter — ดัน cotton cloth ที่เปียก/แห้งบนผ้าทดสอบ 10 ครั้ง ประเมิน stain บน cotton cloth ด้วย grey scale ค่าดี: dry 4+, wet 3+ (สีเข้มทำ wet ให้คะแนนต่ำกว่า)"},
      {h:"Light Fastness (ISO 105-B02)", p:"ทดสอบความคงทนต่อแสง ใช้ xenon arc lamp จำลอง sunlight ผ้าทดสอบ + blue wool reference 1-8 เปรียบเทียบ ค่า 1-8 (8=ดีมาก) การ์เมนต์ indoor: 4+ sufficient การ์เมนต์ outdoor/curtain: 6+ จำเป็น"},
      {h:"Perspiration Fastness (ISO 105-E04)", p:"ทดสอบสีตกจากเหงื่อ ใช้สารละลายจำลองเหงื่อ acid (pH 5.5) และ alkaline (pH 8.0) แช่ผ้า + multifibre, ที่ 37°C × 4h ประเมิน stain และ shade change ค่าดี: 4+ สำหรับ activewear"},
      {h:"การประเมินผล", p:"Grey scale 1-5: 5 (no change), 4 (slight), 3 (noticeable), 2 (considerable), 1 (severe) Blue wool 1-8: สำหรับ light fastness ค่าที่ต้องส่งลูกค้าครบทุก test ตาม spec การ์เมนต์ทั่วไป: wash 4, rub dry 4/wet 3, light 4"}],
    en:[
      {h:"What is Colour Fastness", p:"The colour's ability to resist change when exposed to conditions — wash, rub, light, perspiration, heat. ISO 105 is the international standard. Each test scores 1-5 (5=excellent, 1=poor)."},
      {h:"Wash Fastness (ISO 105-C06)", p:"Tests colour loss from washing. Repeats 1-5 cycles at 40°C or 60°C with standard detergent + multifibre adjacent fabric. Evaluates: 1) sample colour change (grey scale 1-5), 2) multifibre staining (grey scale 1-5). Good: 4+ for garments, 3-4 for lining."},
      {h:"Rubbing Fastness (ISO 105-X12)", p:"Tests colour transfer from rubbing. Crockmeter presses wet/dry cotton cloth onto sample 10 times. Evaluates cotton cloth staining via grey scale. Good: dry 4+, wet 3+ (dark shades score lower wet)."},
      {h:"Light Fastness (ISO 105-B02)", p:"Tests light resistance. Xenon arc lamp simulates sunlight. Sample + blue wool reference 1-8 exposed. Score 1-8 (8=excellent). Indoor garments: 4+ sufficient. Outdoor/curtains: 6+ essential."},
      {h:"Perspiration Fastness (ISO 105-E04)", p:"Tests colour loss from perspiration. Acid (pH 5.5) and alkaline (pH 8.0) artificial perspiration solutions. Soak sample + multifibre at 37°C × 4h. Evaluate staining and shade change. Good: 4+ for activewear."},
      {h:"Evaluation", p:"Grey scale 1-5: 5 (no change), 4 (slight), 3 (noticeable), 2 (considerable), 1 (severe). Blue wool 1-8: for light fastness. Customer specs require all tests. General garments: wash 4, rub dry 4/wet 3, light 4."}]
  },
  related:["q5.14","q5.15","d4.8"]
},

{
  id:"four-point-system",
  title:{th:"4-Point System — ตรวจผ้าม้วน", en:"4-Point System — Fabric Roll Inspection"},
  excerpt:{th:"ASTM D5430 ที่ใช้ตรวจผ้าทุกม้วน", en:"ASTM D5430 used to inspect every fabric roll."},
  category:"testing", tags:["testing","inspection","astm"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"คืออะไร", p:"4-Point System เป็นวิธีตรวจสอบคุณภาพผ้าม้วนตาม ASTM D5430 ให้คะแนน defects ตามขนาด: 1 point = 3-9 inch, 2 point = 9 inch+, 3 point = 9 inch+ ที่ยาว, 4 point = defect หนัก รวมคะแนนต่อ 100 sq yd เป็นตัวบอกคุณภาพม้วน"},
      {h:"การให้คะแนน", p:"Defect ยาว ≤3 inch → 1 point Defect ยาว 3-6 inch → 2 points Defect ยาว 6-9 inch → 3 points Defect ยาว ≥9 inch → 4 points Hole, mispick, ขาด → 4 points (ยาวเท่าไรก็ตาม)"},
      {h:"ตัวอย่าง defect", p:"1 pt: ด้ายหนา 2 inch, สีตกเล็ก, ฝุ่น 2 pt: รอยม้วน 4 inch, slub 5 inch, จุดสี 3 pt: รอยขาดเล็ก 7 inch, coarse pick 8 inch 4 pt: hole 1 inch, mispick, drop, เส้นด้ายขาดตลอดม้วน"},
      {h:"การคำนวณ", p:"Total points = Σ(defect × points) คำนวณต่อ 100 sq yd: Points/100 yd² = Total × 100 × 36 / (W(in) × L(yd)) ตัวอย่าง: ม้วน 60 in × 100 yd, total 20 points → 20 × 100 × 36 / (60 × 100) = 12 points/100 sq yd"},
      {h:"เกณฑ์ผ่าน/ตก", p:"ผ่าน (1st quality) ≤ 40 points/100 sq yd ผ่านแบบ conditional (2nd quality) 40-60 ตก (reject) > 60 บางลูกค้าใส่ spec เข้มกว่า เช่น ≤20 สำหรับ premium"},
      {h:"การนำไปใช้", p:"ทุกม้วนตรวจบน inspection machine ที่ lighting standard ผู้ตรวจเดินตามผ้าที่วิ่งช้าๆ (15-30 m/min) บันทึก defect แต่ละจุดพร้อม type และ location ใช้เป็นข้อมูลเรียกร้องกับผู้ผลิตหรือคุมคุณภาพภายใน"}],
    en:[
      {h:"What It Is", p:"4-Point System is the ASTM D5430 method for inspecting fabric rolls. Defects scored by size: 1 point = 3-9 inch, 2 point = 9 inch+, 3 point = 9 inch+ long, 4 point = severe defect. Points per 100 sq yd indicates roll quality."},
      {h:"Scoring", p:"Defect ≤3 inch: 1 point. Defect 3-6 inch: 2 points. Defect 6-9 inch: 3 points. Defect ≥9 inch: 4 points. Hole, mispick, tear: 4 points regardless of length."},
      {h:"Defect Examples", p:"1 pt: thick yarn 2 inch, minor colour, dust. 2 pt: roll mark 4 inch, slub 5 inch, spot. 3 pt: small tear 7 inch, coarse pick 8 inch. 4 pt: hole 1 inch, mispick, drop, broken yarn throughout roll."},
      {h:"Calculation", p:"Total points = Σ(defect × points). Per 100 sq yd: Points/100yd² = Total × 100 × 36 / (W(in) × L(yd)). Example: 60 in × 100 yd roll, 20 total points → 20 × 100 × 36 / (60 × 100) = 12 points/100 sq yd."},
      {h:"Pass/Fail Criteria", p:"Pass (1st quality): ≤40 points/100 sq yd. Conditional (2nd quality): 40-60. Reject: >60. Some customers specify tighter, e.g., ≤20 for premium."},
      {h:"Application", p:"Every roll inspected on inspection machine with standard lighting. Inspector walks alongside slow-moving fabric (15-30 m/min). Records each defect with type and location. Used to claim against suppliers or for internal QC."}]
  },
  related:["q5.30","q5.25"]
},

{
  id:"uster-statistics",
  title:{th:"Uster Statistics — benchmark เส้นด้ายโลก", en:"Uster Statistics — Global Yarn Benchmark"},
  excerpt:{th:"เปรียบเทียบคุณภาพเส้นด้ายของคุณกับโลก", en:"Benchmark your yarn quality against the world."},
  category:"testing", tags:["testing","yarn","uster"], readTime:6, date:"2026-07-21",
  body:{
    th:[
      {h:"คืออะไร", p:"Uster Statistics เป็นรายงาน benchmark คุณภาพเส้นด้ายทั่วโลก จัดทำโดย Uster Technologies (ผู้ผลิต Uster Tester) ทุก 5 ปี เก็บข้อมูลจากโรงปั่นทั่วโลก จัดเป็น percentile 5%-95% — บอกว่าเส้นด้ายของคุณอยู่ในระดับไหนของโลก"},
      {h:"การอ่าน percentile", p:"5% = top 5% ของโลก (best) 25% = top 25% (good) 50% = median (average) 75% = bottom 25% (poor) 95% = bottom 5% (worst) โรงปั่น premium มุ่ง 5-25% โรงปั่น commodity อยู่ 50%"},
      {h:"พารามิเตอร์ที่ benchmark", p:"Count CV% — ความสม่ำเสมอของเลขเส้นด้าย Evenness CV% — ความสม่ำเสมอทั้งผืน Imperfections (IPI) — Thin/Thick/Neps ต่อ km Hairiness — ค่า H Tenacity — g/tex Elongation — %"},
      {h:"ตัวอย่าง (Ne 30 cotton combed)", p:"CV% count: 5%=1.4, 50%=2.0 CV% evenness: 5%=11.5, 50%=14.5 IPI (total): 5%=20, 50%=80 Hairiness: 5%=4.5, 50%=5.8 Tenacity: 5%=20 g/tex, 50%=16 g/tex"},
      {h:"การนำไปใช้", p:"1. เก็บตัวอย่างเส้นด้าย lab test ด้วย Uster Tester 2. เทียบกับ Uster Statistics chart ของเลขและชนิดเดียวกัน 3. บันทึก percentile ที่คุณอยู่ 4. เปรียบเทียบกับ target ของลูกค้า (เช่น '25%' สำหรับ premium) 5. รายงานใน COA"},
      {h:"ทำไมสำคัญ", p:"ลูกค้าใช้ Uster Statistics เป็น standard ในการเปรียบเทียบ suppliers ถ้าคุณอยู่ 25% คุณสามารถเรียกราคาได้สูงกว่า supplier ที่อยู่ 50% 5-10% การอยู่ใน percentile ที่ดี = การสร้าง brand premium"}],
    en:[
      {h:"What It Is", p:"Uster Statistics is the global yarn quality benchmark report by Uster Technologies (Uster Tester manufacturer), updated every 5 years. Data from mills worldwide, organised as percentile 5%-95%, showing where your yarn ranks globally."},
      {h:"Reading Percentiles", p:"5% = top 5% globally (best). 25% = top 25% (good). 50% = median (average). 75% = bottom 25% (poor). 95% = bottom 5% (worst). Premium mills target 5-25%, commodity mills at 50%."},
      {h:"Benchmarked Parameters", p:"Count CV%: count evenness. Evenness CV%: overall evenness. Imperfections (IPI): Thin/Thick/Neps per km. Hairiness: H value. Tenacity: g/tex. Elongation: %."},
      {h:"Example (Ne 30 cotton combed)", p:"CV% count: 5%=1.4, 50%=2.0. CV% evenness: 5%=11.5, 50%=14.5. IPI total: 5%=20, 50%=80. Hairiness: 5%=4.5, 50%=5.8. Tenacity: 5%=20 g/tex, 50%=16 g/tex."},
      {h:"How to Use", p:"1. Sample yarn, lab test on Uster Tester. 2. Compare to Uster Statistics chart for same count and type. 3. Record your percentile. 4. Compare to customer target (e.g., '25%' for premium). 5. Report on COA."},
      {h:"Why It Matters", p:"Customers use Uster Statistics as a standard to compare suppliers. Being at 25% lets you command 5-10% higher prices than 50% suppliers. Good percentile = building premium brand."}]
  },
  related:["y1.25","y1.37","y1.23"]
},

{
  id:"gsm-cutter-test",
  title:{th:"GSM Cutter — วัดน้ำหนักผ้ามาตรฐาน", en:"GSM Cutter — Standard Fabric Weight Test"},
  excerpt:{th:"วิธีตัด ชั่ง และคำนวณ GSM ให้ถูกต้อง", en:"How to cut, weigh, and calculate GSM correctly."},
  category:"testing", tags:["testing","gsm","fabric"], readTime:5, date:"2026-07-21",
  body:{
    th:[
      {h:"GSM คือ", p:"GSM (Grams per Square Metre) คือน้ำหนักผ้า 1 ตารางเมตร เป็นค่าพื้นฐานที่สุดของผ้า บอกความหนา/บาง ความคุ้มค่า และการใช้งาน ทุก spec ผ้าต้องบอก GSM เช่น '180 GSM single jersey'"},
      {h:"อุปกรณ์ GSM Cutter", p:"GSM Cutter เป็นอุปกรณ์ตัดผ้าเป็นวงกลม 100 cm² (radius 5.64 cm) ตัวเครื่องมี base + ใบมีดหมุน กดลงไปผ้าที่วางบน cutting pad จะได้แผ่นวงกลม 100 cm² พร้อมชั่งน้ำหนักด้วย digital balance ความละเอียด 0.001 g"},
      {h:"วิธีทดสอบ", p:"1. Take sample จากผ้า อย่างน้อย 1 เมตรจากจุดเริ่มต้นม้วน (avoid edge) 2. Condition ที่ 65% RH × 24h (standard atmosphere) 3. วางผ้าบน cutting pad เรียบ ไม่ยืด 4. กด cutter ลง หมุน ได้ circle 100 cm² 5. ชั่งน้ำหนักด้วย balance 6. คำนวณ GSM = W(g) × 100"},
      {h:"การคำนวณ", p:"เนื่องจาก sample 100 cm² = 0.01 m² GSM = W(g) / 0.01 m² = W(g) × 100 ตัวอย่าง: W = 1.85 g → GSM = 185 g/m² ทำซ้ำ 3-5 ครั้ง หาค่าเฉลี่ย เพราะผ้าไม่ uniform 100%"},
      {h:"เกณฑ์ tolerance", p:"±5% จาก spec = ปกติ ±3% = good control ±2% = excellent (premium mill) ตัวอย่าง: spec 180 GSM actual 175-189 = ±5% ตก 174 หรือ 191 = out of tolerance ต้องปรับ"},
      {h:"ปัญหาที่พบ", p:"ผ้าไม่กลาง — ตัดหลายจุด edge หนากว่ากลาง — เลี่ยงตัด edge ผ้าหดจากการตัด — ใช้ cutting pad ใหม่ balance drift — calibrate ก่อนใช้ทุกครั้ง humidity เปลี่ยน — condition sample ก่อน"}],
    en:[
      {h:"What is GSM", p:"GSM (Grams per Square Metre) is fabric weight per square metre — the most basic fabric value indicating thickness/thinness, value, and application. Every fabric spec states GSM, e.g., '180 GSM single jersey'."},
      {h:"GSM Cutter Tool", p:"GSM Cutter cuts fabric into 100 cm² circles (radius 5.64 cm). Tool has base + rotating blades. Press onto fabric on cutting pad to get 100 cm² disc, weigh on 0.001 g digital balance."},
      {h:"Test Method", p:"1. Sample at least 1 m from roll start (avoid edge). 2. Condition at 65% RH × 24h (standard atmosphere). 3. Place fabric flat on cutting pad, no stretching. 4. Press cutter, rotate, get 100 cm² circle. 5. Weigh on balance. 6. Calculate GSM = W(g) × 100."},
      {h:"Calculation", p:"Since sample 100 cm² = 0.01 m², GSM = W(g) / 0.01 m² = W(g) × 100. Example: W = 1.85 g → GSM = 185 g/m². Repeat 3-5 times and average, as fabric isn't 100% uniform."},
      {h:"Tolerance", p:"±5% from spec: normal. ±3%: good control. ±2%: excellent (premium mill). Example: spec 180 GSM, actual 175-189 = ±5%. 174 or 191 = out of tolerance, needs adjustment."},
      {h:"Common Issues", p:"Fabric not centred — cut multiple spots. Edge thicker than middle — avoid edge. Fabric shrinks when cut — use fresh cutting pad. Balance drift — calibrate before each use. Humidity change — condition sample first."}]
  },
  related:["k2.6","k2.8","q5.21","q5.22"]
},

{
  id:"wash-fastness-grades",
  title:{th:"Wash Fastness Grades — อ่านผลยังไง", en:"Wash Fastness Grades — How to Read Results"},
  excerpt:{th:"1-5 แต่ละคะแนนหมายถึงอะไร", en:"What each 1-5 score means."},
  category:"testing", tags:["testing","wash","fastness"], readTime:4, date:"2026-07-21",
  body:{
    th:[
      {h:"Grading scale", p:"Wash fastness ให้คะแนน 1-5 โดยใช้ Grey Scale for Staining (ISO 105-A03) เปรียบเทียบสีของ multifibre adjacent fabric หลัง test กับ original: Grade 5 — No staining (excellent) Grade 4 — Slight staining (good) Grade 3 — Moderate staining (fair) Grade 2 — Considerable staining (poor) Grade 1 — Heavy staining (very poor)"},
      {h:"Test conditions", p:"ISO 105-C06 (most common) ที่ 40°C × 30 min พร้อม standard detergent + multifibre (wool, acrylic, polyester, nylon, cotton, acetate) ผ้าทดสอบ 10×4 cm แนบ multifibre ทดสอบใน wash wheel จบ test → ล้าง → อบ → ประเมิน"},
      {h:"การประเมิน 2 ค่า", p:"1) Shade Change — ผ้าทดสอบสีเปลี่ยนเท่าไร (faded) ใช้ Grey Scale for Colour Change (A02) 2) Staining — multifibre ติดสีเท่าไร ใช้ Grey Scale for Staining (A03) ทั้ง 2 ค่าต้องรายงาน เพราะลูกค้าสนใจทั้งคู่"},
      {h:"ค่าที่ลูกค้าต้องการ", p:"Garment ทั่วไป: stain 4, change 4 Garment สีเข้ม: stain 3-4 (ยอมรับน้อยลงเพราะสีเข้ม stain ง่าย) Garment ทาร้อน/เหงื่อ: stain 4+ Lining: stain 3-4 (acceptable เพราะไม่สัมผัสผิว)"},
      {h:"การแก้ปัญหาคะแนนต่ำ", p:"Stain 3 → ปรับปรุงด้วย: 1) ล้าง unfixed dye มากขึ้น (hot soaping) 2) ใช้ dye fixing agent 3) เปลี่ยน dye type (เช่น reactive → vat) 4) เพิ่ม soaping temp 95°C × 20 min 5) ใช้ soaping agent ที่ทำให้ unfixed dye ละลายน้ำ"},
      {h:"เครื่องคำนวณ grade", p:"จาก ΔE ระหว่าง original และ stained multifibre → แปลงเป็น grade: ΔE < 0.4 → grade 5 ΔE 0.4-1.2 → grade 4-5 ΔE 1.2-2.5 → grade 4 ΔE 2.5-3.5 → grade 3-4 ΔE 3.5-5 → grade 3"}],
    en:[
      {h:"Grading Scale", p:"Wash fastness scores 1-5 using Grey Scale for Staining (ISO 105-A03), comparing post-test multifibre colour to original. Grade 5: no staining (excellent). Grade 4: slight (good). Grade 3: moderate (fair). Grade 2: considerable (poor). Grade 1: heavy (very poor)."},
      {h:"Test Conditions", p:"ISO 105-C06 (most common) at 40°C × 30 min with standard detergent + multifibre (wool, acrylic, polyester, nylon, cotton, acetate). 10×4 cm sample attached to multifibre. Test in wash wheel. Post-test: rinse, dry, evaluate."},
      {h:"Two Values to Evaluate", p:"1) Shade Change — how much sample faded (Grey Scale A02 for Colour Change). 2) Staining — how much colour transferred to multifibre (Grey Scale A03 for Staining). Both must be reported as customers care about both."},
      {h:"Customer Requirements", p:"General garments: stain 4, change 4. Dark shades: stain 3-4 (more lenient as dark stains easily). Heat/perspiration garments: stain 4+. Lining: stain 3-4 (acceptable as no skin contact)."},
      {h:"Fixing Low Scores", p:"Stain 3 → improve via: 1) more unfixed dye removal (hot soaping), 2) dye fixing agent, 3) change dye type (e.g., reactive → vat), 4) increase soaping temp 95°C × 20 min, 5) soaping agent that dissolves unfixed dye."},
      {h:"Grade Calculator", p:"From ΔE between original and stained multifibre → grade: ΔE < 0.4 → grade 5. ΔE 0.4-1.2 → grade 4-5. ΔE 1.2-2.5 → grade 4. ΔE 2.5-3.5 → grade 3-4. ΔE 3.5-5 → grade 3."}]
  },
  related:["q5.14","d4.8"]
}

];
