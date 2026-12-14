// Each tasting entry links to a contrasting cup.
const tasting = {
 velvet:['Soft & sweet','Chocolate, then hazelnut','Take the first sip black. As the coffee cools, the dark chocolate softens and brown sugar comes through. Try the last few sips with a splash of milk.','noir'],
 noir:['Deep & toasted','An espresso with a long finish','Stir the crema into the shot. Look for cocoa first, then the darker sweetness of molasses. A little steamed milk brings out the caramel.','velvet'],
 caramel:['Soft & sweet','A little salt with the sweet','Smell the grounds before your first pour. The caramel scent opens into vanilla in the cup, with a hint of toasted sugar at the end.','vanilla'],
 vanilla:['Soft & sweet','Vanilla over ice','Brew a small pot and split it in two. Sip one half warm for the spice, then pour the other over ice to pick out the vanilla.','caramel'],
 decaf:['Soft & sweet','One last cup','Brew this just as you would your morning coffee. The first sip suggests milk chocolate and graham cracker. Give it a minute to find the soft plum underneath.','chamomile'],
 coldbrew:['Deep & toasted','An overnight brew','Start tonight and strain in the morning. Taste a small sip before adding ice, then dilute a little at a time until cherry comes through the fudge.','colombia'],
 ethiopia:['Bright & floral','Blueberry in the bloom','Pause over the first pour and catch the jasmine aroma. Come back as the cup cools for blueberry and the citrus scent of bergamot.','earlgrey'],
 colombia:['Bright & floral','A crisp apple finish','The first sip has a caramel softness. Take a second sip after a bite of toast and look for the red apple brightness against a cocoa finish.','peru'],
 peru:['Bright & floral','Toffee with a twist','Brew a slow pour-over. Let the first sip linger for a toasted almond note, then look for orange zest at the edge of the toffee sweetness.','ethiopia'],
 chai:['Warm & spiced','The scent of cardamom','Stay close to the pan as the milk warms. Cardamom rises with the steam, followed by cinnamon and clove. Ginger leaves a little warmth after each sip.','english'],
 earlgrey:['Bright & floral','The first curl of steam','Lift the lid halfway through the steep to catch the bergamot. Try a sip plain before choosing lemon for brightness or warm milk for a softer finish.','ethiopia'],
 english:['Deep & toasted','A breakfast pot for two','Pour the first cup black and taste the malty edge. Add a dash of milk to the second to bring out honey and toasted grain.','chai'],
 chamomile:['Warm & spiced','Flowers and a little heat','Cover the cup while the flowers steep. Lift the lid slowly for lemon myrtle and chamomile, then taste the gentle warmth of ginger.','decaf'],
 matcha:['Fresh & green','A bowl of fine green foam','Sift the powder into a warm bowl and whisk with a loose wrist. Sip through the foam for a grassy first taste and a creamy finish.','hojicha'],
 hojicha:['Deep & toasted','Green tea after roasting','Whisk a little hot water into the powder before adding milk. The aroma recalls toasted nuts, with caramel and cocoa husk underneath.','matcha']
};
const heartIcon='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21 3.7 12.6C-2 6.7 6.2.1 12 6.2 17.8.1 26 6.7 20.3 12.6Z"/></svg>';
let shelf={};
try{
 const data=JSON.parse(localStorage.getItem('hanumade-shelf-v1'));
 ALL.forEach(p=>{if(typeof data?.[p.id]==='string')shelf[p.id]=data[p.id].slice(0,400)});
}catch{}
function saved(id){return Object.hasOwn(shelf,id)}
function saveShelf(){
 try{localStorage.setItem('hanumade-shelf-v1',JSON.stringify(shelf));return true}
 catch{return false}
}
function shortName(p){return esc(p.name.split(' — ')[0])}
function favorite(p){
 return '<button class="favorite" data-favorite="'+p.id+'" aria-label="Save '+shortName(p)+' to my shelf" aria-pressed="'+saved(p.id)+'">'+heartIcon+'</button>';
}
function syncShelf(){
 document.querySelectorAll('[data-favorite]').forEach(b=>b.setAttribute('aria-pressed',saved(b.dataset.favorite)));
 const icon=document.querySelector('#shelfLink');
 icon.classList.toggle('filled',Object.keys(shelf).length>0);
 icon.setAttribute('aria-label','My shelf, '+Object.keys(shelf).length+' saved');
}
function shelfPage(){
 const items=ALL.filter(p=>saved(p.id));
 return '<section class="wrap journal"><p class="eyebrow">HanuMade · Your collection</p><h1>My shelf</h1><p>Favorites and tasting notes stay in this browser.</p>'+
 (items.length?items.map(p=>'<article class="entry"><img src="'+thumbSrc(p.img)+'" alt=""><div><h2>'+shortName(p)+'</h2><p>'+esc(shelf[p.id]||p.notes.join(' · '))+'</p><button class="under" data-go="product:'+p.id+'">View cup &amp; edit notes</button></div><button class="under" data-remove="'+p.id+'">Remove</button></article>').join(''):'<p class="empty">Tap the heart on a coffee or tea to keep it here.</p>')+
 '<button class="btn" data-go="finder">Find a new cup</button></section>';
}
function finder(){
 return '<section class="wrap journal"><p class="eyebrow">The HanuMade tasting room</p><h1>Find your cup</h1><p>Choose a drink and the flavors you enjoy.</p><div class="pills" id="kind"></div><div class="pills" id="flavors"></div><p role="status" id="matches"></p><div id="picks" class="grid4"></div></section>';
}
function initFinder(){
 let kind='Both',flavor='All flavors';
 function choices(id,values,value,change){
  const box=document.getElementById(id);
  box.replaceChildren();
  values.forEach(v=>{
   const b=document.createElement('button');
   b.textContent=v;b.classList.toggle('on',v===value);b.setAttribute('aria-pressed',v===value);
   b.onclick=()=>{change(v);render();box.children[values.indexOf(v)].focus({preventScroll:true})};
   box.append(b);
  });
 }
 function render(){
  choices('kind',['Both','Coffee','Tea'],kind,v=>{kind=v;flavor='All flavors'});
  const list=PRODUCTS.filter(p=>kind==='Both'||fam(p)===kind.toLowerCase());
  choices('flavors',['All flavors',...new Set(list.map(p=>tasting[p.id][0]))],flavor,v=>flavor=v);
  const result=list.filter(p=>flavor==='All flavors'||tasting[p.id][0]===flavor);
  document.querySelector('#matches').textContent=result.length+(result.length===1?' match':' matches');
  document.querySelector('#picks').innerHTML=result.map(cardHTML).join('');
  prepareControls();
 }
 render();
}
function story(p){
 const t=tasting[p.id],long=p.gal.length===6;
 const chapters=t?[
  [t[1],t[2],long?3:2],
  ['Where it begins',p.origin,long?1:4],
  ['Brew at home',PARAMS[p.id],long?4:3]
 ]:p.notes.map((n,i)=>{
  const cup=PRODUCTS.find(x=>x.img===p.gal[i+1]);
  return [n,cup?cup.notes.join(' · ')+'. '+PARAMS[cup.id]:WHY[p.id],i+1];
 });
 return '<section class="ritual"><div class="scene">'+chapters.map(([title,copy,index],i)=>
 '<article '+(i?'hidden':'')+'><img'+ss(p.gal[index],'(max-width:760px) 100vw, 50vw')+' loading="lazy" alt=""><div><p class="eyebrow">'+shortName(p)+' / 0'+(i+1)+'</p><h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p></div></article>').join('')+
 '<div class="chaptersNav">'+chapters.map((a,i)=>'<button data-chapter="'+i+'" aria-pressed="'+(i===0)+'">'+(t?['Taste','Origin','Brew'][i]:'Cup '+(i+1))+'</button>').join('')+'</div></div>'+
 '<form id="noteForm"><label for="cupNote">My tasting notes</label><p>Save your recipe or first impressions on this device.</p><textarea id="cupNote" maxlength="400" placeholder="What would you brew again?">'+esc(shelf[p.id]||'')+'</textarea><button class="btn">Save to my shelf</button> <a data-go="shelf" class="under">My shelf</a><p role="status" id="noteStatus"></p></form></section>';
}
function initStory(p){
 const form=document.getElementById('noteForm');
 form.onsubmit=e=>{
  e.preventDefault();shelf[p.id]=form.querySelector('textarea').value.trim();
  form.querySelector('[role=status]').textContent=saveShelf()?'Saved on this device.':'Browser storage unavailable. Saved for this visit only.';
  syncShelf();
 };
 document.querySelectorAll('[data-chapter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.scene article').forEach((a,i)=>a.hidden=i!==Number(b.dataset.chapter));
  document.querySelectorAll('[data-chapter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 });
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-favorite],[data-remove]');
 if(!b)return;
 const id=b.dataset.favorite||b.dataset.remove;
 if(saved(id)){
  if(shelf[id]&&!confirm('Remove this cup and its saved note from your shelf?'))return;
  delete shelf[id];
 }else shelf[id]='';
 const ok=saveShelf();syncShelf();
 if(b.dataset.remove)go('shelf',false);
 toast(ok?(saved(id)?'Saved to my shelf':'Removed from my shelf'):'Browser storage unavailable. Changes apply to this visit only.');
});
document.addEventListener('error',e=>{
 const i=e.target;
 if(i.tagName!=='IMG'||i.dataset.retried===i.getAttribute('src'))return;
 const original=i.getAttribute('src');
 if(!original||!original.endsWith('.webp'))return;
 const base=original.split('/').pop().replace(/-(240|640|1200)\.webp$/,'.webp');
 const alt=original===A+base?thumbSrc(base):A+base;
 if(!alt||alt===original)return;
 i.dataset.retried=alt;
 i.removeAttribute('srcset');
 i.src=alt;
},true);

