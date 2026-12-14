/* HanuMade storefront behaviour: menu, bag drawer (Shopify AJAX cart), card + PDP variant pickers, gallery, filters, quiz, club rhythm. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  function money(c){ return '$'+(c/100).toFixed(2); }
  /* screenshot helper: ?hm_slice=N shows one 1400px-tall slice of the page so previews stay legible */
  var qs=new URLSearchParams(location.search), sl=qs.get('hm_slice');
  if(sl!==null){ var h=parseInt(qs.get('hm_h')||'1400',10), n=parseInt(sl,10)||0;
    document.documentElement.style.cssText='height:'+h+'px;overflow:hidden';
    document.body.style.cssText='height:'+h+'px;overflow:hidden;position:relative';
    var w=document.createElement('div'); w.style.cssText='position:relative;top:-'+(n*h)+'px';
    while(document.body.firstChild){ w.appendChild(document.body.firstChild); } document.body.appendChild(w);
    $$('header').forEach(function(x){ x.style.position='relative'; }); $$('.app-dock').forEach(function(x){ x.style.position='absolute'; x.style.top=(n*h+h-x.offsetHeight)+'px'; x.style.bottom='auto'; });
  }

  /* scroll lock: drawers/sheets freeze the page and restore the exact position on close */
  var lockY=0, lockN=0;
  window.hmLock=function(on){
    var b=document.body, h=document.documentElement;
    if(on){ lockN++; if(lockN>1) return; lockY=window.scrollY||window.pageYOffset||0;
      var sbw=window.innerWidth-h.clientWidth; b.style.position='fixed'; b.style.top=(-lockY)+'px'; b.style.left='0'; b.style.right='0'; b.style.width='100%'; if(sbw>0) b.style.paddingRight=sbw+'px'; h.classList.add('hm-locked'); }
    else { if(!lockN) return; lockN--; if(lockN) return; b.style.position=''; b.style.top=''; b.style.left=''; b.style.right=''; b.style.width=''; b.style.paddingRight=''; h.classList.remove('hm-locked');
      try{ window.scrollTo({top:lockY,left:0,behavior:'instant'}); }catch(e){ var sb=h.style.scrollBehavior; h.style.scrollBehavior='auto'; window.scrollTo(0,lockY); h.style.scrollBehavior=sb; } }
  };
  /* menu */
  var mb=$('#menuBtn'), mn=$('#mobileNav');
  function setMenu(o){ if(!mn) return; var was=mn.classList.contains('open'); mn.classList.toggle('open',o); if(was!==!!o && window.innerWidth<=1180) window.hmLock(!!o); mb.setAttribute('aria-expanded',o); mb.setAttribute('aria-label',o?'Close menu':'Open menu'); mb.classList.toggle('is-open',o); }
  if(mb){ mb.setAttribute('aria-expanded','false'); mb.addEventListener('click',function(){ setMenu(!mn.classList.contains('open')); }); }
  if(mn){ $$('a',mn).forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); }); document.addEventListener('keydown',function(e){ if(e.key==='Escape' && mn.classList.contains('open')){ setMenu(false); try{ mb.focus({preventScroll:true}); }catch(e){ mb.focus(); } } }); }
  /* announce rotation */
  var ANN=['Free US Shipping on Orders <b>$45+</b> &nbsp;·&nbsp; <b>10% Off</b> Orders <b>$75+</b>','Roasted in the USA · <b>Ships Within the USA</b>','The Ritual Club Opens with the <b>2027</b> Launch'], ai=0, at=$('#announceText');
  if(at && sl===null){ var aStart=function(){ setInterval(function(){ at.style.opacity=0; setTimeout(function(){ ai=(ai+1)%ANN.length; at.innerHTML=ANN[ai]; at.style.opacity=1; },250); },6000); };
    var aLater=function(){ setTimeout(aStart,8000); };
    if(document.readyState==='complete') aLater(); else window.addEventListener('load',aLater,{once:true}); }
  /* toast */
  function toast(t){ var e=$('#toast'); if(!e) return; e.textContent=t; e.classList.add('show'); setTimeout(function(){ e.classList.remove('show'); },2200); }
  /* drawer */
  var drawer=$('#drawer'), scrim=$('#scrim');
  function openD(){ if(!drawer.classList.contains('open')) window.hmLock(true); drawer.classList.add('open'); scrim.classList.add('open'); render(); }
  function closeD(){ if(drawer.classList.contains('open')) window.hmLock(false); drawer.classList.remove('open'); scrim.classList.remove('open'); }
  [$('#bagOpen'),$('#dockBag')].forEach(function(b){ if(b) b.addEventListener('click',function(e){ e.preventDefault(); openD(); }); });
  if($('#bagClose')) $('#bagClose').addEventListener('click',closeD); if(scrim) scrim.addEventListener('click',closeD);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeD(); });
  function counts(n){ $('#bagCount').textContent=n; var d=$('#dockCount'); if(d){ d.textContent=n; d.style.display=n?'flex':'none'; } }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function render(){
    return fetch(HMS.root.replace(/\/$/,'')+'/cart.js',{headers:{'Accept':'application/json'}}).then(function(r){return r.json();}).then(function(c){
      counts(c.item_count); $('#drawerCount').textContent=c.item_count?'('+c.item_count+')':'';
      var box=$('#drawerItems');
      if(!c.items.length){ box.innerHTML='<div class="cart-empty"><span class="serif-i">Your bag is empty: the coffee room awaits.</span><a class="btn btn-dark" href="/collections/coffee">Browse the Coffees</a></div>'; }
      else box.innerHTML=c.items.map(function(it){
        return '<div class="cart-item">'+(it.image?'<img class="ci-thumb" src="'+it.image+'&width=120" alt="">':'<span class="ci-thumb hm-ci-swatch"></span>')
          +'<div class="ci-main"><p class="ci-name">'+esc(it.product_title)+'</p><p class="ci-variant">'+esc(it.variant_title||'')+'</p>'
          +'<div class="ci-row"><div class="qty sm"><button data-k="'+it.key+'" data-n="'+(it.quantity-1)+'" aria-label="Decrease quantity">−</button><span>'+it.quantity+'</span><button data-k="'+it.key+'" data-n="'+(it.quantity+1)+'" aria-label="Increase quantity">+</button></div>'
          +'<span class="ci-price">'+money(it.final_line_price)+'</span></div><button class="ci-remove" data-k="'+it.key+'" data-n="0">Remove</button></div></div>';
      }).join('');
      var s=c.items_subtotal_price/100;
      $('#tierFill').style.width=Math.min(100,s/75*100)+'%';
      [45,75].forEach(function(t){ $('#mark'+t).className=s>=t?'hit':''; });
      var m; if(!c.items.length) m='Free U.S. shipping at <b>$45.00</b>.'; else if(s<45) m='You\'re <b>'+money(4500-c.items_subtotal_price)+'</b> away from free shipping.'; else if(s<75) m='<b>Free shipping unlocked.</b> Add <b>'+money(7500-c.items_subtotal_price)+'</b> more to get 10% off.'; else m='<b>Free shipping unlocked</b> and <b>10% off</b> applies.';
      $('#tierMsg').innerHTML=m;
      $('#summaryRows').innerHTML='<div class="sum-row"><span>Subtotal</span><span>'+money(c.items_subtotal_price)+'</span></div><div class="sum-row"><span>US Shipping</span><span>'+(c.items.length?(s>=45?'Free':'At checkout'):'—')+'</span></div><div class="sum-row total"><span>Total</span><b>'+money(c.total_price)+'</b></div>'+(c.items.length?'<p class="co-tax-note" style="margin-top:8px">Plus sales tax, calculated at checkout based on your delivery state.</p>':'');
      var cb=$('#checkoutBtn'); if(cb){ cb.style.pointerEvents=c.items.length?'':'none'; cb.style.opacity=c.items.length?'':'.45'; } if(window.hmGiftSync) window.hmGiftSync(c); var gb=$('#giftBox'); if(gb) gb.style.display=c.items.length?'':'none';
    });
  }
  if($('#drawerItems')) $('#drawerItems').addEventListener('click',function(e){ var b=e.target.closest('[data-k]'); if(!b) return;
    fetch('/cart/change.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({id:b.getAttribute('data-k'),quantity:parseInt(b.getAttribute('data-n'),10)})}).then(render); });
  /* add to bag */
  document.addEventListener('submit',function(e){ var f=e.target.closest('form[data-hm-add]'); if(!f) return; e.preventDefault();
    var btn=f.querySelector('[type=submit]'); if(btn) btn.disabled=true;
    fetch('/cart/add.js',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)}).then(function(r){ return r.json().then(function(j){ if(!r.ok) throw j; return j; }); })
      .then(function(){ toast('Added to your bag'); openD(); }).catch(function(j){ toast((j&&j.description)||'Could not add to bag'); })
      .then(function(){ if(btn) btn.disabled=false; });
  });
  /* variant seg buttons (cards + PDP) */
  document.addEventListener('click',function(e){ var b=e.target.closest('.seg [data-variant]'); if(!b) return;
    var f=b.closest('form'); $$('[data-variant]',f).forEach(function(x){ x.classList.remove('active'); }); b.classList.add('active');
    f.querySelector('input[name=id]').value=b.getAttribute('data-variant');
    var add=f.querySelector('.pd-add'); if(add && b.getAttribute('data-price')){ add.setAttribute('data-price',b.getAttribute('data-price')); upd(f); }
  });
  function upd(f){ var q=parseInt(f.querySelector('input[name=quantity]').value,10), add=f.querySelector('.pd-add'), t=f.querySelector('[data-add-total]'); if(t) t.textContent=money(parseInt(add.getAttribute('data-price'),10)*q); }
  $$('form[data-hm-pdp]').forEach(function(f){ f.addEventListener('click',function(e){ var b=e.target.closest('[data-q]'); if(!b) return;
    var inp=f.querySelector('input[name=quantity]'), q=parseInt(inp.value,10); q=b.getAttribute('data-q')==='inc'?Math.min(12,q+1):Math.max(1,q-1); inp.value=q; f.querySelector('[data-q-val]').textContent=q; upd(f); }); });
  /* card image dots */
  document.addEventListener('click',function(e){ var d=e.target.closest('.cdot'); if(!d) return; e.preventDefault(); e.stopPropagation();
    var ph=d.closest('.card-photo'); ph.querySelector('img').src=d.getAttribute('data-src'); ph.querySelector('img').removeAttribute('srcset');
    $$('.cdot',ph).forEach(function(x){ x.classList.remove('on'); }); d.classList.add('on'); },true);
  /* PDP gallery */
  $$('[data-hm-gallery]').forEach(function(g){ var th=$$('.pd-thumb',g), i=0, img=$('#pdMainImg',g); if(!th.length||!img) return;
    function show(n){ i=(n+th.length)%th.length; var t=th[i]; img.removeAttribute('srcset'); img.src=t.getAttribute('data-src'); img.alt=t.getAttribute('data-alt');
      th.forEach(function(x){ x.classList.remove('active'); }); t.classList.add('active'); var c=$('.g-count',g); if(c) c.textContent=(i+1)+' / '+th.length; var cp=$('[data-g-cap]',g); if(cp) cp.textContent=t.getAttribute('data-cap'); $$('.pd-dot',g).forEach(function(d,k){ d.classList.toggle('on',k===i); }); }
    g.addEventListener('click',function(e){ var b=e.target.closest('[data-g]'); if(!b) return; var v=b.getAttribute('data-g'); show(v==='prev'?i-1:v==='next'?i+1:parseInt(v,10)); });
    var tx=null, mw=$('.pd-main',g); mw.addEventListener('touchstart',function(e){ tx=e.changedTouches[0].clientX; },{passive:true});
    mw.addEventListener('touchend',function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; tx=null; if(Math.abs(dx)>40) show(i+(dx<0?1:-1)); },{passive:true});
  });
  /* collection filter bar */
  var FB=$('[data-fb]'); if(FB){ (function(){
    var grid=$('#hmGrid'); if(!grid) return;
    var cards=$$('.card[data-card]',grid), feat=$('.card-feature',grid);
    cards.forEach(function(c,i){ c._i=i; c._p=parseInt(c.getAttribute('data-price')||'0',10); });
    var KEYS=['origin','roast','format'], st={origin:'all',roast:'all',format:'all',only:false,sort:'featured'};
    var noun=(FB.getAttribute('data-noun')||'product|products').split('|');
    var toggle=$('[data-fb-toggle]',FB), toggleVal=toggle?toggle.getAttribute('data-v'):'decaf';
    var drawer=$('[data-fb-drawer]',FB), backdrop=$('.fb-backdrop',FB), openBtn=$('[data-fb-open]',FB);
    var mq=window.matchMedia('(max-width:1180px)');
    var SORTS={featured:'Featured','price-asc':'Price: low to high','price-desc':'Price: high to low'};
    function fmts(c){ return c.getAttribute('data-formats')||''; }
    function match(c,s,skip){
      if(skip!=='origin'&&s.origin!=='all'&&c.getAttribute('data-origin')!==s.origin) return false;
      if(skip!=='roast'&&s.roast!=='all'&&c.getAttribute('data-roast')!==s.roast) return false;
      if(skip!=='format'&&s.format!=='all'&&fmts(c).indexOf('|'+s.format+'|')<0) return false;
      if(skip!=='only'&&s.only&&c.getAttribute('data-caff')!==toggleVal) return false;
      return true;
    }
    function readURL(){
      var q=new URLSearchParams(location.search);
      KEYS.forEach(function(k){ var v=q.get(k); st[k]='all';
        if(v){ var ok=$$('[data-fb-dd="'+k+'"] .fb-opt',FB).some(function(o){ return o.getAttribute('data-v')===v; }); if(ok) st[k]=v; } });
      st.only=q.get(toggleVal==='free'?'caffeine-free':'decaf')==='1';
      var so=q.get('sort'); st.sort=SORTS[so]?so:'featured';
    }
    function writeURL(push){
      var q=new URLSearchParams(location.search);
      KEYS.concat([toggleVal==='free'?'caffeine-free':'decaf','sort']).forEach(function(k){ q.delete(k); });
      KEYS.forEach(function(k){ if(st[k]!=='all') q.set(k,st[k]); });
      if(st.only) q.set(toggleVal==='free'?'caffeine-free':'decaf','1');
      if(st.sort!=='featured') q.set('sort',st.sort);
      var qs=q.toString(), url=location.pathname+(qs?'?'+qs:'')+location.hash;
      if(url===location.pathname+location.search+location.hash) return;
      try{ history[push?'pushState':'replaceState']({hmfb:1},'',url); }catch(e){}
    }
    function active(){ return KEYS.some(function(k){ return st[k]!=='all'; })||st.only; }
    function label(o){ var l=$('.fb-opt-l',o); return l?l.textContent:''; }
    function apply(){
      var n=0;
      cards.forEach(function(c){ var ok=match(c,st); c.classList.toggle('hidden-card',!ok); if(ok) n++; });
      var order=cards.slice().sort(function(a,b){
        if(st.sort==='price-asc'&&a._p!==b._p) return a._p-b._p;
        if(st.sort==='price-desc'&&a._p!==b._p) return b._p-a._p;
        return a._i-b._i; });
      order.forEach(function(c){ grid.appendChild(c); });
      if(feat){ grid.appendChild(feat); feat.style.display=active()?'none':''; }
      KEYS.forEach(function(k){
        var dd=$('[data-fb-dd="'+k+'"]',FB); if(!dd) return;
        var shown=0;
        $$('.fb-opt',dd).forEach(function(o){ var v=o.getAttribute('data-v');
          if(v==='all'){ o.setAttribute('aria-checked',st[k]==='all'?'true':'false'); return; }
          var cnt=cards.filter(function(c){ if(!match(c,st,k)) return false; return k==='format'?fmts(c).indexOf('|'+v+'|')>-1:c.getAttribute('data-'+k)===v; }).length;
          var nn=$('[data-fb-n]',o); if(nn) nn.textContent=cnt;
          o.hidden=(cnt===0&&st[k]!==v); if(!o.hidden) shown++;
          o.setAttribute('aria-checked',st[k]===v?'true':'false'); });
        dd.hidden=shown<1&&st[k]==='all';
        dd.classList.toggle('is-set',st[k]!=='all');
        var bv=$('[data-fb-val]',dd);
        if(bv){ var sel=$('.fb-opt[data-v="'+st[k].replace(/"/g,'')+'"]',dd); bv.textContent=(st[k]!=='all'&&sel)?label(sel):''; }
      });
      if(toggle){
        var tc=cards.filter(function(c){ return match(c,st,'only')&&c.getAttribute('data-caff')===toggleVal; }).length;
        toggle.checked=st.only; var tn=$('[data-fb-toggle-n]',FB); if(tn) tn.textContent=tc;
        toggle.closest('[data-fb-toggle-wrap]').hidden=(tc===0&&!st.only);
      }
      $$('[data-sort]',FB).forEach(function(o){ o.setAttribute('aria-checked',o.getAttribute('data-sort')===st.sort?'true':'false'); });
      var sv=$('[data-fb-dd="sort"] [data-fb-val]',FB); if(sv) sv.textContent=SORTS[st.sort];
      var txt=n+' '+(n===1?noun[0]:noun[1]);
      var cc=$('#coffeeCount'); if(cc) cc.textContent=txt;
      var an=$('[data-fb-apply-n]',FB); if(an) an.textContent=txt;
      $$('[data-fb-clear]',FB).forEach(function(b){ b.hidden=!active(); });
      var badge=$('[data-fb-badge]',FB); if(badge){ var k=KEYS.filter(function(x){ return st[x]!=='all'; }).length+(st.only?1:0); badge.textContent=k; badge.hidden=!k; }
      var em=$('#coffeeEmpty'); if(em) em.style.display=n?'none':'block';
      grid.style.display=n?'':'none';
    }
    function closeMenus(except){ $$('.fb-dd.is-open',FB).forEach(function(d){ if(d!==except){ d.classList.remove('is-open'); var b=$('.fb-btn',d); if(b) b.setAttribute('aria-expanded','false'); } }); }
    function openDrawer(){ drawer.classList.add('is-open'); backdrop.hidden=false; requestAnimationFrame(function(){ backdrop.classList.add('is-on'); }); window.hmLock(true); openBtn.setAttribute('aria-expanded','true'); var c=$('.fb-close',drawer); if(c) c.focus(); }
    function closeDrawer(){ if(!drawer.classList.contains('is-open')) return; drawer.classList.remove('is-open'); backdrop.classList.remove('is-on'); setTimeout(function(){ backdrop.hidden=true; },250); window.hmLock(false); openBtn.setAttribute('aria-expanded','false'); try{ openBtn.focus({preventScroll:true}); }catch(e){ openBtn.focus(); } }
    FB.addEventListener('click',function(e){
      var b=e.target.closest('.fb-btn');
      if(b){ var dd=b.closest('.fb-dd'); var open=!dd.classList.contains('is-open'); closeMenus(dd); dd.classList.toggle('is-open',open); b.setAttribute('aria-expanded',open?'true':'false'); return; }
      var so=e.target.closest('[data-sort]');
      if(so){ st.sort=so.getAttribute('data-sort'); closeMenus(); writeURL(true); apply(); return; }
      var o=e.target.closest('.fb-opt');
      if(o){ var k=o.closest('.fb-dd').getAttribute('data-fb-dd'); st[k]=o.getAttribute('data-v'); closeMenus(); writeURL(true); apply(); return; }
      if(e.target.closest('[data-fb-clear]')){ KEYS.forEach(function(k){ st[k]='all'; }); st.only=false; writeURL(true); apply(); return; }
      if(e.target.closest('[data-fb-open]')){ openDrawer(); return; }
      if(e.target.closest('[data-fb-close]')){ closeDrawer(); return; }
    });
    if(toggle) toggle.addEventListener('change',function(){ st.only=toggle.checked; writeURL(true); apply(); });
    document.addEventListener('click',function(e){ if(!e.target.closest('.fb-dd')) closeMenus(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeMenus(); closeDrawer(); } });
    window.addEventListener('popstate',function(){ readURL(); apply(); });
    if(mq.addEventListener) mq.addEventListener('change',function(){ closeDrawer(); closeMenus(); });
    readURL(); apply();
  })(); }
  /* quiz */
  var qp=$('[data-hm-quiz]'); if(qp){ var S=[{q:'Question One of Three',h:'Coffee, or tea?',o:[['coffee','Coffee','Bean, ground or instant'],['tea','Tea','Leaf, blossom or matcha']]},{q:'Question Two of Three',h:'Where does your palate rest?',o:[['rich','Rich & Spiced','Cacao, warm spice, heavy body'],['bright','Bright & Floral','Citrus, blossom, botanical aromatics']]},{q:'Question Three of Three',h:'How is it prepared?',o:[['slow','The Slow Ritual','Whole bean, ground or loose leaf'],['quick','The Quick Ritual','Measured, dissolved, whisked: minutes']]}], st=0, ans=[];
    var body=$('.hm-quiz-body',qp), bars=$$('.quiz-progress i',qp);
    function draw(){ bars.forEach(function(b,i){ b.className=(st>i||st===3)?'done':''; });
      if(st<3){ var s=S[st]; body.innerHTML='<div class="quiz-step"><p class="quiz-q">'+s.q+'</p><h3>'+s.h+'</h3><div class="quiz-opts">'+s.o.map(function(o){ return '<button type="button" class="quiz-opt" data-q="'+o[0]+'"><b>'+esc(o[1])+'</b><span>'+esc(o[2])+'</span></button>'; }).join('')+'</div>'+(st>0?'<button type="button" class="link-btn" data-quiz-back>← Back</button>':'')+'</div>'; }
      else { var t=qp.querySelector('template[data-result="'+ans.join('-')+'"]'); body.innerHTML=''; if(t) body.appendChild(t.content.cloneNode(true)); } }
    qp.addEventListener('click',function(e){ var o=e.target.closest('[data-q]'); if(o){ ans[st]=o.getAttribute('data-q'); st++; draw(); return; }
      if(e.target.closest('[data-quiz-back]')){ st--; draw(); return; } if(e.target.closest('[data-quiz-restart]')){ st=0; ans=[]; draw(); } });
    draw(); }
  /* club rhythm */
  var fq=$('[data-hm-freq]'); if(fq) fq.addEventListener('click',function(e){ var b=e.target.closest('[data-freq]'); if(!b) return; $$('[data-freq]',fq).forEach(function(x){ x.classList.toggle('active',x===b); }); var ec=$('[data-hm-freq-echo]'); if(ec) ec.textContent='Every '+b.getAttribute('data-freq')+' weeks · 10% saved'; });
  /* mobile sticky add-to-bag on product pages */
  (function(){
    var add=$('.pd-add'); if(!add || !('IntersectionObserver' in window)) return;
    var t=$('.pd-info h1, .pd-title, h1'), bar=document.createElement('div');
    bar.className='hm-sticky-buy'; bar.setAttribute('aria-hidden','true');
    bar.innerHTML='<div class="sb-t"><b></b><span></span></div><button type="button" tabindex="-1">Add to Bag</button>';
    $('b',bar).textContent=t?t.textContent.trim():'';
    function sync(){ var p=add.getAttribute('data-price'); $('span',bar).textContent=p?money(parseInt(p,10)):''; var b=$('button',bar); b.disabled=add.disabled; }
    sync(); new MutationObserver(sync).observe(add,{attributes:true,attributeFilter:['data-price','disabled']});
    $('button',bar).addEventListener('click',function(){ add.click(); });
    document.body.appendChild(bar);
    new IntersectionObserver(function(es){ var e=es[0]; var past=!e.isIntersecting && e.boundingClientRect.bottom<0 && (window.scrollY||0)>300 && !/hm_slice/.test(location.search); bar.classList.toggle('show',past); bar.setAttribute('aria-hidden',past?'false':'true'); $('button',bar).tabIndex=past?0:-1; },{threshold:0}).observe(add);
  })();
})();

