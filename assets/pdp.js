/* ===== PDP template renderer. Reads PDP[HM.product] (assets/pdp-data.js) and builds the sections that sit
   below the gallery/buy box: tasting notes, flavour chart, aroma, colour band, origin, brew guide, pairing.
   Re-use for other products by adding a PDP entry; no code changes. ===== */
(function(){
  var id=window.HM&&HM.product, d=window.PDP&&PDP[id], p=id&&byId(id), host=$('productWrap');
  if(!d||!p||!host) return;
  document.body.classList.add('pdp');
  document.body.style.setProperty('--pc',d.accent); document.body.style.setProperty('--pc-ink',d.accentInk);
  document.body.style.setProperty('--pc-wash',d.accent+'12');
  function tint(){ var m=document.querySelector('meta[name="theme-color"]'); /* keep brand theme colour */ }
  /* tasting-notes circles: zoom into the flat-lay (gallery image 4) so no extra images are needed */
  function crop(c, src){
    var s=c.z, px=(0.5-c.x*s)/(1-s)*100, py=(0.5-c.y*s*(4/3))/(1-s*(4/3))*100;
    return 'background-image:url('+src+');background-size:'+(s*100)+'% auto;background-position:'+px.toFixed(1)+'% '+py.toFixed(1)+'%';
  }
  var notes=d.tasting.map(function(n){
    return '<div class="pdp-note"><div class="pdp-circle" role="img" aria-label="'+esc(n.name)+'" style="'+crop(n.crop,d.gallery[3].src)+'"></div><h3>'+esc(n.name)+'</h3><p>'+esc(n.line)+'</p></div>';
  }).join('');
  /* 5-axis radar. ILLUSTRATIVE values (see pdp-data.js). */
  function radar(ax){
    var cx=180, cy=150, R=100, n=ax.length, rings='', spokes='', labels='', pts=[];
    for(var r=1;r<=5;r++){ var rp=[]; for(var i=0;i<n;i++){ var a=-Math.PI/2+i*2*Math.PI/n; rp.push((cx+Math.cos(a)*R*r/5).toFixed(1)+','+(cy+Math.sin(a)*R*r/5).toFixed(1)); } rings+='<polygon points="'+rp.join(' ')+'" fill="none" stroke="rgba(15,18,25,.14)"/>'; }
    ax.forEach(function(a2,i){
      var a=-Math.PI/2+i*2*Math.PI/n, x=cx+Math.cos(a)*R, y=cy+Math.sin(a)*R;
      spokes+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(15,18,25,.14)"/>';
      pts.push((cx+Math.cos(a)*R*a2[1]/5).toFixed(1)+','+(cy+Math.sin(a)*R*a2[1]/5).toFixed(1));
      var lx=cx+Math.cos(a)*(R+26), ly=cy+Math.sin(a)*(R+26)+4, anc=Math.abs(Math.cos(a))<.2?'middle':(Math.cos(a)>0?'start':'end');
      labels+='<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="'+anc+'" font-size="11" letter-spacing="1.5" font-family="Montserrat,sans-serif" fill="#0F1219">'+a2[0].toUpperCase()+'</text>';
    });
    return '<svg viewBox="-50 0 460 310" role="img" aria-label="Illustrative flavour profile: '+ax.map(function(a){return a[0]+' '+a[1]+' of 5'}).join(', ')+'">'+rings+spokes
      +'<polygon points="'+pts.join(' ')+'" fill="'+d.accent+'" fill-opacity=".28" stroke="'+d.accent+'" stroke-width="2.4"/>'
      +pts.map(function(q){ var c=q.split(','); return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="4" fill="'+d.accent+'"/>'; }).join('')+labels+'</svg>';
  }
  var a=p.aroma, aromaHTML='';
  if(a){ aromaHTML='<div class="pdp-aroma"><div><b>Open</b><span>'+a.open+'</span></div><div><b>Brewing</b><span>'+a.brew+'</span></div><div><b>Pouring</b><span>'+a.pour+'</span></div></div>'
    +'<div class="pdp-pyr"><i>Top · '+a.top+'</i><i>Heart · '+a.heart+'</i><i>Base · '+a.base+'</i></div>'; }
  var html=
    '<section class="pdp-sec" aria-labelledby="pdpTaste"><div class="wrap"><p class="pdp-kick">Tasting notes</p><h2 id="pdpTaste">What you will taste</h2><p class="pdp-lede">'+esc(p.note)+'</p><div class="pdp-notes">'+notes+'</div></div></section>'
   +'<section class="pdp-sec" aria-labelledby="pdpFlavour"><div class="wrap"><p class="pdp-kick">Flavour profile</p><h2 id="pdpFlavour">The shape of the cup</h2><div class="pdp-chart">'+radar(d.profile.axes)
      +'<div><ul class="pdp-axis-list">'+d.profile.axes.map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+' / 5</b></li>';}).join('')+'</ul><p class="pdp-illus">'+esc(d.profile.note)+'</p></div></div></div></section>'
   +'<section class="pdp-sec" aria-labelledby="pdpAroma"><div class="wrap"><p class="pdp-kick">The aroma</p><h2 id="pdpAroma">Aroma, first</h2>'+aromaHTML+'</div></section>'
   +'<section class="pdp-band" aria-label="'+esc(d.accentName)+'"><div class="pdp-band-in"><div><p class="pdp-kick">'+esc(d.band.kicker)+'</p><q>'+esc(d.band.quote)+'</q></div><div class="pdp-band-img" role="img" aria-label="'+esc(d.gallery[2].alt)+'" style="background-image:url('+d.band.img+')"></div></div></section>'
   +'<section class="pdp-sec" aria-labelledby="pdpOrigin"><div class="wrap"><p class="pdp-kick">From origin</p><h2 id="pdpOrigin">Where it grows</h2><div class="pdp-origin"><img src="'+d.origin.img+'" alt="'+esc(d.gallery[4].alt)+'" loading="lazy"><div>'
      +d.origin.story.map(function(s){return '<p>'+esc(s)+'</p>';}).join('')
      +'<div class="pdp-facts">'+d.origin.facts.map(function(f){return '<div><b>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>';}).join('')+'</div></div></div></div></section>'
   +'<section class="pdp-sec" aria-labelledby="pdpBrew"><div class="wrap"><p class="pdp-kick">The ritual</p><h2 id="pdpBrew">Four steps</h2><div class="pdp-steps">'
      +d.brewSteps.map(function(s){return '<div class="pdp-step"><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p><em>'+esc(s.s)+'</em></div>';}).join('')+'</div>'
      +'<p style="margin-top:22px"><a class="btn btn-line" href="'+d.brewLink.href+'">'+esc(d.brewLink.label)+'</a></p></div></section>'
   +'<section class="pdp-sec" aria-labelledby="pdpPair"><div class="wrap"><p class="pdp-kick">Pairing</p><h2 id="pdpPair">'+esc(d.pairing.title)+'</h2><div class="pdp-pair">'
      +d.pairing.items.map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</div><p class="pdp-fine">'+esc(d.pairing.note)+'</p></div></section>';
  var el=document.createElement('div'); el.id='pdpWrap'; el.innerHTML=html;
  host.parentNode.insertBefore(el, host.nextSibling);
})();
