# HanuMade storefront: deploy notes

Static site: `index.html` + `img/` + icons. No build step. Upload this folder as-is to Netlify, Vercel, Cloudflare Pages or GitHub Pages (`_headers` is for Netlify/Cloudflare, `vercel.json` for Vercel).

Routes are hash-based (`#/coffee`), so no server rewrites are needed.

## Before going live
- Set absolute URLs for `og:image` / `twitter:image` (needs the real domain) and add a canonical link.
- Checkout is not wired. Connect Shopify; the cart is a front-end sample.
- Confirm with TCR: sourcing/tasting copy, Instant net weight, Flight contents, shipping rate ($6.95 sample), returns text.
- Add the Prop 65 warning for California sales if required by the label route chosen.
- Contact email and Instagram handle are placeholders.
