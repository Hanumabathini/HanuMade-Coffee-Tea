/* ================= DATA ================= */
var PRODUCTS = [
 {id:'velvet', name:'No. 01 · Velvet Reserve', short:'No. 01 · Velvet Reserve', tag:'Medium Roast Blend · Global Blends', note:'Dark chocolate, toasted hazelnut, velvety crema', price:22, origin:'blends', roast:'medium', house:'coffee', img:'img/h03-forest.webp', imgAlt:'HanuMade Velvet Reserve hero — matte BLACK pouch with gold crest and cream label panel reading Reserve Collection, No. 01 Velvet Reserve, Whole Bean Coffee, Medium Roast Blend, Net Wt 12 oz (340g), warm golden light on charcoal slate with beans, hazelnut chocolate, brass spoon and steam', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium',
  story:['The house blend, and the coffee we are judged by. Heirloom Ethiopian lots bring the chocolate depth; Colombian micro-lots bring the toasted hazelnut roundness. They are rested together before roasting so the cup lands as one voice, not two.','Roasted to a true medium — far enough for a velvety crema under pressure, restrained enough that the sweetness survives a pour-over.'],
  brew:[['Best Method','Espresso · Pour-Over'],['Water','200°F / 93°C'],['Ratio','1:2 espresso · 1:15 filter'],['Time','25–30 sec · 3:00–3:30']]},
 {id:'noir', name:'No. 02 · Noir Espresso', short:'No. 02 · Noir Espresso', tag:'Dark Roast Blend · Global Blends', note:'Bittersweet cocoa, caramelized sugar, dense crema', price:22, origin:'blends', roast:'dark', house:'coffee', img:'img/c-noir.webp', imgAlt:'HanuMade Noir Espresso hero — DEEP ESPRESSO BROWN pouch with gold crest and cream label panel reading Reserve Collection, Noir Espresso, Whole Bean Coffee, Dark Roast Blend, Net Wt 12 oz (340g), dark moody charcoal concrete with espresso beans and steam', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:3, roastWord:'Dark',
  story:['Built for the espresso cup and unapologetic about it. Noir is taken dark enough for the sugars to caramelize in the bean itself, giving a dense, persistent crema and a bittersweet cocoa finish that holds through milk.','It is the blend our bar reaches for when the brief is simply: make it taste like espresso should.'],
  brew:[['Best Method','Espresso · Moka'],['Water','200°F / 93°C'],['Ratio','1:2 · 18 g in, 36 g out'],['Time','25–30 sec']]},
  {id:'caramel', name:'No. 03 · Caramel Vanilla', short:'No. 03 · Caramel Vanilla', tag:'Flavored Medium Roast Blend · Global Blends', note:'Warm caramel, vanilla bean, toasted sugar', price:22, origin:'blends', roast:'medium', house:'coffee', img:'img/c-caramel.webp', imgAlt:'No. 03 · Caramel Vanilla', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium',
  story:['The house\u2019s answer to the dessert cup. A medium-roast blend roasted in small batches, then finished with caramel and vanilla flavoring so the sweetness arrives in the aroma first and stays soft on the finish.','It is flavored coffee made with the same care as the rest of the room: nothing syrupy, nothing perfumed. Brew it as a drip, a French press or over ice with a splash of milk.'],
  brew:[['Best Method','Drip \u00b7 French Press'],['Water','200\u00b0F / 93\u00b0C'],['Ratio','1:16 \u00b7 20 g to 320 g'],['Time','4:00 \u00b7 drip or press']]},
 {id:'decaf', name:'No. 04 · Midnight Decaf', short:'No. 04 · Midnight Decaf', tag:'Swiss Water Process Decaf · Colombia', note:'Milk chocolate, warm spice, clean finish', price:23, origin:'colombia', roast:'decaf', house:'coffee', img:'img/c-decaf.webp', imgAlt:'HanuMade Midnight Decaf hero — ROSE-CLAY pouch with gold crest and cream label panel reading Reserve Collection, No. 04 Midnight Decaf, Decaffeinated Ground Coffee, Swiss Water Process, Colombia, Net Wt 12 oz (340g), calm dusk light on travertine with beans and milk chocolate', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium · Decaf',
  story:['A Colombian lot decaffeinated by the Swiss Water Process — the only decaffeination this house will serve, because it removes caffeine with water and patience rather than solvents, and leaves the coffee tasting like coffee.','Milk chocolate and warm spice over a clean finish. Midnight Decaf is roasted to the same standard as every caffeinated lot here; the evening cup is not a lesser cup.'],
  brew:[['Best Method','Espresso · Pour-Over'],['Water','200°F / 93°C'],['Process','Swiss Water Process'],['Time','25–30 sec · 3:00–3:30']]},
  {id:'coldbrew', name:'No. 05 · Cold Brew Reserve', short:'No. 05 · Cold Brew Reserve', tag:'Coarse-Ground Dark Roast Blend · Global Blends', note:'Dark chocolate, brown sugar, smooth finish', price:22, origin:'blends', roast:'dark', house:'coffee', img:'img/c-coldbrew.webp', imgAlt:'No. 05 · Cold Brew Reserve', size:'Coarse Grind · Net Wt. 12 oz (340 g)', formats:['Coarse Grind'], roastLevel:3, roastWord:'Dark',
  story:['Cold brew is the fastest-growing way America drinks specialty coffee, so we blended one for it. A dark roast ground coarse enough to steep cleanly for hours without turning muddy, with dark chocolate and brown sugar that survive the cold.','Steep it overnight in the fridge, strain, and keep the concentrate for the week. Pour it over ice, cut it with water or milk, or top it with a splash of cream.'],
  brew:[['Best Method','Cold Brew \u00b7 Steep'],['Water','Cold, filtered'],['Ratio','1:8 concentrate \u00b7 100 g to 800 g'],['Time','12\u201316 hours, refrigerated']]},
 {id:'yirgacheffe', name:'Sovereign Lot · Yirgacheffe', short:'Sovereign Lot · Yirgacheffe', tag:'Single Origin · Ethiopia', note:'Jasmine blossom, bergamot, dark berry', price:25, origin:'ethiopia', roast:'medium', house:'coffee', img:'img/h05-rose.webp', imgAlt:'HanuMade Sovereign Lot Yirgacheffe hero — vivid ROYAL BLUE pouch with gold crest and cream label panel reading Reserve Collection, Sovereign Lot Yirgacheffe, Whole Bean Coffee, Single Origin Ethiopia, Light-Medium Roast, Net Wt 12 oz (340g), on dark slate with jasmine blossom and beans', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:1, roastWord:'Light–Medium',
  story:['From heirloom varieties grown at 1,900–2,200 metres in Yirgacheffe and washed at small stations, this is the lot that teaches people what coffee can be. Jasmine blossom lifts first, then bergamot, then a dark berry depth over a tea-like body.','We roast it light enough to keep the florals intact. Brew it slowly, let it cool a breath, and it will keep changing in the cup.'],
  brew:[['Best Method','Pour-Over'],['Water','205°F / 96°C'],['Ratio','1:15 · 20 g to 300 g'],['Time','3:00–3:30 · bloom 45 sec']]},
 {id:'huila', name:'High-Altitude Reserve · Huila', short:'High-Altitude Reserve · Huila', tag:'Single Origin · Colombia', note:'Roasted walnut, panela caramel, red plum', price:24, origin:'colombia', roast:'medium', house:'coffee', img:'img/h10-olive.webp', imgAlt:'HanuMade Huila High-Altitude Reserve hero — deep FOREST GREEN pouch with gold crest and cream label panel reading Reserve Collection, Huila High-Altitude Reserve, Whole Bean Coffee, Single Origin Colombia, Medium Roast, Net Wt 12 oz (340g), warm mountain light on travertine with red coffee cherries and panela', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium',
  story:['Huila, in Colombia\u2019s southwest, grows coffee on volcanic soil between 1,500 and 1,800 metres. The region\u2019s panela sweetness is in the bean before we ever roast it — our work is simply not to lose it.','Roasted walnut and red plum around a caramel core. The most forgiving single origin in the house: generous in a moka pot, precise in a pour-over.'],
  brew:[['Best Method','Pour-Over · Moka'],['Water','205°F / 96°C'],['Ratio','1:15 filter · full moka basket'],['Time','3:00–3:30']]},
  {id:'peru', name:'Andean Lot · Peru', short:'Andean Lot · Peru', tag:'Single Origin · Peru', note:'Milk chocolate, toasted almond, orange zest', price:24, origin:'peru', roast:'medium', house:'coffee', img:'img/c-peru.webp', imgAlt:'Andean Lot · Peru', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium',
  story:['Grown by smallholders high in the Peruvian Andes, this is the sweetest, quietest single origin in the house: milk chocolate first, then toasted almond, then a thread of orange zest on the finish.','Medium roast keeps the sweetness round and the citrus gentle. It is the easiest single origin to love \u2014 forgiving in a pour-over, generous in a French press.'],
  brew:[['Best Method','Pour-Over \u00b7 French Press'],['Water','205\u00b0F / 96\u00b0C'],['Ratio','1:15 \u00b7 20 g to 300 g'],['Time','3:00\u20133:30']]},
 {id:'malabar', name:'Monsooned Malabar · Heritage Lot', short:'Monsooned Malabar · Heritage Lot', tag:'Single Origin · India', note:'Smooth and mellow — spiced cacao, cedarwood richness', price:25, origin:'india', roast:'medium', house:'coffee', img:'img/c-malabar.webp', imgAlt:'HanuMade Monsooned Malabar Heritage Lot hero — WARM COPPER pouch with gold crest and cream label panel reading Reserve Collection, Monsooned Malabar, Heritage Lot, Whole Bean Coffee, Single Origin India, Medium Roast, Net Wt 12 oz (340g), in a warm coastal warehouse on woven matting with cacao pod and cinnamon', size:'Whole Bean · Net Wt. 12 oz (340 g)', formats:['Whole Bean','Ground'], roastLevel:2, roastWord:'Medium',
  story:['On India\u2019s Malabar Coast, harvested beans are rested in open warehouses through the monsoon season, swelling in the salt wind until they turn smooth and mellow. What remains is body — spiced cacao and cedarwood, heavy and calm.','The heritage lot is the gentlest coffee we sell and, under espresso pressure, one of the thickest. For drinkers who find bright coffees sharp, this is the door in.'],
  brew:[['Best Method','Espresso · Moka'],['Water','200°F / 93°C'],['Ratio','1:2 espresso'],['Time','25–30 sec']]},
 {id:'instant', name:'Obsidian Instant Reserve', short:'Obsidian Instant Reserve', tag:'Micro-Ground Instant Coffee Tubes · Global Blends', note:'Rich espresso depth — dissolves hot or cold', price:21, origin:'blends', roast:'dark', house:'coffee', img:'img/c-instant.webp', imgAlt:'HanuMade Obsidian Instant Reserve hero — sleek GRAPHITE GREY tubes before their graphite box reading HanuMade Coffee & Tea, Obsidian Instant Reserve, Instant Coffee, Dark Roast, 12 Tubes, clean modern light on dark slate with a tall glass of iced coffee', size:'Instant Tubes · 12 × 3 g Servings', formats:['Instant'], roastLevel:3, roastWord:'Dark',
  story:['Micro-ground, not spray-dried: a measure of true roasted coffee is milled into every tube, so the cup has body instead of the thin sweetness instant coffee is known for. It dissolves in hot water, cold water or milk without turning.','Twelve tubes, each a single measured ritual — for travel, for the desk, for the mornings that allow exactly one minute of ceremony.'],
  brew:[['Best Method','Hot · Iced · Milk'],['Water','175°F — or cold'],['Ratio','1 tube per 8 oz'],['Time','Stir 10 sec']]},
 {id:'chai', name:'Velvet Masala Chai', short:'Velvet Masala Chai', tag:'Loose-Leaf Black Tea & Whole Spices · India', note:'Assam leaf, green cardamom, ginger, clove', price:18, origin:'india', house:'tea', img:'img/c-chai.webp', imgAlt:'HanuMade Velvet Masala Chai hero — deep BURGUNDY pouch with gold crest and cream label panel reading Reserve Collection, Velvet Masala Chai, Loose-Leaf Black Tea with Whole Spices, Assam India, Net Wt 3 oz (85g), warm amber light on travertine with cardamom, ginger, cinnamon and rich spiced steam', size:'Loose Leaf · Net Wt. 3 oz (85 g)', formats:['Loose-Leaf'],
  story:['Assam black tea blended with whole spices — green cardamom pods, ginger and clove, never ground spice dust. The leaf is strong enough to stand up to milk and a long simmer; the spices arrive in layers rather than all at once.','Simmer it on the stove with milk for the full ritual, or steep it straight for a cleaner, spiced black tea.'],
  brew:[['Leaf','2.5 g per 12 oz'],['Water','195°F / 91°C'],['Steep','5–7 min'],['Serve','Straight · or simmered with milk']]},
 {id:'earlgrey', name:'Imperial Earl Grey', short:'Imperial Earl Grey', tag:'Loose-Leaf Black Tea & Bergamot · Global Blends', note:'Calabrian bergamot, blue cornflower, smooth finish', price:18, origin:'blends', house:'tea', img:'img/h04-slate.webp', imgAlt:'HanuMade Imperial Earl Grey hero — SLATE BLUE tea tin with gold crest and cream label panel reading Reserve Collection, Imperial Earl Grey, Loose-Leaf Black Tea with Bergamot, Net Wt 3 oz (85g), calm blue-grey elegance on travertine with bergamot halves and cornflower petals', size:'Loose Leaf · Net Wt. 3 oz (85 g)', formats:['Loose-Leaf'],
  story:['A whole-leaf black tea scented with Calabrian bergamot oil and finished with blue cornflower petals. The bergamot is citrus-bright without perfume; the base leaf is smooth enough to drink without milk, structured enough to welcome it.','This is the tea house\u2019s afternoon standard — the cup the blenders themselves take at four.'],
  brew:[['Leaf','2.5 g per 12 oz'],['Water','195°F / 91°C'],['Steep','5–10 min'],['Serve','Straight · or with a slice of lemon']]},
 {id:'matcha', name:'Ceremonial Uji Matcha', short:'Ceremonial Uji Matcha', tag:'Stone-Ground Green Tea · Japan', note:'Umami sweetness, vibrant jade, silky whisked body', price:26, origin:'japan', house:'tea', img:'img/h09-sage.webp', imgAlt:'HanuMade Ceremonial Matcha hero — small deep DARK GREEN tin with brushed GOLD LID, gold crest and cream label band reading Ceremonial Matcha, Stone-Ground Green Tea, Uji Japan, Net Wt 1.05 oz (30g), calm zen light on pale travertine with a mound of jade matcha powder and bamboo scoop', size:'Stone-Ground · Net Wt. 1 oz (28 g) · Approx. 28 Servings', formats:['Stone-Ground Powder'],
  story:['Shade-grown tencha from Uji, stone-ground in small lots and sealed at one ounce — the size that protects the colour and the umami. Whisked properly it pours like silk: sweet first, then a deep green savour, with no bitterness at the finish.','One gram whisked into eight ounces of 175°F water is the house measure; roughly twenty-eight servings live in every tin.'],
  brew:[['Powder','1 g per 8 oz'],['Water','175°F / 80°C'],['Whisk','20 sec · brisk W motion'],['Serve','Straight · or over warm milk']]},
 {id:'chamomile', name:'Midnight Chamomile Reserve', short:'Midnight Chamomile Reserve', tag:'Caffeine-Free Chamomile-Ginger Blend · Global Blends', note:'Chamomile blossom, ginger root, lemon myrtle — honeyed calm', price:17, origin:'blends', house:'tea', img:'img/c-chamomile.webp', imgAlt:'HanuMade Midnight Chamomile Reserve hero — WARM CREAM pouch with honey-gold accents, gold crest and cream label panel reading Reserve Collection, Midnight Chamomile Reserve, Herbal Tea, Chamomile Ginger & Lemon Myrtle, Caffeine-Free, Net Wt 3 oz (85g), soft honeyed night-garden light with chamomile blossoms, ginger and honey dipper', size:'Loose Leaf · Net Wt. 3 oz (85 g) · Caffeine-Free', formats:['Loose-Leaf'],
  story:['An evening blend of chamomile blossom, ginger root and lemon myrtle. The ginger is measured to warm without heat; the lemon myrtle lifts the honeyed floral calm that plain chamomile can leave flat.','Caffeine-free by nature, not by processing. This is the last cup of the day at the roastery, taken after the final roast cools.'],
  brew:[['Leaf','2.5 g per 12 oz'],['Water','212°F / 100°C'],['Steep','5–10 min · covered'],['Serve','Straight · honey optional']]},
 {id:'flight', name:'The Global Tasting Flight', short:'The Global Tasting Flight', tag:'3 × 4 oz Curated Coffee & Tea Trio · Global Blends', note:'Velvet Reserve, Sovereign Lot, and Velvet Masala Chai', price:34, origin:'blends', house:'tea', img:'img/h02-navy-flight.webp', imgAlt:'HanuMade Global Tasting Flight hero — open MIDNIGHT NAVY gift box with gold crest and HanuMade Coffee & Tea inside the lid, holding three pouches in BLACK (Velvet Reserve), ROYAL BLUE (Sovereign Lot) and BURGUNDY (Velvet Masala Chai), generous gift-like light on dark oak with beans, jasmine and cardamom', size:'3 × 4 oz · Coffee & Tea Trio', formats:['3-Pack Flight'],
  story:['The house in miniature: No. 01 Velvet Reserve for the chocolate depth, Sovereign Lot Yirgacheffe for the florals, and Velvet Masala Chai for the spice — three 4 oz portions, each roasted or blended in small batches.','Begin with the flight if you are new to the house; give it when you are not.'],
  brew:[['Contents','Velvet Reserve · Sovereign Lot · Chai'],['Portions','3 × 4 oz'],['Brew Specs','On this page'],['Roast','Small-batch']]}
];
var GALLERY = {
 velvet:['img/x-espresso-cup.webp'],
 noir:[],
 caramel:[],
 decaf:[],
 coldbrew:[],
 yirgacheffe:[],
 huila:[],
 peru:[],
 malabar:['img/x-espresso-glass.webp'],
 instant:['img/x-iced-coffee.webp'],
 chai:[],
 earlgrey:[],
 matcha:['img/x-matcha-bowl.webp'],
 chamomile:[],
 flight:[]
};
var GALLERY_CAPS = ['The Product','In the Brew','Up Close','From Origin','The Ritual'];
var IMGCAP = {'img/x-iced-coffee.webp':'Over Ice','img/x-espresso-cup.webp':'The Espresso','img/x-espresso-glass.webp':'The Espresso','img/x-matcha-bowl.webp':'The Matcha'};
var IMGDESC = {
 'img/c-noir.webp':'a black and a burgundy coffee bag before a navy gift box',
 'img/c-chamomile.webp':'a slate coffee bag and a burgundy tea pouch',
 'img/c-caramel.webp':'a copper-red coffee bag beside a slate tea pouch and an open gift box',
 'img/c-chai.webp':'a copper-red tea tin in an open gift box beside a slate coffee bag',
 'img/c-coldbrew.webp':'an iced coffee beside a cream gift box holding aqua and terracotta pouches, cinnamon and star anise',
 'img/c-instant.webp':'an aqua pouch and a terracotta pouch standing on cream travertine',
 'img/c-peru.webp':'an aubergine coffee bag beside a gold-lidded tin and a gift box',
 'img/c-malabar.webp':'a glass of espresso beside an aubergine coffee bag and a gift box',
 'img/c-decaf.webp':'a royal-blue coffee bag and navy tins beside an open gift box',
 'img/x-iced-coffee.webp':'iced coffee in a glass beside cinnamon sticks, star anise and a cream gift box',
 'img/x-espresso-cup.webp':'a glass cup of espresso with golden crema beside a brass scoop and coffee beans',
 'img/x-espresso-glass.webp':'a glass of espresso with golden crema on dark slate beside coffee beans',
 'img/x-matcha-bowl.webp':'a bowl of ceremonial matcha and a brass scoop beside the matcha tin',
 'img/h01-aubergine.webp':'aubergine coffee bags and a chai tin beside a gift box, a glass of espresso and a brass scoop',
 'img/h02-navy-flight.webp':'coffee and tea pouches rising out of a navy gift box',
 'img/h03-forest.webp':'forest-green coffee bags and a tea pouch beside a green gift box, an espresso cup and a sealed envelope',
 'img/h04-slate.webp':'slate-blue coffee bags and an Imperial Earl Grey tin beside an open gift box',
 'img/h05-rose.webp':'dusty-rose coffee bags and a tea tin beside a rose gift box',
 'img/h06-noir-burgundy.webp':'black and burgundy coffee bags and tea pouches before a navy gift box',
 'img/h07-copper-noir.webp':'a copper-red coffee bag, a slate bag and a chai pouch beside an open gift box',
 'img/h08-royal.webp':'royal-blue coffee bags and tins beside a navy gift box',
 'img/h09-sage.webp':'sage and green coffee bags with a Ceremonial Matcha tin and a bowl of matcha',
 'img/h10-olive.webp':'olive-green coffee bags in window light with coffee beans and a brass scoop',
 'img/h11-cream-aqua.webp':'aqua and terracotta pouches in a cream gift box beside an iced coffee'
};
function altFor(p,src){ return p.short+' \u2014 HanuMade Reserve Collection, '+(IMGDESC[src]||''); }
function capFor(src,i){ return i===0?GALLERY_CAPS[0]:(IMGCAP[src]||GALLERY_CAPS[i]||''); }
var AROMA = {
 velvet:{open:'Warm dark chocolate and toasted hazelnut, the moment the bag opens', brew:'Cocoa deepening in the steam, a whisper of vanilla beneath', pour:'Velvety crema carrying the hazelnut all the way to the last sip', top:'Toasted Hazelnut', heart:'Dark Chocolate', base:'Velvety Crema', bars:[['Dark Chocolate',90],['Toasted Hazelnut',80],['Warm Vanilla',55]]},
 noir:{open:'Bittersweet cocoa and caramelised sugar — dark and dense', brew:'Smoked caramel rising, the cocoa turning almost fudge-like', pour:'Dense crema, cocoa lingering long after the cup is empty', top:'Caramelised Sugar', heart:'Bittersweet Cocoa', base:'Dense Crema', bars:[['Bittersweet Cocoa',95],['Caramelised Sugar',80],['Smoked Caramel',60]]},
 decaf:{open:'Milk chocolate and warm spice, gentle from the first breath', brew:'Cinnamon-warm steam, soft and round', pour:'Clean cocoa, a quiet spiced finish', top:'Warm Spice', heart:'Milk Chocolate', base:'Clean Cocoa', bars:[['Milk Chocolate',85],['Warm Spice',65],['Soft Vanilla',40]]},
 yirgacheffe:{open:'Jasmine blossom and bergamot, bright off the whole bean', brew:'Florals lifting in the steam as the bed blooms', pour:'Bergamot and dark berry over a tea-like, silken cup', top:'Jasmine Blossom', heart:'Bergamot', base:'Dark Berry', bars:[['Jasmine Blossom',90],['Bergamot',85],['Dark Berry',60]]},
 huila:{open:'Roasted walnut and caramelised panela, warm and sweet', brew:'Caramel deepening, red plum rising in the steam', pour:'Plum sweetness settling slowly into walnut', top:'Red Plum', heart:'Panela Caramel', base:'Roasted Walnut', bars:[['Panela Caramel',90],['Roasted Walnut',75],['Red Plum',70]]},
 malabar:{open:'Spiced cacao and cedarwood — low, calm, unhurried', brew:'Cocoa and warm wood in a slow, heavy steam', pour:'Cacao lingering on a thick, quiet crema', top:'Warm Spice', heart:'Spiced Cacao', base:'Cedarwood', bars:[['Spiced Cacao',85],['Cedarwood',70],['Warm Spice',55]]},
 instant:{open:'Dark espresso roast, rich the moment the tube opens', brew:'Cocoa steam rising even from a quick stir', pour:'Deep and rounded — hot, or poured over ice', top:'Dark Cocoa', heart:'Espresso Depth', base:'Toasted Sugar', bars:[['Espresso Depth',90],['Dark Cocoa',80],['Toasted Sugar',50]]},
 chai:{open:'Green cardamom and ginger the moment the pouch opens', brew:'Spice steam — clove and warm cinnamon over the Assam', pour:'Malty depth settling under the spice', top:'Green Cardamom', heart:'Ginger & Clove', base:'Assam Malt', bars:[['Green Cardamom',90],['Ginger & Clove',75],['Assam Malt',70]]},
 earlgrey:{open:'Calabrian bergamot in the air before the water even boils', brew:'Citrus lifting off the steam, cornflower soft beneath', pour:'Smooth, bright, quietly floral to the finish', top:'Bergamot', heart:'Blue Cornflower', base:'Smooth Black Tea', bars:[['Bergamot',90],['Black Tea Depth',70],['Cornflower',55]]},
 matcha:{open:'Sweet green umami, fresh as grass after rain', brew:'Jade steam, soft and savoury, as the whisk works', pour:'Silky and sweet, with no bitterness at the finish', top:'Sweet Umami', heart:'Fresh Green', base:'Silky Cream', bars:[['Sweet Umami',85],['Fresh Green',80],['Gentle Sweetness',70]]},
 chamomile:{open:'Honeyed blossom and apple warmth', brew:'Ginger quietly warming the floral steam', pour:'Calm and golden, lemon myrtle bright at the edge', top:'Chamomile Blossom', heart:'Honey & Apple', base:'Ginger Warmth', bars:[['Chamomile Blossom',85],['Honey',70],['Ginger',45]]},
 caramel:{open:'Warm caramel and vanilla bean, sweet from the first breath', brew:'Toasted sugar rising in the steam, vanilla soft beneath', pour:'A round, sweet cup that finishes clean', top:'Vanilla Bean', heart:'Warm Caramel', base:'Toasted Sugar', bars:[['Warm Caramel',90],['Vanilla Bean',80],['Toasted Sugar',55]]},
 coldbrew:{open:'Dark chocolate and brown sugar, deep and cool', brew:'Cocoa and molasses sweetness, no heat to hide behind', pour:'Smooth and chocolatey, even poured over ice', top:'Brown Sugar', heart:'Dark Chocolate', base:'Smooth Cocoa', bars:[['Dark Chocolate',90],['Brown Sugar',75],['Smooth Cocoa',60]]},
 peru:{open:'Milk chocolate and toasted almond, gentle and sweet', brew:'Orange zest lifting over a soft cocoa steam', pour:'Round sweetness, a thread of citrus on the finish', top:'Orange Zest', heart:'Milk Chocolate', base:'Toasted Almond', bars:[['Milk Chocolate',85],['Toasted Almond',75],['Orange Zest',50]]},
 flight:{open:'Three rooms of the house in one breath — chocolate, jasmine, spice', brew:'Each cup steaming its own signature', pour:'A tasting that moves from depth, to floral, to spice', top:'Jasmine & Spice', heart:'Dark Chocolate', base:'Velvety Crema', bars:[['Dark Chocolate',85],['Warm Spice',75],['Jasmine',70]]}
};
var RMETA = {}, REVIEWS = {};
PRODUCTS.forEach(function(p){ p.gallery=[p.img].concat(GALLERY[p.id]||[]); p.aroma=AROMA[p.id]; });
var RB = {}; Object.keys(REVIEWS).forEach(function(k){ RB[k]=REVIEWS[k].length; });
function reviewCount(id){ return RMETA[id].count + ((REVIEWS[id]?REVIEWS[id].length:0) - (RB[id]||0)); }
function starsHTML(avg){ var full=Math.round(avg), s=''; for(var i=0;i<5;i++) s += i<full ? '★' : '<span class="off">★</span>'; return s; }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function aromaSection(p){
  if(!p.aroma) return ''; var a=p.aroma;
  var bars=a.bars.map(function(b){ return '<div class="abar-row"><span>'+b[0]+'</span><div class="abar-track"><div class="abar-fill" style="width:'+b[1]+'%"></div></div><b>'+b[1]+'</b></div>'; }).join('');
  return '<div class="aroma-sec"><div class="aroma-grid"><div><p class="eyebrow">The Aroma</p><h2>Notes in the Air</h2>'
    + '<div class="note-cols"><div><span>Top Notes</span><b>'+a.top+'</b></div><div><span>Heart Notes</span><b>'+a.heart+'</b></div><div><span>Base Notes</span><b>'+a.base+'</b></div></div>'
    + '<p class="serif-i" style="font-size:17px;color:#4c463a;margin-top:24px;line-height:1.55">'+a.pour+'.</p></div>'
    + '<div><p class="eyebrow" style="margin-bottom:14px">Aroma Intensity</p>'+bars+'</div></div></div>';
}
function reviewsSection(p){
  var m=RMETA[p.id]; if(!m) return '';
  var dist=m.dist.map(function(d,i){ return '<div class="dist-row"><span>'+(5-i)+' ★</span><div class="dist-track"><div class="dist-fill" style="width:'+d+'%"></div></div><span>'+d+'%</span></div>'; }).join('');
  var items=(REVIEWS[p.id]||[]).map(function(r){
    return '<div class="rev-item"><div class="rev-head"><span class="stars">'+starsHTML(r.rating)+'</span><span class="verified">'+(r.date==='Just now'?'Your Review':'Sample Review')+'</span></div>'
      + '<h4 class="rev-title">'+esc(r.title)+'</h4><p class="rev-text">'+esc(r.text)+'</p>'
      + '<p class="rev-meta"><b>'+esc(r.name)+'</b> · '+esc(r.date)+' · '+esc(r.format)+'</p></div>';
  }).join('');
  var rateBtns=[5,4,3,2,1].map(function(n){ return '<button type="button" data-rv="'+n+'" class="'+(n===5?'active':'')+'">'+n+' ★</button>'; }).join('');
  return '<div class="rev-sec"><p class="eyebrow">Customer Voices</p><h2 class="rev-h">Reviews</h2>'
    + '<p style="font-size:12.5px;color:#8a8271;margin:-14px 0 28px;max-width:580px;line-height:1.65">Sample reviews, written to show how this page will read when the house opens in 2027. Real customer reviews will replace them — yours, posted below, appears instantly.</p><div class="rev-grid">'
    + '<div class="rev-sum"><span class="big">'+m.avg.toFixed(1)+'</span><span class="stars">'+starsHTML(m.avg)+'</span><p class="rcount">'+reviewCount(p.id)+' sample reviews</p><div class="dist">'+dist+'</div></div>'
    + '<div><div id="revList">'+items+'</div>'
    + '<div class="rev-form"><h4>Write a Review</h4>'
    + '<input class="rv-input" id="rvName" placeholder="Your name" aria-label="Your name">'
    + '<p class="opt-label" style="margin-top:2px">Your Rating</p><div class="seg" id="rvStars">'+rateBtns+'</div>'
    + '<input class="rv-input" id="rvTitle" placeholder="Review title" aria-label="Review title" style="margin-top:14px">'
    + '<textarea class="rv-input" id="rvText" placeholder="How did it smell when you opened it? How did it pour, and taste?" aria-label="Review text"></textarea>'
    + '<button class="btn btn-dark" id="rvSubmit" style="width:100%">Post Review</button></div>'
    + '</div></div></div>';
}
var ORIGINS = [
 {key:'ethiopia', name:'Ethiopia', meta:'Yirgacheffe · 1,900–2,200 m · Washed Heirloom', img:'img/h05-rose.webp', alt:'Dusty-rose HanuMade coffee bags and a tea tin beside a rose gift box', target:'#/product/yirgacheffe', cta:'Shop Sovereign Lot',
  copy:['Coffee\u2019s birthplace still sets its ceiling. In Yirgacheffe, heirloom varieties grow in garden plots at extreme altitude and are washed at small stations, producing the most floral cups on earth — jasmine, bergamot, dark berry.','Our Sovereign Lot is bought as a single station lot each season and roasted light, so the altitude survives the journey to your cup.']},
 {key:'colombia', name:'Colombia', meta:'Huila · 1,500–1,800 m · Volcanic Soil', img:'img/h06-noir-burgundy.webp', alt:'Black and burgundy HanuMade coffee bags and tea pouches before a navy gift box', target:'#/coffee', cta:'Shop Colombian Coffees',
  copy:['Colombia gives the house its sweetness. Huila\u2019s volcanic slopes yield panela caramel and red plum; the country also supplies our decaf lot, decaffeinated by the Swiss Water Process — the only decaf method we serve.','Two of the ten coffees begin here, one caffeinated and one not, held to exactly the same standard.']},
 {key:'peru', name:'Peru', meta:'Andean Highlands \u00b7 Small-Holder Lots', img:'img/h01-aubergine.webp', alt:'Aubergine HanuMade coffee bags and a gift box beside a glass of espresso', target:'#/product/peru', cta:'Shop Andean Lot',
  copy:['Peru\u2019s coffee is grown by smallholders on steep Andean slopes, and the best of it is a quiet, sweet cup: milk chocolate, toasted almond and a thread of orange zest.','Andean Lot is the house\u2019s everyday single origin \u2014 gentle enough for a first pour-over, balanced enough to stay in the cup all morning.']},
 {key:'india', name:'India', meta:'Malabar Coast & Assam · Monsoon-Rested', img:'img/h07-copper-noir.webp', alt:'A copper-red coffee bag, a slate bag and a chai pouch beside an open gift box', target:'#/coffee', cta:'Shop Indian Lots',
  copy:['India contributes the house\u2019s body and its spice. Monsooned Malabar beans rest through the coastal winds until their acid softens into spiced cacao and cedarwood; Assam, in the northeast, grows the malty black leaf beneath our Velvet Masala Chai.','One coastline, two rituals — the heaviest coffee we sell and the chai that shares its spice shelf.']},
 {key:'japan', name:'Japan', meta:'Uji, Kyoto · Shade-Grown Tencha', img:'img/h09-sage.webp', alt:'Sage and green HanuMade coffee bags with a Ceremonial Matcha tin and a bowl of matcha', target:'#/product/matcha', cta:'Shop Ceremonial Matcha',
  copy:['In Uji, tencha leaves are shaded for weeks before harvest, forcing the plant to deepen its chlorophyll and amino acids. Stone-ground slowly, it becomes matcha with genuine umami sweetness — no bitterness, no dustiness.','We seal it at one ounce, twenty-eight servings, because matcha\u2019s colour is its freshness and freshness does not keep in large tins.']},
 {key:'blends', name:'Global Blends', meta:'The Blending Table · Roasted in the USA', img:'img/h02-navy-flight.webp', alt:'HanuMade coffee and tea pouches rising out of a navy gift box', target:'#/coffee', cta:'Shop the Blends',
  copy:['Velvet Reserve, Noir Espresso, Caramel Vanilla and Cold Brew Reserve are composed, not collected: lots from several origins rested together and roasted as one, in small batches in the USA. The Obsidian Instant Reserve is milled from the same standard of roast.','Blending is where the house\u2019s taste actually lives — the single origins are the vocabulary; the blends are the sentences.']}
];
var BREWS = {
 espresso:{img:'img/x-espresso-cup.webp', imgAlt:'A glass cup of espresso with golden crema beside a brass scoop and coffee beans', title:'Espresso & Moka', sub:'For Noir Espresso and Velvet Reserve — pressure reveals the crema.', cells:[
   ['Water Temperature','200°F / 93°C','Hot enough to extract oils without scorching the crema.'],
   ['Ratio','1 : 2','18 g of coffee to 36 g in the cup; moka pot — fill the basket, never tamp.'],
   ['Brew Time','25–30 sec','A slow, honeyed pour. Pale and fast means grind finer.']],
  note:'Let whole beans rest a few days after they arrive; the crema settles into its velvet texture.'},
 pourover:{title:'Pour-Over & Ground', sub:'For the single origins — clarity first, sweetness second.', cells:[
   ['Water Temperature','205°F / 96°C','Just off the boil; cooler water dulls the high-altitude lots.'],
   ['Ratio','1 : 15','20 g coffee to 300 g water, medium-fine grind.'],
   ['Brew Time','3:00–3:30','Bloom 45 seconds with twice the water weight, then pour in slow spirals.']],
  note:'Yirgacheffe rewards patience: let the cup rest two minutes and the jasmine opens.'},
 instant:{img:'img/x-iced-coffee.webp', imgAlt:'Iced coffee in a glass beside cinnamon, star anise and an Obsidian Instant pouch', title:'Instant & Cold', sub:'Obsidian Instant Reserve — micro-ground, never spray-dried thin.', cells:[
   ['Water Temperature','175°F — or Cold','Heat softens the edges; cold water keeps the espresso depth intact.'],
   ['Ratio','1 tube / 8 oz','One 3 g tube per 240 ml of water or milk.'],
   ['Dissolve Time','10 sec','Stir, rest five seconds, stir once more. Over ice, add water first.']],
  note:'For a cold ritual, dissolve in a finger of warm water, then pour over ice and cold milk.'},
 tea:{img:'img/x-matcha-bowl.webp', imgAlt:'A bowl of ceremonial matcha with a brass scoop beside the Ceremonial Matcha tin', title:'Loose-Leaf Tea & Matcha', sub:'Verified leaf specs from the blending bench — weighed, not scooped by eye.', cells:[
   ['Masala Chai · Earl Grey','195°F / 91°C','Chai — 2.5 g per 12 oz, steep 5–7 min · Earl Grey — 2.5 g per 12 oz, steep 5–10 min.'],
   ['Chamomile-Ginger','212°F / 100°C','A full boil for the blossoms; steep 5–10 min, covered, to hold the aromatics.'],
   ['Ceremonial Matcha','175°F / 80°C','1 g whisked into 8 oz of water — or 2 g in 70 ml for a thick, traditional bowl.']],
  note:'Never re-boil water for tea; fresh water carries the oxygen the leaf needs.'}
};


