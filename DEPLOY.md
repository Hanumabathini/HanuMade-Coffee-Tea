# HanuMade Coffee & Tea — V2 release readiness

Updated December 12, 2026 (US Central time).

## Current baseline

- Root `index.html` is the V2 hash-routed static storefront. Serve it and `assets/` at the same relative paths; no build step is needed for this preview.
- V2 baseline: `f74f6ab` (15 core products, story imagery and red logo); `9d0e36d` (responsive image sizes and mobile fixes).
- Preserve existing approved product portraits, colors, branding and image files. Do not regenerate them without owner approval.
- Preview only: the cart and price calculations remain illustrative. Checkout and account routes do not accept orders, payments, shipping addresses or passwords. Email confirmation links elsewhere are not a verified mailing-list backend.
- US market only. Shopify production checkout and supplier fulfillment are not connected or verified.
- Cloudflare Pages is the intended static deployment target; verify deployment commit and URL before calling the site updated.

## Open release gates

| Gate | Status | Acceptance evidence |
| --- | --- | --- |
| V2 catalog and imagery | Committed; approval audit pending | Reconcile all 15 core products, sample packs, approved images and product details against supplier SKUs |
| Responsive QA | Fixes committed; device QA pending | iOS Safari, Android Chrome and desktop viewport checks; no horizontal overflow, broken images or console errors |
| Legacy direct routes | Pending | Root V2 and older standalone coffee/tea/product pages currently coexist; map every legacy URL to the correct V2 destination and verify no inconsistent catalog or pricing |
| Build tooling | Pending | Legacy build script references build/src/monolith.html while tracked monolith is build/monolith.html; do not run it over V2 until reconciled |
| Supplier onboarding | Pending | Confirm SKUs, cost, MOQ, packaging/label rights, lead time, regions, fulfillment and returns |
| Commercial terms | Pending | Approve pricing, discounts, shipping rates, subscriptions, returns, and sourcing/tasting claims |
| Storefront integration | Pending | Shopify test checkout, taxes, order routing, account authentication, fulfillment/tracking; no live payment before owner approval |
| Email opt-in | Pending | Verify actual sender/mailbox and consent flow using an owner-approved test address |
| Legal and SEO | Pending | Confirm labeling and required disclosures, policy accuracy, canonical domain, absolute social image URLs, indexation |
| Deployment | Pending verification | Confirm Cloudflare Pages commit, public/preview URL and smoke tests |

## Deployment procedure

1. Review changes on a separate branch and complete static and browser QA.
2. Confirm that the preview cannot create orders or collect payment credentials.
3. Deploy the approved commit to a preview environment; verify root path, hash navigation, assets, search, cart and mobile views.
4. Resolve legacy routes and supplier/commercial gates before production activation.
5. Obtain owner approval before merging a production release, enabling payments or publishing the Shopify store.

Do not use a successful GitHub commit or a deployment status alone as evidence of production readiness.
