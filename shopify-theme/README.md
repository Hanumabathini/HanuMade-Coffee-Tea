# HanuMade Coffee Shopify theme export - mobile PDP

Branch: shopify-mobile-pdp. Source: unpublished theme "HanuMade v2 + mobile PDP" (gid://shopify/OnlineStoreTheme/190413930605), store e72nfx-gt. NOT published.

## What changed vs the MAIN theme (190411341933)
Only layout/theme.liquid (the v2 single-page theme):
- Compact, Walmart-style buy box on the product page (v2 colours and fonts): size tiles (1/2/3 bags) with total and per-bag price, subscribe vs one-time as two 48px radio rows with the price on the right, full-width 48px pill Add to cart.
- Key features (bold heading + one grey line, collapsible) and collapsible Specifications, built only from facts already on the product page.
- Fulfilment box: estimated arrival (bold), shipping, sold and shipped by HanuMade Coffee, replace-or-refund; small inline SVG icons.
- Mobile (max-width 760px): pinned bottom bar with live total and Add to cart above the bottom nav, hidden while the cart drawer is open; gallery capped to about 50% of viewport height (no crop); title 15px, price 28px bold, 14px tile text.
- Includes the earlier saved size fixes (14px minimum text, non-breaking spaces).

## Not included
Binary theme assets (images, fonts: 75 files) are not in this export because the push tool is text-only. Pull them with the Shopify CLI (shopify theme pull) if needed.
