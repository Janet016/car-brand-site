# Adeyemi Performance & Auto — Garage Website (Placeholder Brand)

Independent, zero-dependency static website for a repair and performance garage. Dark luxury showroom design with obsidian/graphite panels and champagne-gold accents.

Open `index.html` directly in a browser, or drop the `car-brand-site` folder onto Netlify, Vercel, or GitHub Pages.

## 1. Change all business details in ONE place
Open `script.js` and edit **`SITE_CONFIG`** at the very top:

- `brandName` and `shortName` — full name and wordmark
- `city` — town / city
- `phoneDisplay` and `phoneHref` — shown on screen and in `tel:` call links
- `whatsappNumber` — international format, **digits only** (e.g. `"2348012345678"` or `"447700900123"`, no `+` or spaces)
- `email` — service desk address
- `addressLine1`, `addressLine2` — workshop address
- `hoursShort` and `hours` — hours shown in the top bar and contact cards
- `currency` — currency symbol used by the estimator (`"£"`, `"$"`, `"₦"`, `"€"`, etc.)

All phone links, WhatsApp links, email links, hours, address and footer details update automatically.

## 2. Estimator pricing & scope
- `vehicles` in `script.js` — vehicle types and price multipliers (`mult`).
- `jobs` in `script.js` — base price bands (`base: [low, high]`), typical bay time, and the 4 scope bullet points per job.
- Prices are labelled **indicative placeholder pricing** on the page. Adjust them to your dad's real labour and parts pricing.

## 3. Content placeholders to replace
- **Featured work cards** (`#work` in `index.html`): labelled "EXAMPLE BUILD". Replace copy with real jobs and swap the inner `<svg>` artwork for real `<img>` photos of the workshop's cars (add `style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"` to photos).
- **Hero telemetry & car illustration**: decorative showroom visuals. The car SVG sits inside `.car-stage` — you can replace it with a real hero photo if preferred.
- **Warranty / parts wording**: check the process, standards and FAQ sections to make sure they match the workshop's real policies before publishing.
- **Reviews**: intentionally left out rather than faked. Add real Google reviews (with customer names/initials and review dates) in a new section once you have them.

## 4. How bookings work
The booking form has no backend requirement:
- **Send via WhatsApp** opens `wa.me/<whatsappNumber>` in a new tab with all form details pre-filled.
- **Send by email** opens the visitor's email app addressed to `SITE_CONFIG.email`.

To store submissions on the website itself (or get an email notification dashboard), connect Formspree/Basin or a custom API in place of the submit handler.

## Deployment
- **Netlify / Vercel:** drag and drop the `car-brand-site` folder (it contains `index.html` at its root).
- **GitHub Pages:** push these files to a repo (or `/docs` folder) and enable Pages.
