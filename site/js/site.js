(function(){
'use strict';
var D = window.HM_DATA, doc = document;
var $ = function(s,r){return (r||doc).querySelector(s)}, $$ = function(s,r){return Array.prototype.slice.call((r||doc).querySelectorAll(s))};
var usd = function(n){return '$'+(Math.round(n*100)/100).toFixed(2).replace(/\.00$/,'')};

/* storage that survives a blocked localStorage */
var mem = {};
var store = (function(){
  try{ localStorage.setItem('hm_t','1'); localStorage.removeItem('hm_t'); return localStorage; }
  catch(e){ return {getItem:function(k){return mem[k]||null}, setItem:function(k,v){mem[k]=v}}; }
})();
function getCart(){ try{ return JSON.parse(store.getItem('hm_cart')||'[]'); }catch(e){ return []; } }
function saveCart(c){ try{ store.setItem('hm_cart', JSON.stringify(c)); }catch(e){} paintCount(); }
function count(){ return getCart().reduce(function(n,i){return n+i.qty},0); }
function paintCount(bump){
  $$('[data-count]').forEach(function(el){ el.textContent = count(); if(bump){ el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } });
}
function addLine(line){
  var c = getCart(), hit = c.filter(function(i){return i.key===line.key})[0];
  if(hit) hit.qty += line.qty; else c.push(line);
  saveCart(c); paintCount(true);
}

/* dates: business days from today */
function addBiz(d, n){ var x = new Date(d.getTime()); while(n>0){ x.setDate(x.getDate()+1); var w=x.getDay(); if(w!==0 && w!==6) n--; } return x; }
function fmt(d){ return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}); }
function shipWindow(){ var t=new Date(); return {roast:addBiz(t,3), shipA:addBiz(t,3), shipB:addBiz(t,5)}; }

/* nav */
var mb = $('.menu-btn'), nav = $('.nav');
if(mb && nav){
  mb.addEventListener('click', function(){ var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; });
  $$('a', nav).forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); mb.setAttribute('aria-expanded','false'); mb.textContent='Menu'; }); });
}
paintCount();

/* reveals */
(function(){
  var els = $$('.rv');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('on')}); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }); },{threshold:.12, rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){ io.observe(e); });
  setTimeout(function(){ els.forEach(function(e){ var r=e.getBoundingClientRect(); if(r.top < innerHeight) e.classList.add('on'); }); }, 60);
})();

/* quick add buttons on shelves */
$$('[data-add]').forEach(function(b){
  b.addEventListener('click', function(){
    var p = D.products[b.getAttribute('data-add')], s = p.sizes[0], f = p.formats[0];
    if(p.soon) return;
    addLine({key:p.id+'|'+f+'|'+s.id, pid:p.id, name:p.name, fmt:f, size:s.label, price:s.price, qty:1, img:p.img});
    b.textContent = 'Added'; setTimeout(function(){ b.textContent = 'Add'; }, 1400);
  });
});

