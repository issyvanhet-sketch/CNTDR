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

## Round 5 – Science & Quality (templates/page.science.json, templates/page.quality.json)
Create two pages in Shopify admin → Online Store → Pages: "Science" (handle `science`, template `page.science`) and "Quality & Lab Reports" (handle `quality`, template `page.quality`). The page content itself stays empty; everything is in the theme editor.

Science: page-hero, science-strip (sticky formula chips), science-goals, science-ingredients, link-strip, science-claims, info-cards ×2, start-cost, cta-banner, newsletter.
- Ingredients and sources are blocks of one section. A *Source* block belongs to one or more ingredients through "Ingredient keys" (e.g. `sodium, potassium`). Empty link = text only. Goal keys on an ingredient must match the Goal key of a goal card. The formula strip has its own blocks (name, dose, key).
- `assets/science.js` only adds the goal filter and opens an ingredient from the strip / URL hash. Without JS all ingredients stay available as accordions.
- The four EU claims are blocks of science-claims; paste them exactly as authorised.
- Stat numbers in the hero (8 / 4 / 14) are plain text, update them if you add or remove ingredients, claims or sources.

Quality: page-hero, info-cards (pillars), quality-tests, info-cards (brands, disabled), lab-report, steps-grid (process), chip-list, link-strip, cta-banner, newsletter.
- Nothing is invented. Lab, batch, test date, made-in and standard come from Theme settings → Verified content; the lab report is Theme settings → Lab report URL (PDF). Empty = hidden.
- Cards and steps have a "Show when" setting that depends on those theme settings (see snippets/verified-condition.liquid); step 03 (Tested / Consistent) follows `lab_policy_confirmed` and the lab name.
- Quality tests are hidden until you tick "Confirmed" on a test block. The brands section (Creapure, Cognizin) is disabled until you have confirmed you use them.
- Extra tokens: `{made_in} {made_place} {standard}`.

## Round 6 – About, FAQ, Contact (templates/page.about.json, page.faq.json, page.contact.json)
Create three pages (Online Store → Pages) with handles `about`, `faq`, `contact` and the matching template (`page.about`, `page.faq`, `page.contact`). Page content stays empty.

About: page-hero, founder-memo, founder-story, info-cards (beliefs), steps-grid (journey), info-cards (who), cta-banner, newsletter.
- Founder memo: paste a link to an audio file (Settings → Files → copy link) in "Audio (English)" and optionally "Audio (Dutch)"; the Dutch one is used when the storefront locale is `nl`. Transcript is a rich-text setting. Without audio the section is hidden, unless "Show a preview without audio" is ticked (default off). Names come from Theme settings → Verified content → Founder names; the role is a section setting. Without JS the browser's own audio player is shown (`assets/voice-memo.js` adds the waveform player).
- Founder story: only shown when Verified content → Founder story is filled (new lines = new paragraphs). The quote is an optional section setting.
- Founded city / year chips: add them as "Chip" blocks in the About hero (empty by default).

FAQ: page-hero (no image), faq-page, link-strip, cta-banner, newsletter.
- Categories and questions are blocks of one section; a question belongs to a category through its "Category key". "Show when" hides questions that depend on Verified content / Shipping settings. The same blocks produce the FAQPage JSON-LD (untick "Output FAQPage structured data" to switch it off). The search box and category filter need JS (`assets/faq.js`); without JS the category tabs are plain anchor links.
- Every question has an "Anchor ID" used by links from the Contact page.

Contact: contact-hero, info-cards (quick answers), contact-form, link-strip (partnerships), cta-banner, newsletter.
- The form is `{% form 'contact' %}`: name, email, order number, topic (blocks), message. Messages arrive at the store's customer email (Settings → Notifications → Customer email). Order number and topic are sent as extra fields in the message.
- E-mail, phone, WhatsApp, opening hours, response time, partnerships email and company details come from Theme settings → Company. Empty = hidden.

## Round 7 – Legal pages (templates/page.legal.json) and Shopify policy pages
One template for every legal page. Create pages (Online Store → Pages) such as Shipping, Returns & withdrawal, Terms, Privacy, Cookie policy and give each the template `page.legal`. The handles used by the default settings are `shipping`, `returns`, `terms`, `privacy`, `cookies`; change them in the section's "Page settings" blocks and in the "Legal page link" blocks (they hold the navigation URLs).
- No legal text lives in the theme. The text is the page content, or, per page, one of the Shopify policies (Settings → Policies) chosen in that page's "Page settings" block ("Take the text from"). If the chosen policy is empty the page content is used.
- Per page ("Page settings" block): summary "In short" (one point per line, empty = hidden), "Last updated" (empty = the page's last edit date; untick that option to hide the date), the withdrawal-form card and the cookie-preferences button.
- Withdrawal form: Legal page → "Withdrawal form (PDF link)". Empty = no download button; the card is hidden when there is also no contact email.
- Table of contents: built in the browser from the h2 headings (`assets/legal.js`). Without JS only the text is shown. The cookie button needs JS and calls `Shopify.customerPrivacy.showPreferences()` when available (otherwise it fires the event `cntdr:cookie-preferences` for your consent app).
- The editor note ("Policy text is managed in Shopify…") is a setting, default off.
- `/policies/...` pages (Shopify renders these itself) get the same typography from `assets/base.css.liquid` (`.rte`, `.shopify-policy__*`).
- Section and block names are now at most 25 characters (renamed: "Contact form", "Step line item").
