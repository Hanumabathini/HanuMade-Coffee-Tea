import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dist = path.join(root, 'dist');
const pub = path.join(root, 'pub');

/* ---------- data (sample content: names, notes, prices to be confirmed) ---------- */
const DATA = {
  order: ['velvet-reserve','sovereign-lot','masala-chai','earl-grey','ceremonial-matcha'],
  cadences: ['Every 2 weeks','Every 4 weeks','Every 6 weeks'],
  clubRate: 0.15, freeShip: 45, flatShip: 6.95,
  tiers: [{min:65,rate:.15},{min:95,rate:.20}],
  products: {
    'velvet-reserve': {id:'velvet-reserve', name:'Velvet Reserve', cat:'coffee', kind:'Medium roast blend', notes:['Dark chocolate','Toasted almond','Brown sugar'], formats:['Whole bean','Drip grind'], sizes:[{id:'12',label:'12 oz',net:'12 oz (340 g)',price:22},{id:'32',label:'2 lb',net:'2 lb (907 g)',price:62}], img:'img/coffee.jpg',
      blurb:'The everyday cup, made richer. Round, low in acidity and sweet enough to drink without milk.', brew:['18 g coffee to 300 g water','94 °C, medium grind','About three minutes with a paper filter']},
    'sovereign-lot': {id:'sovereign-lot', name:'Sovereign Lot', cat:'coffee', kind:'Light roast single origin', notes:['Jasmine','Peach','Honey'], formats:['Whole bean','Drip grind'], sizes:[{id:'12',label:'12 oz',net:'12 oz (340 g)',price:26},{id:'32',label:'2 lb',net:'2 lb (907 g)',price:72}], img:'img/hero.jpg',
      blurb:'A bright, floral single origin for the slow morning. Brewed clean, it stays light and sweet.', brew:['20 g coffee to 320 g water','95 °C, medium-fine grind','Two and a half to three minutes pour over']},
    'masala-chai': {id:'masala-chai', name:'Masala Chai', cat:'tea', kind:'Spiced black tea', notes:['Cardamom','Ginger','Clove'], formats:['Loose leaf'], sizes:[{id:'3',label:'3 oz',net:'3 oz (85 g)',price:16}], img:'img/tea.jpg',
      blurb:'Black tea with warm spice, built to stand up to milk. Simmered or steeped, it tastes like a kitchen at home.', brew:['One heaped teaspoon per cup','Simmer in water and milk, or steep in boiling water','Four to five minutes']},
    'earl-grey': {id:'earl-grey', name:'Earl Grey', cat:'tea', kind:'Bergamot black tea', notes:['Bergamot','Citrus peel','Malt'], formats:['Loose leaf'], sizes:[{id:'3',label:'3 oz',net:'3 oz (85 g)',price:15}], img:'img/tea.jpg',
      blurb:'Classic black tea scented with bergamot. Clean, fragrant, and good at any hour.', brew:['One teaspoon per 8 oz','95 °C water','Three to four minutes']},
    'ceremonial-matcha': {id:'ceremonial-matcha', name:'Ceremonial Matcha', cat:'tea', kind:'Ceremonial grade matcha', notes:['Sweet grass','Cream','Umami'], formats:['Powder'], sizes:[{id:'1',label:'1 oz',net:'1 oz (28 g)',price:24}], img:'img/matcha.jpg',
      blurb:'Stone-ground green tea powder, vivid and smooth. Whisked with water, it needs nothing added.', brew:['Two grams (one scoop) to 70 ml water','80 °C, sifted first','Whisk in a zigzag until a fine foam forms']}
  }
};
const P = DATA.products;
const usd = n => '$' + (Math.round(n*100)/100).toFixed(2).replace(/\.00$/,'');
const from = p => usd(p.sizes[0].price);

const FONTS = 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap';
const NAV = [['shop.html','Shop'],['gifts.html','Gifts'],['club.html','Reserve Club'],['craft.html','Craft'],['shipping.html','Shipping']];

