# CNTDR Protocol – Shopify OS 2.0 theme (base)
Required navigation menus (Shopify admin > Navigation): main-menu, footer-shop, footer-learn, footer-company, footer.
Pages used by 404 quick links: /pages/science, /pages/quality, /pages/faq, /pages/contact.

## Fonts (self-hosted, add these files to assets/)
Instrument Serif (the designs use regular only, no italic):
- instrument-serif-400.woff2

Space Grotesk:
- space-grotesk-400.woff2
- space-grotesk-500.woff2
- space-grotesk-700.woff2

They are loaded via @font-face in assets/base.css.liquid (font-display: swap); the layout preloads the 400 files.
Note: the stylesheet is `base.css.liquid` so Shopify can resolve the font URLs; it is still referenced as `base.css`.

## Price rule (for all next rounds)
Product page and cart always show prices from the product/variant/selling plan (`variant.price`, `selling_plan_allocation.price`), never from theme settings.
Prices in theme settings are for marketing copy only.

## Round 2 – Home page (templates/index.json)
Sections on the home page: home-hero, trust-bar, positioning, benefit-cards, start-cost, ingredient-chips, morning-routine, welcome-kit, image-text (Quality), image-text (Origins), reviews (disabled until real reviews exist), founding-members, guarantee, faq-preview, newsletter, cta-banner.

Set in the Shopify admin / theme editor:
- Every button that says "Shop"/"Start the protocol"/"Choose your plan"/"See terms" has a *product* setting. Pick the CNTDR AM product in each (empty = all-products collection). The anchor field (e.g. `buy`, `facts`, `guarantee`) must match an element ID on the product page.
- Theme settings → Pricing, Start-cost comparison, Guarantee, Legal text: used in marketing copy through tokens `{monthly} {quarterly} {onetime} {start} {diy} {per_box} {days} {min_days} {date} {discount} {ml}` (see snippets/tokens.liquid).
- Theme settings → Verified content: lab, made-in, standard, water ml, founder names/story, newsletter discount. Empty = line hidden.
- Pages /pages/science, /pages/quality, /pages/about, /pages/faq must exist (links in image-text, ingredient-chips and faq-preview).
- Newsletter: uses Shopify's customer form (contact tagged "newsletter"). Enable "Accept marketing"/customer accounts as needed.
- Reviews section: when real reviews exist, enable it in the editor and remove the Founding members section.

## Round 3 – Product page (templates/product.json)
Sections: main-product (buy box), trust-bar, benefit-cards, product-facts, start-cost, audience-cards, comparison-table, steps-grid (×2), product-reviews, guarantee, faq-preview, cta-banner, newsletter.
Prices in the buy box come only from the product: `variant.price` (one-time) and `selling_plan_allocation.price` (subscriptions). Theme-setting prices are only used in marketing text (tokens).

Set in Shopify admin:
- Create the product (one variant, 30 sachets) and assign it the template "product" (default).
- Subscriptions: add a subscription app and a selling plan group with a monthly plan and a 3-month plan. In main-product, the "Subscription plan details" blocks are matched by a word in the plan name (default `monthly` and `3-month`); one-time purchase is the plain variant (keep "Require selling plan" off).
- Saving text uses the compare-at price of the selling plan allocation (set the price adjustment in the subscription app).
- Anchors on this page: `#buy`, `#facts`, `#guarantee`, `#reviews`, `#benefits`, `#math`, `#faq`.
- Reviews and the rating row stay hidden until Theme settings → Verified content → Average rating is filled; review blocks stay empty until real reviews exist.
- Theme settings → Shipping: dispatch line and delivery days (empty = hidden everywhere, incl. FAQ items).

## Round 4 – Cart (templates/cart.json)
- Cart page = section main-cart: lines from `cart.items`, selling plan name from `item.selling_plan_allocation.selling_plan.name`, prices from the cart (`item.final_line_price`, `cart.total_price`).
- Works without JS (`{% form 'cart' %}` with `updates[]`, remove links, "Update cart" button). `assets/cart.js` only adds +/- buttons and updates without reload; it also updates the header counter (`[data-cart-count]`).
- No footer on the cart page (check in layout/theme.liquid: `template.name == 'cart'`).
- Plan type is detected by the plan name (settings "monthly" / "3-month"). The "€175" line shows only for monthly, "{per_box} per box — the lowest price per morning." only for 3-month. These lines and the upgrade offers are marketing text (tokens from Theme settings).
- Upgrade buttons link to the product page (they do not change the cart).
- Empty cart: button goes to the product picked in "Empty cart → Button product".
