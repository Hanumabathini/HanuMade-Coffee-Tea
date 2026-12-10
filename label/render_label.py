#!/usr/bin/env python3
"""Render a product label from master-label.html + labels.json.
usage: python3 label/render_label.py andean-lot-peru out.png
"""
import json, sys, pathlib, tempfile
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).parent
pid, out = sys.argv[1], sys.argv[2]
d = json.loads((here/'labels.json').read_text())[pid]
d['motif'] = (here/d['motif']).read_text()
html = (here/'master-label.html').read_text()
for k, v in d.items(): html = html.replace('{{%s}}' % k, v)
tmp = here/'_render.html'; tmp.write_text(html)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width':900,'height':1500}, device_scale_factor=1)
    pg.goto(tmp.as_uri()); pg.wait_for_timeout(1200); pg.evaluate('document.fonts.ready')
    pg.screenshot(path=out); b.close()
tmp.unlink()
