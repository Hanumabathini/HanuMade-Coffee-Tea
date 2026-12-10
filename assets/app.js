/* HanuMade app — shared by every page */
var HM=window.HM||{page:''};
var DUMMY=document.createElement('div');
function $(id){ return document.getElementById(id)||DUMMY; }
function U(p){ return HM.idx ? (p===''?'index.html':p+'index.html') : (p===''?'./':p); }
function PURL(id){ return U(PATHS[id]); }
function SEC(p){ var s=PATHS[p.id].split('/')[0]; return {path:s+'/', label:({coffee:'Coffee',tea:'Tea House',gifts:'Gifts'})[s]}; }
function L(h){
  var m=/^#\/product\/(\w+)/.exec(h); if(m) return PURL(m[1]);
  var map={coffee:'coffee/',tea:'tea/',origins:'origins/',club:'club/',brewing:'brewing/',home:'',policy:'shipping-returns/'};
  m=/^#\/(\w+)/.exec(h); return m? U(map[m[1]]||''): h;
}
function saveCart(){ try{ localStorage.setItem('hm_cart', JSON.stringify(state.cart)); }catch(e){} }
function loadCart(){ try{ var c=JSON.parse(localStorage.getItem('hm_cart')||'[]'); if(Array.isArray(c)) state.cart=c.filter(function(it){ return it && byId(it.id); }); }catch(e){} }
/* ================= STATE ================= */
var state = { cart:[], promo:false, freq:3,
  coffeeFilter:{origin:'all', roast:'all', format:'all'} };
loadCart(); var cardSel = {};
PRODUCTS.forEach(function(p){ cardSel[p.id]={format:p.formats[0], sub:false, g:0}; });
var pdSel = { id:null, format:null, sub:false, qty:1, g:0 };
var IMG_POS = {};
function posFor(id){ return IMG_POS[id]||'50% 50%'; }