var PCOLORS={"velvet":{"name":"Midnight Obsidian","hex":"#12151E"},"noir":{"name":"Roasted Clay","hex":"#8C5A43"},"caramel":{"name":"Warm Ochre Gold","hex":"#C5A059"},"decaf":{"name":"Luminous Lapis","hex":"#1B3678"},"coldbrew":{"name":"Aqua Splash","hex":"#85CED1"},"yirgacheffe":{"name":"Sage Blossom","hex":"#93A889"},"huila":{"name":"Andes Forest","hex":"#1F4A3A"},"peru":{"name":"Burgundy Reserve","hex":"#6E2233"},"malabar":{"name":"Monsoon Copper","hex":"#C8652B"},"instant":{"name":"Graphite Slate","hex":"#3E4552"},"chai":{"name":"Aubergine Spice","hex":"#7E4B78"},"earlgrey":{"name":"Bergamot Blue","hex":"#7B95B8"},"matcha":{"name":"Uji Jade","hex":"#3F9A68"},"chamomile":{"name":"Dusty Rose","hex":"#D9A3A0"},"flight":{"name":"Travertine Cream","hex":"#EAE4D7"}};
var PATHS={"velvet":"coffee/no-01-velvet-reserve/","noir":"coffee/no-02-noir-espresso/","caramel":"coffee/no-03-caramel-vanilla/","decaf":"coffee/no-04-midnight-decaf/","coldbrew":"coffee/no-05-cold-brew-reserve/","yirgacheffe":"coffee/sovereign-lot-yirgacheffe/","huila":"coffee/high-altitude-reserve-huila/","peru":"coffee/andean-lot-peru/","malabar":"coffee/monsooned-malabar-heritage-lot/","instant":"coffee/obsidian-instant-reserve/","chai":"tea/velvet-masala-chai/","earlgrey":"tea/imperial-earl-grey/","matcha":"tea/ceremonial-uji-matcha/","chamomile":"tea/midnight-chamomile-reserve/","flight":"gifts/global-tasting-flight/"};
var BREWPATH={"espresso":"brewing/espresso-and-moka/","pourover":"brewing/pour-over/","instant":"brewing/instant-and-cold/","tea":"brewing/tea-and-matcha/"};
var BREW_PRODUCTS={"espresso":["velvet","noir","decaf","malabar"],"pourover":["yirgacheffe","huila","peru","caramel"],"instant":["coldbrew","instant"],"tea":["chai","earlgrey","matcha","chamomile"]};
