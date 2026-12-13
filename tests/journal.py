from pathlib import Path
import json, sys, tempfile
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path('build').resolve()))
from journal import render, posts

assert len(posts)==15
with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp)
    render(root, 'https://example.org/shop/')
    assert len(ElementTree.parse(root/'sitemap.xml').getroot())==len(posts)+2
    for f in (root/'blog').glob('*.html'):
        assert f'https://example.org/shop/blog/{f.name}' in f.read_text('utf8')
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge')
    page=browser.new_page()
    page.route('https://fonts.**',lambda r:r.abort())
    base='http://127.0.0.1:8174/'
    page.goto(base,wait_until='domcontentloaded')
    products=page.evaluate('ALL.map(p=>p.id)')
    for width in (320,390,1440):
        page.set_viewport_size(dict(width=width,height=850))
        for f in Path('dist/blog').glob('*.html'):
            page.goto(base+'blog/'+f.name,wait_until='domcontentloaded')
            page.evaluate("()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))")
            page.evaluate("document.fonts.ready")
            for family in ('Jost','Marcellus'):
                assert page.evaluate("family=>document.fonts.load('16px '+family).then(fonts=>fonts.length>0)",family)
            assert page.locator('img:not([alt])').count()==0
            assert page.evaluate("document.documentElement.scrollWidth===innerWidth"),(width,f)
            assert page.locator('h1').count()==1
            obj=json.loads(page.locator('script[type="application/ld+json"]').text_content())
            if f.name!='index.html':
                assert obj['@type']=='BlogPosting'
                assert page.locator('.cta').get_attribute('href').split('/')[-1] in products
            for link in page.locator('a').evaluate_all('els=>els.map(e=>e.href)'):
                if link.startswith(base):
                    assert (Path('dist')/link[len(base):].split('#')[0]).exists(),link
        print(width,'journal checks passed')