function fmt(usd){
  return '$' + usd.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
}
function byId(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function unitPrice(p, sub){ return sub ? p.price*0.85 : p.price; }

/* ================= CARDS ================= */
function cardHTML(p){
  var sel=cardSel[p.id], up=unitPrice(p,sel.sub);
  var fmtBtns=p.formats.map(function(f){
    return '<button data-act="format" data-id="'+p.id+'" data-val="'+f+'" class="'+(sel.format===f?'active':'')+'">'+f+'</button>';
  }).join('');
  var gi=sel.g||0;
  var dots=p.gallery.map(function(g,i){ return '<span class="cdot'+(i===gi?' on':'')+'" data-dot="'+i+'" data-pid="'+p.id+'" role="button" aria-label="Show image '+(i+1)+' of '+p.short+'">'+(i+1)+'</span>'; }).join('');
  return '<article class="card" data-card="'+p.id+'" style="--pc:'+PCOLORS[p.id].hex+'">'
    + '<a class="card-photo" href="'+PURL(p.id)+'"><img src="'+p.gallery[gi]+'" alt="'+altFor(p,p.gallery[gi])+'" loading="lazy" style="object-position:'+posFor(p.id)+'">'+(p.gallery.length>1?'<span class="card-dots">'+dots+'</span>':'')+'</a>'
    + '<div class="card-body"><p class="card-tag">'+p.tag+'</p><p class="pc-chip"><i></i>'+PCOLORS[p.id].name+'</p>'
    + '<h3><a href="'+PURL(p.id)+'">'+p.name+'</a></h3>'
    + '<p class="card-note">'+p.note+'</p>'
    + '<p class="card-size">'+p.size+'</p>'
    + (p.roastLevel?'<p class="card-roast"><span class="rm" aria-hidden="true">'+[1,2,3].map(function(n){return '<i'+(n<=p.roastLevel?' class="on"':'')+'></i>'}).join('')+'</span>'+p.roastWord+' roast</p>':'')
    + '<div class="card-price"><span class="now">'+fmt(up)+'</span>'
    + (sel.sub?'<span class="was">'+fmt(p.price)+'</span>':'')
    + '<span class="per">'+(sel.sub?'Subscription':'One-time')+'</span></div>'
    + '<p class="opt-label">Format</p><div class="seg">'+fmtBtns+'</div>'
    + '<p class="opt-label">Purchase</p><div class="seg sub">'
    + '<button data-act="sub" data-id="'+p.id+'" data-val="0" class="'+(!sel.sub?'active':'')+'">One-Time</button>'
    + '<button data-act="sub" data-id="'+p.id+'" data-val="1" class="'+(sel.sub?'active':'')+'">Subscribe −15%</button></div>'
    + '<div class="card-actions"><button class="add-btn" data-act="add" data-id="'+p.id+'">Add to Bag</button>'
    + '<a class="view-btn" href="'+PURL(p.id)+'">View</a></div>'
    + '</div></article>';
}
function cardClick(e){
  var d=e.target.closest('[data-dot]');
  if(d){ e.preventDefault(); e.stopPropagation(); cardSel[d.getAttribute('data-pid')].g=parseInt(d.getAttribute('data-dot'),10); refreshCards(); return; }
  var b=e.target.closest('button'); if(!b) return;
  var id=b.getAttribute('data-id'), act=b.getAttribute('data-act');
  if(act==='format'){ cardSel[id].format=b.getAttribute('data-val'); refreshCards(); }
  else if(act==='sub'){ cardSel[id].sub=b.getAttribute('data-val')==='1'; refreshCards(); }
  else if(act==='add'){ addToCart(byId(id), cardSel[id].format, cardSel[id].sub, 1); }
}
function refreshCards(){
  renderBest(); renderCoffee(); renderTea(); renderExtra();
  if(pdSel.id) renderProduct(pdSel.id, true);
}
function renderBest(){
  var ids=['velvet','noir','yirgacheffe','huila'];
  $('bestGrid').innerHTML = ids.map(function(id){
    var p=byId(id);
    return '<a class="best-card" href="'+PURL(p.id)+'"><span class="bc-img"><img src="'+p.img+'" alt="'+altFor(p,p.img)+'" loading="lazy" style="object-position:'+posFor(p.id)+'"></span>'
      +'<span class="bc-body"><span class="bc-tag">'+p.tag+'</span><h3>'+p.name+'</h3>'
      +'<span class="serif-i">'+p.note+'</span>'
      +'<span class="bc-foot"><span class="bc-price">'+fmt(p.price)+'</span><span class="bc-view">View →</span></span></span></a>';
  }).join('');
}
function renderCoffee(){
  var f=state.coffeeFilter, shown=0, html='';
  PRODUCTS.forEach(function(p){
    if(p.house!=='coffee') return;
    var match=(f.origin==='all'||p.origin===f.origin)&&(f.roast==='all'||p.roast===f.roast)&&(f.format==='all'||p.formats.indexOf(f.format)>-1);
    if(match){ shown++; html+=cardHTML(p); }
  });
  var rem=shown%3;
  if(shown>0 && rem!==0 && f.origin==='all' && f.roast==='all' && f.format==='all'){
    html+='<a class="card card-feature'+(rem===1?'':' s1')+'" href="'+U('')+'#quiz-anchor" data-quizgo="1"><p class="eyebrow" style="color:var(--gold)">Not sure where to start?</p><h3>Take the Thirty-Second Taste Quiz</h3><p>Three questions about your palate, one recommendation from the house.</p><span class="btn btn-gold">Start the Quiz</span></a>';
  }
  $('coffeeGrid').innerHTML=html;
  $('coffeeCount').textContent=shown+(shown===1?' coffee':' coffees')+' in the room';
  $('coffeeEmpty').style.display=shown===0?'block':'none';
  $('coffeeGrid').style.display=shown===0?'none':'grid';
}
function renderTea(){
  $('teaGrid').innerHTML = PRODUCTS.filter(function(p){return p.house==='tea'}).map(cardHTML).join('');
}
$('coffeeGrid').addEventListener('click', cardClick);
$('teaGrid').addEventListener('click', cardClick);
function bindFilter(attr, key){
  document.querySelectorAll('['+attr+']').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('['+attr+']').forEach(function(x){x.classList.remove('active')});
      b.classList.add('active'); state.coffeeFilter[key]=b.getAttribute(attr); renderCoffee();
    });
  });
}
bindFilter('data-coffee-origin','origin');
bindFilter('data-coffee-roast','roast');
bindFilter('data-coffee-format','format');

