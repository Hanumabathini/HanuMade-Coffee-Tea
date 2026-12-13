"""Render the HanuMade journal as static pages for readers and crawlers."""
from pathlib import Path
from html import escape
import json, re, math
import csv
from urllib.parse import urljoin

source = Path(__file__).parent
posts = []
blocks = (source / 'journal.txt').read_text('utf-8-sig').strip().split('\n\n')
blocks += [(source / name).read_text('utf-8-sig').strip() for name in ('origin.txt','methods.txt','culture.txt')]
for block in blocks:
    header, description, lead, *body = block.splitlines()
    slug, group, title, keyword, secondary, photo, alt, product, label, related = header.split('|')
    posts.append(dict(slug=slug, group=group, title=title, keyword=keyword, secondary=secondary,
                      photo=photo, alt=alt, product=product, label=label, related=related,
                      description=description, lead=lead, body=body))

def render_body(lines):
    html = []
    table = False
    headings = [line[3:] for line in lines if line.startswith('## ')]
    chapter=0
    if len(headings) >= 6:
        html.append('<details class="contents"><summary>In this guide</summary><ol>'+''.join(f'<li><a href="#chapter-{i}">{escape(title)}</a></li>' for i,title in enumerate(headings,1))+'</ol></details>')
    for line in lines + ['']:
        if line.startswith('|'):
            if not table:
                html.append('<table>')
            row = 'td' if table else 'th scope="col"'
            cells = ''.join(f'<{row}>{escape(value)}</{row[:2]}>' for value in line.split('|')[1:])
            html.append('<tr>'+cells+'</tr>')
            table = True
            continue
        if table:
            html.append('</table>')
            table = False
        if line.startswith('## '):
            chapter+=1
            html.append(f'<h2 id="chapter-{chapter}">'+escape(line[3:])+'</h2>')
        elif line.startswith('### '):
            html.append('<h3>'+escape(line[4:])+'</h3>')
        elif line.startswith('@field-'):
            photo,alt,caption=line[1:].split('|')
            html.append('<figure>'+picture(dict(photo=photo,alt=alt),True).replace('fetchpriority="high"','loading="lazy"')+'<figcaption>'+escape(caption)+'</figcaption></figure>')
        elif line:
            html.append('<p>'+line+'</p>')
    return '\n'.join(html)

def picture(p, lead=False):
    name = p['photo']
    asset = source.parent/'assets'
    sizes = [n for n in (640,1200) if (asset/f'{name}-{n}.webp').exists()]
    srcset = ', '.join(f'../assets/{name}-{n}.webp {n}w' for n in sizes)
    responsive = f' srcset="{srcset}" sizes="(max-width:760px) 96vw, {1000 if lead else 400}px"' if sizes and 1200 in sizes else ''
    priority = 'fetchpriority="high"' if lead else 'loading="lazy"'
    return f'<img src="../assets/{name}.webp"{responsive} alt="{escape(p["alt"])}" {priority}>'

def card(p):
    return f"""<a class="story" href="{p['slug']}.html">{picture(p)}
    <span class="tag">{p['group']}</span><h3>{escape(p['title'])}</h3><p>{escape(p['description'])}</p></a>"""

