from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(3000)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto("http://127.0.0.1:8174/", timeout=12000, wait_until="domcontentloaded")
    for width in (320, 390, 768, 1440):
        page.set_viewport_size(dict(width=width, height=800))
        count=page.evaluate("""async()=>{
          for(const p of ALL){
            go('product:'+p.id,false);
            if(!priced(p)){
              if(document.querySelector('#pdpAdd, #stickyAdd, #pdpPrice')||!document.querySelector('h1').textContent.includes(p.name))throw Error(p.id+' must be preview-only');
              if(document.documentElement.scrollWidth>innerWidth)throw Error(p.id+' width');
              continue;
            }
            if(p.noSub){
              const links=[...document.querySelectorAll('.flightList a')];
              if(links.length!==4 || links.some((a,i)=>byId[a.dataset.go.split(':')[1]].img!==p.gal[i+1]))throw Error(p.id+' contents');
            }
            for (let b of document.querySelectorAll('[data-chapter]')){
              b.click();
              const img=document.querySelector('.scene article:not([hidden]) img');
              img.loading='eager';
              await img.decode();
            }
            $('#qPlus').click();
            if(!$('#pdpAdd').textContent.includes(money2(p.price*2)))throw Error(p.id+' price');
            $('.ritual').scrollIntoView();
            window.onscroll();
            for(let target of ['#stickyAdd','#stickyPrice','#pdpAdd','#pdpBuy']){
              const el=$(target),r=el.getBoundingClientRect();
              if(r.right>innerWidth+1||r.left<0||el.scrollWidth>el.clientWidth+1)throw Error(p.id+' '+target+' clipped '+innerWidth);
            }
            const r=$('#stickyAdd').getBoundingClientRect();
            if(r.bottom>innerHeight||r.bottom<0||document.elementFromPoint(r.x+10,r.y+10)!==$('#stickyAdd'))throw Error(p.id+' obstructed');
            if(document.documentElement.scrollWidth>innerWidth)throw Error(p.id+' width');
          }
          if(PRODUCTS.filter(p=>fam(p)==='coffee').length!==9||PRODUCTS.filter(p=>fam(p)==='tea').length!==5)throw Error('catalog counts');
          if(['caramel','peru','english'].some(id=>Object.hasOwn(byId,id)))throw Error('retired SKU');
          return ALL.length;
        }""")
        print(width,count,'products OK')
        if width <=760:
            page.click('#stickyAdd')
            assert page.evaluate('cartCount()')==2
            page.keyboard.press('Escape')
            for target in ['home','collection:all','finder','shelf']:
                page.click('#bottomNav [data-go="'+target+'"]')
                assert page.evaluate('route')==target
            page.click('#bottomCart')
            assert page.locator('#cartDrawer').is_visible()
            page.keyboard.press('Escape')
            page.evaluate('cart=[];renderCart()')
    assert not errors,errors