/* ================= PRODUCT PAGE ================= */
function renderProduct(id, keepScroll){
  var p=byId(id); if(!p) return;
  if(pdSel.id!==id){ pdSel={id:id, format:cardSel[id].format, sub:cardSel[id].sub, qty:1, g:0}; }
  var up=unitPrice(p,pdSel.sub);
  var fmtBtns=p.formats.map(function(f){
    return '<button data-pd="format" data-val="'+f+'" class="'+(pdSel.format===f?'active':'')+'">'+f+'</button>';
  }).join('');
  var roastHTML='';
  if(p.roastLevel){
    var bars=''; for(var i=1;i<=3;i++) bars+='<i class="'+(i<=p.roastLevel?'on':'')+'"></i>';
    roastHTML='<div class="roast-meter"><span class="rm-label">Roast Level</span><span class="rm-bar">'+bars+'</span><span class="rm-val">'+p.roastWord+'</span></div>';
  }
  var specs=[['Origin / Style', p.tag],['Net Weight', p.size.split('·').slice(1).join('·').trim()||p.size],['Freshness','Roasted & blended in the USA · Small-batch']];
  if(p.id==='decaf') specs.push(['Decaffeination','Swiss Water Process']);
  if(p.id==='matcha') specs.push(['Grade','Ceremonial · Stone-Ground']);
  $('productWrap').innerHTML =
    '<div class="page-head" style="padding-bottom:0"><p class="crumb"><a href="'+U('')+'">Home</a> &nbsp;/&nbsp; <a href="'+U(SEC(p).path)+'">'+SEC(p).label+'</a> &nbsp;/&nbsp; '+p.short+'</p></div>'
    + '<div class="pd-grid"><div class="pd-photo"><div class="pd-main"><img id="pdMainImg" src="'+p.gallery[pdSel.g]+'" alt="'+altFor(p,p.gallery[pdSel.g])+'" style="object-position:'+posFor(p.id)+'">'
    + (p.gallery.length>1?'<button class="g-arrow g-prev" data-pd="gprev" aria-label="Previous image">‹</button><button class="g-arrow g-next" data-pd="gnext" aria-label="Next image">›</button><span class="g-count">'+(pdSel.g+1)+' / '+p.gallery.length+'</span>':'')+'</div>'
    + '<div class="pd-thumbs"'+(p.gallery.length>1?'':' hidden')+'>'+p.gallery.map(function(g,i){ return '<button class="pd-thumb'+(i===pdSel.g?' active':'')+'" data-pd="gthumb" data-val="'+i+'" aria-label="View image '+(i+1)+' — '+capFor(g,i)+'"><img src="'+g+'" alt="" loading="lazy"></button>'; }).join('')+'</div>'
    + '<p class="pd-cap">'+capFor(p.gallery[pdSel.g],pdSel.g)+' · '+p.short+'</p></div>'
    + '<div class="pd-info" style="--pc:'+PCOLORS[p.id].hex+'"><p class="card-tag">'+p.tag+'</p><h1>'+p.name+'</h1><p class="pc-chip pc-lg"><i></i>Bag colour · '+PCOLORS[p.id].name+'</p>'
    + '<p class="pd-note">'+p.note+'</p>'
    + (p.aroma ? '<div class="aroma-lead"><p class="al-head">'+(p.house==='coffee'?'Aroma First':'Aroma, Quietly')+'</p>'
      + '<div><b>Open</b><span>'+p.aroma.open+'</span></div>'
      + '<div><b>'+(p.house==='coffee'?'Brewing':'Steeping')+'</b><span>'+p.aroma.brew+'</span></div>'
      + '<div><b>Pouring</b><span>'+p.aroma.pour+'</span></div></div>' : '')
    + '<div class="pd-price"><span class="now">'+fmt(up)+'</span>'+(pdSel.sub?'<span class="was">'+fmt(p.price)+'</span>':'')+'<span class="per">'+(pdSel.sub?'Subscription · every '+state.freq+' weeks':'One-time purchase')+'</span></div>'
    + '<p class="opt-label">Format</p><div class="seg">'+fmtBtns+'</div>'
    + '<p class="opt-label">Purchase</p><div class="seg sub">'
    + '<button data-pd="sub" data-val="0" class="'+(!pdSel.sub?'active':'')+'">One-Time</button>'
    + '<button data-pd="sub" data-val="1" class="'+(pdSel.sub?'active':'')+'">Subscribe &amp; Save 15%</button></div>'
    + '<div class="qty-row"><div class="qty"><button data-pd="dec" aria-label="Decrease quantity">−</button><span>'+pdSel.qty+'</span><button data-pd="inc" aria-label="Increase quantity">+</button></div>'
    + '<button class="pd-add" data-pd="add">Add to Bag — '+fmt(up*pdSel.qty)+'</button></div>'
    + roastHTML
    + '<div class="pd-story">'+p.story.map(function(s){return '<p>'+s+'</p>'}).join('')+'</div>'
    + '<div class="pd-specs">'+specs.map(function(s){return '<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('')+'</div>'
    + '<div class="pd-brew"><h4>'+(p.house==='coffee'?'Brew Specification':'Steeping Specification')+'</h4>'
    + p.brew.map(function(b){return '<div class="brew-line"><span>'+b[0]+'</span><b>'+b[1]+'</b></div>'}).join('')+'</div>'
    + '</div></div>'
    + aromaSection(p)
    + '';
  var mw=document.querySelector('.pd-main');
  if(mw){ var tx=null;
    mw.addEventListener('touchstart', function(e){ tx=e.changedTouches[0].clientX; }, {passive:true});
    mw.addEventListener('touchend', function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; tx=null;
      if(Math.abs(dx)>40){ var gl=p.gallery.length; pdSel.g=(pdSel.g+(dx<0?1:-1)+gl)%gl; renderProduct(pdSel.id,true); } }, {passive:true});
  }
  var rvS=$('rvSubmit');
  if(rvS){ var rvRating=5;
    document.querySelectorAll('#rvStars button').forEach(function(b){
      b.addEventListener('click', function(){ document.querySelectorAll('#rvStars button').forEach(function(x){ x.classList.remove('active'); }); b.classList.add('active'); rvRating=parseInt(b.getAttribute('data-rv'),10); });
    });
    rvS.addEventListener('click', function(){
      var tx2=$('rvText').value.trim();
      if(!tx2){ toast('Please write a few words first'); return; }
      var nm=$('rvName').value.trim()||'A HanuMade Customer';
      var tt=$('rvTitle').value.trim()||'My review';
      REVIEWS[pdSel.id].unshift({name:nm, date:'Just now', rating:rvRating, format:pdSel.format, title:tt, text:tx2});
      renderProduct(pdSel.id, true);
      toast('Review posted — thank you');
    });
  }
  if(!keepScroll) window.scrollTo(0,0);
}
$('productWrap').addEventListener('click', function(e){
  var b=e.target.closest('button'); if(!b) return;
  var act=b.getAttribute('data-pd'); if(!act) return;
  if(act==='gthumb'){ pdSel.g=parseInt(b.getAttribute('data-val'),10); }
  else if(act==='gprev'){ var gl=byId(pdSel.id).gallery.length; pdSel.g=(pdSel.g-1+gl)%gl; }
  else if(act==='gnext'){ var gl2=byId(pdSel.id).gallery.length; pdSel.g=(pdSel.g+1)%gl2; }
  else if(act==='format'){ pdSel.format=b.getAttribute('data-val'); cardSel[pdSel.id].format=pdSel.format; }
  else if(act==='sub'){ pdSel.sub=b.getAttribute('data-val')==='1'; cardSel[pdSel.id].sub=pdSel.sub; }
  else if(act==='inc'){ pdSel.qty=Math.min(12,pdSel.qty+1); }
  else if(act==='dec'){ pdSel.qty=Math.max(1,pdSel.qty-1); }
  else if(act==='add'){ addToCart(byId(pdSel.id), pdSel.format, pdSel.sub, pdSel.qty); return; }
  renderProduct(pdSel.id, true);
});

/* ================= ORIGINS ================= */
function renderOrigins(){
  $('originBands').innerHTML = ORIGINS.map(function(o,i){
    return '<div class="origin-band'+(i%2===1?' flip':'')+'"><div class="ob-img"><img src="'+o.img+'" alt="'+o.alt+'" loading="lazy"></div>'
      +'<div class="ob-copy"><p class="ob-meta">'+o.meta+'</p><h3>'+o.name+'</h3>'
      + o.copy.map(function(c){return '<p>'+c+'</p>'}).join('')
      + '<div style="margin-top:20px"><a class="btn btn-line" href="'+L(o.target)+'">'+o.cta+'</a></div></div></div>';
  }).join('');
}

/* ================= PAGE HELPERS ================= */
(function(){ var hq=document.getElementById('heroQuiz'); if(hq) hq.addEventListener('click', function(e){ var a=document.getElementById('quiz-anchor'); if(a){ e.preventDefault(); a.scrollIntoView({behavior:'smooth'}); } }); })();
/* ================= CART ================= */
function addToCart(p, format, sub, qty){
  qty=qty||1;
  var key=p.id+'|'+format+'|'+(sub?'sub':'once');
  var found=null;
  state.cart.forEach(function(it){ if(it.key===key) found=it; });
  if(found) found.qty+=qty;
  else state.cart.push({key:key, id:p.id, format:format, sub:sub, qty:qty});
  renderCart();
  toast('Added — <b>'+p.short+'</b>');
  openDrawer();
}
function cartCount(){ return state.cart.reduce(function(a,it){return a+it.qty},0); }
function cartSubtotal(){ return state.cart.reduce(function(a,it){ return a + unitPrice(byId(it.id), it.sub)*it.qty; },0); }
function totals(){
  var sub=cartSubtotal();
  var tier = sub>=95 ? .20 : (sub>=65 ? .15 : 0);
  var tierAmt = sub*tier;
  var promoAmt = state.promo ? (sub-tierAmt)*.10 : 0;
  var hasSub = state.cart.some(function(it){return it.sub});
  var ship = state.cart.length===0 ? 0 : ((sub>=45||hasSub) ? 0 : 6.95);
  return {sub:sub, tier:tier, tierAmt:tierAmt, promoAmt:promoAmt, ship:ship, total:sub-tierAmt-promoAmt+ship};
}
function renderCart(){ saveCart();
  $('bagCount').textContent=cartCount();
  var dc=$('dockCount'); if(dc){ dc.textContent=cartCount(); dc.style.display=cartCount()?'flex':'none'; }
  var n=cartCount();
  $('drawerCount').textContent = n? '('+n+')':'';
  var box=$('drawerItems');
  if(state.cart.length===0){
    box.innerHTML='<div class="cart-empty"><span class="serif-i">Your bag is empty — the coffee room awaits.</span><a class="btn btn-dark" href="'+U('coffee/')+'" id="emptyShop">Browse the Coffees</a></div>';
    var es=$('emptyShop');
    if(es) es.addEventListener('click', closeDrawer);
  } else {
    box.innerHTML = state.cart.map(function(it){
      var p=byId(it.id), up=unitPrice(p,it.sub);
      return '<div class="cart-item"><img class="ci-thumb" src="'+p.img+'" alt="">'
        +'<div class="ci-main"><p class="ci-name">'+p.short+'</p>'
        +'<p class="ci-variant">'+it.format+' · '+p.size.split('·')[0].trim()+'</p>'
        +(it.sub?'<p class="ci-sub">Ritual Club · Every '+state.freq+' Weeks</p>':'')
        +'<div class="ci-row"><div class="qty sm">'
        +'<button data-cart="dec" data-key="'+it.key+'" aria-label="Decrease quantity">−</button><span>'+it.qty+'</span><button data-cart="inc" data-key="'+it.key+'" aria-label="Increase quantity">+</button></div>'
        +'<span class="ci-price">'+fmt(up*it.qty)+'</span></div>'
        +'<button class="ci-remove" data-cart="rm" data-key="'+it.key+'">Remove</button>'
        +'</div></div>';
    }).join('');
  }
  var t=totals();
  $('tierFill').style.width=Math.min(100, t.sub/95*100)+'%';
  $('mark45').className = t.sub>=45?'hit':'';
  $('mark65').className = t.sub>=65?'hit':'';
  $('mark95').className = t.sub>=95?'hit':'';
  var msg;
  if(state.cart.length===0) msg='Free US shipping begins at <b>'+fmt(45)+'</b> — tiered savings follow at '+fmt(65)+' and '+fmt(95)+'.';
  else if(t.sub<45) msg='Add <b>'+fmt(45-t.sub)+'</b> more for <b>free US shipping</b>.';
  else if(t.sub<65) msg='<b>Free shipping unlocked.</b> Add <b>'+fmt(65-t.sub)+'</b> more for <b>15% off</b>.';
  else if(t.sub<95) msg='<b>15% tier active.</b> Add <b>'+fmt(95-t.sub)+'</b> more for <b>20% off</b>.';
  else msg='<b>20% tier active</b> — the house thanks you. Shipping is on us.';
  $('tierMsg').innerHTML=msg;
  var rows='<div class="sum-row"><span>Subtotal</span><span>'+fmt(t.sub)+'</span></div>';
  if(t.tierAmt>0) rows+='<div class="sum-row disc"><span>Tier saving ('+Math.round(t.tier*100)+'%)</span><span>−'+fmt(t.tierAmt)+'</span></div>';
  if(t.promoAmt>0) rows+='<div class="sum-row disc"><span>Promo SAVEMORE (10%)</span><span>−'+fmt(t.promoAmt)+'</span></div>';
  rows+='<div class="sum-row"><span>US Shipping</span><span>'+(state.cart.length===0?'—':(t.ship===0?'Free':fmt(t.ship)))+'</span></div>';
  rows+='<div class="sum-row total"><span>Total</span><b>'+fmt(t.total)+'</b></div>';
  if(state.cart.length>0) rows+='<p class="co-tax-note" style="margin-top:8px">Plus sales tax — calculated at checkout based on your delivery state.</p>';
  $('summaryRows').innerHTML=rows;
  $('checkoutBtn').disabled = state.cart.length===0;
}
$('drawerItems').addEventListener('click', function(e){
  var b=e.target.closest('button'); if(!b||!b.getAttribute('data-cart')) return;
  var key=b.getAttribute('data-key'), act=b.getAttribute('data-cart');
  state.cart.forEach(function(it){
    if(it.key===key){
      if(act==='inc') it.qty++;
      if(act==='dec') it.qty=Math.max(0,it.qty-1);
      if(act==='rm') it.qty=0;
    }
  });
  state.cart=state.cart.filter(function(it){return it.qty>0});
  renderCart();
});
$('promoApply').addEventListener('click', function(){
  var v=$('promoInput').value.trim().toUpperCase();
  var m=$('promoMsg');
  if(v==='SAVEMORE'){ state.promo=true; m.className='promo-msg ok'; m.textContent='SAVEMORE applied — a further 10% has been taken from your order.'; }
  else { state.promo=false; m.className='promo-msg err'; m.textContent='That code is not recognised by the house.'; }
  renderCart();
});
var drawer=$('drawer'), scrim=$('scrim');
function openDrawer(){ drawer.classList.add('open'); scrim.classList.add('open'); }
function closeDrawer(){ drawer.classList.remove('open'); scrim.classList.remove('open'); }
$('bagOpen').addEventListener('click', openDrawer);
var dockBagBtn=$('dockBag'); if(dockBagBtn) dockBagBtn.addEventListener('click', openDrawer);
$('bagClose').addEventListener('click', closeDrawer);
scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeDrawer(); closeModal(); closeCoModal(); } });