/* ---------- shared pieces ---------- */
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
    <div><p class="lead">Coffee and tea, packed to order and shipped across the United States.</p></div>
    <div><h4>Shop</h4><ul><li><a href="shop.html">All products</a></li><li><a href="product-velvet-reserve.html">Velvet Reserve</a></li><li><a href="product-sovereign-lot.html">Sovereign Lot</a></li><li><a href="product-ceremonial-matcha.html">Ceremonial Matcha</a></li></ul></div>
    <div><h4>Discover</h4><ul><li><a href="club.html">Reserve Club</a></li><li><a href="gifts.html">Gifts</a></li><li><a href="craft.html">Craft and brewing</a></li></ul></div>
    <div><h4>Help</h4><ul><li><a href="shipping.html">Shipping</a></li><li><a href="cart.html">Your bag</a></li><li>hello@hanumadecoffee.com</li></ul></div>
  </div>
  <div class="in"><p class="giant" aria-hidden="true">HanuMade</p></div>
  <div class="legal in"><span>© 2026 HanuMade Coffee and Tea. Shipping within the United States only.</span><span>Packaging shown is concept artwork. Prices and copy are samples.</span></div>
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

const rv = (n=0) => `class="rv" style="--d:${n}"`;
const item = (p, i=0) => `<div class="item rv" style="--d:${i}">
  <h3 class="h3"><a href="product-${p.id}.html">${p.name}</a></h3>
  <div class="buy"><span class="price">${p.cat==='coffee'?'from ':''}${from(p)}</span><button class="add" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button></div>
  <p class="notes">${p.notes.join(' · ')}</p>
</div>`;

