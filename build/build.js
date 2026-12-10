// HanuMade multipage build.  node build.js --out dist [--preview] [--site https://domain]
const fs = require('fs'), path = require('path'), vm = require('vm');
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const OUT = path.resolve(arg('--out', 'dist'));
const PREVIEW = args.includes('--preview');
const SITE = arg('--site', '');
const SRC = path.join(__dirname, 'src');
const html = fs.readFileSync(path.join(SRC, 'monolith.html'), 'utf8');

/* ---------- slice the monolith ---------- */
const between = (a, b, from = 0) => { const i = html.indexOf(a, from); const j = html.indexOf(b, i + a.length); return html.slice(i + a.length, j); };
const css = between('<style>', '</style>');
const header = html.slice(html.indexOf('<div class="announce">'), html.indexOf('</header>') + 9);
const footer = html.slice(html.indexOf('<footer>'), html.indexOf('</footer>') + 9);
const tail = html.slice(html.indexOf('<!-- APP DOCK'), html.indexOf('<script>'));
const script = between('<script>', '</script>');
const viewTxt = {};
['home', 'coffee', 'tea', 'product', 'origins', 'club', 'brewing', 'policy'].forEach(k => {
  const s = html.indexOf('<div class="view" id="view-' + k + '">');
  const e = html.indexOf('<!-- ====', s + 10);
  viewTxt[k] = html.slice(s, e === -1 ? html.indexOf('</main>') : e).trim();
});
function section(from, marker) { // balanced <section> starting at marker
  const s = from.indexOf(marker); if (s < 0) throw new Error('no ' + marker);
  let i = s, depth = 0; const re = /<\/?section\b[^>]*>/g; re.lastIndex = s; let m;
  while ((m = re.exec(from))) { if (m[0][1] === '/') { depth--; if (depth === 0) return from.slice(s, m.index + m[0].length); } else depth++; }
}

/* ---------- data ---------- */
const dataIdx = script.indexOf('/* ================= DATA');
const stateIdx = script.indexOf('/* ================= STATE');
const dataTxt = script.slice(dataIdx, stateIdx);
const ctx = {}; vm.createContext(ctx); vm.runInContext(dataTxt + ';this.PRODUCTS=PRODUCTS;this.ORIGINS=ORIGINS;this.BREWS=BREWS;this.IMGDESC=IMGDESC;', ctx);
const PRODUCTS = ctx.PRODUCTS, ORIGINS = ctx.ORIGINS, BREWS = ctx.BREWS;

const PCOLORS = JSON.parse(fs.readFileSync(path.join(__dirname,'pcolors.json'),'utf8'));
PRODUCTS.forEach(p=>{ if(!PCOLORS[p.id]) throw new Error('no colour '+p.id); });
const PATHS = {
  velvet: 'coffee/no-01-velvet-reserve/', noir: 'coffee/no-02-noir-espresso/', caramel: 'coffee/no-03-caramel-vanilla/',
  decaf: 'coffee/no-04-midnight-decaf/', coldbrew: 'coffee/no-05-cold-brew-reserve/', yirgacheffe: 'coffee/sovereign-lot-yirgacheffe/',
  huila: 'coffee/high-altitude-reserve-huila/', peru: 'coffee/andean-lot-peru/', malabar: 'coffee/monsooned-malabar-heritage-lot/',
  instant: 'coffee/obsidian-instant-reserve/', chai: 'tea/velvet-masala-chai/', earlgrey: 'tea/imperial-earl-grey/',
  matcha: 'tea/ceremonial-uji-matcha/', chamomile: 'tea/midnight-chamomile-reserve/', flight: 'gifts/global-tasting-flight/'
};
PRODUCTS.forEach(p => { if (!PATHS[p.id]) throw new Error('no path for ' + p.id); });
const BREWPATH = { espresso: 'brewing/espresso-and-moka/', pourover: 'brewing/pour-over/', instant: 'brewing/instant-and-cold/', tea: 'brewing/tea-and-matcha/' };
const PBREW = { velvet: 'espresso', noir: 'espresso', decaf: 'espresso', malabar: 'espresso', caramel: 'pourover', yirgacheffe: 'pourover', huila: 'pourover', peru: 'pourover', coldbrew: 'instant', instant: 'instant', chai: 'tea', earlgrey: 'tea', matcha: 'tea', chamomile: 'tea', flight: 'pourover' };

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const U = p => PREVIEW ? (p === '' ? 'index.html' : p + 'index.html') : (p === '' ? './' : p);
function fixLinks(h, root) {
  h = h.replace(/href="#\/brewing"(\s+data-brewgo="(\w+)")/g, (m, a, k) => 'href="' + U(BREWPATH[k]) + '"' + a);
  h = h.replace(/href="#\/product\/(\w+)"/g, (m, id) => 'href="' + U(PATHS[id]) + '"');
  const map = { home: '', coffee: 'coffee/', tea: 'tea/', origins: 'origins/', club: 'club/', brewing: 'brewing/', policy: 'shipping-returns/' };
  h = h.replace(/href="#\/(\w+)"/g, (m, k) => 'href="' + U(map[k]) + '"');
  return h;
}
const PAGES = [];
function page(o) { PAGES.push(o); }
const depth = p => p === '' ? 0 : p.split('/').filter(Boolean).length;

