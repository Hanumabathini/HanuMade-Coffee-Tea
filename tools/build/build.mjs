import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dist = path.join(root, 'dist');
const pub = path.join(root, 'pub');

/* ---------- data: names, prices, origins, descriptors and net weights from the HanuMade label spec book.
   Tasting notes, blurbs and brew guides are sample copy to confirm. ---------- */
const coffeeSize = {id:'12',label:'12 oz',net:'Net Wt 12 oz (340g)'};
const mk = (o) => Object.assign({formats:['Whole bean'], notesTitle:'Cupping notes'}, o);
const LIST = [
 mk({id:'velvet-reserve', name:'Velvet Reserve', house:'Coffee House', cat:'coffee', kind:'Global Blends · Medium roast blend', ident:'Whole Bean Coffee', notes:['Milk chocolate','Toasted almond','Brown sugar'], price:22, img:'img/coffee.jpg',
   blurb:'The everyday cup, made richer. Round, sweet and easy to drink without milk.', brew:['18 g coffee to 300 g water','94 °C, medium grind','About three minutes with a paper filter']}),
 mk({id:'noir-espresso', name:'Noir Espresso', house:'Coffee House', cat:'coffee', kind:'Global Blends · Dark roast espresso blend', ident:'Whole Bean Coffee', notes:['Dark cocoa','Molasses','Smoke'], price:22, img:'img/noir.jpg',
   blurb:'A dark roast espresso blend, built for crema and for milk. Deep and syrupy with a clean finish.', brew:['18 g in, 36 g out','About 28 seconds','Fine grind, 93 °C']}),
 mk({id:'midnight-decaf', name:'Midnight Decaf', house:'Coffee House', cat:'coffee', kind:'Colombia · Swiss Water Process decaf', ident:'Decaffeinated Whole Bean Coffee', notes:['Caramel','Red apple','Cocoa'], price:23, img:'img/decaf.jpg',
   blurb:'Colombian coffee, decaffeinated with the Swiss Water Process, so the evening cup keeps its flavor.', brew:['18 g coffee to 300 g water','94 °C, medium grind','About three minutes with a paper filter']}),
 mk({id:'sovereign-lot-yirgacheffe', name:'Sovereign Lot Yirgacheffe', house:'Coffee House', cat:'coffee', kind:'Ethiopia · Yirgacheffe, single origin', ident:'Whole Bean Coffee', notes:['Jasmine','Peach','Honey'], price:25, img:'img/hero.jpg',
   blurb:'A bright, floral single origin from Yirgacheffe, Ethiopia. Brewed clean, it stays light and sweet.', brew:['20 g coffee to 320 g water','95 °C, medium-fine grind','Two and a half to three minutes pour over']}),
 mk({id:'high-altitude-reserve-huila', name:'High-Altitude Reserve Huila', house:'Coffee House', cat:'coffee', kind:'Colombia · Single origin', ident:'Whole Bean Coffee', notes:['Red apple','Caramel','Cocoa nib'], price:24, img:'img/club.jpg',
   blurb:'Grown high in Huila, Colombia. Red fruit, caramel and a clean, sweet cup.', brew:['18 g coffee to 300 g water','94 °C, medium grind','About three minutes with a paper filter']}),
 mk({id:'monsooned-malabar-heritage-lot', name:'Monsooned Malabar Heritage Lot', house:'Coffee House', cat:'coffee', kind:'India · Single origin, monsooned', ident:'Whole Bean Coffee', notes:['Heavy body','Spice','Dark chocolate'], cupping:'Heavy body, low acidity, spice and dark chocolate.', price:25, img:'img/coffee.jpg',
   blurb:'A heritage lot from India, monsooned in the coastal winds. Heavy, spiced and deeply sweet.', brew:['18 g coffee to 300 g water','93 °C, medium-coarse grind','Three to four minutes in a press']}),
 mk({id:'obsidian-instant-reserve', name:'Obsidian Instant Reserve', house:'Coffee House', cat:'coffee', kind:'Global Blends · Micro-ground instant', ident:'Instant Coffee', notes:['Cocoa','Caramel','Toasted grain'], price:21, img:'img/decaf.jpg', formats:['Instant'], soon:true, club:false,
   blurb:'Micro-ground instant coffee with the depth of a brewed cup. Stir it into hot water.', brew:['Stir into hot water to taste','Or into cold milk over ice','Net weight to be confirmed']}),
 mk({id:'velvet-masala-chai', name:'Velvet Masala Chai', house:'Tea House', cat:'tea', kind:'India · Loose-leaf black tea and whole spices', ident:'Loose Leaf Black Tea', notes:['Ginger','Cardamom','Cinnamon'], notesTitle:'Tasting notes', price:18, img:'img/aqua.jpg', formats:['Loose leaf'],
   blurb:'Black tea with whole spices, built to stand up to milk. Simmered or steeped, it tastes like a kitchen at home.', brew:['One heaped teaspoon per cup','Simmer in water and milk, or steep in boiling water','Four to five minutes']}),
 mk({id:'imperial-earl-grey', name:'Imperial Earl Grey', house:'Tea House', cat:'tea', kind:'Global Blends · Loose-leaf black tea and bergamot', ident:'Loose Leaf Black Tea', notes:['Bergamot','Citrus peel','Malt'], notesTitle:'Tasting notes', price:18, img:'img/tea.jpg', formats:['Loose leaf'],
   blurb:'Classic black tea scented with bergamot. Clean, fragrant and good at any hour.', brew:['One teaspoon per 8 oz','95 °C water','Three to four minutes']}),
 mk({id:'ceremonial-uji-matcha', name:'Ceremonial Uji Matcha', house:'Tea House', cat:'tea', kind:'Japan · Stone-ground green tea', ident:'Green Tea', notes:['Sweet grass','Cream','Umami'], notesTitle:'Tasting notes', price:26, img:'img/matcha.jpg', formats:['Powder'], size:{id:'1',label:'1 oz',net:'Net Wt 1 oz (28g)'},
   blurb:'Stone-ground green tea from Uji, Japan. Whisked with water, it needs nothing added.', brew:['Two grams (one scoop) to 70 ml water','80 °C, sifted first','Whisk in a zigzag until a fine foam forms']}),
 mk({id:'midnight-chamomile-reserve', name:'Midnight Chamomile Reserve', house:'Tea House', cat:'tea', kind:'Global Blends · Caffeine-free chamomile ginger', ident:'Herbal Tea', notes:['Chamomile','Ginger','Lemon myrtle'], notesTitle:'Tasting notes', price:17, img:'img/tea.jpg', formats:['Loose leaf'],
   blurb:'Chamomile and ginger with lemon myrtle. Caffeine-free, soft and a little warming.', brew:['One teaspoon per 8 oz','95 °C water','Five minutes']}),
 mk({id:'global-tasting-flight', name:'The Global Tasting Flight', house:'Gifts', cat:'gift', kind:'Global Blends · Three 4 oz packs', ident:'Ground Coffee + Tea', notes:['Coffee','Coffee','Tea'], notesTitle:'In the flight', price:34, img:'img/aqua.jpg', formats:['Trio'], club:false, size:{id:'3x4',label:'3 × 4 oz',net:'Net Wt 12 oz (340g)'},
   blurb:'Three 4 oz packs of coffee and tea, curated to taste the range and sent as one gift.', brew:['Each pack carries its own brew guide','Three 4 oz packs','Net 12 oz (340g) in all']})
];
const DATA = { order: LIST.map(p=>p.id), cadences:['Every 2 weeks','Every 4 weeks','Every 6 weeks'], clubRate:0.15, freeShip:45, flatShip:6.95, tiers:[{min:65,rate:.15},{min:95,rate:.20}], products:{} };
for (const p of LIST) { const {price,size,...rest} = p; const s = {...(size || (p.cat==='tea' ? {id:'3',label:'3 oz',net:'Net Wt 3 oz (85g)'} : coffeeSize))}; if (p.id==='obsidian-instant-reserve') s.net='Net Wt to be confirmed'; DATA.products[p.id] = {...rest, sizes:[{...s, price}]}; }
const P = DATA.products;
const usd = n => '$' + (Math.round(n*100)/100).toFixed(2).replace(/\.00$/,'');
const from = p => usd(p.sizes[0].price);

