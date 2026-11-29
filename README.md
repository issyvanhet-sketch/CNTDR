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