/* ---------- shared document ---------- */
function doc(o) {
  const d = depth(o.path), root = '../'.repeat(d);
  const base = d ? '<base href="' + root + '">' : '';
  const nav = o.nav || '';
  let hd = fixLinks(header).replace(/<a href="([^"]*)"( data-nav="(\w+)")/g, (m, h, a, k) => '<a href="' + h + '"' + a + (k === nav ? ' class="current"' : ''));
  let tl = fixLinks(tail).replace(/(<a [^>]*href="[^"]*"[^>]*data-dock="(\w+)")/g, (m, a, k) => m + (k === (o.dock || nav) ? ' class="current"' : ''));
  const ft = fixLinks(footer);
  const url = SITE ? SITE.replace(/\/$/, '') + '/' + o.path : '';
  const ld = o.jsonld ? '<script type="application/ld+json">' + JSON.stringify(o.jsonld) + '</script>' : '';
  const og = o.ogImage || 'img/h08-royal.webp';
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">\n'
    + base + '\n<title>' + esc(o.title) + '</title>\n<meta name="description" content="' + esc(o.desc) + '">\n'
    + (SITE ? '<link rel="canonical" href="' + url + '">\n<meta property="og:url" content="' + url + '">\n<meta property="og:image" content="' + SITE.replace(/\/$/, '') + '/' + og + '">\n' : '')
    + '<meta property="og:type" content="' + (o.ogType || 'website') + '"><meta property="og:site_name" content="HanuMade Coffee &amp; Tea"><meta property="og:title" content="' + esc(o.title) + '"><meta property="og:description" content="' + esc(o.desc) + '">\n'
    + '<meta name="theme-color" content="#0F1219">\n'
    + (PREVIEW ? '' : '<link rel="icon" type="image/svg+xml" href="favicon.svg"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest">\n')
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    + '<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">\n'
    + '<link rel="stylesheet" href="assets/site.css">\n' + ld + '\n</head>\n<body>\n'
    + hd + '\n<main>\n' + o.body + '\n</main>\n' + ft + '\n' + tl + '\n'
    + '<script>window.HM=' + JSON.stringify(Object.assign({ page: o.kind, idx: PREVIEW }, o.hm || {})) + ';</script>\n'
    + '<script src="assets/data.js"></script>\n<script src="assets/app.js"></script>\n</body>\n</html>\n';
}
const view = (k, extra) => fixLinks(viewTxt[k]).replace('class="view"', 'class="view active"');
const crumb = (items) => '<p class="crumb">' + items.map(([l, h]) => h ? '<a href="' + U(h) + '">' + l + '</a>' : l).join(' &nbsp;/&nbsp; ') + '</p>';

