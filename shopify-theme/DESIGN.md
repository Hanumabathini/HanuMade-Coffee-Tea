# HanuMade Coffee & Tea · Design contract

Theme: Horizon (Shopify). Brand source: hanumabathini.github.io/HanuMade-Coffee-Tea.

## House system (unchanged across all products)
- One house pack: matte black bag, gold crest, cream label. Logo: gold crest + "HANUMADE / COFFEE & TEA" (Files: hanumade-logo-gold.png; favicon hanumade-crest-512.png).
- Colours: ink #0F1219 (header, dark bands, buttons), gold #C5A059 / gold-light #E6CD8F (eyebrows, rules, accents), cream #EAE4D7 / paper #F7F3EA (page grounds).
  Theme palette: background #F7F3EA, foreground #0F1219, color1 #C5A059, color2 #EAE4D7.
- Type: Cinzel for h1–h3 (letter-spaced caps feel), Cormorant Garamond italic for ledes and em, Montserrat for body/UI. Cinzel and Cormorant load from Google Fonts in snippets/hanumade-brand.liquid; Montserrat comes from the Shopify font picker.
- Layout rhythm: dark hero → dark promise bar → paper product grid → cream tiles, alternating ink / paper / cream bands, 72px section padding, thin gold rules, square corners.

## Per-product 2027 colour
- Each product has metafields custom.accent_color (hex), custom.accent_name and custom.accent_ink (text colour that passes contrast on the accent).
- Product card: 10px accent top band with the colour name, tinted card ground (accent 14% over paper).
- Product page: the main product section takes the accent as its full background, with accent_ink text; an ink "label band" block shows the crest line, an accent chip and the colour name. Add-to-cart stays ink with gold border.
- Mapping and sources: /workspace/coffee-review/palette-2027.md (not in theme).

## Rules
- No organic, health or "roasted to order" claims. Freshness line: "Small batch roasted throughout the week for peak flavor and consistency."
- No phone number anywhere. Contact is by form only.