const fieldSteps=[
 ['Origin','The fruit comes first.','A coffee bean starts as a seed inside a cherry. A region gives you a place to begin. The variety, harvest and decisions at the mill help explain what reaches the cup.','Coffee cherries being picked by hand','02','coffee-growing-regions','Meet the growing regions'],
 ['Processing','When does the fruit come off?','A natural coffee dries inside the cherry. A washed coffee has the fruit removed before drying. Our Ethiopia Sidama is a chance to look for blueberry and jasmine in a natural coffee.','Coffee cherries being sorted at a mill','03','coffee-growing-regions','Explore processing'],
 ['Roasting','Your order starts the roast.','Our coffee is roasted to order in the USA. Choose Velvet Reserve for a rounder chocolate note or Noir Espresso for the darker edge of cocoa nib.','Coffee tumbling from the cooling tray','07','coffee-brewing-methods','Choose a brewing method'],
 ['Brewing','How big is your morning cup?','For a filter brew, start with 16 grams of water for each gram of coffee. Adjust the dose below and take the recipe to your kettle.','Beans being weighed for a pour-over','09','pour-over-coffee-ratio','Read the recipe']
];
function fieldGuide(){
 return '<section class="fieldGuide" aria-label="Coffee from cherry to cup"><div class="fieldPhotos">'+fieldSteps.map((v,i)=>
 '<img'+ss('field-'+v[4]+'.webp','(max-width:760px) 100vw, 54vw')+' class="'+(i?'':'selected')+'" alt="'+v[3]+'" aria-hidden="'+!!i+'" loading="lazy">').join('')+'</div><div class="fieldText"><p class="eyebrow">From cherry to cup</p><div class="fieldControls">'+fieldSteps.map((v,i)=>'<button aria-pressed="'+!i+'">'+v[0]+'</button>').join('')+'</div><div aria-live="polite">'+fieldSteps.map((v,i)=>
 '<div class="fieldPart" '+(i?'hidden':'')+'><h2>'+v[1]+'</h2><p>'+v[2]+'</p>'+
 (i===3?'<label class="dose">Coffee dose <input type="range" min="10" max="50" value="20" step="1" id="dose"><output for="dose">20 g coffee · 320 g water</output></label>':'')+
 '<a class="under" href="blog/'+v[5]+'.html">'+v[6]+' ↗</a></div>').join('')+'</div></div></section>';
}
function initFieldGuide(){
 const field=document.querySelector('.fieldGuide');
 const buttons=[...field.querySelectorAll('button')];
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
  field.querySelectorAll('img').forEach((img,j)=>{
   img.classList.toggle('selected',i===j);
   img.setAttribute('aria-hidden',i!==j);
  });
  field.querySelectorAll('.fieldPart').forEach((x,j)=>x.hidden=i!==j);
 });
 field.querySelector('#dose').oninput=e=>{
  const g=Number(e.target.value);
  field.querySelector('output').value=g+' g coffee · '+g*16+' g water';
 };
}
