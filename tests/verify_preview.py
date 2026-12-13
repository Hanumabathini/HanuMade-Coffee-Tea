from pathlib import Path
import zipfile, re
from playwright.sync_api import sync_playwright
root=Path('dist')
with zipfile.ZipFile('HanuMade-V2.zip') as z:
 assert z.testzip() is None
 assert all(z.read(x)==(root/x).read_bytes() for x in z.namelist())
 print(len(z.namelist()),'files verified')
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page(reduced_motion='reduce')
 p.route('https://fonts.**',lambda r:r.abort())
 base='http://127.0.0.1:8174/'
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
 p.goto(base,wait_until='domcontentloaded')
 for w in [320,390,768,1024,1440]:
  p.set_viewport_size(dict(width=w,height=850))
  routes=p.evaluate("""async()=>{let q=new Set(['home','checkout','account','collection:all']);for(let r of q){
  go(r,false);
  document.querySelectorAll('[data-go]').forEach(el=>q.add(el.dataset.go));
  if(document.documentElement.scrollWidth>innerWidth)throw Error(r+' width '+document.documentElement.scrollWidth);
  let ids=[...document.querySelectorAll('[id]')].map(i=>i.id);
  if(ids.length!==new Set(ids).size)throw Error(r+' duplicated id');
  if(innerWidth===390||innerWidth===1440)await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{throw Error(r+' failed '+i.src)})}));
  }return [...q]}""")
  print(w,len(routes))
 old=[f for f in root.glob('*/**/index.html') if f.parent.name!='blog']
 for f in old:
  target=re.search('url=([^"]+)',f.read_text())[1].split('#/')[1]
  assert target.replace('/',':') in routes,target
  p.goto(base+f.parent.relative_to(root).as_posix()+'/',wait_until='commit')
  p.wait_for_url(base+'#/'+target,wait_until='domcontentloaded',timeout=5000)
 print(len(old),'redirects',errors[:4])
 assert not errors