const FONTS = 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap';
const NAV = [['shop.html','Shop'],['gifts.html','Gifts'],['club.html','Reserve Club'],['craft.html','Craft'],['shipping.html','Shipping']];
const FRESH = 'Small batch roasted throughout the week for peak flavor and consistency.';

const header = cur => `<a class="skip" href="#main">Skip to content</a>
<header class="top in">
  <a class="mark" href="index.html" aria-label="HanuMade home">HANUMADE</a>
  <div class="top-right">
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([h,t]) => `<a href="${h}"${cur===h?' aria-current="page"':''}>${t}</a>`).join('\n      ')}
      <a class="bag" href="cart.html"${cur==='cart.html'?' aria-current="page"':''}>Bag <b data-count>0</b></a>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  </div>
</header>`;

const footer = `<footer class="foot">
  <div class="in foot-cols">
    <div><p class="lead">Coffee and tea for the 2027 Reserve Collection, shipped across the United States.</p></div>
    <div><h4>Coffee House</h4><ul>${LIST.filter(p=>p.house==='Coffee House').slice(0,5).map(p=>`<li><a href="product-${p.id}.html">${p.name}</a></li>`).join('')}<li><a href="shop.html#coffee">All seven</a></li></ul></div>
    <div><h4>Tea House</h4><ul>${LIST.filter(p=>p.house==='Tea House').map(p=>`<li><a href="product-${p.id}.html">${p.name}</a></li>`).join('')}<li><a href="product-global-tasting-flight.html">The Global Tasting Flight</a></li></ul></div>
    <div><h4>HanuMade</h4><ul><li><a href="club.html">Reserve Club</a></li><li><a href="craft.html">Craft and brewing</a></li><li><a href="shipping.html">Shipping</a></li><li><a href="cart.html">Your bag</a></li><li>hello@hanumadecoffee.com</li></ul></div>
  </div>
  <div class="in"><p class="giant" aria-hidden="true">HanuMade</p></div>
  <div class="legal in"><span>© 2027 HanuMade Coffee &amp; Tea. Shipping within the United States only.</span><span>Packaging shown is concept artwork. Prices and descriptions are samples.</span></div>
</footer>`;