/* ================= CHECKOUT — US ADDRESSES ONLY ================= */
var US_STATES=[['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['DC','District of Columbia'],['FL','Florida'],['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],['WY','Wyoming']];
var coStateSel=$('coState');
US_STATES.forEach(function(s){
  var o=document.createElement('option'); o.value=s[0]; o.textContent=s[0]+' — '+s[1]; coStateSel.appendChild(o);
});
function orderRows(t, withMargin){
  var rows='<div class="sum-row"'+(withMargin?' style="margin-top:10px"':'')+'><span>Subtotal</span><span>'+fmt(t.sub)+'</span></div>';
  if(t.tierAmt>0) rows+='<div class="sum-row disc"><span>Tier saving ('+Math.round(t.tier*100)+'%)</span><span>−'+fmt(t.tierAmt)+'</span></div>';
  if(t.promoAmt>0) rows+='<div class="sum-row disc"><span>SAVEMORE (10%)</span><span>−'+fmt(t.promoAmt)+'</span></div>';
  rows+='<div class="sum-row"><span>US Shipping</span><span>'+(t.ship===0?'Free':fmt(t.ship))+'</span></div>';
  return rows;
}
function taxRowHTML(abbr){
  return '<div class="sum-row"><span>Sales tax'+(abbr?' ('+abbr+')':'')+'</span><span style="text-align:right;max-width:58%">Calculated at checkout based on your delivery state</span></div>';
}
function buildCoSummary(){
  var t=totals();
  $('coSummary').innerHTML =
    state.cart.map(function(it){
      var p=byId(it.id);
      return '<div class="sum-row"><span>'+p.short+' — '+it.format+(it.sub?' · Subscription':'')+' × '+it.qty+'</span><span>'+fmt(unitPrice(p,it.sub)*it.qty)+'</span></div>';
    }).join('')
    + orderRows(t,false)
    + taxRowHTML(coStateSel.value)
    + '<div class="sum-row total"><span>Total (before sales tax)</span><b>'+fmt(t.total)+'</b></div>';
}
function openCoModal(){ buildCoSummary(); $('coModal').classList.add('open'); }
function closeCoModal(){ $('coModal').classList.remove('open'); }
$('checkoutBtn').addEventListener('click', function(){
  if(state.cart.length===0) return;
  closeDrawer(); openCoModal();
});
coStateSel.addEventListener('change', buildCoSummary);
$('coScrim').addEventListener('click', closeCoModal);
$('coPolicyLink').addEventListener('click', closeCoModal);
$('coForm').addEventListener('submit', function(e){
  e.preventDefault();
  var email=$('coEmail').value.trim();
  var name=$('coName').value.trim();
  var street=$('coStreet').value.trim();
  var apt=$('coApt').value.trim();
  var city=$('coCity').value.trim();
  var st=coStateSel.value;
  var zip=$('coZip').value.trim();
  var err=$('coErr');
  var msg='';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg='Please enter a valid email address for your order confirmation.';
  else if(!name||!street||!city) msg='Please complete your name, street address and city so we can deliver your order.';
  else if(!st) msg='Please choose your US delivery state — HanuMade delivers to US addresses only.';
  else if(!/^\d{5}(-\d{4})?$/.test(zip)) msg="That ZIP code isn't a valid US ZIP code. Please enter a 5-digit US ZIP code (or ZIP+4) — HanuMade ships to US addresses only, and non-US addresses can't be accepted.";
  if(msg){ err.textContent=msg; err.classList.add('show'); return; }
  err.classList.remove('show');
  var t=totals();
  $('ordNo').textContent='Order No. HM-'+Math.floor(100000+Math.random()*900000);
  $('coItems').innerHTML = state.cart.map(function(it){
    var p=byId(it.id);
    return '<div class="sum-row"><span>'+p.short+' — '+it.format+(it.sub?' · Subscription':'')+' × '+it.qty+'</span><span>'+fmt(unitPrice(p,it.sub)*it.qty)+'</span></div>';
  }).join('');
  $('coTotals').innerHTML =
    orderRows(t,true)
    + '<div class="sum-row"><span>Sales tax ('+st+')</span><span style="text-align:right;max-width:58%">Calculated based on your delivery state</span></div>'
    + '<div class="sum-row total"><span>Total (before sales tax)</span><b>'+fmt(t.total)+'</b></div>';
  $('coShip').textContent='Delivering to '+name+' · '+street+(apt?', '+apt:'')+' · '+city+', '+st+' '+zip+' · United States';
  closeCoModal();
  $('modal').classList.add('open');
  state.cart=[]; state.promo=false;
  $('promoInput').value='';
  $('promoMsg').className='promo-msg';
  renderCart();
});
function closeModal(){ $('modal').classList.remove('open'); }
$('modalClose').addEventListener('click', closeModal);
$('modalScrim').addEventListener('click', closeModal);

