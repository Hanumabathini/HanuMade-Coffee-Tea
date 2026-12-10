/* ===== PDP DATA — premium product-page template =====
   One entry per product id (same ids as PRODUCTS in data.js). To roll the template out to another product,
   add an entry here + 7 images in img/<slug>/ + the three <script>/<link> tags in that product's index.html.
   Only put facts that come from the supplier lot sheet (TCR) or existing site data. Never invent numbers.
   This file loads AFTER data.js and BEFORE app.js, so the gallery override is in place for the first render. */
var PDP = {
 peru: {
  slug: 'andean-lot-peru',
  accent: '#6E2233', accentName: 'Burgundy Reserve', accentInk: '#F3E6D6',   /* plan §3.4: Burgundy Reserve #6E2233 */
  motif: 'Terraced hillside + citrus slice',
  /* 7 images, fixed order: hero, pack+contents, cup, tasting-notes flat-lay, origin, ritual, gift */
  gallery: [
   {src:'img/andean-lot-peru/01-hero-pack.svg',      cap:'The Product',   alt:'the matte black HanuMade pack with the Andean Lot Peru label on a dark slate plinth with a few roasted beans'},
   {src:'img/andean-lot-peru/02-pack-and-beans.svg', cap:'Contents',      alt:'the pack beside a brass scoop of whole roasted medium-roast beans'},
   {src:'img/andean-lot-peru/03-brewed-cup.svg',     cap:'In the Brew',   alt:'a steaming terracotta cup of freshly brewed black coffee'},
   {src:'img/andean-lot-peru/04-tasting-notes.svg',  cap:'Tasting Notes', alt:'a cup of coffee flat-lay with dark chocolate, lemon peel and a sprig of green herbs'},
   {src:'img/andean-lot-peru/05-origin-amazonas.svg',cap:'From Origin',   alt:'misty terraced coffee farms in the Amazonian Andes of northern Peru at dawn, ripe red cherries in the foreground'},
   {src:'img/andean-lot-peru/06-brewing-ritual.svg', cap:'The Ritual',    alt:'hands pouring hot water from a gooseneck kettle over a pour-over dripper'},
   {src:'img/andean-lot-peru/07-gift.svg',           cap:'To Give',       alt:'the pack beside a cream gift box with a burgundy ribbon, a blank card and a cup of coffee on an oak table'}
  ],
  /* Tasting-notes visual. Notes come from the supplier's cupping notes for its Peru lot: "Lemon, Herbal, Chocolate".
     crop = where to zoom into gallery image #4 (fractions of the image) so no extra images are needed. */
  tasting: [
   {name:'Chocolate', line:'Cocoa-deep and smooth at the centre of the cup', crop:{x:.28,y:.25,z:2.6}},
   {name:'Lemon',     line:'A bright citrus lift on the first sip',          crop:{x:.73,y:.22,z:2.6}},
   {name:'Herbal',    line:'A quiet, green edge on the finish',              crop:{x:.20,y:.68,z:2.6}}
  ],
  /* ILLUSTRATIVE flavour profile (0–5). Not real cupping data: only "medium acidity, smooth body" come from the
     supplier sheet; the rest are modest placeholders until the house cups the lot. Keep values modest. */
  profile: {note:'Illustrative profile — to be replaced with house cupping scores.', axes:[['Body',3],['Sweetness',3],['Acidity',3],['Bitterness',2],['Aroma',3]]},
  band: {kicker:'Signature colour · Burgundy Reserve', quote:'Chocolate, lemon, and a quiet herbal edge.', img:'img/andean-lot-peru/03-brewed-cup.svg'},
  origin: {
   img: 'img/andean-lot-peru/05-origin-amazonas.svg',
   /* Facts: supplier (TCR) Peru lot page, Dec 2026. Lots can rotate: confirm with TCR before launch. */
   facts: [['Region','Amazonas, northern Peru'],['Altitude','1,600–1,800 m'],['Process','Washed'],['Varietals','Typica, Castillo, Bourbon, Catimor']],
   story: [
    'Grown by smallholder farming families in Amazonas, in the Amazonian Andes of northern Peru, between 1,600 and 1,800 metres above sea level. The cherries are washed, which keeps the cup clean and lets the chocolate come through first.',
    'A medium roast keeps the body smooth and the acidity medium. It is the easiest single origin in the house to love: forgiving in a pour-over, generous in a French press.'
   ]
  },
  brewSteps: [   /* reuses the existing brew table in data.js (Pour-Over · French Press, 205°F, 1:15, 3:00–3:30) */
   {t:'Dose',  d:'20 g of whole bean, ground medium',  s:'1:15'},
   {t:'Water', d:'300 g at 205°F / 96°C',               s:'96°C'},
   {t:'Time',  d:'3:00–3:30 for a pour-over',          s:'3:00'},
   {t:'Serve', d:'Pour, let it cool a breath, taste',  s:'Sip'}
  ],
  brewLink: {href:'brewing/', label:'Open the brewing guide'},
  pairing: {title:'Goes well with', items:['A square of dark chocolate','Lemon shortbread','Toasted almonds'], note:'Pairing suggestions are the house\u2019s own.'}
 }
};
/* apply gallery + captions to the product objects before app.js first renders the page */
(function(){
  PRODUCTS.forEach(function(p){
    var d=PDP[p.id]; if(!d) return;
    p.pdp=d; p.img=d.gallery[0].src; p.gallery=d.gallery.map(function(g){ return g.src; });
    d.gallery.forEach(function(g){ IMGCAP[g.src]=g.cap; IMGDESC[g.src]=g.alt; });
    GALLERY_CAPS[0]=d.gallery[0].cap;
  });
})();
