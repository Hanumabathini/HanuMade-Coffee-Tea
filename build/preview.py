from pathlib import Path
import json, shutil, os, re, zipfile
from html import escape
from journal import render as render_journal
from urllib.parse import urljoin

root = Path(__file__).resolve().parents[1]
out = root / "dist"
if out.exists() and any(out.iterdir()):
    raise SystemExit("Use an empty dist folder to avoid stale files.")
out.mkdir(exist_ok=True)
(out / "assets").mkdir(exist_ok=True)
site = os.getenv("STORE_URL", "").rstrip("/") + "/"
page = (root / "index.html").read_text("utf-8")
if site != "/":
    if not re.fullmatch(r"https://[a-zA-Z0-9.-]+(/[a-zA-Z0-9_-]+)*/", site):
        raise ValueError("Set STORE_URL to a public HTTPS base URL")
    page = page.replace('content="assets/velvet-story-morning-1200.webp"',f'content="{site}assets/velvet-story-morning-1200.webp"')
    page = page.replace("</head>",f'<link rel="canonical" href="{site}"></head>')
(out / "index.html").write_text(page,encoding="utf-8")
for name in ("robots.txt","manifest.webmanifest","_headers","vercel.json",".nojekyll"):
    shutil.copyfile(root/name,out/name)
for f in (root/"assets").iterdir():
    if (f.suffix==".webp" and f.name!="logo-hanumade-red.webp") or f.name in {"icon-180.png","icon-192.png","icon-512.png","favicon-h.png","ritual.css","ritual.js"}:
        shutil.copyfile(f,out/"assets"/f.name)
shutil.copytree(root/"assets/fonts",out/"assets/fonts")
render_journal(out, site)
routes = {
 "coffee":"collection/coffee","tea":"collection/teas","club":"subscriptions",
 "gifts":"collection/all","origins":"collection/origins","the-house":"about",
 "shipping-returns":"policy/shipping","faq":"contact","brewing":"guide/brew-compare",
 "origins/blends":"collection/blends","origins/japan":"collection/matcha",
 "origins/india":"collection/tea","origins/colombia":"product/colombia",
 "origins/ethiopia":"product/ethiopia","origins/peru":"collection/origins",
 "gifts/global-tasting-flight":"collection/all"
}
products = {
 "no-01-velvet-reserve":"velvet","no-02-noir-espresso":"noir",
 "no-04-midnight-decaf":"decaf","no-05-cold-brew-reserve":"coldbrew",
 "high-altitude-reserve-huila":"colombia",
 "imperial-earl-grey":"earlgrey","velvet-masala-chai":"chai",
 "midnight-chamomile-reserve":"chamomile","ceremonial-uji-matcha":"matcha"
}
for folder in ("coffee","tea","brewing","origins","club","gifts","shipping-returns","faq","the-house"):
    for old in (root/folder).rglob("index.html"):
        path=old.parent.relative_to(root)
        target=routes.get(path.as_posix(),routes[folder])
        if path.name in products:
            target="product/"+products[path.name]
        if path.name=="no-03-caramel-vanilla":
            target="collection/flavored"
        if path.name=="andean-lot-peru":
            target="collection/origins"
        url="../"*len(path.parts)+"#/"+target
        (out/path).mkdir(parents=True,exist_ok=True)
        (out/path/"index.html").write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>HanuMade</title><meta http-equiv="refresh" content="0;url={url}"><a href="{url}">Continue to HanuMade</a></html>',encoding="utf-8")
(out/"404.html").write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page missing | HanuMade</title><body style="background:#f6ecdd;color:#40251b;text-align:center;padding:18vh 5%;font:18px system-ui"><strong>HANUMADE COFFEE &amp; TEA</strong><h1>We couldn’t find this page.</h1><a style="color:inherit" href="/">Return to the store</a><script>if(location.hostname.endsWith('.github.io'))document.querySelector('a').href='/'+location.pathname.split('/')[1]+'/'</script></body></html>''',encoding="utf-8")
with zipfile.ZipFile(root/"HanuMade-V2.zip","w",compression=zipfile.ZIP_DEFLATED) as archive:
    for f in out.rglob("*"):
        if f.is_file():
            archive.write(f,f.relative_to(out))
print("Ready:",out)