/* the label: the product page, read as the thing you will hold */
function labelHTML(p, f, s){
  return '<div class="brand">HANUMADE</div>'+
    '<div><div class="nm">'+p.name+'</div><div class="kind">'+p.kind+'</div></div>'+
    '<div class="ident">'+p.ident+'</div>'+
    '<div class="meta">'+s.net+'</div>';
}
function builder(root, opts){
  var st = {pid: opts.pid, fi:0, si:0, q:1};
  var elLabel = $('[data-label]', root), elP = $('[data-products]', root), elF = $('[data-formats]', root), elS = $('[data-sizes]', root),
      elE = $('[data-est]', root), elPrice = $('[data-price]', root), elAdd = $('[data-addbtn]', root), elQ = $('[data-qty]', root);
  function cur(){ return D.products[st.pid]; }
  function paintOpts(el, list, idx, label, onpick, grouped){
    if(!el) return;
    el.innerHTML = '';
    var last = '';
    list.forEach(function(item,i){
      if(grouped){ var h = D.products[item].house; if(h!==last){ last=h; var hh=doc.createElement('span'); hh.className='hh'; hh.textContent=h; el.appendChild(hh); } }
      var b = doc.createElement('button'); b.type='button'; b.className='opt'; b.textContent = label(item); b.setAttribute('aria-pressed', i===idx);
      b.addEventListener('click', function(){ onpick(i); });
      el.appendChild(b);
    });
  }
  function paint(swap){
    var p = cur(), f = p.formats[st.fi] || p.formats[0], s = p.sizes[st.si] || p.sizes[0];
    if(elP && !elP.children.length || (elP && elP.dataset.pid!==st.pid)){
      paintOpts(elP, D.order, D.order.indexOf(st.pid), function(id){return D.products[id].name}, function(i){ st.pid=D.order[i]; st.fi=0; st.si=0; paint(true); }, true);
      elP.dataset.pid = st.pid;
    } else if(elP){ $$('button',elP).forEach(function(b,i){ b.setAttribute('aria-pressed', D.order[i]===st.pid); }); }
    paintOpts(elF, p.formats, st.fi, function(x){return x}, function(i){ st.fi=i; paint(); });
    paintOpts(elS, p.sizes, st.si, function(x){return x.label}, function(i){ st.si=i; paint(); });
    if(elF) elF.parentNode.hidden = p.formats.length < 2;
    if(elS) elS.parentNode.hidden = p.sizes.length < 2;
    function show(){
      if(elLabel){ elLabel.innerHTML = labelHTML(p,f,s); elLabel.classList.remove('swap'); }
    }
    if(swap && elLabel){ elLabel.classList.add('swap'); setTimeout(show, 260); } else show();
    var w = shipWindow();
    if(elE) elE.innerHTML = p.soon ? '<strong>Coming soon</strong><span class="sm">This one is not on sale yet.</span>' : '<strong>Ships '+fmt(w.shipA)+' to '+fmt(w.shipB)+'</strong><span class="sm">'+(p.cat==='coffee'?'Small batch roasted throughout the week for peak flavor and consistency. ':'')+'Usually delivered one to five days after it ships. Estimates, not promises.</span>';
    if(elAdd){ elAdd.disabled = !!p.soon; elAdd.textContent = p.soon ? 'Coming soon' : 'Add to bag'; }
    if(elPrice) elPrice.textContent = usd(s.price * st.q);
    if(elQ){ $('output',elQ).textContent = st.q; }
    var ttl = $('[data-title]', root); if(ttl && opts.swapTitle) ttl.textContent = p.name;
  }
  if(elQ){
    $('[data-dec]',elQ).addEventListener('click', function(){ st.q = Math.max(1, st.q-1); paint(); });
    $('[data-inc]',elQ).addEventListener('click', function(){ st.q = Math.min(12, st.q+1); paint(); });
  }
  if(elAdd) elAdd.addEventListener('click', function(){
    var p = cur(), f = p.formats[st.fi]||p.formats[0], s = p.sizes[st.si]||p.sizes[0];
    addLine({key:p.id+'|'+f+'|'+s.id, pid:p.id, name:p.name, fmt:f, size:s.label, price:s.price, qty:st.q, img:p.img});
    var t = elAdd.textContent; elAdd.textContent = 'Added to your bag'; setTimeout(function(){ elAdd.textContent = t; }, 1600);
  });
  paint(false);
}
$$('[data-builder]').forEach(function(r){ builder(r, {pid:r.getAttribute('data-builder')||D.order[0]}); });

/* reserve club */
(function(){
  var r = $('[data-club]'); if(!r) return;
  var ids = D.order.filter(function(i){return D.products[i].club!==false}), st = {pid: ids[0], fi:0, si:0, cad:'Every 4 weeks'};
  var elP = $('[data-cp]', r), elF = $('[data-cf]', r), elS = $('[data-cs]', r), elC = $('[data-cc]', r), out = $('[data-cout]', r), add = $('[data-cadd]', r);
  function mk(el, list, idx, label, pick){ el.innerHTML=''; list.forEach(function(it,i){ var b=doc.createElement('button'); b.type='button'; b.className='opt'; b.textContent=label(it); b.setAttribute('aria-pressed', i===idx); b.addEventListener('click',function(){pick(i)}); el.appendChild(b); }); }
  function paint(){
    var p = D.products[st.pid], s = p.sizes[st.si]||p.sizes[0], f = p.formats[st.fi]||p.formats[0];
    mk(elP, ids, ids.indexOf(st.pid), function(i){return D.products[i].name}, function(i){ st.pid=ids[i]; st.fi=0; st.si=0; paint(); });
    mk(elF, p.formats, st.fi, function(x){return x}, function(i){ st.fi=i; paint(); }); elF.parentNode.hidden = p.formats.length<2;
    mk(elS, p.sizes, st.si, function(x){return x.label}, function(i){ st.si=i; paint(); }); elS.parentNode.hidden = p.sizes.length<2;
    mk(elC, D.cadences, D.cadences.indexOf(st.cad), function(x){return x}, function(i){ st.cad=D.cadences[i]; paint(); });
    var club = s.price * (1 - D.clubRate);
    out.innerHTML = '<strong>'+usd(club)+' each delivery</strong><span class="sm">Instead of '+usd(s.price)+'. '+Math.round(D.clubRate*100)+'% off and free shipping, '+st.cad.toLowerCase()+'. Skip, swap or cancel before it ships.</span>';
  }
  add.addEventListener('click', function(){
    var p = D.products[st.pid], s = p.sizes[st.si]||p.sizes[0], f = p.formats[st.fi]||p.formats[0];
    addLine({key:'club|'+p.id+'|'+f+'|'+s.id+'|'+st.cad, pid:p.id, name:p.name+' · Reserve Club', fmt:f, size:s.label+', '+st.cad.toLowerCase(), price: s.price*(1-D.clubRate), qty:1, img:p.img, club:true});
    var t = add.textContent; add.textContent='Added to your bag'; setTimeout(function(){ add.textContent=t; },1600);
  });
  paint();
})();

