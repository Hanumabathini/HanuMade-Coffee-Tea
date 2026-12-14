# HanuMade Coffee & Tea V2

Publish the contents of dist or extract HanuMade-V2.zip at the site root. The repository root includes the previous catalog and legacy build tools. Publishing it directly will expose those pages.

## Build

Run python build/preview.py from the project root with Python 3.10 or newer. The script uses the standard library. Start with an empty dist folder. To keep a previous build, rename its dist folder and ZIP before rebuilding. On a static host, use python build/preview.py as the build command and dist as the output directory.

Set STORE_URL to the final public HTTPS site root before a public build. This supplies the canonical link and absolute social share image URL. The default local build uses a relative social image. Use python -m http.server 8174 --bind 127.0.0.1 --directory dist to preview the output locally.

The site uses hash navigation. The build creates compatibility pages for 34 legacy URLs. Retired items lead to the nearest collection. Keep the directory structure intact. For a GitHub Pages project, publish the generated directory with Pages Actions.

## Scope and launch checks

The current package is a guest storefront preview. Cart contents persist within the tab. An order request is a draft until the customer sends it from their email client. Contact, wholesale and mailing list messages also require a mail client. Confirm the mailbox hello@hanumadecoffee.com and social destinations before inviting customers. No server receives orders, creates accounts, manages subscriptions or processes payments.

Before selling, connect a trusted commerce service. Validate product IDs, options, prices, inventory, discounts, shipping and tax on the server. Treat browser totals as estimates. Verify payment and fulfillment with a test order, including cancellations and refunds. Review shipping, return and privacy wording, subscription terms, the 2027 opening date, product labels, sourcing, roast details, illustration accuracy and packaging against the actual supplier catalog.

## Local checks

The optional checks in tests use Python Playwright with Microsoft Edge and a running preview on port 8174. From the project root run python tests/verify_preview.py and python tests/shopping.py. They inspect the ZIP, navigate layouts and compatibility pages, and exercise product galleries and guest shopping. They do not send messages or take payment.

Run python tests/menu.py for desktop and mobile navigation, python tests/ritual.py for the flavor finder and local shelf, and python tests/product_pages.py for the product layouts, quantity controls and mobile bottom bar. The shelf uses local browser storage. The four generated editorial images are illustrative.

## Journal

Edit build/journal.txt and run python build/journal.py to refresh the local blog pages and keyword CSV. The build script renders the same articles in dist. The 2027 edition has no publication dates assigned. Set STORE_URL to the final HTTPS site URL when building to enable canonical URLs, absolute social image links and the XML sitemap. Verify the published URLs before requesting indexing. The keyword CSV is an internal topic map, with no search volume or ranking estimates.

## Catalog status

Sample products are paused. Their previous descriptions, catalog entries and original Journal content are archived under build/paused, outside dist. Old sample product and collection routes open the full catalog. Run python tests/catalog.py to verify the 15 active products, search results and old routes. Publish only dist or the ZIP.

### Approved lineup (December 13, 2026, Central time)

- Coffee (9): Velvet Reserve, Noir Espresso, Ethiopia Sidama, Colombia, Cold Brew Reserve, Midnight Decaf, French Vanilla, Sunrise Surge, Bali Blue. Fresh-roasted whole bean or ground, no instant. Cold Brew Reserve uses coarse grind.
- Tea (5): Masala Chai, Matcha Shizuoka, Hōjicha Powder, Chamomile Ginger, Earl Grey.
- Coming soon, not counted or orderable: Indian Monsooned Malabar.
- Removed from V2: Caramel, Andean Lot Peru and English Breakfast. Sample packs stay paused, with no unapproved substitutions. Review the previous Tea Flight and Single-Origin Flight before reactivation.
- Sunrise Surge and Bali Blue have preview cards only: no invented price, pack weight, packaging mockup, caffeine statement or purchase controls. Confirm supplier SKUs, artwork, claims and pricing before ordering. No Shopify setup was changed.