const head = (title, desc) => `<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="claude:search" content="${desc}">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>`;

const page = (file, title, desc, body, {fragment=false}={}) => {
  const rest = `${header(file)}\n<main id="main">\n${body}\n</main>\n${footer}\n<script src="js/data.js"></script>\n<script src="js/site.js"></script>`;
  if (fragment) return `${head(title, desc)}\n${rest}\n`;
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n${head(title, desc)}\n</head>\n<body>\n${rest}\n</body>\n</html>\n`;
};

const item = (p, i=0) => `<div class="item rv" style="--d:${i}">
  <h3 class="h3"><a href="product-${p.id}.html">${p.name}</a></h3>
  <div class="buy"><span class="price">${from(p)}</span>${p.soon?'<button class="add" type="button" disabled>Soon</button>':`<button class="add" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button>`}</div>
  <p class="notes">${p.kind.split(' · ')[0]} · ${p.notes.join(', ')}</p>
</div>`;
const items = (ids) => ids.map((id,i)=>item(P[id],i+1)).join('');
const house = h => LIST.filter(p=>p.house===h).map(p=>p.id);

const builder = (pid) => `<div class="make in" data-builder="${pid}">
  <div class="label" data-label role="img" aria-label="Preview of the bag label"></div>
  <div class="ctl">
    <div class="grp"><p>Choose a product</p><div class="opts" data-products></div></div>
    <div class="grp"><p>Format</p><div class="opts" data-formats></div></div>
    <div class="grp"><p>Size</p><div class="opts" data-sizes></div></div>
    <div class="est" data-est></div>
    <div class="buyrow"><span class="price" data-price></span>
      <div class="qty" data-qty><button type="button" data-dec aria-label="Fewer">−</button><output aria-live="polite">1</output><button type="button" data-inc aria-label="More">+</button></div>
      <button class="btn" type="button" data-addbtn>Add to bag</button></div>
  </div>
</div>`;

/* ---------- home ---------- */
const home = () => `
<section class="hero">
  <div class="hero-copy">
    <h1 class="d1 rv">Roasted for richness.</h1>
    <p class="lead rv" style="--d:1">The 2027 Reserve Collection. Seven coffees, four teas and a tasting flight, shipped across the United States.</p>
    <div class="hero-actions rv" style="--d:2"><a class="btn" href="shop.html">Shop the collection</a><a class="btn alt" href="#label">Read the label</a></div>
  </div>
  <div class="hero-pic"><img src="img/hero.jpg" alt="HanuMade coffee bags and tea tins in lapis blue beside a gift box" width="1800" height="1350"></div>
</section>

<section class="sec f-cream" aria-labelledby="fresh">
  <div class="in state">
    <div>
      <h2 class="h2 rv" id="fresh">Small batches, all week long.</h2>
      <p class="lead rv" style="--d:1;margin-top:32px">${FRESH}</p>
    </div>
    <ul>
      <li class="rv"><strong>3 to 5 days</strong><span>Business days from your order to shipping.</span></li>
      <li class="rv" style="--d:1"><strong>${usd(DATA.freeShip)}</strong><span>Free shipping across the United States.</span></li>
      <li class="rv" style="--d:2"><strong>15%</strong><span>Off every Reserve Club delivery, with free shipping.</span></li>
    </ul>
  </div>
</section>

<section class="band f-obs2" aria-labelledby="coffee">
  <div class="band-pic"><img src="img/coffee.jpg" alt="Dark HanuMade coffee bags beside a brown gift box and an espresso" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="coffee">The Coffee House.</h2>
    <p class="txt rv" style="--d:1">Blends for every morning, single origins for the slow ones, and a decaf for the evening.</p>
    <div class="items">${items(['velvet-reserve','noir-espresso','midnight-decaf','sovereign-lot-yirgacheffe'])}</div>
    <a class="link rv" style="--d:5" href="shop.html#coffee">All seven coffees <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="band rev f-lapis" aria-labelledby="tea">
  <div class="band-pic"><img src="img/tea.jpg" alt="HanuMade tea tin and pouches in steel blue" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="tea">The Tea House.</h2>
    <p class="txt rv" style="--d:1">Spiced, scented and herbal, in three ounce packs.</p>
    <div class="items">${items(['velvet-masala-chai','imperial-earl-grey','midnight-chamomile-reserve'])}</div>
    <a class="link rv" style="--d:5" href="shop.html#tea">All the teas <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="band f-cream f-aqua" aria-labelledby="matcha">
  <div class="band-pic"><img src="img/matcha.jpg" alt="HanuMade ceremonial matcha tin with a bowl of matcha" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="matcha">Ceremonial Uji Matcha.</h2>
    <p class="txt rv" style="--d:1">Stone-ground green tea from Uji, Japan. Whisk it with water and nothing else.</p>
    <div class="items">${items(['ceremonial-uji-matcha'])}</div>
  </div>
</section>

<section class="sec f-obs" id="label" aria-labelledby="lbl">
  <div class="in" style="margin-bottom:clamp(40px,6vw,88px)">
    <h2 class="h2 rv" id="lbl">Read the label before you buy.</h2>
    <p class="lead rv" style="--d:1;margin-top:28px">Choose any of the twelve and see the front of the bag, with its name, statement of identity and net weight.</p>
  </div>
  ${builder('velvet-reserve')}
  <noscript><p class="in sm">Turn on JavaScript to preview the label. Every product is also on its own page.</p></noscript>
</section>

<section class="band rev f-obs3" aria-labelledby="flight">
  <div class="band-pic"><img src="img/aqua.jpg" alt="Open cream gift box with tea packs beside an iced coffee" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="flight">Taste the range, or give it.</h2>
    <p class="txt rv" style="--d:1">Three 4 oz packs of coffee and tea, curated into one gift.</p>
    <div class="items">${items(['global-tasting-flight'])}</div>
  </div>
</section>

<section class="club f-clay" aria-labelledby="club">
  <div class="club-copy">
    <h2 class="h2 rv" id="club">The Reserve Club.</h2>
    <p class="lead rv" style="--d:1">Your coffee, on your schedule, for less.</p>
    <ul class="rv" style="--d:2"><li>15% off every delivery</li><li>Free shipping on every delivery</li><li>Choose every two, four or six weeks</li></ul>
    <div class="rv" style="--d:3"><a class="btn" href="club.html">Build your delivery</a></div>
  </div>
  <div class="club-pic"><img src="img/club.jpg" alt="Navy gift box opened to show HanuMade coffee bags and a note" loading="lazy" width="1800" height="1350"></div>
</section>

<section class="sec f-cream" aria-labelledby="path">
  <div class="in steps-wrap">
    <h2 class="h2 rv" id="path">From order to your door.</h2>
    <ol class="steps">
      <li class="rv"><h3>Order</h3><p>Choose your coffee, tea or flight and check out.</p></li>
      <li class="rv" style="--d:1"><h3>Roast and pack</h3><p>${FRESH}</p></li>
      <li class="rv" style="--d:2"><h3>Ship</h3><p>Orders ship within three to five business days.</p></li>
      <li class="rv" style="--d:3"><h3>Enjoy</h3><p>It arrives one to five days later, anywhere in the United States.</p></li>
    </ol>
  </div>
</section>

<section class="sec f-obs" aria-labelledby="faq">
  <div class="in faq">
    <div><h2 class="h2 rv" id="faq">Questions, answered.</h2></div>
    <div>
      <details class="rv"><summary>When will my order arrive?</summary><p>Orders ship within three to five business days and usually arrive one to five days after that.</p></details>
      <details class="rv" style="--d:1"><summary>Do you ship outside the United States?</summary><p>Not yet. We ship within the United States only.</p></details>
      <details class="rv" style="--d:2"><summary>Is the coffee whole bean or ground?</summary><p>Every coffee launches as whole bean. Grind it just before you brew.</p></details>
      <details class="rv" style="--d:3"><summary>What does the Reserve Club include?</summary><p>A repeat delivery of the coffee or tea you pick, at 15% off with free shipping. You choose how often it arrives.</p></details>
      <details class="rv" style="--d:4"><summary>How should I store coffee?</summary><p>Keep it sealed, away from light and heat, and grind just before you brew.</p></details>
    </div>
  </div>
</section>`;

/* ---------- shop ---------- */
const shop = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">The collection.</h1>
  <p class="lead rv" style="--d:1">Seven coffees, four teas and a tasting flight. The 2027 Reserve Collection.</p>
</div></section>
<section class="band f-obs2" id="coffee" aria-labelledby="sc">
  <div class="band-pic"><img src="img/coffee.jpg" alt="Dark HanuMade coffee bags beside a brown gift box" width="1800" height="1350"></div>
  <div class="band-copy"><h2 class="h2 rv" id="sc">The Coffee House.</h2><p class="txt rv" style="--d:1">${FRESH}</p><div class="items">${items(house('Coffee House'))}</div></div>
</section>
<section class="band rev f-lapis" id="tea" aria-labelledby="st">
  <div class="band-pic"><img src="img/tea.jpg" alt="HanuMade tea tin and pouches in steel blue" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy"><h2 class="h2 rv" id="st">The Tea House.</h2><p class="txt rv" style="--d:1">Loose-leaf teas and a ceremonial matcha, packed for shipping.</p><div class="items">${items(house('Tea House'))}</div></div>
</section>
<section class="band f-cream f-aqua" id="gifts" aria-labelledby="sg">
  <div class="band-pic"><img src="img/aqua.jpg" alt="Open cream gift box with tea packs" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy"><h2 class="h2 rv" id="sg">For giving.</h2><p class="txt rv" style="--d:1">Three 4 oz packs of coffee and tea in one gift.</p><div class="items">${items(['global-tasting-flight'])}</div></div>
</section>`;

/* ---------- product ---------- */
const product = id => { const p = P[id]; const same = LIST.filter(x=>x.house===p.house && x.id!==id); const others = (same.length>1?same:LIST.filter(x=>x.id!==id)).slice(0,2);
  const coffee = p.cat==='coffee';
  return `
<div data-builder="${id}">
<section class="pdp f-obs">
  <div class="pdp-pic"><img src="${p.img}" alt="${p.name} packaging, concept artwork" width="1800" height="1350"></div>
  <div class="pdp-copy ctl">
    <div class="tags">${p.notes.map(n=>`<span>${n}</span>`).join('')}</div>
    <h1 class="d1" style="font-size:clamp(2.6rem,4.6vw,5.2rem)">${p.name}</h1>
    <p class="lead">${p.blurb}</p>
    <div class="grp"><p>Format</p><div class="opts" data-formats></div></div>
    <div class="grp"><p>Size</p><div class="opts" data-sizes></div></div>
    <div class="est" data-est></div>
    <div class="buyrow"><span class="price" data-price></span>
      <div class="qty" data-qty><button type="button" data-dec aria-label="Fewer">−</button><output aria-live="polite">1</output><button type="button" data-inc aria-label="More">+</button></div>
      <button class="btn" type="button" data-addbtn>Add to bag</button></div>
  </div>
</section>
<section class="sec f-obs2" aria-labelledby="onbag">
  <div class="in make">
    <div class="label" data-label role="img" aria-label="Preview of the bag label"></div>
    <div><h2 class="h2 rv" id="onbag">The front of your bag.</h2><p class="lead rv" style="--d:1;margin-top:28px">${p.kind}.</p></div>
  </div>
</section>
</div>
<section class="sec f-cream" aria-labelledby="detail">
  <div class="in"><h2 class="h2 rv" id="detail" style="margin-bottom:clamp(40px,5vw,72px)">In the cup.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">${p.notesTitle}</h3><p>${p.cupping || p.notes.join(', ') + '.'}</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">How to brew</h3><ul>${p.brew.map(b=>`<li>${b}</li>`).join('')}</ul></div>
    <div class="rv" style="--d:2"><h3 class="h3">Shipping</h3><p>${coffee?FRESH+' ':''}Ships within three to five business days, within the United States. Free over ${usd(DATA.freeShip)}.</p></div>
  </div></div>
</section>
<section class="sec f-obs" aria-labelledby="pairs">
  <div class="in"><h2 class="h2 rv" id="pairs" style="margin-bottom:clamp(40px,5vw,72px)">Also in the ${p.house==='Gifts'?'collection':p.house}.</h2>
  <div class="pair">${others.map(o=>`<a class="rv" href="product-${o.id}.html"><img src="${o.img}" alt="" loading="lazy"><div><h3 class="h3">${o.name}</h3><span class="sm">${o.kind}</span><span class="link">View <span aria-hidden="true">→</span></span></div></a>`).join('')}</div></div>
</section>`; };

/* ---------- gifts ---------- */
const gifts = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">Gifts, curated.</h1>
  <p class="lead rv" style="--d:1">One box that tastes the whole range.</p>
</div></section>
<section class="band f-obs2" aria-labelledby="g1">
  <div class="band-pic"><img src="img/aqua.jpg" alt="Open cream gift box with tea packs beside an iced coffee" width="1800" height="1350"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="g1">The Global Tasting Flight.</h2>
    <p class="txt rv" style="--d:1">Three 4 oz packs of coffee and tea, curated to taste the range and sent as one gift. Add the recipient's address at checkout.</p>
    <div class="items">${items(['global-tasting-flight'])}</div>
    <a class="link rv" style="--d:3" href="product-global-tasting-flight.html">See the flight <span aria-hidden="true">→</span></a>
  </div>
</section>
<section class="sec f-cream" aria-labelledby="g2">
  <div class="in"><h2 class="h2 rv" id="g2" style="margin-bottom:clamp(40px,5vw,72px)">Or send a favorite.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">A coffee</h3><p>Velvet Reserve, Noir Espresso or Midnight Decaf, shipped straight to them.</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">A tea</h3><p>Velvet Masala Chai, Imperial Earl Grey or Midnight Chamomile Reserve.</p></div>
    <div class="rv" style="--d:2"><h3 class="h3">A matcha</h3><p>Ceremonial Uji Matcha, stone-ground in Japan.</p></div>
  </div><div style="margin-top:56px"><a class="btn" href="shop.html">Shop the collection</a></div></div>
</section>`;

/* ---------- club ---------- */
const club = () => `
<section class="f-clay"><div class="in head">
  <h1 class="d1 rv">The Reserve Club.</h1>
  <p class="lead rv" style="--d:1">Pick it once. Get it on repeat, for ${Math.round(DATA.clubRate*100)}% less.</p>
</div></section>
<section class="sec f-obs" aria-labelledby="build">
  <div class="in make" data-club>
    <div class="ctl">
      <h2 class="h2" id="build" style="margin-bottom:8px">Build your delivery.</h2>
      <div class="grp"><p>Product</p><div class="opts" data-cp></div></div>
      <div class="grp"><p>Format</p><div class="opts" data-cf></div></div>
      <div class="grp"><p>Size</p><div class="opts" data-cs></div></div>
      <div class="grp"><p>How often</p><div class="opts" data-cc></div></div>
      <div class="est" data-cout></div>
      <div><button class="btn" type="button" data-cadd>Add to bag</button></div>
    </div>
    <div class="band-pic" style="min-height:0;aspect-ratio:4/5"><img src="img/club.jpg" alt="Navy gift box opened to show HanuMade coffee bags" loading="lazy" width="1800" height="1350"></div>
  </div>
</section>
<section class="sec f-cream" aria-labelledby="inc">
  <div class="in"><h2 class="h2 rv" id="inc" style="margin-bottom:clamp(40px,5vw,72px)">What members get.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">15% off</h3><p>Every delivery is priced below the shop, always.</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">Free shipping</h3><p>No minimum, anywhere in the United States.</p></div>
    <div class="rv" style="--d:2"><h3 class="h3">Your schedule</h3><p>Every two, four or six weeks. Skip, swap or cancel before it ships.</p></div>
  </div></div>
</section>`;

/* ---------- craft ---------- */
const craft = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">How it is made.</h1>
  <p class="lead rv" style="--d:1">Small batches, packed with care, brewed your way.</p>
</div></section>
<section class="band f-obs2" aria-labelledby="c1">
  <div class="band-pic"><img src="img/noir.jpg" alt="Dark HanuMade coffee bags and espresso" width="1800" height="1350"></div>
  <div class="band-copy"><h2 class="h2 rv" id="c1">Coffee, in small batches.</h2><p class="txt rv" style="--d:1">${FRESH} Every coffee launches as whole bean, so you grind it when you brew.</p></div>
</section>
<section class="band rev f-lapis" aria-labelledby="c2">
  <div class="band-pic"><img src="img/tea.jpg" alt="HanuMade tea tin and pouches" loading="lazy" width="1800" height="1350"></div>
  <div class="band-copy"><h2 class="h2 rv" id="c2">Tea, packed for you.</h2><p class="txt rv" style="--d:1">Velvet Masala Chai, Imperial Earl Grey and Midnight Chamomile Reserve come in three ounce packs. The Ceremonial Uji Matcha comes in a one ounce pouch.</p></div>
</section>
<section class="sec f-cream" aria-labelledby="c3">
  <div class="in"><h2 class="h2 rv" id="c3" style="margin-bottom:clamp(40px,5vw,72px)">Brew it well.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">Pour over</h3><ul><li>18 g coffee to 300 g water</li><li>94 °C, medium grind</li><li>About three minutes</li></ul></div>
    <div class="rv" style="--d:1"><h3 class="h3">Black tea</h3><ul><li>One teaspoon per 8 oz</li><li>95 °C water</li><li>Three to four minutes</li></ul></div>
    <div class="rv" style="--d:2"><h3 class="h3">Matcha</h3><ul><li>Two grams to 70 ml water</li><li>80 °C, sifted first</li><li>Whisk in a zigzag</li></ul></div>
  </div></div>
</section>`;

/* ---------- shipping ---------- */
const shipping = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">Shipping, plainly.</h1>
  <p class="lead rv" style="--d:1">United States only, for now.</p>
</div></section>
<section class="sec f-cream" aria-labelledby="s1">
  <div class="in"><h2 class="h2 rv" id="s1" style="margin-bottom:clamp(40px,5vw,72px)">What to expect.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">Roast and pack</h3><p>${FRESH} Orders ship within three to five business days.</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">On the way</h3><p>Orders travel by USPS or UPS and usually arrive one to five days after they ship.</p></div>
    <div class="rv" style="--d:2"><h3 class="h3">What it costs</h3><p>Shipping is free over ${usd(DATA.freeShip)}. Below that, it is ${usd(DATA.flatShip)}. Reserve Club deliveries always ship free.</p></div>
  </div></div>
</section>
<section class="sec f-obs2" aria-labelledby="s2">
  <div class="in"><h2 class="h2 rv" id="s2">Outside the United States.</h2><p class="lead rv" style="--d:1;margin-top:28px">We do not ship abroad yet.</p></div>
</section>`;

/* ---------- cart ---------- */
const cart = () => `
<section class="f-obs"><div class="in head" style="padding-bottom:0">
  <h1 class="d1 rv">Your bag.</h1>
  <p class="lead rv" style="--d:1">Free shipping over ${usd(DATA.freeShip)}. 15% off at $65, 20% off at $95.</p>
</div></section>
<div class="in cart f-obs" data-cartpage>
  <div class="lines" data-lines aria-live="polite"></div>
  <aside class="sum" data-sum hidden aria-label="Order summary"></aside>
</div>`;

/* ---------- write ---------- */
const pages = {
  'index.html': ['HanuMade Coffee','Premium coffee, tea and matcha from the 2027 Reserve Collection, shipped across the United States.', home()],
  'shop.html': ['The Collection','Shop the HanuMade Coffee House, Tea House and tasting flight.', shop()],
  'gifts.html': ['Gifts','The Global Tasting Flight from HanuMade, three 4 oz packs of coffee and tea.', gifts()],
  'club.html': ['Reserve Club','Subscribe to HanuMade coffee and tea for 15% off and free shipping.', club()],
  'craft.html': ['Craft and Brewing','How HanuMade coffee and tea is made and brewed.', craft()],
  'shipping.html': ['Shipping','HanuMade ships within the United States. Ship and delivery times.', shipping()],
  'cart.html': ['Your Bag','Review your HanuMade order.', cart()]
};
for (const p of LIST) pages[`product-${p.id}.html`] = [p.name, `${p.name}: ${p.kind}. ${p.notes.join(', ')}.`, product(p.id)];

for (const d of [dist, pub]) { fs.mkdirSync(path.join(d,'css'),{recursive:true}); fs.mkdirSync(path.join(d,'js'),{recursive:true}); }
for (const [file,[t,desc,body]] of Object.entries(pages)) {
  fs.writeFileSync(path.join(dist,file), page(file,t,desc,body));
  fs.writeFileSync(path.join(pub,file), page(file,t,desc,body,{fragment:file==='index.html'}));
}
for (const d of [dist, pub]) {
  fs.copyFileSync(path.join(here,'site.css'), path.join(d,'css/site.css'));
  fs.copyFileSync(path.join(here,'site.js'), path.join(d,'js/site.js'));
  fs.writeFileSync(path.join(d,'js/data.js'), 'window.HM_DATA=' + JSON.stringify(DATA) + ';');
}
fs.rmSync(path.join(pub,'img'),{recursive:true,force:true}); fs.cpSync(path.join(dist,'img'), path.join(pub,'img'), {recursive:true});
for (const f of fs.readdirSync(dist)) if (f.startsWith('product-') && !pages[f]) { fs.rmSync(path.join(dist,f)); fs.rmSync(path.join(pub,f),{force:true}); }
console.log('built', Object.keys(pages).length, 'pages');