const builder = (pid, {withProducts=true}={}) => `<div class="make in" data-builder="${pid}">
  <div class="label" data-label role="img" aria-label="Preview of the bag label"></div>
  <div class="ctl">
    ${withProducts?`<div class="grp"><p>Choose a product</p><div class="opts" data-products></div></div>`:''}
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
    <p class="lead rv" style="--d:1">Coffee and tea, packed to order and shipped across the United States.</p>
    <div class="hero-actions rv" style="--d:2"><a class="btn" href="shop.html">Shop the collection</a><a class="btn alt" href="#label">Read the label</a></div>
  </div>
  <div class="hero-pic"><img src="img/hero.jpg" alt="Two dark bags of HanuMade coffee on black marble" width="1800" height="1200"></div>
</section>

<section class="sec f-cream" aria-labelledby="fresh">
  <div class="in state">
    <div>
      <h2 class="h2 rv" id="fresh">Fresh is a date, not a claim.</h2>
      <p class="lead rv" style="--d:1;margin-top:32px">Every coffee is roasted after you order it, so what reaches your door is days old, not months.</p>
    </div>
    <ul>
      <li class="rv"><strong>3 business days</strong><span>Minimum from your order to the roaster.</span></li>
      <li class="rv" style="--d:1"><strong>${usd(DATA.freeShip)}</strong><span>Free shipping across the United States.</span></li>
      <li class="rv" style="--d:2"><strong>15%</strong><span>Off every Reserve Club delivery, with free shipping.</span></li>
    </ul>
  </div>
</section>

<section class="band f-obs2" aria-labelledby="coffee">
  <div class="band-pic"><img src="img/coffee.jpg" alt="Coffee bags on warm wood with scattered beans" loading="lazy" width="1800" height="1200"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="coffee">Two coffees, done properly.</h2>
    <p class="txt rv" style="--d:1">One for every morning, one for the slow ones. Whole bean or ground for your brewer.</p>
    <div class="items">${item(P['velvet-reserve'],1)}${item(P['sovereign-lot'],2)}</div>
  </div>
</section>

<section class="band rev f-lapis" aria-labelledby="tea">
  <div class="band-pic"><img src="img/tea.jpg" alt="Earl Grey tin and Masala Chai pouch on a teal ground" loading="lazy" width="1800" height="1200"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="tea">Tea, loose and unhurried.</h2>
    <p class="txt rv" style="--d:1">Spiced, scented and classic, packed in three ounce pouches and tins.</p>
    <div class="items">${item(P['masala-chai'],1)}${item(P['earl-grey'],2)}</div>
  </div>
</section>

<section class="band f-cream" aria-labelledby="matcha">
  <div class="band-pic"><img src="img/matcha.jpg" alt="Tin of ceremonial matcha on travertine" loading="lazy" width="1800" height="1200"></div>
  <div class="band-copy">
    <h2 class="h2 rv" id="matcha">One matcha. Ceremonial.</h2>
    <p class="txt rv" style="--d:1">Stone-ground and vivid. Whisk it with water and nothing else.</p>
    <div class="items">${item(P['ceremonial-matcha'],1)}</div>
  </div>
</section>

<section class="sec f-obs" id="label" aria-labelledby="lbl">
  <div class="in" style="margin-bottom:clamp(40px,6vw,88px)">
    <h2 class="h2 rv" id="lbl">Read the label before you buy.</h2>
    <p class="lead rv" style="--d:1;margin-top:28px">Choose a product and see the bag you will hold, with its roast day and ship window.</p>
  </div>
  ${builder('velvet-reserve')}
  <noscript><p class="in sm">Turn on JavaScript to preview the label. Every product is also on its own page.</p></noscript>
</section>

<section class="club f-clay" aria-labelledby="club">
  <div class="club-copy">
    <h2 class="h2 rv" id="club">The Reserve Club.</h2>
    <p class="lead rv" style="--d:1">Your coffee, on your schedule, for less.</p>
    <ul class="rv" style="--d:2"><li>15% off every delivery</li><li>Free shipping on every delivery</li><li>Choose every two, four or six weeks</li></ul>
    <div class="rv" style="--d:3"><a class="btn" href="club.html">Build your delivery</a></div>
  </div>
  <div class="club-pic"><img src="img/club-box.jpg" alt="Open navy gift box lined in purple with bags and tins" loading="lazy" width="1800" height="1200"></div>
</section>

<section class="sec f-cream" aria-labelledby="path">
  <div class="in steps-wrap">
    <h2 class="h2 rv" id="path">From order to your door.</h2>
    <ol class="steps">
      <li class="rv"><h3>Order</h3><p>Choose your coffee, tea or matcha and check out.</p></li>
      <li class="rv" style="--d:1"><h3>Roast</h3><p>Coffee is roasted to order, which takes at least three business days.</p></li>
      <li class="rv" style="--d:2"><h3>Ship</h3><p>Your order leaves three to five business days after you place it.</p></li>
      <li class="rv" style="--d:3"><h3>Enjoy</h3><p>It arrives one to five days later, anywhere in the United States.</p></li>
    </ol>
  </div>
</section>

<section class="sec f-obs" aria-labelledby="faq">
  <div class="in faq">
    <div><h2 class="h2 rv" id="faq">Questions, answered.</h2></div>
    <div>
      <details class="rv"><summary>When will my order arrive?</summary><p>Coffee is roasted to order, which takes at least three business days. Your order ships three to five business days after you place it and usually arrives one to five days later.</p></details>
      <details class="rv" style="--d:1"><summary>Do you ship outside the United States?</summary><p>Not yet. We ship within the United States only.</p></details>
      <details class="rv" style="--d:2"><summary>What does the Reserve Club include?</summary><p>A repeat delivery of the coffee or tea you pick, at 15% off with free shipping. You choose how often it arrives.</p></details>
      <details class="rv" style="--d:3"><summary>How should I store coffee?</summary><p>Keep it sealed, away from light and heat. Whole bean keeps its flavor longer than ground, so grind just before you brew.</p></details>
    </div>
  </div>
</section>`;

