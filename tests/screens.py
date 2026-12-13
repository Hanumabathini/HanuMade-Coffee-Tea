"""Run against local static server, accepting a base URL as the first argument."""
from playwright.sync_api import sync_playwright
import sys, json
from pathlib import Path
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8174/'
sizes=[(320,568),(375,667),(412,732),(568,320),(360,800),(390,844),(430,932),(844,390),(768,1024),(820,1180),(1024,768),(1081,760),(1280,720),(1440,900),(1920,1080),(2560,1440)]
out=Path('../audit/screen-check')
out.mkdir(exist_ok=True,parents=True)
errors=[]
with sync_playwright() as pw:
 for engine in [pw.webkit,pw.chromium,pw.firefox]:
  if len(sys.argv)>2 and sys.argv[2]!=engine.name:continue
  for attempt in range(3):
   try:
    b=engine.launch()
    break
   except Exception:
    if attempt==2:raise
  for touch in [True,False]:
   page=b.new_page(has_touch=touch,reduced_motion="reduce",device_scale_factor=1)
   page.on('pageerror',lambda e:errors.append([engine.name,'runtime',str(e)]))
   page.on('response',lambda r:errors.append([engine.name,r.status,r.url]) if r.status>=400 and r.url.startswith(base) else None)
   page.goto(base,wait_until='domcontentloaded',timeout=30000)
   page.set_default_timeout(5000)
   page.evaluate("document.fonts.ready")
   for w,h in (sizes[:11] if touch else sizes[11:]):
    page.set_viewport_size(dict(width=w,height=h))
    result=page.evaluate("""()=>{let issues=[],q=new Set(['home','account','checkout','collection:all']);
     for(let r of q){
      go(r,false);
      document.querySelectorAll('[data-go]').forEach(e=>q.add(e.dataset.go));
      if(document.documentElement.scrollWidth>innerWidth+1)issues.push([r,'width',document.documentElement.scrollWidth]);
      if(document.body.innerText.match(/undefined|NaN|\\[object Object\\]/))issues.push([r,'copy']);
      for(const e of document.querySelectorAll('h1,h2,h3,.btn,.hbar,.tabs,.pills,.sec-head,.card,.fieldControls,.chaptersNav,.buyrow,.bundlebar,.fcols,.entry')){
       const rect=e.getBoundingClientRect();
       if(!rect.width||e.closest('.drawer,.hslide:not(.on),[hidden],.stickybar'))continue;
       if(rect.right>innerWidth+2 || rect.left<-2 || e.scrollWidth>e.clientWidth+3&&e.clientWidth>0)issues.push([r,e.className||e.tagName,e.innerText.slice(0,24),e.scrollWidth,e.clientWidth]);
      }
     }return [q.size,issues]}""")
    hero=page.evaluate("""async()=>{
     go('home',false);window.scrollTo(0,0);
     let problems=[];
     for(let choice of document.querySelectorAll('[data-scene]')){
      choice.click();
      const img=document.querySelector('.on .panorama');
      await img.decode();
      const copy=document.querySelector('.on .hcopy'),button=copy.querySelector('button');
      const r=button.getBoundingClientRect(),photo=img.getBoundingClientRect();
      if(innerWidth<=760 && innerHeight>innerWidth && photo.bottom>copy.querySelector('.kick').getBoundingClientRect().top+1)problems.push('text on image');
      for (const e of [button,copy.querySelector('.discover'),choice]){
       const a=e.getBoundingClientRect();
       if(a.bottom>innerHeight || !e.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)))problems.push('unreachable '+e.innerText+' '+a.bottom);
      }
      if(r.bottom>choice.getBoundingClientRect().top+2)problems.push('controls overlap '+choice.innerText);
     }
     document.querySelector('[data-scene]').click();
     for(const b of document.querySelectorAll('.fieldControls button'))b.click();
     if(!document.querySelector('#dose').offsetWidth)problems.push('missing slider');
     return problems;
    }""")
    if hero:errors.append([engine.name,w,hero])
    if result[1]:errors.append([engine.name,w,result[1]])
    print(engine.name,w,result[0],len(result[1]),flush=True)
    if w in (320,390,844,768,1081,1440,2560):
     page.evaluate("go('home',false)")
     page.evaluate("document.querySelector('.on .panorama').decode()")
     page.screenshot(path=str(out/f'{engine.name}-{w}.jpg'),quality=83)
    (out/(engine.name+'-errors.json')).write_text(json.dumps(errors,ensure_ascii=False),'utf8')
   page.close()
  b.close()
print('Problems',len(errors))
assert not errors,errors[:1]
