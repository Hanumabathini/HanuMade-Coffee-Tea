from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page(viewport=dict(width=390,height=844),reduced_motion="reduce")
 p.set_default_timeout(4100)
 base='http://127.0.0.1:8174/'
 err=[]
 p.on('pageerror',lambda e:err.append(str(e)))
 p.on('response',lambda r:err.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
 p.goto(base,wait_until='domcontentloaded',timeout=10000)
 click=p.click
 ev=p.evaluate
 click('#searchBtn')
 p.fill('#searchInput','Velvet')
 click('.sresult')
 click('[data-grind="Ground"]')
 click('#qPlus')
 click('#pdpAdd')
 assert ev("cart[0].qty===2 && cart[0].meta.includes('Ground')")
 click('[data-cq="0:-1"]')
 click('#cartDrawer [data-go="checkout"]')
 for k,v in dict(Email='qa@example.com',First='QA',Last='Test',Addr='1 Example',City='Test',Zip='38103').items():p.fill('#co'+k,v)
 p.select_option('#coState','TN')
 click('#coForm button[type=submit]')
 assert p.locator('#copyOrder').count()==1
 p.reload(wait_until='domcontentloaded',timeout=10000)
 assert ev("cartCount()===1")
 ev("go('bundle')")
 click('[data-pickbtn=velvet]')
 click('[data-pickbtn=chai]')
 click('#bundleAdd')
 assert ev("cartCount()===2")
 ev("go('subscriptions')")
 click('[data-plan-pack]')
 assert ev("cartCount()===3")
 print('search, grind, cart, checkout, reload, bundle, subscription OK',err)
 ev("go('collection:coffee')")
 click('#filterBtn')
 click('[data-filter]:nth-child(2)')
 ev("go('contact')")
 p.fill('#contactForm [name=name]','Test')
 p.fill('#contactForm [name=email]','qa@example.com')
 p.fill('#contactForm textarea','Test inquiry')
 ev("document.querySelector('#contactForm').requestSubmit()")
 click('#mfEdit')
 assert p.input_value('#contactForm textarea')=='Test inquiry'
 print('filter and contact OK')
 print(ev("""async()=>{let n=0;for(let item of ALL){go('product:'+item.id);for(let btn of document.querySelectorAll('[data-thumb]')){btn.click();let i=document.querySelector('#galImg');await i.decode();if(!i.naturalWidth)throw Error(item.id);n++}}return n}"""),'gallery photos')
 print(err)
 assert not err