/* ---------- shop ---------- */
const shop = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">The collection.</h1>
  <p class="lead rv" style="--d:1">Two coffees, two teas and one matcha. Small on purpose.</p>
</div></section>
<div class="rows">
${DATA.order.map((id,i) => { const p = P[id]; const f = i%2 ? 'f-obs2' : 'f-obs3';
  return `<section class="row ${f}" aria-labelledby="r-${id}">
  <div class="row-pic"><img src="${p.img}" alt="${p.name} packaging" loading="${i?'lazy':'eager'}" width="1800" height="1200"></div>
  <div class="row-copy">
    <div class="tags rv">${p.notes.map(n=>`<span>${n}</span>`).join('')}</div>
    <h2 class="h2 rv" id="r-${id}" style="--d:1">${p.name}</h2>
    <p class="txt rv" style="--d:2">${p.blurb}</p>
    <div class="row-actions rv" style="--d:3"><span class="price">${p.cat==='coffee'?'from ':''}${from(p)}</span><a class="btn" href="product-${id}.html">View</a><button class="add" type="button" data-add="${id}">Add</button></div>
  </div>
</section>`; }).join('\n')}
</div>`;

/* ---------- product ---------- */
const product = id => { const p = P[id]; const others = DATA.order.filter(x=>x!==id).slice(0,2);
  const tea = p.cat==='tea';
  return `
<div data-builder="${id}">
<section class="pdp f-obs">
  <div class="pdp-pic"><img src="${p.img}" alt="${p.name} packaging" width="1800" height="1200"></div>
  <div class="pdp-copy ctl">
    <div class="tags">${p.notes.map(n=>`<span>${n}</span>`).join('')}</div>
    <h1 class="d1" style="font-size:clamp(2.8rem,5.4vw,6rem)">${p.name}</h1>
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
    <div><h2 class="h2 rv" id="onbag">The label on your bag.</h2><p class="lead rv" style="--d:1;margin-top:28px">${tea?'Packed to order, with its net weight on the front.':'Roasted to order, with its roast day on the front.'}</p></div>
  </div>
</section>
</div>
<section class="sec f-cream" aria-labelledby="detail">
  <div class="in"><h2 class="h2 rv" id="detail" style="margin-bottom:clamp(40px,5vw,72px)">${tea?'In the cup.':'In the cup.'}</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">Tasting notes</h3><p>${p.notes.join(', ')}.</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">How to brew</h3><ul>${p.brew.map(b=>`<li>${b}</li>`).join('')}</ul></div>
    <div class="rv" style="--d:2"><h3 class="h3">Shipping</h3><p>${tea?'Packed to order.':'Roasted to order.'} Ships three to five business days after you order, within the United States. Free over ${usd(DATA.freeShip)}.</p></div>
  </div></div>
</section>
<section class="sec f-obs" aria-labelledby="pairs">
  <div class="in"><h2 class="h2 rv" id="pairs" style="margin-bottom:clamp(40px,5vw,72px)">Pairs well with.</h2>
  <div class="pair">${others.map(o=>`<a class="rv" href="product-${o}.html"><img src="${P[o].img}" alt="" loading="lazy"><div><h3 class="h3">${P[o].name}</h3><span class="sm">${P[o].notes.join(' · ')}</span><span class="link">View <span aria-hidden="true">→</span></span></div></a>`).join('')}</div></div>
</section>`; };

/* ---------- gifts ---------- */
const gifts = () => `
<section class="f-obs"><div class="in head">
  <h1 class="d1 rv">Gifts, in a box.</h1>
  <p class="lead rv" style="--d:1">Gift boxes are in development. They go on sale once we have confirmed how they are packed and shipped.</p>