def page(site, filename, title, desc, content, post=None):
    url = urljoin(site,'blog/'+filename)
    photo = post['photo'] if post else posts[0]['photo']
    image = urljoin(site,'assets/'+photo+'.webp')
    canonical = f'<link rel="canonical" href="{url}"><meta property="og:url" content="{url}">' if site!='/' else ''
    if site=='/':
        image='../assets/'+photo+'.webp'
    schema = {'@context':'https://schema.org','@type':'BlogPosting' if post else 'CollectionPage',
              'name':title, 'description':desc,'image':image,'inLanguage':'en-US',
              'publisher':{'@type':'Organization','name':'HanuMade Coffee & Tea'}}
    if site!='/':
        schema['url']=url
    if post:
        schema.update(wordCount=words(post),headline=post['title'],author=schema['publisher'],articleSection=post['group'],
                      keywords=[post['keyword']]+post['secondary'].split(', '))
    return f"""<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)} | HanuMade</title>
<meta name="description" content="{escape(desc)}">
<meta property="og:type" content="{'article' if post else 'website'}">
<meta property="og:title" content="{escape(title)} | HanuMade">
<meta property="og:description" content="{escape(desc)}"><meta property="og:image" content="{image}">
{canonical}
<link rel="apple-touch-icon" sizes="180x180" href="../assets/icon-180.png">
<link rel="preload" as="font" type="font/woff2" crossorigin href="../assets/fonts/jost.woff2">
<link rel="stylesheet" href="../assets/fonts/type.css">
<link rel="icon" href="../assets/favicon-h.png"><link rel="stylesheet" href="journal.css">
<script type="application/ld+json">{json.dumps(schema,ensure_ascii=False)}</script>
</head><body>
<header><a href="../"><img src="../assets/hanumade-moka.webp" alt="HanuMade home"></a>
<nav aria-label="Main"><a href="../#/collection:all">Shop</a><a href="../#/finder">Find your cup</a><a href="index.html">Journal</a></nav></header>
<main>{content}</main>
<footer><a href="../">HanuMade Coffee &amp; Tea</a><a href="index.html">All {len(posts)} guides</a><a href="../#/finder">Find your cup</a><a href="../#/shelf">My shelf</a></footer>
</body></html>"""

def words(p):
    return len(re.sub(r'<[^>]+>', '', p['lead']+' '+' '.join(line.lstrip('# ') for line in p['body'] if not line.startswith('@'))).replace('|',' ').split())

def render(dest, site='/'):
    folder=dest/'blog'
    folder.mkdir(exist_ok=True)
    (folder/'journal.css').write_bytes((source/'journal.css').read_bytes())
    intro="""<div class="intro"><span class="tag">The 2027 edition</span><h1>The HanuMade Journal</h1>
    <p>How coffee grows, how we brew it, and what happens when we sit down together.</p>
    <nav aria-label="Guide topics"><a href="#field-notes">Field notes</a><a href="#coffee">Coffee</a><a href="#tea">Tea</a><a href="#tasting">Tasting &amp; buying</a></nav></div>"""
    for category, label in [('Field notes','Field notes'),('Coffee','Coffee'),('Tea','Tea'),('Tasting','Tasting & buying')]:
        intro+=f'<section id="{category.lower().replace(" ", "-")}"><h2>{escape(label)}</h2><div class="grid">'
        intro+=''.join(card(p) for p in posts if p['group']==category)+'</div></section>'
    (folder/'index.html').write_text(page(site,'index.html','Coffee and tea guides for 2027','Explore 15 HanuMade guides to home brewing, tea lattes, food pairings and choosing your next bag.',intro),'utf8')
    for p in posts:
        filename=p['slug']+'.html'
        more=''.join(card(posts[int(i)]) for i in p['related'].split(','))
        html=f"""<article><div class="intro"><a class="tag" href="index.html#{p['group'].lower().replace(' ', '-')}">Journal / {p['group']} / 2027 edition</a>
        <h1>{escape(p['title'])}</h1><p>By HanuMade Coffee &amp; Tea · {math.ceil(words(p)/220)} min read</p></div>
        <div class="hero">{picture(p,True)}</div>
        <div class="copy"><p class="lead">{escape(p['lead'])}</p>
        {render_body(p['body'])}
        <a class="cta" href="../#/product/{p['product']}">Explore {escape(p['label'])} ↗</a></div></article>
        <section class="related"><h2>Read next</h2><div class="grid">{more}</div></section>"""
        (folder/filename).write_text(page(site,filename,p['title']+' (2027)',p['description'],html,p),'utf8')
    if site!='/':
        urls=[site,site+'blog/index.html']+[site+'blog/'+p['slug']+'.html' for p in posts]
        (dest/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+escape(u)+'</loc></url>' for u in urls)+'</urlset>','utf8')
        with (dest/'robots.txt').open('a',encoding='utf8') as f:
            f.write('\nSitemap: '+site+'sitemap.xml\n')

if __name__=='__main__':
    render(source.parent)
    with (source.parent/'Journal-keywords-2027.csv').open('w',newline='',encoding='utf-8-sig') as file:
        writer=csv.writer(file)
        writer.writerow(['Section','Post','Primary keyword','Related phrases','Product','URL'])
        for p in posts:
            writer.writerow([p['group'],p['title'],p['keyword'],p['secondary'],p['label'],'blog/'+p['slug']+'.html'])