/* ================= QUIZ ================= */
var quiz={step:0, base:null, mood:null, form:null};
var QUIZ_STEPS=[
 {q:'Question One of Three', h:'Coffee, or tea?', opts:[
   {v:'coffee', b:'Coffee', s:'Bean, ground or instant'},
   {v:'tea', b:'Tea', s:'Leaf, blossom or matcha'}]},
 {q:'Question Two of Three', h:'Where does your palate rest?', opts:[
   {v:'rich', b:'Rich & Spiced', s:'Cacao, warm spice, heavy body'},
   {v:'bright', b:'Bright & Floral', s:'Citrus, blossom, botanical aromatics'}]},
 {q:'Question Three of Three', h:'How is it prepared?', opts:[
   {v:'slow', b:'The Slow Ritual', s:'Whole bean, ground or loose leaf'},
   {v:'quick', b:'The Quick Ritual', s:'Measured, dissolved, whisked — minutes'}]}
];
function quizResult(){
  var map={
    'coffee-rich-slow':'noir','coffee-rich-quick':'instant','coffee-bright-slow':'yirgacheffe','coffee-bright-quick':'velvet',
    'tea-rich-slow':'chai','tea-rich-quick':'chai','tea-bright-slow':'matcha','tea-bright-quick':'earlgrey'
  };
  return byId(map[quiz.base+'-'+quiz.mood+'-'+quiz.form]||'velvet');
}
function renderQuiz(){
  ['qp1','qp2','qp3'].forEach(function(id,i){
    $(id).className = (quiz.step>i||quiz.step===3)?'done':'';
  });
  var body=$('quizBody');
  if(quiz.step<3){
    var s=QUIZ_STEPS[quiz.step];
    body.innerHTML='<div class="quiz-step"><p class="quiz-q">'+s.q+'</p><h3>'+s.h+'</h3><div class="quiz-opts">'
      + s.opts.map(function(o){ return '<button class="quiz-opt" data-q="'+o.v+'"><b>'+o.b+'</b><span>'+o.s+'</span></button>'; }).join('')
      + '</div>'+(quiz.step>0?'<button class="link-btn" id="quizBack">← Back</button>':'')+'</div>';
    body.querySelectorAll('[data-q]').forEach(function(b){
      b.addEventListener('click', function(){
        var v=b.getAttribute('data-q');
        if(quiz.step===0) quiz.base=v; else if(quiz.step===1) quiz.mood=v; else quiz.form=v;
        quiz.step++; renderQuiz();
      });
    });
    var back=$('quizBack');
    if(back) back.addEventListener('click', function(){ quiz.step--; renderQuiz(); });
  } else {
    var p=quizResult();
    body.innerHTML='<div class="quiz-result">'
      +'<p class="r-tag">The House Recommends</p><h3>'+p.name+'</h3>'
      +'<p>'+p.note+' — '+p.tag.toLowerCase()+', roasted or blended in the USA — small-batch.</p>'
      +'<p class="r-price">'+fmt(p.price)+' <span style="font-size:12px;letter-spacing:.13em">'+p.size+'</span></p>'
      +'<div class="quiz-actions"><button class="btn btn-gold" id="quizAdd">Add to Bag</button>'
      +'<a class="btn btn-ghost" href="'+PURL(p.id)+'">View It</a>'
      +'<button class="link-btn" id="quizRestart">Start Again</button></div></div>';
    $('quizAdd').addEventListener('click', function(){ addToCart(p, p.formats[0], false, 1); });
    $('quizRestart').addEventListener('click', function(){ quiz={step:0, base:null, mood:null, form:null}; renderQuiz(); });
  }
}

