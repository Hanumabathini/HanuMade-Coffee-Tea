(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var scrim=$('#scrim');
function open(d){d.classList.add('on');scrim&&scrim.classList.add('on');document.body.style.overflow='hidden'}
function closeAll(){$$('.drawer.on').forEach(function(d){d.classList.remove('on')});scrim&&scrim.classList.remove('on');document.body.style.overflow=''}
scrim&&scrim.addEventListener('click',closeAll);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
document.addEventListener('click',function(e){if(e.target.closest('[data-close]'))closeAll()});
var b=$('#burger');b&&b.addEventListener('click',function(){open($('#navDrawer'))});
// announcement
var at=$('#annText');if(at){var msgs=(at.dataset.msgs||'').split('|'),ai=0;function sh(n){ai=(ai+n+msgs.length)%msgs.length;at.textContent=msgs[ai]}
var p=$('#annPrev'),n=$('#annNext');p&&p.addEventListener('click',function(){sh(-1)});n&&n.addEventListener('click',function(){sh(1)});}
// shop dropdown
var sb=$('#shopBtn'),sm=$('#shopMenu');if(sb&&sm){sb.addEventListener('click',function(e){e.stopPropagation();var o=sm.hidden;sm.hidden=!o;sb.setAttribute('aria-expanded',o)});document.addEventListener('click',function(e){if(!e.target.closest('#shopDrop')){sm.hidden=true;sb.setAttribute('aria-expanded','false')}})}
// hero
var hero=$('#hero');if(hero){var sl=$$('.hslide',hero),bt=$$('.storySwitch button',hero),hi=0,tm;
function go(i){hi=i;sl.forEach(function(s,k){var on=k===i;s.classList.toggle('on',on);s.setAttribute('aria-hidden',!on);if(on)s.removeAttribute('inert');else s.setAttribute('inert','')});bt.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)})}
bt.forEach(function(x,k){x.addEventListener('click',function(){clearInterval(tm);go(k)})});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tm=setInterval(function(){go((hi+1)%sl.length)},7000);}
// tabs + slider
$$('.popular .tabs button').forEach(function(t){t.addEventListener('click',function(){$$('.popular .tabs button').forEach(function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',x===t)});$$('[data-tabpane]').forEach(function(p){p.hidden=p.dataset.tabpane!==t.dataset.tab;if(!p.hidden){p.id='popTrack'}else{p.removeAttribute('id')}})})});
function track(){return $('[data-tabpane]:not([hidden])')}
function step(d){var t=track();if(!t)return;var c=t.querySelector('.card');t.parentNode.scrollBy({left:d*((c?c.offsetWidth:280)+20),behavior:'smooth'})}
var pp=$('#popPrev'),pn=$('#popNext');pp&&pp.addEventListener('click',function(){step(-1)});pn&&pn.addEventListener('click',function(){step(1)});
// field guide
var fc=$$('.fieldControls button'),fp=$$('.fieldPart'),fi=$$('.fieldPhotos img');fc.forEach(function(x,k){x.addEventListener('click',function(){fc.forEach(function(y,j){y.setAttribute('aria-pressed',j===k)});fp.forEach(function(y,j){y.hidden=j!==k});fi.forEach(function(y,j){y.classList.toggle('selected',j===k)})})});
// filters
var fb=$('#filterBtn'),fpnl=$('#filterPanel');fb&&fpnl&&fb.addEventListener('click',function(){fpnl.hidden=!fpnl.hidden;fb.setAttribute('aria-expanded',!fpnl.hidden)});
// gallery
var gi=$('#galImg'),gn=$('#galN');$$('.thumbs button').forEach(function(x,k){x.addEventListener('click',function(){$$('.thumbs button').forEach(function(y){y.classList.toggle('on',y===x);y.setAttribute('aria-pressed',y===x)});if(gi){gi.removeAttribute('srcset');gi.src=x.dataset.src;gi.setAttribute('srcset',x.dataset.srcset);gi.alt=x.dataset.alt}if(gn)gn.textContent=k+1})});
// variants
var vj=$('#pdpVariants');if(vj){var V=JSON.parse(vj.textContent),groups=$$('.pills[data-option]');
function sync(){var sel=groups.map(function(g){var o=g.querySelector('.on');return o?o.dataset.value:null});var m=V.filter(function(v){return v.options.every(function(o,i){return o===sel[i]})})[0];if(!m)return;$('#pdpVariant').value=m.id;$('#pdpPrice').textContent=m.price;var a=$('#pdpAdd'),s=$('#stickyAdd');[a,s].forEach(function(x){if(!x)return;x.disabled=!m.available});if(a)a.textContent=m.available?'Add to cart · '+m.price:'Coming soon';if(s)s.textContent=m.available?'Add · '+m.price:'Coming soon';var sp=$('#stickyPrice');if(sp)sp.textContent=m.price;var u=new URL(location.href);u.searchParams.set('variant',m.id);history.replaceState(null,'',u)}
groups.forEach(function(g){$$('button',g).forEach(function(x){x.addEventListener('click',function(){$$('button',g).forEach(function(y){y.classList.toggle('on',y===x);y.setAttribute('aria-pressed',y===x)});sync()})})})}
var qv=$('#qVal');if(qv){$('#qMinus').addEventListener('click',function(){qv.value=Math.max(1,(+qv.value||1)-1)});$('#qPlus').addEventListener('click',function(){qv.value=(+qv.value||1)+1})}
// sticky bar
var sbar=$('#stickyBar'),add=$('#pdpAdd');if(sbar&&add&&'IntersectionObserver' in window){new IntersectionObserver(function(e){sbar.classList.toggle('on',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(add)}
// cart
var root=(window.Shopify&&Shopify.routes&&Shopify.routes.root)||'/';
function toast(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},2200)}
function render(sections){var h=sections&&sections['v2-cart-drawer'];if(!h)return;var d=new DOMParser().parseFromString(h,'text/html'),nd=d.querySelector('#cartDrawer'),od=$('#cartDrawer');if(nd&&od){od.innerHTML=nd.innerHTML}
var c=(nd&&nd.querySelector('h3')||{}).textContent||'';var m=c.match(/\((\d+)\)/),n=m?m[1]:0;['#cartCount','#bottomCount'].forEach(function(s){var e=$(s);if(e){e.textContent=n;e.hidden=!+n}})}
document.addEventListener('submit',function(e){var f=e.target.closest('[data-v2-add],#pdpForm');if(!f||e.submitter&&e.submitter.name==='checkout')return;e.preventDefault();var fd=new FormData(f);fd.append('sections','v2-cart-drawer');var btn=f.querySelector('[type=submit]');btn&&(btn.disabled=true);
fetch(root+'cart/add.js',{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j})}).then(function(j){render(j.sections);open($('#cartDrawer'))}).catch(function(err){toast((err&&err.description)||'Could not add to cart')}).finally(function(){btn&&(btn.disabled=false)})});
document.addEventListener('click',function(e){var b=e.target.closest('#cartDrawer [data-line]');if(!b)return;fetch(root+'cart/change.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({line:+b.dataset.line,quantity:+b.dataset.q,sections:['v2-cart-drawer']})}).then(function(r){return r.json()}).then(function(j){render(j.sections)})});
var cb=$('#cartBtn'),bc=$('#bottomCart');[cb,bc].forEach(function(x){x&&x.addEventListener('click',function(e){if(document.body.classList.contains('tpl-cart'))return;e.preventDefault();open($('#cartDrawer'))})});
$$('.cartpage [data-line]').forEach(function(b){b.addEventListener('click',function(){fetch(root+'cart/change.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({line:+b.dataset.line,quantity:+b.dataset.q})}).then(function(){location.reload()})})});
})();