/* ---------- pages ---------- */
// Home
page({ path: '', kind: 'home', nav: 'home', dock: 'home', title: 'HanuMade Coffee & Tea — US Specialty Coffee, Roasted in the USA', desc: 'Ten small-batch US specialty coffees, a small tea house and a tasting flight, roasted and blended in the USA. Free US shipping on orders $45+.',
  body: view('home').replace('href="/index.html" id="heroQuiz"', 'href="#quiz-anchor" id="heroQuiz"').replace(/href="[^"]*"( id="heroQuiz")/, 'href="#quiz-anchor"$1') });
// Coffee hub, tea hub
page({ path: 'coffee/', kind: 'coffee', nav: 'coffee', title: 'Coffee — Ten US Specialty Coffees | HanuMade', desc: 'Four house blends, a Swiss Water decaf, a cold brew grind, three single origins and an instant reserve. Roasted in small batches in the USA.', body: view('coffee') });
page({ path: 'tea/', kind: 'tea', nav: 'tea', title: 'Tea House — Chai, Earl Grey, Matcha & Chamomile | HanuMade', desc: 'A small tea house: masala chai, Earl Grey, ceremonial matcha and a chamomile-ginger blend, blended in the USA.', body: view('tea') });
// Gifts
const flight = PRODUCTS.find(p => p.id === 'flight');
page({ path: 'gifts/', kind: 'gifts', nav: 'coffee', dock: 'coffee', title: 'Gifts — The Global Tasting Flight | HanuMade', desc: 'A curated trio of coffee and tea in a navy gift box, shipped within the USA.',
  body: '<div class="view active"><div class="wrap" style="padding-bottom:84px"><div class="page-head">' + crumb([['Home', ''], ['Gifts']]) + '<p class="eyebrow" style="margin-top:22px">Gifts</p><h1>Give the House a Welcome</h1><p class="lede">One curated trio, boxed and ready to give. Pair it with a Ritual Club subscription for the person who keeps coming back.</p></div><div class="grid" id="giftGrid"></div><div style="margin-top:34px"><a class="btn btn-line" href="' + U('club/') + '">See the Ritual Club</a></div></div></div>' });
// Product pages
PRODUCTS.forEach(p => {
  const sec = PATHS[p.id].split('/')[0];
  const label = { coffee: 'Coffee', tea: 'Tea House', gifts: 'Gifts' }[sec];
  const price = p.price.toFixed(2);
  const bk = PBREW[p.id];
  page({ path: PATHS[p.id], kind: 'product', nav: sec === 'gifts' ? 'coffee' : sec, hm: { product: p.id }, ogImage: p.img, ogType: 'product',
    title: p.name.replace(/\s+·\s+/g, ' · ') + ' — HanuMade ' + label, desc: p.note + '. ' + p.tag + '. Roasted and shipped within the USA.',
    jsonld: { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.note, brand: { '@type': 'Brand', name: 'HanuMade Coffee & Tea' }, image: [p.img], category: p.tag, offers: { '@type': 'Offer', priceCurrency: 'USD', price: price, availability: 'https://schema.org/InStock', areaServed: 'US' } },
    body: '<div class="view active"><div class="wrap" id="productWrap"><noscript><div class="page-head">' + crumb([['Home', ''], [label, sec + '/'], [p.short]]) + '<h1>' + p.name + '</h1><p class="lede">' + p.note + '</p><p>$' + price + ' · ' + p.size + '</p></div></noscript></div>'
      + '<div class="wrap" style="padding-bottom:84px"><div class="pd-after"><div><p class="eyebrow">Brew it right</p><h3>' + esc(BREWS[bk].title) + '</h3><p>' + esc(BREWS[bk].sub) + '</p><a class="btn btn-line" href="' + U(BREWPATH[bk]) + '">Open the brewing page</a></div>'
      + '<div><p class="eyebrow">Shipping</p><h3>US only, packed in small batches</h3><p>Free US shipping on orders $45 and up. Returns and shipping details are on one page.</p><a class="btn btn-line" href="' + U('shipping-returns/') + '">Shipping &amp; returns</a></div></div>'
      + '<div class="page-head" style="padding-bottom:0;margin-top:56px"><p class="eyebrow">More from the house</p></div><div class="grid" id="relatedGrid"></div></div></div>' });
});
// Origins
page({ path: 'origins/', kind: 'origins', nav: 'origins', title: 'Origins — Where the Lots Begin | HanuMade', desc: 'Ethiopia, Colombia, Peru, India and Japan, plus the blending table. Every origin is on the shelf today.', body: view('origins') });
ORIGINS.forEach(o => {
  const prods = PRODUCTS.filter(p => p.origin === o.key);
  page({ path: 'origins/' + o.key + '/', kind: 'origin', nav: 'origins', hm: { origin: o.key }, title: o.name + ' — Origin | HanuMade', desc: strip(o.copy[0]).slice(0, 155),
    body: '<div class="view active"><div class="wrap" style="padding-bottom:84px"><div class="page-head">' + crumb([['Home', ''], ['Origins', 'origins/'], [o.name]]) + '<p class="eyebrow" style="margin-top:22px">' + o.meta + '</p><h1>' + o.name + '</h1></div>'
      + '<div class="origin-band"><div class="ob-img"><img src="' + o.img + '" alt="' + esc(o.alt) + '"></div><div class="ob-copy">' + o.copy.map(c => '<p>' + c + '</p>').join('') + '</div></div>'
      + '<div class="page-head" style="padding-bottom:0;margin-top:56px"><p class="eyebrow">On the shelf from ' + o.name + '</p></div><div class="grid" id="originGrid"></div>'
      + '<div style="margin-top:40px;display:flex;gap:12px;flex-wrap:wrap">' + ORIGINS.filter(x => x.key !== o.key).map(x => '<a class="btn btn-line" href="' + U('origins/' + x.key + '/') + '">' + x.name + '</a>').join('') + '</div></div></div>' });
});
// Club, policy
page({ path: 'club/', kind: 'club', nav: 'club', title: 'The Ritual Club — Subscribe & Save 15% | HanuMade', desc: 'Your coffee every 2, 3 or 4 weeks with 15% member savings and free US shipping.', body: view('club') });
page({ path: 'shipping-returns/', kind: 'policy', nav: 'home', dock: 'home', title: 'US Shipping & Returns | HanuMade', desc: 'How HanuMade ships within the USA, what ships free, and how returns work.', body: view('policy') });
// Brewing hub + methods
page({ path: 'brewing/', kind: 'brewing', nav: 'brewing', title: 'Brewing & Steeping Ledger | HanuMade', desc: 'Exact temperature, ratio and time for espresso, pour-over, instant and cold, and loose-leaf tea and matcha.',
  body: '<div class="view active"><div class="wrap" style="padding-bottom:84px"><div class="page-head">' + crumb([['Home', ''], ['Brewing']]) + '<p class="eyebrow" style="margin-top:22px">The Ledger</p><h1>Brewing &amp; Steeping</h1><p class="lede">Exact numbers from the roastery bench: temperature, ratio and time, nothing left to guesswork.</p></div><div id="brewHub"></div></div></div>' });
Object.keys(BREWPATH).forEach(k => {
  page({ path: BREWPATH[k], kind: 'brew', nav: 'brewing', hm: { brew: k }, title: BREWS[k].title.replace(/&amp;/g, '&') + ' — Brewing Ledger | HanuMade', desc: BREWS[k].sub,
    body: '<div class="view active"><div class="wrap" style="padding-bottom:84px"><div class="page-head">' + crumb([['Home', ''], ['Brewing', 'brewing/'], [BREWS[k].title]]) + '<p class="eyebrow" style="margin-top:22px">The Ledger</p><h1>' + BREWS[k].title + '</h1></div><div id="brewPanels"></div>'
      + '<div class="page-head" style="padding-bottom:0;margin-top:56px"><p class="eyebrow">Coffees and teas for this method</p></div><div class="grid" id="brewGrid"></div>'
      + '<div style="margin-top:40px;display:flex;gap:12px;flex-wrap:wrap">' + Object.keys(BREWPATH).filter(x => x !== k).map(x => '<a class="btn btn-line" href="' + U(BREWPATH[x]) + '">' + BREWS[x].title + '</a>').join('') + '</div></div></div>' });
});
// The house + FAQ
const homeV = viewTxt.home;
const wrapSec = s => '<section>' + s + '</section>';
const houseSecs = ['<section class="story-band">', '<section class="label-sec">', '<section class="proc-sec">'].map(m => section(homeV, m)).join('\n');
page({ path: 'the-house/', kind: 'house', nav: 'home', dock: 'home', title: 'The House — Story, Process & the Label | HanuMade', desc: 'How HanuMade is blended, roasted in small batches in the USA and labeled, from roaster to door.',
  body: '<div class="view active"><div class="wrap" style="padding-bottom:20px"><div class="page-head">' + crumb([['Home', ''], ['The House']]) + '<p class="eyebrow" style="margin-top:22px">The House</p><h1>A Coffee House First</h1><p class="lede">How the coffee is chosen, roasted, packed and labeled before it reaches your door.</p></div></div>' + fixLinks(houseSecs) + '<div class="wrap" style="padding-bottom:84px"><p class="eyebrow">One colour per bag</p><h2>The 2027 Bag Colours</h2><p class="lede">Every coffee, tea and the gift flight has its own bag colour, drawn from the 2027 palette. No two are alike.</p><div class="ckey">' + PRODUCTS.map(p => '<a style="--pc:' + PCOLORS[p.id].hex + '" href="' + U(PATHS[p.id]) + '"><i></i><div><b>' + p.short + '</b><span>' + PCOLORS[p.id].name + ' · ' + PCOLORS[p.id].hex + '</span></div></a>').join('') + '</div></div></div>' });
page({ path: 'faq/', kind: 'faq', nav: 'home', dock: 'home', title: 'Questions — Shipping, Freshness, Subscriptions | HanuMade', desc: 'Answers on US shipping, freshness, grinds, the Ritual Club and returns.',
  body: '<div class="view active"><div class="wrap" style="padding-bottom:20px"><div class="page-head">' + crumb([['Home', ''], ['Questions']]) + '<p class="eyebrow" style="margin-top:22px">Questions</p><h1>Before You Order</h1></div></div>' + fixLinks(section(homeV, '<section class="faq-sec">')) + '</div>' });
// 404
page({ path: '__404', kind: 'notfound', nav: '', title: 'Page not found | HanuMade', desc: 'This page is not on the shelf.',
  body: '<div class="view active"><div class="wrap" style="padding:90px 0;text-align:center"><p class="eyebrow">404</p><h1>That page is not on the shelf</h1><p class="lede" style="margin:18px auto 30px">Try the coffee room, or head back to the front door.</p><a class="btn btn-gold" href="' + U('coffee/') + '">Browse the Coffees</a></div></div>' });

/* ---------- assets ---------- */
let appJs = script.slice(stateIdx);
const rep = (a, b, all) => { if (!appJs.includes(a)) throw new Error('missing: ' + a.slice(0, 60)); appJs = all ? appJs.split(a).join(b) : appJs.replace(a, b); };
rep("document.getElementById(", "$(", true);
appJs = appJs.split('href="#/product/\'+p.id+\'"').join('href="\'+PURL(p.id)+\'"');
rep('href="#/home" data-quizgo="1"', 'href="\'+U(\'\')+\'#quiz-anchor" data-quizgo="1"');
rep('href="#/coffee" id="emptyShop"', 'href="\'+U(\'coffee/\')+\'" id="emptyShop"');
rep('<a href="#/home">Home</a> &nbsp;/&nbsp; <a href="#/\'+(p.house===\'coffee\'?\'coffee\':\'tea\')+\'">\'+(p.house===\'coffee\'?\'Coffee\':\'Tea House\')+\'</a>', '<a href="\'+U(\'\')+\'">Home</a> &nbsp;/&nbsp; <a href="\'+U(SEC(p).path)+\'">\'+SEC(p).label+\'</a>');
rep("if(!p) { location.hash='#/coffee'; return; }", "if(!p) return;");
rep('href="\'+o.target+\'"', 'href="\'+L(o.target)+\'"');
rep('renderBest(); renderCoffee(); renderTea();\n  if(pdSel.id)', 'renderBest(); renderCoffee(); renderTea(); renderExtra();\n  if(pdSel.id)');
rep("return '<article class=\"card\" data-card=\"'+p.id+'\">'", "return '<article class=\"card\" data-card=\"'+p.id+'\" style=\"--pc:'+PCOLORS[p.id].hex+'\">'");
rep("+ '<div class=\"card-body\"><p class=\"card-tag\">'+p.tag+'</p>'", "+ '<div class=\"card-body\"><p class=\"card-tag\">'+p.tag+'</p><p class=\"pc-chip\"><i></i>'+PCOLORS[p.id].name+'</p>'");
rep("'<div class=\"pd-info\"><p class=\"card-tag\">'+p.tag+'</p><h1>'+p.name+'</h1>'", "'<div class=\"pd-info\" style=\"--pc:'+PCOLORS[p.id].hex+'\"><p class=\"card-tag\">'+p.tag+'</p><h1>'+p.name+'</h1><p class=\"pc-chip pc-lg\"><i></i>Bag colour · '+PCOLORS[p.id].name+'</p>'");
rep('var cardSel = {};', 'loadCart(); var cardSel = {};');
rep('function renderCart(){', 'function renderCart(){ saveCart();');
// router block -> small helpers
const r0 = appJs.indexOf('/* ================= ROUTER'), r1 = appJs.indexOf('/* ================= CART');
appJs = appJs.slice(0, r0) + `/* ================= PAGE HELPERS ================= */
(function(){ var hq=document.getElementById('heroQuiz'); if(hq) hq.addEventListener('click', function(e){ var a=document.getElementById('quiz-anchor'); if(a){ e.preventDefault(); a.scrollIntoView({behavior:'smooth'}); } }); })();
` + appJs.slice(r1);
// brewing: panel as string
const b0 = appJs.indexOf('function renderBrew(key){'), b1 = appJs.indexOf('/* ================= CHROME');
appJs = appJs.slice(0, b0) + `function brewPanelHTML(key){
  var d=BREWS[key];
  return '<div class="brew-panel">'+(d.img?'<img class="brew-img" src="'+d.img+'" alt="'+d.imgAlt+'" loading="lazy">':'')+'<h3>'+d.title+'</h3><p class="serif-i">'+d.sub+'</p>'
    +'<div class="brew-table">'+d.cells.map(function(c){ return '<div class="brew-cell"><span>'+c[0]+'</span><b>'+c[1]+'</b><p>'+c[2]+'</p></div>'; }).join('')+'</div>'
    +'<p class="brew-note">'+d.note+'</p></div>';
}
` + appJs.slice(b1);
// init
const i0 = appJs.indexOf('/* Init */');
appJs = appJs.slice(0, i0) + `/* Init */
function renderExtra(){
  var P=HM.page, grid;
  if(P==='gifts'){ $('giftGrid').innerHTML=PRODUCTS.filter(function(p){return p.id==='flight'}).map(cardHTML).join(''); }
  if(P==='product'){
    var cur=byId(HM.product), same=PRODUCTS.filter(function(p){return p.id!==cur.id && (p.house===cur.house || cur.id==='flight')});
    var rest=PRODUCTS.filter(function(p){return p.id!==cur.id && same.indexOf(p)<0});
    same=same.concat(rest).slice(0,3);
    $('relatedGrid').innerHTML=same.map(cardHTML).join('');
  }
  if(P==='origin'){ $('originGrid').innerHTML=PRODUCTS.filter(function(p){return p.origin===HM.origin}).map(cardHTML).join('') || '<p class="serif-i">Shop the blends and the single origins from the coffee room.</p>'; }
  if(P==='brew'){ var ids=BREW_PRODUCTS[HM.brew]||[]; $('brewGrid').innerHTML=ids.map(function(id){return cardHTML(byId(id))}).join(''); }
}
['relatedGrid','originGrid','giftGrid','brewGrid'].forEach(function(id){ var el=document.getElementById(id); if(el) el.addEventListener('click', cardClick); });
renderCart();
if(HM.page==='home'){ renderBest(); renderQuiz(); }
if(HM.page==='coffee') renderCoffee();
if(HM.page==='tea') renderTea();
if(HM.page==='origins') renderOrigins();
if(HM.page==='product') renderProduct(HM.product, true);
if(HM.page==='brew') $('brewPanels').innerHTML=brewPanelHTML(HM.brew);
if(HM.page==='brewing') $('brewHub').innerHTML=['espresso','pourover','instant','tea'].map(function(k){ return '<div style="margin-bottom:48px">'+brewPanelHTML(k)+'<p style="margin-top:14px"><a class="btn btn-line" href="'+U(BREWPATH[k])+'">Open this method</a></p></div>'; }).join('');
renderExtra();
</script>`.replace('</script>', '');
const pre = `/* HanuMade app — shared by every page */
var HM=window.HM||{page:''};
var DUMMY=document.createElement('div');
function $(id){ return document.getElementById(id)||DUMMY; }
function U(p){ return HM.idx ? (p===''?'index.html':p+'index.html') : (p===''?'./':p); }
function PURL(id){ return U(PATHS[id]); }
function SEC(p){ var s=PATHS[p.id].split('/')[0]; return {path:s+'/', label:({coffee:'Coffee',tea:'Tea House',gifts:'Gifts'})[s]}; }
function L(h){
  var m=/^#\\/product\\/(\\w+)/.exec(h); if(m) return PURL(m[1]);
  var map={coffee:'coffee/',tea:'tea/',origins:'origins/',club:'club/',brewing:'brewing/',home:'',policy:'shipping-returns/'};
  m=/^#\\/(\\w+)/.exec(h); return m? U(map[m[1]]||''): h;
}
function saveCart(){ try{ localStorage.setItem('hm_cart', JSON.stringify(state.cart)); }catch(e){} }
function loadCart(){ try{ var c=JSON.parse(localStorage.getItem('hm_cart')||'[]'); if(Array.isArray(c)) state.cart=c.filter(function(it){ return it && byId(it.id); }); }catch(e){} }
`;
const BREW_PRODUCTS = {
  espresso: ['velvet', 'noir', 'decaf', 'malabar'], pourover: ['yirgacheffe', 'huila', 'peru', 'caramel'],
  instant: ['coldbrew', 'instant'], tea: ['chai', 'earlgrey', 'matcha', 'chamomile']
};
const dataJs = dataTxt + '\nvar PCOLORS='+JSON.stringify(PCOLORS)+';' + '\nvar PATHS=' + JSON.stringify(PATHS) + ';\nvar BREWPATH=' + JSON.stringify(BREWPATH) + ';\nvar BREW_PRODUCTS=' + JSON.stringify(BREW_PRODUCTS) + ';\n';

/* ---------- write ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.cpSync(path.join(SRC, 'img'), path.join(OUT, 'img'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets/site.css'), css + '\n.card{border-top:4px solid var(--pc,var(--gold))}.pc-chip{display:flex;align-items:center;gap:8px;margin:2px 0 8px;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-dim);font-weight:600}.pc-chip i{width:14px;height:14px;border-radius:50%;background:var(--pc,var(--gold));border:1px solid rgba(15,18,25,.25);flex:none}.pc-lg{font-size:11.5px;margin:6px 0 14px}.pd-info h1{border-left:4px solid var(--pc,var(--gold));padding-left:14px}.ckey{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:26px}.ckey a{display:flex;gap:12px;align-items:center;padding:12px;border:1px solid var(--line)}.ckey i{width:34px;height:34px;border-radius:50%;background:var(--pc);border:1px solid rgba(15,18,25,.25);flex:none}.ckey b{display:block;font-size:12.5px}.ckey span{font-size:11px;letter-spacing:.1em;color:var(--gold-dim)}\n.pd-after{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:64px;padding-top:44px;border-top:1px solid var(--line)}.pd-after h3{font-family:"Cormorant Garamond",serif;font-size:28px;margin:10px 0}.pd-after p{margin-bottom:18px}@media(max-width:760px){.pd-after{grid-template-columns:1fr}}\n');
fs.writeFileSync(path.join(OUT, 'assets/data.js'), dataJs);
fs.writeFileSync(path.join(OUT, 'assets/app.js'), pre + appJs);
for (const p of PAGES) {
  const file = p.path === '__404' ? '404.html' : p.path + 'index.html';
  const full = path.join(OUT, file); fs.mkdirSync(path.dirname(full), { recursive: true });
  let out = doc(p);
  if (p.path === '__404') out = out.replace(/<base[^>]*>/, '').replace('<head>', '<head>\n<base href="/">');
  fs.writeFileSync(full, out);
}
if (!PREVIEW) {
  const S = '/home/claude/polish/site/';
  ['favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-image.png', 'manifest.webmanifest', 'vercel.json', '_headers'].forEach(f => fs.existsSync(S + f) && fs.copyFileSync(S + f, path.join(OUT, f)));
  fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (SITE ? 'Sitemap: ' + SITE.replace(/\/$/, '') + '/sitemap.xml\n' : ''));
  if (SITE) fs.writeFileSync(path.join(OUT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + PAGES.filter(p => p.path !== '__404').map(p => '<url><loc>' + SITE.replace(/\/$/, '') + '/' + p.path + '</loc></url>').join('\n') + '\n</urlset>\n');
}
console.log('pages:', PAGES.length, 'out:', OUT);