/* brew calculator + gift note */
(function(){
  var $=function(q,r){return (r||document).querySelector(q);}, $$=function(q,r){return Array.prototype.slice.call((r||document).querySelectorAll(q));};
  var oz=function(g){return Math.round(g/29.57);};
  $$('[data-hm-calc]').forEach(function(el){
    var kind=el.getAttribute('data-kind'), a=$('[data-calc-a]',el), b=$('[data-calc-b]',el), note=$('[data-calc-note]',el);
    function show(sz){
      if(kind==='matcha'){ var n=parseInt(sz,10); a.textContent=(2*n)+' g'; b.textContent=(60*n)+'–'+(70*n)+' ml'; note.textContent='2 g matcha to 60–70 ml of 175°F / 80°C water. Whisk in a brisk W motion until frothy.'; return; }
      var w=sz==='carafe'?1000:240*parseInt(sz,10), r=kind==='cold'?8:16, g=Math.round(w/r);
      a.textContent=g+' g'; b.textContent=w.toLocaleString('en-US')+' g · '+oz(w)+' fl oz';
      note.textContent=kind==='cold'?'1:8 coffee to water, as a concentrate. Steep 12–16 hours, strain, then dilute to taste. Carafe = 1 litre (34 fl oz) of water.':'1:16 coffee to water, with water at 200°F / 93°C. A starting point: adjust to taste. Carafe = 1 litre (34 fl oz) of water.';
    }
    el.addEventListener('click',function(e){ var t=e.target.closest('[data-size]'); if(!t) return;
      $$('[data-size]',el).forEach(function(x){ var on=x===t; x.classList.toggle('active',on); x.setAttribute('aria-pressed',on?'true':'false'); }); show(t.getAttribute('data-size')); });
    show('1');
  });
  var chk=$('#giftCheck'), msg=$('#giftMsg'), wrap=$('#giftMsgWrap'); if(!chk||!msg) return;
  var tm=null, busy=Promise.resolve();
  function save(){ var on=chk.checked, m=msg.value.trim();
    busy=busy.then(function(){ return fetch('/cart/update.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({note:on?('GIFT'+(m?': '+m:'')):'',attributes:{'Gift':on?'Yes':'','Gift message':on?m:''}})}).catch(function(){}); }); return busy; }
  chk.addEventListener('change',function(){ wrap.hidden=!chk.checked; if(chk.checked) msg.focus(); save(); });
  msg.addEventListener('input',function(){ clearTimeout(tm); tm=setTimeout(save,500); });
  msg.addEventListener('blur',function(){ clearTimeout(tm); save(); });
  var cb=$('#checkoutBtn'); if(cb) cb.addEventListener('click',function(e){ if(!chk.checked) return; e.preventDefault(); clearTimeout(tm); var h=cb.href; save().then(function(){ location.href=h; }); });
  window.hmGiftSync=function(c){ var on=!!(c.attributes&&c.attributes['Gift']==='Yes'); if(document.activeElement===msg) return; chk.checked=on; wrap.hidden=!on; if(on&&!msg.value) msg.value=(c.attributes['Gift message']||''); };

  /* sticky header height -> anchor offset */
  var hd=$('header');
  function hh(){ if(hd) document.documentElement.style.setProperty('--hm-hh', Math.round(hd.getBoundingClientRect().height)+'px'); }
  hh(); window.addEventListener('resize',hh); window.addEventListener('load',hh);
  document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#"]'); if(!a) return; var id=a.getAttribute('href').slice(1); if(!id) return; var t=document.getElementById(id); if(!t) return;
    e.preventDefault(); hh(); var off=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
    var y=t.getBoundingClientRect().top+window.scrollY-off; var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0,y),behavior:rm?'auto':'smooth'}); if(history.pushState) history.pushState(null,'','#'+id); });

  /* keep a #hash target in place while content above it settles (lazy media, fonts, hero sizing) */
  (function(){
    var hid='', ht=null, stop=false, until=0, timer=null;
    ['wheel','touchstart','keydown','pointerdown'].forEach(function(ev){ window.addEventListener(ev,function(){ stop=true; },{passive:true}); });
    function fix(){ if(stop||Date.now()>until||!ht||location.hash.slice(1)!==hid) return; hh();
      var off=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
      var d=ht.getBoundingClientRect().top-off; if(Math.abs(d)>2) window.scrollTo({top:Math.max(0,window.scrollY+d),behavior:'instant'}); }
    function loop(){ fix(); if(!stop&&Date.now()<until) timer=setTimeout(loop,200); }
    function start(delay){ hid=(location.hash||'').slice(1); ht=null; try{ ht=hid&&document.getElementById(hid); }catch(e){}
      if(!ht) return; clearTimeout(timer); stop=false; until=Date.now()+(delay||0)+5000;
      if(delay) timer=setTimeout(loop,delay); else loop(); }
    if('scrollRestoration' in history) history.scrollRestoration='manual';
    if(document.readyState==='complete') start(0); else window.addEventListener('load',function(){ start(0); },{once:true});
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ setTimeout(fix,50); });
    window.addEventListener('hashchange',function(){ start(900); });
    document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#"]'); if(a&&a.getAttribute('href').length>1) setTimeout(function(){ start(900); },0); });
  })();
})();