/* ================= CLUB ================= */
document.querySelectorAll('#freqSeg button').forEach(function(b){
  b.addEventListener('click', function(){
    document.querySelectorAll('#freqSeg button').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active'); state.freq=parseInt(b.getAttribute('data-freq'),10);
    $('clubEcho').textContent='Every '+state.freq+' weeks · 15% saved · free shipping';
    renderCart();
  });
});
$('clubJoin').addEventListener('click', function(){
  var p=byId('velvet'); cardSel['velvet'].sub=true; refreshCards();
  addToCart(p,'Whole Bean',true,1);
});

/* ================= BREWING ================= */
function brewPanelHTML(key){
  var d=BREWS[key];
  return '<div class="brew-panel">'+(d.img?'<img class="brew-img" src="'+d.img+'" alt="'+d.imgAlt+'" loading="lazy">':'')+'<h3>'+d.title+'</h3><p class="serif-i">'+d.sub+'</p>'
    +'<div class="brew-table">'+d.cells.map(function(c){ return '<div class="brew-cell"><span>'+c[0]+'</span><b>'+c[1]+'</b><p>'+c[2]+'</p></div>'; }).join('')+'</div>'
    +'<p class="brew-note">'+d.note+'</p></div>';
}
/* ================= CHROME ================= */
var ANN=[
 'Free US Shipping on Orders <b>$45+</b> &nbsp;·&nbsp; 15% Off <b>$65+</b> &nbsp;·&nbsp; 20% Off <b>$95+</b>',
 'Roasted in Small Batches · <b>Shipped Within the USA</b>',
 'Subscribe &amp; Save <b>15%</b> · Free US Shipping on Every Ritual Club Order'
];
var annI=0;
setInterval(function(){
  var el=$('announceText');
  el.style.opacity=0;
  setTimeout(function(){ annI=(annI+1)%ANN.length; el.innerHTML=ANN[annI]; el.style.opacity=1; },500);
},4500);
var stripTxt='Ethiopia <i>·</i> Colombia <i>·</i> India <i>·</i> Japan <i>·</i> Global Blends <i>·</i> Roasted in the USA <i>·</i> ';
$('stripIn').innerHTML=stripTxt+stripTxt+stripTxt+stripTxt;
$('menuBtn').addEventListener('click', function(){
  $('mobileNav').classList.toggle('open');
});
$('newsForm').addEventListener('submit', function(e){
  e.preventDefault();
  $('newsOk').style.display='block';
  $('newsEmail').value='';
});
var toastTimer=null;
function toast(html){
  var t=$('toast'); t.innerHTML=html; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){ t.classList.remove('show'); },2600);
}

/* Init */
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