/* bag page */
(function(){
  var root = $('[data-cartpage]'); if(!root) return;
  var linesEl = $('[data-lines]', root), sumEl = $('[data-sum]', root);
  function totals(c){
    var one = 0, clubSum = 0, hasClub = false;
    c.forEach(function(i){ if(i.club){ clubSum += i.price*i.qty; hasClub = true; } else one += i.price*i.qty; });
    var rate = one>=D.tiers[1].min ? D.tiers[1].rate : (one>=D.tiers[0].min ? D.tiers[0].rate : 0);
    var disc = one*rate, sub = one + clubSum, after = sub - disc;
    var freeShip = hasClub || after >= D.freeShip;
    var ship = c.length ? (freeShip ? 0 : D.flatShip) : 0;
    return {one:one, clubSum:clubSum, rate:rate, disc:disc, sub:sub, ship:ship, total:after+ship, free:freeShip};
  }
  function paint(){
    var c = getCart();
    if(!c.length){
      linesEl.innerHTML = '<div class="empty"><p class="lead">Your bag is empty.</p><p class="txt">Pick a coffee, a tea or the matcha and it will wait here.</p><a class="btn" href="shop.html">Shop the collection</a></div>';
      sumEl.hidden = true; return;
    }
    sumEl.hidden = false;
    linesEl.innerHTML = c.map(function(i,ix){
      return '<div class="ln" data-k="'+i.key+'"><img src="'+i.img+'" alt=""><div><h3 class="h3">'+i.name+'</h3><p class="sm">'+i.fmt+' · '+i.size+'</p></div>'+
        '<div class="end"><div class="qty"><button type="button" data-d="'+ix+'" aria-label="Fewer '+i.name+'">−</button><output>'+i.qty+'</output><button type="button" data-u="'+ix+'" aria-label="More '+i.name+'">+</button></div><span class="price">'+usd(i.price*i.qty)+'</span><button type="button" class="rm" data-r="'+ix+'">Remove</button></div></div>';
    }).join('');
    var t = totals(c), next = '';
    if(t.one>0 && t.rate < D.tiers[1].rate){
      var tier = t.rate ? D.tiers[1] : D.tiers[0];
      next = '<span class="note">Add '+usd(tier.min - t.one)+' more for '+Math.round(tier.rate*100)+'% off.</span>';
    } else if(!t.free){ next = '<span class="note">Add '+usd(D.freeShip - (t.sub - t.disc))+' more for free shipping.</span>'; }
    sumEl.innerHTML = '<h2 class="h3">Order summary</h2><div><span>Subtotal</span><span>'+usd(t.sub)+'</span></div>'+
      (t.disc?'<div><span>'+Math.round(t.rate*100)+'% off</span><span>−'+usd(t.disc)+'</span></div>':'')+
      '<div><span>Shipping (USA)</span><span>'+(t.free?'Free':usd(t.ship))+'</span></div>'+
      '<div class="tot"><span>Total</span><span>'+usd(t.total)+'</span></div>'+next+
      '<button type="button" class="btn" data-checkout>Checkout</button><p class="sm muted" data-cknote hidden>Checkout opens once the store is connected to Shopify. Nothing here has been charged.</p>';
    var ck = $('[data-checkout]', sumEl); ck.addEventListener('click', function(){ $('[data-cknote]', sumEl).hidden = false; });
  }
  root.addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    var c = getCart();
    if(b.hasAttribute('data-u')){ c[+b.getAttribute('data-u')].qty++; saveCart(c); paint(); }
    else if(b.hasAttribute('data-d')){ var i=+b.getAttribute('data-d'); c[i].qty = Math.max(1, c[i].qty-1); saveCart(c); paint(); }
    else if(b.hasAttribute('data-r')){ var j=+b.getAttribute('data-r'), row=b.closest('.ln'); row.classList.add('out'); setTimeout(function(){ c.splice(j,1); saveCart(c); paint(); }, 260); }
  });
  paint();
})();
})();
