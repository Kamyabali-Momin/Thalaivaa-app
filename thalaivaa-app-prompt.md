# Prompt: Thalaivaa Food-Ordering App — Zomato Structure, Thalaivaa Branding

## Role & Objective
You are a senior frontend engineer. Build a high-precision mobile food-ordering web app using **React + TypeScript + Tailwind CSS + Lucide React**.

- **Structure = Zomato mobile app (strict).** Replicate Zomato's exact screen layouts, section order, component anatomy, spacing, typography scale, card patterns, bottom navigation, and interaction flows from the reference screenshots in `/reference/`.
- **Branding = Thalaivaa (https://www.thalaivaa.in/).** Every brand-level visual — logo, primary/accent colors, fonts, imagery, copy tone, and food content — must come from the Thalaivaa website.

> **Golden rule:** Change only the *skin*, never the *skeleton*. If a decision affects layout, hierarchy, spacing, component shape, or flow → follow Zomato. If it affects color, logo, imagery, font family, or wording → follow Thalaivaa.

---

## Step 1 — Extract the Thalaivaa brand kit (do this before writing any UI)
The site is a client-rendered React app (built on Lovable), so a plain HTML fetch will show almost nothing. Open it in a real browser (Playwright/Puppeteer or browser DevTools) and wait for it to fully render.

Extract and save to `src/theme/brand.ts` and `BRAND_NOTES.md`:
1. **Colors** — read the CSS custom properties on `:root` (Lovable/shadcn sites define `--primary`, `--secondary`, `--accent`, `--background`, `--foreground`, `--muted`, `--border`, often as HSL). Convert every value to hex. Also eyedrop key on-page colors: header, buttons, headings, highlights, footer.
2. **Fonts** — computed `font-family` for headings and body; note the Google Fonts (or other) import URL.
3. **Logo** — download the logo (SVG preferred, else PNG) to `public/brand/logo.*`. Also capture the favicon.
4. **Images** — download all food, dish, interior, and banner images from the rendered page (check `<img>` sources and CSS `background-image`) into `public/brand/images/`, and give them descriptive filenames (`masala-dosa.jpg`, `filter-coffee.jpg`, `hero-banner.jpg`…). Record each image's source URL in `BRAND_NOTES.md`.
5. **Content** — menu items, prices, categories, outlet names/addresses (the brand has 3 locations in Surat), taglines ("Authentic Flavors, Warm Hospitality", "Where every guest is family"), and any offers.

If something can't be found on the site (e.g. no dish photo for an item), use a high-quality royalty-free South Indian food image that matches the site's photo style, and list it in `BRAND_NOTES.md` as a substitute.

---

## Step 2 — Map Thalaivaa brand → Zomato design roles
Create semantic tokens in `tailwind.config.ts` and use **only** these tokens in components (no raw hex values in JSX):

| Token | Zomato role (where it's used) | Value source |
|---|---|---|
| `brand` | Primary CTA, ADD button border/text, active tab, location pin, search icon, View Cart bar, active chips | Thalaivaa primary color |
| `brand-dark` | Pressed states | Primary darkened ~10% |
| `brand-light` | Selected-chip bg, offer highlight bg | Primary at ~8–10% tint |
| `accent` | Offer tags, "Bestseller" tag, promo highlights | Thalaivaa secondary/accent color |
| `ink-900 / 700 / 500 / 400` | Text hierarchy | Thalaivaa foreground; derive grays if not defined |
| `surface`, `surface-muted`, `line` | Backgrounds, page bg, borders | Thalaivaa background/muted/border |
| `rating-*` | Rating badges | **Keep Zomato greens** (`#24963F` high, `#5BA829` mid, `#E9B500` low) — functional, not brand |
| `veg` / `nonveg` | Food-type icons | **Keep standard green/brown-red** — regulatory convention |

Rules:
- Keep Zomato's font **size, weight, and line-height scale**; swap only the **font family** to Thalaivaa's body font. Use Thalaivaa's heading font only where the screenshot shows a display or brand title (e.g. restaurant name on the detail page, section dividers) — and only if it stays legible at that size.
- Check contrast: white text on `brand` must meet WCAG AA (4.5:1). If it doesn't, use `brand-dark` for filled buttons and note it in `BRAND_NOTES.md`.
- Radii, shadows, paddings, and component heights stay exactly as in the Zomato screenshots.

---

## Step 3 — Content model (Zomato structure, Thalaivaa content)
Keep every Zomato section; fill it with Thalaivaa content:

| Zomato section | Fill with |
|---|---|
| Location header | Surat areas (e.g. "Vesu, Surat"), saved addresses Home/Work |
| Search placeholder cycle | "Search 'masala dosa'", "Search 'filter coffee'", "Search 'idli'"… |
| Promo banner carousel | Thalaivaa hero/banner images + taglines + offers |
| "What's on your mind?" carousel | South Indian categories: Dosa, Idli, Vada, Uttapam, Meals/Thali, Rice, Chettinad, Parotta, Desserts (Payasam, Kesari), Filter Coffee, Beverages — circular images from Step 1 |
| Filter chips | Same Zomato chips (Sort, Nearest, Rating 4.0+, Pure Veg, Offers, Fast Delivery) |
| Restaurant list | The **3 Thalaivaa outlets** as restaurant cards (real names/areas from the site). If the list looks too thin, add clearly labeled Thalaivaa formats (e.g. "Thalaivaa Express", "Thalaivaa Tiffin Center") — note in `BRAND_NOTES.md` that they are mock |
| Restaurant detail / menu | Real Thalaivaa menu from the site (sections, dishes, prices). Missing prices → realistic Surat pricing (₹80–₹350), and mark them as mock in the data file |
| Offers | Real offers from the site, else plausible ones ("Free Filter Coffee above ₹399", "20% OFF on first order") |
| Dining tab | Thalaivaa outlets with interior photos, "Book a table" |
| Profile | User profile with Thalaivaa logo in the footer and app version |

The text wordmark/logo shown anywhere Zomato shows its brand → **Thalaivaa logo**. No Zomato logo, name, or assets anywhere in the app.

---

## Step 4 — Build requirements (unchanged from base plan)
1. **Mobile viewport:** app renders inside a centered container `max-w-[430px] min-h-screen`, with a subtle outer shadow/border on desktop; all fixed elements (bottom nav, View Cart bar, sheets, FAB) are anchored to the container, not the window, and respect `env(safe-area-inset-bottom)`.
2. **Pixel fidelity to Zomato structure:** measure from screenshots (≈3x scale → divide by 3), 16px page gutters, matching card radii, image ratios, chip shapes, and bottom-nav height and active indicator.
3. **Interactivity:** working tabs, filter/sort (bottom sheet), category filtering, debounced search with highlighted matches and recent searches, ADD → quantity stepper, single-restaurant cart rule with "Replace cart?" sheet, coupons, bill summary, place order → success screen, and smooth push/pop screen transitions (framer-motion). Respect `prefers-reduced-motion`.
4. **Architecture:** modular components (`layout/`, `ui/`, `home/`, `restaurant/`, `cart/`, `search/`), `screens/`, `context/` (Cart, Filter, Location via `useReducer`), `data/` mock files, and `types/index.ts`. Strict TypeScript, **no `any`**, an explicit props interface for every component, and Lucide icons (custom SVG for veg/non-veg marks).
5. **Images:** local files from `public/brand/`, `object-cover`, fixed aspect-ratio boxes, `loading="lazy"`, meaningful `alt` text.

---

## Step 5 — Acceptance checklist
- [ ] Side-by-side with each Zomato screenshot: layout, spacing, and hierarchy match (only colors, logo, images, font family, and text differ)
- [ ] Zero Zomato branding: no Zomato logo, name, or red `#E23744` anywhere (search the codebase)
- [ ] All brand colors come from tokens extracted from thalaivaa.in; `BRAND_NOTES.md` lists every value with its source
- [ ] Logo and food images come from thalaivaa.in (substitutes are documented)
- [ ] Menu, outlets, and taglines reflect the real Thalaivaa content; mock values are flagged
- [ ] Contrast meets WCAG AA on all CTAs
- [ ] `tsc --noEmit` and ESLint pass, with no `any` and no console errors
- [ ] Works framed on desktop Chrome and full-width on a real phone

## Deliverables
Source repo · `README.md` (setup + architecture) · `BRAND_NOTES.md` (extracted brand kit, image sources, substitutes, assumptions) · `/docs/compare/` (Zomato reference vs build screenshots per screen)
