from playwright.sync_api import sync_playwright
import re

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    page = browser.new_page(reduced_motion="reduce")
    page.goto("http://127.0.0.1:8174/", wait_until="domcontentloaded")
    assert page.evaluate("ALL.length") == 15
    assert page.evaluate("decodeCart(btoa(JSON.stringify([{id:'sample-tea',name:'Old tea',price:16,qty:1}]))).length") == 0
    for legacy in ["collection:samples","product:sample-tea","product:sample-evening","product:sample-coffee","product:sample-origin"]:
        page.evaluate("r=>go(r)", legacy)
        assert page.evaluate("route")=="collection:all"
    issues=page.evaluate("""()=>{
      const q=new Set(['home','checkout','account','collection:all']),issues=[];
      for(const r of q){
        go(r,false);
        document.querySelectorAll('[data-go]').forEach(a=>q.add(a.dataset.go));
        if(/sample|flight|undefined|NaN/i.test(document.body.innerText))issues.push([r,document.body.innerText.match(/.{0,20}(sample|flight|undefined|NaN).{0,20}/ig)]);
        if(document.querySelector('[data-go*="sample"]'))issues.push(r);
      }
      return issues;
    }""")
    print(issues)
    assert not issues
    page.evaluate("go('home')")
    page.click("#searchBtn")
    page.fill("#searchInput", "sample")
    assert not page.locator(".sresult").count()
    assert all(not re.search("sample|flight",s,re.I) for s in page.evaluate("ANN"))