</div></section>
<section class="row f-obs2" aria-labelledby="g1">
  <div class="row-pic"><img src="img/gifts.jpg" alt="Gift box with coffee and tea in window light" width="1800" height="1200"></div>
  <div class="row-copy">
    <h2 class="h2 rv" id="g1">Three boxes we are building.</h2>
    <p class="txt rv" style="--d:1">These are concepts, not products you can buy yet. Until then, any coffee or tea in the shop can be sent to a friend by adding their address at checkout.</p>
    <div class="row-actions rv" style="--d:2"><a class="btn" href="shop.html">Shop the collection</a></div>
  </div>
</section>
<section class="sec f-cream" aria-labelledby="g2">
  <div class="in"><h2 class="h2 rv" id="g2" style="margin-bottom:clamp(40px,5vw,72px)">What is coming.</h2>
  <div class="cols3">
    <div class="rv"><h3 class="h3">The Coffee Box</h3><p>Velvet Reserve and Sovereign Lot together, for the person who brews every day.</p></div>
    <div class="rv" style="--d:1"><h3 class="h3">The Tea Box</h3><p>Masala Chai, Earl Grey and Ceremonial Matcha, for the person who sips slowly.</p></div>
    <div class="rv" style="--d:2"><h3 class="h3">The Reserve Box</h3><p>One coffee, one tea and the matcha, in a single box.</p></div>
  </div></div>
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
    <div class="band-pic" style="min-height:0;aspect-ratio:4/5"><img src="img/club-box.jpg" alt="Open navy gift box lined in purple with bags and tins" loading="lazy" width="1800" height="1200"></div>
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
  <p class="lead rv" style="--d:1">Roasted to order, packed by hand, brewed your way.</p>
</div></section>
<div class="rows">
<section class="row f-obs3" aria-labelledby="c1">
  <div class="row-pic"><img src="img/coffee.jpg" alt="Coffee bags and beans on wood" width="1800" height="1200"></div>
  <div class="row-copy"><h2 class="h2 rv" id="c1">Coffee, roasted after you order.</h2><p class="txt rv" style="--d:1">We do not keep roasted coffee on a shelf. Your order goes to the roaster, is roasted at least three business days before it ships, and is packed the same way.</p></div>
</section>
<section class="row f-obs2" aria-labelledby="c2">
  <div class="row-pic"><img src="img/tea.jpg" alt="Tea tin and pouch" loading="lazy" width="1800" height="1200"></div>
  <div class="row-copy"><h2 class="h2 rv" id="c2">Tea, packed to order.</h2><p class="txt rv" style="--d:1">Masala Chai, Earl Grey and more come in three ounce packs. Matcha comes in a one ounce tin.</p></div>
</section>
</div>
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
    <div class="rv"><h3 class="h3">Roast and pack</h3><p>Coffee is roasted to order, at least three business days. Your order ships three to five business days after you place it.</p></div>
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
  'index.html': ['HanuMade Coffee','Premium coffee, tea and matcha, roasted to order and shipped across the United States.', home()],
  'shop.html': ['The Collection','Shop HanuMade coffee, tea and ceremonial matcha.', shop()],
  'gifts.html': ['Gifts','HanuMade gift boxes, in development.', gifts()],
  'club.html': ['Reserve Club','Subscribe to HanuMade coffee and tea for 15% off and free shipping.', club()],
  'craft.html': ['Craft and Brewing','How HanuMade coffee and tea is roasted, packed and brewed.', craft()],
  'shipping.html': ['Shipping','HanuMade ships within the United States. Roast, ship and delivery times.', shipping()],
  'cart.html': ['Your Bag','Review your HanuMade order.', cart()]
};
for (const id of DATA.order) pages[`product-${id}.html`] = [P[id].name, `${P[id].name}: ${P[id].kind}. ${P[id].notes.join(', ')}.`, product(id)];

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
if (!fs.existsSync(path.join(pub,'img'))) fs.cpSync(path.join(dist,'img'), path.join(pub,'img'), {recursive:true});
console.log('built', Object.keys(pages).length, 'pages');
