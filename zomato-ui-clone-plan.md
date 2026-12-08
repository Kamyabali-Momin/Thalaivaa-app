# Zomato Mobile UI Clone — Build Plan for AI Agent

> **Goal:** Build a high-precision, pixel-accurate web clone of the Zomato mobile app UI using **React + TypeScript + Tailwind CSS + Lucide React**, rendered inside a centered mobile viewport. Reference screenshots are the single source of truth for layout, color, type, spacing and hierarchy.

> **Scope note:** This is a UI/learning clone with mock data only. No real login, payments, APIs, or Zomato logo/image assets. Use a text wordmark ("zomato" in the brand font style) and royalty-free / placeholder food images. Add a small "Demo UI clone — not affiliated with Zomato" line in the Profile screen footer.

---

## 0. How the agent should work (read first)

1. **Screenshots first, code second.** All reference screenshots live in `/reference/` (e.g. `01-home.png`, `02-search.png` …). Before writing any screen, open its screenshot and write a short *spec block* in a code comment at the top of the screen file: sections top-to-bottom, heights, paddings, font sizes, colors, radii.
2. **Measure, don't guess.** Reference screenshots are usually 3x (1170–1290px wide). Divide pixel measurements by the device scale (≈ 3) to get CSS px at a 390–430px viewport. Snap to Tailwind's scale when within 1px; otherwise use arbitrary values (`px-[14px]`).
3. **Build one screen per phase**, then do a side-by-side visual check (screenshot of the build at 390px width vs reference) before moving on.
4. **If something in the screenshot is unclear**, choose the closest Zomato-like pattern and note the assumption in `NOTES.md`. Don't stall.
5. **No `any`.** Strict TS everywhere. Every component gets an explicit props interface.

---

## 1. Tech stack & setup

| Item | Choice |
|---|---|
| Build tool | Vite (`react-ts` template) |
| Language | TypeScript, `"strict": true`, `noImplicitAny`, `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS v3 (or v4 with equivalent `@theme` tokens) |
| Icons | `lucide-react` |
| Routing | `react-router-dom` v6 |
| Animation | `framer-motion` (screen transitions, bottom sheets, cart bar) |
| State | React Context + `useReducer` (cart, location, filters) — no Redux |
| Font | **Inter** via Google Fonts (closest free match to Zomato's UI sans; Zomato uses a custom/Metropolis-like font — use `Metropolis` from a free CDN if available, else Inter) |
| Lint | ESLint + `@typescript-eslint` with `no-explicit-any: error` |

```bash
npm create vite@latest zomato-clone -- --template react-ts
cd zomato-clone
npm i react-router-dom framer-motion lucide-react clsx
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 2. Folder structure

```
src/
├── main.tsx
├── App.tsx                     # Router + providers + MobileFrame
├── index.css                   # Tailwind layers, font import, scrollbar hiding
├── theme/
│   └── tokens.ts               # Typed design tokens (mirrors tailwind.config)
├── types/
│   └── index.ts                # All domain interfaces
├── data/
│   ├── restaurants.ts
│   ├── dishes.ts
│   ├── categories.ts           # "What's on your mind?" items
│   ├── offers.ts
│   ├── collections.ts          # Dining collections
│   └── filters.ts
├── context/
│   ├── CartContext.tsx
│   ├── LocationContext.tsx
│   └── FilterContext.tsx
├── hooks/
│   ├── useCart.ts
│   ├── useDebounce.ts
│   ├── useScrollDirection.ts   # hide/show headers on scroll
│   └── useHorizontalScroll.ts
├── components/
│   ├── layout/
│   │   ├── MobileFrame.tsx
│   │   ├── BottomNav.tsx
│   │   ├── StickyHeader.tsx
│   │   └── PageTransition.tsx
│   ├── ui/                     # Primitive, reusable
│   │   ├── RatingBadge.tsx
│   │   ├── VegIcon.tsx         # green/red square-with-dot
│   │   ├── Chip.tsx            # filter chip (toggle / dropdown)
│   │   ├── OfferTag.tsx
│   │   ├── Divider.tsx         # "—— SECTION TITLE ——" style
│   │   ├── AddButton.tsx       # ADD / − 1 + stepper
│   │   ├── BottomSheet.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Skeleton.tsx
│   │   └── IconButton.tsx
│   ├── home/
│   │   ├── LocationHeader.tsx
│   │   ├── TopTabs.tsx         # Delivery / Dining / etc. if present
│   │   ├── PromoBanner.tsx
│   │   ├── CategoryCarousel.tsx
│   │   ├── FilterBar.tsx
│   │   ├── RestaurantCard.tsx
│   │   └── RestaurantList.tsx
│   ├── restaurant/
│   │   ├── RestaurantHeader.tsx
│   │   ├── OfferStrip.tsx
│   │   ├── MenuFilters.tsx     # Veg / Non-veg / Bestseller toggles
│   │   ├── MenuSection.tsx     # collapsible
│   │   ├── DishCard.tsx
│   │   ├── MenuFab.tsx         # floating "Menu" button + category sheet
│   │   └── ViewCartBar.tsx
│   ├── cart/
│   │   ├── CartItemRow.tsx
│   │   ├── CouponCard.tsx
│   │   ├── BillSummary.tsx
│   │   └── PlaceOrderBar.tsx
│   └── search/
│       ├── RecentSearches.tsx
│       ├── TrendingChips.tsx
│       └── SearchResultItem.tsx
└── screens/
    ├── HomeScreen.tsx          # Delivery
    ├── DiningScreen.tsx
    ├── SearchScreen.tsx
    ├── RestaurantScreen.tsx
    ├── CartScreen.tsx
    ├── OrderSuccessScreen.tsx
    ├── ProfileScreen.tsx
    └── NotFoundScreen.tsx
```

> Adjust the screen list to **exactly** match what's in `/reference/`. Any screen not in the references → build a simple, consistent version or skip (note in `NOTES.md`).

---

## 3. Design tokens

**Step 1 of Phase 1:** sample exact colors from the screenshots with an eyedropper and overwrite the values below. These are starting defaults only.

### 3.1 Colors (`tailwind.config.ts → theme.extend.colors`)

```ts
colors: {
  brand: {
    DEFAULT: '#E23744',   // primary red
    dark:    '#CB202D',   // pressed / darker red
    light:   '#FCEEEF',   // red tint bg (selected chips, offer bg)
  },
  ink: {
    900: '#1C1C1C',       // primary text
    700: '#363636',
    500: '#696969',       // secondary text
    400: '#9C9C9C',       // tertiary / placeholders
  },
  line:   '#E8E8E8',      // borders, dividers
  surface: {
    DEFAULT: '#FFFFFF',
    muted:   '#F4F4F6',   // page bg behind cards
    sunken:  '#F8F8F8',
  },
  rating: {
    high: '#24963F',      // >= 4.0
    mid:  '#5BA829',      // 3.5–3.9
    low:  '#E9B500',      // 3.0–3.4
    poor: '#DB7C38',      // < 3.0
  },
  veg:    '#3D9B6D',
  nonveg: '#A5432F',
  offer:  '#256FEF',      // blue offer text/icon
  gold:   '#C9A24B',      // Gold/membership accents if present
}
```

### 3.2 Typography

| Token | Size / line-height | Weight | Use |
|---|---|---|---|
| `text-display` | 22 / 28 | 800 | Restaurant name on detail page |
| `text-title` | 18 / 24 | 700 | Card restaurant name |
| `text-section` | 12 / 16, `tracking-[0.15em]`, uppercase | 600 | "EXPLORE", "ALL RESTAURANTS" dividers |
| `text-body` | 14 / 20 | 400–500 | Default |
| `text-meta` | 12 / 16 | 400–500 | Distance, time, cuisine |
| `text-micro` | 10 / 12 | 600–700 | Badges, tags |

Add as `fontSize` entries in Tailwind config with tuple syntax.

### 3.3 Radius, shadow, spacing

```ts
borderRadius: { card: '16px', chip: '10px', btn: '10px', sheet: '24px', badge: '6px' },
boxShadow: {
  card:   '0 2px 12px rgba(28,28,28,0.08)',
  nav:    '0 -2px 10px rgba(28,28,28,0.06)',
  float:  '0 4px 16px rgba(28,28,28,0.18)',
  frame:  '0 0 0 1px #E8E8E8, 0 24px 64px rgba(0,0,0,0.12)',
},
```

- Page horizontal padding: **16px** (`px-4`) unless screenshot says otherwise.
- Vertical rhythm between home sections: **20–24px**.

### 3.4 Global CSS

- Hide scrollbars on horizontal carousels (`.no-scrollbar`).
- `-webkit-tap-highlight-color: transparent`.
- `overscroll-behavior: contain` inside the frame.
- `font-feature-settings: 'tnum'` on prices/ratings for aligned numbers.

---

## 4. Mobile frame (`MobileFrame.tsx`)

- Outer: `min-h-screen w-full bg-[#EDEDED] flex justify-center` (gray only visible on desktop).
- Inner: `relative w-full max-w-[430px] min-h-screen bg-white overflow-x-hidden`, plus `md:shadow-frame md:my-0`.
- Everything **fixed-position** (bottom nav, view-cart bar, sheets, FABs) must be positioned relative to the frame, not the window: use `fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px]`.
- Respect safe-area: `pb-[env(safe-area-inset-bottom)]` on bottom bars.
- Optional on desktop (≥768px): fake status bar (time, signal, battery icons) 44px tall at top — toggle via a `showStatusBar` prop.

---

## 5. Type definitions (`src/types/index.ts`)

```ts
export type FoodType = 'veg' | 'nonveg' | 'egg';

export interface Offer {
  id: string;
  label: string;          // "50% OFF up to ₹100"
  code?: string;          // "WELCOME50"
  kind: 'flat' | 'percent' | 'freebie' | 'bank';
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  rating: number;         // 1 decimal
  ratingCount: string;    // "12.4K"
  deliveryTimeMins: [number, number]; // [25, 30]
  distanceKm: number;
  priceForOne: number;    // ₹
  locality: string;
  images: string[];       // carousel on card
  offer?: Offer;
  isPureVeg: boolean;
  tags: Array<'pro' | 'bestseller' | 'newly-opened' | 'trending'>;
  menu: MenuSection[];
}

export interface MenuSection {
  id: string;
  title: string;
  items: Dish[];
}

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  foodType: FoodType;
  image?: string;
  rating?: number;
  ratingCount?: number;
  isBestseller: boolean;
  isCustomizable: boolean;
}

export interface Category {
  id: string;
  label: string;          // "Biryani", "Pizza", "Thali"
  image: string;
}

export type FilterId =
  | 'sort' | 'nearest' | 'rating-4' | 'pure-veg'
  | 'offers' | 'fast-delivery' | 'under-300';

export interface FilterChip {
  id: FilterId;
  label: string;
  kind: 'toggle' | 'dropdown';
}

export type SortOption = 'relevance' | 'rating' | 'delivery-time' | 'cost-low' | 'cost-high';

export interface CartLine {
  dish: Dish;
  quantity: number;
}

export interface CartState {
  restaurantId: string | null;
  lines: Record<string, CartLine>; // keyed by dish.id
}

export type CartAction =
  | { type: 'ADD'; dish: Dish }
  | { type: 'REMOVE'; dishId: string }
  | { type: 'CLEAR' }
  | { type: 'REPLACE_RESTAURANT'; dish: Dish };
```

---

## 6. Mock data guidelines

- **10–12 restaurants**, Indian-realistic: e.g. *Behrouz Biryani-style*, generic names preferred over real brands — "Paradise Biryani House", "Sharma Ji Ki Rasoi", "Punjabi Tadka", "Udupi Krishna Bhavan", "Bombay Pav Co.", "Momo Junction", "La Pino'z-style Pizza Place" → use invented names like "Pizza Corner Express".
- Cuisines: North Indian, Biryani, Mughlai, South Indian, Chinese, Street Food, Pizza, Desserts, Rolls, Thali, Beverages.
- Ratings 3.4–4.6, rating counts like "2.1K", "18.7K".
- Delivery times "20–25 mins", "35–40 mins"; distance "1.2 km"…"6.8 km".
- Prices: ₹150–₹600 for one.
- Offers: "60% OFF up to ₹120", "Flat ₹100 OFF above ₹299", "Free Gulab Jamun on orders above ₹499", "Items at ₹129".
- Each restaurant: **3–5 menu sections**, **4–8 dishes each** (Recommended, Starters, Main Course, Breads, Rice & Biryani, Desserts, Beverages). Mix of veg/non-veg; 2–3 bestsellers per menu.
- **12–16 categories** for the "What's on your mind?" carousel.
- Images: Unsplash/Pexels URLs (food) or local placeholders in `/public/images/`. Always set `loading="lazy"` and explicit `width/height` to avoid layout shift.
- Price formatting helper: `formatINR(n) → "₹249"` using `Intl.NumberFormat('en-IN')`.

---

## 7. Screen-by-screen spec

> For each screen: match the reference screenshot **first**; the bullets below are the expected structure and behavior.

### 7.1 Home / Delivery (`/`)
**Structure (top → bottom):**
1. **Location header** — map-pin icon (brand red) + bold area name + chevron-down; second line gray full address (truncate). Right: language/veg-mode toggle if shown + circular profile avatar.
2. **Search bar** — rounded (≈12px), light border + soft shadow, red search icon left, placeholder that **cycles** ("Search 'biryani'", "Search 'pizza'"…) with a vertical slide animation every 2.5s; right side divider + red mic icon. Tapping → navigate to `/search`.
3. **Veg mode toggle** (if in screenshot) — label + small switch.
4. **Promo banner** — full-width card/carousel with dots; auto-advance 4s, swipeable.
5. **Section divider** — "—— WHAT'S ON YOUR MIND? ——" (thin lines both sides, centered, letter-spaced).
6. **Category carousel** — 2-row horizontal scroll grid of circular food images (≈72–80px) + label below. Tap → filters restaurant list by category (show active state).
7. **Filter bar** — horizontally scrollable chips: `Filters ⚙`, `Sort ▾`, `Nearest`, `Rating 4.0+`, `Pure Veg`, `Offers`, `Fast Delivery`. Becomes **sticky** under the header when scrolled past. Toggle chips get red border + light red bg when active (match screenshot). `Sort` opens a bottom sheet with radio options.
8. **Divider** — "—— 128 RESTAURANTS DELIVERING TO YOU ——" (count = filtered length).
9. **Restaurant cards** (see 8.1).
- Header hides on scroll down, re-appears on scroll up (`useScrollDirection`) — only if the reference app behaves this way.
- **Bottom nav** visible.

### 7.2 Restaurant Card (component)
- Large image (≈ 16:10, `rounded-t-card`) with swipe-able image dots, heart (bookmark) + "hide" icons top-right in white circles, optional offer ribbon bottom-left on image ("ITEMS AT ₹129" with blue/gradient bg per screenshot).
- Body: name (title, bold) + **RatingBadge** right (green bg, white text, star icon, e.g. `4.3 ★`).
- Meta line: clock icon "25–30 mins • 2.4 km" (gray). Second line: cuisines • "₹200 for one".
- Optional bottom strip: offer icon + "60% OFF up to ₹120" (blue/brand text) with dashed top border.
- Whole card `rounded-card shadow-card bg-white mb-5 mx-4`. Tap → `/restaurant/:id` with transition.
- Heart toggles saved state (local state/context).

### 7.3 Search (`/search`)
- Top: back arrow + autofocused input (same styling) + clear (×) button when text.
- Empty query: **Recent searches** (clock icon rows, removable) + **Popular cuisines/Trending** chips grid.
- Typing: debounce 250ms → results list mixing restaurants (thumbnail, name, rating, time) and dishes (veg icon, name, restaurant name, price). Highlight the matched substring in bold.
- No results → friendly empty state.
- Enter/selecting result → saves to recent searches (sessionStorage wrapped in try/catch) → navigates.

### 7.4 Restaurant Detail (`/restaurant/:id`)
1. Top bar: back arrow, right: search, share, ⋮ icons. On scroll past name → bar gets white bg + restaurant name fades in.
2. **Header card**: name (display), rating badge with "12.4K ratings" underline, cuisines, locality + distance + chevron, delivery time pill ("25–30 mins"), "Schedule for later" if shown.
3. **Offer strip**: horizontal scroll of offer cards (percent icon + "50% OFF up to ₹100" + "use WELCOME50").
4. **Menu filters**: Veg toggle (green square icon), Non-veg toggle (red triangle), "Bestseller", "Rated 4+" chips. Plus in-menu search icon.
5. **Menu sections** — collapsible, header shows "Recommended (8)" + chevron; sections separated by thick 8px gray bars.
6. **DishCard**: left column — VegIcon, optional "★ Bestseller" tag (orange/red), name (semibold), price, rating mini-stars + count, description truncated 2 lines with "more"; right — 120×120-ish rounded image with **ADD** button overlapping its bottom edge (white bg, brand-red text, red border, shadow, "+" superscript). If `isCustomizable` show "customisable" micro-text under button. No image → button sits in right column alone.
7. **AddButton**: `ADD` → on tap becomes stepper `− 1 +` (brand-red bg or white bg w/ red text — match screenshot). Animate swap.
8. **Menu FAB**: black rounded "MENU" button bottom-center/right; opens a sheet listing sections with item counts; tapping scrolls to section.
9. **View Cart bar**: appears (slide up) once cart has items: brand-red bar, "2 items added" + "View cart ▸". Sits above the safe area; FAB moves up.
10. **Different restaurant conflict**: adding an item from another restaurant opens a sheet "Replace cart item?" with Yes/No.
- Bottom nav hidden on this screen.

### 7.5 Cart (`/cart`)
- Header: back + restaurant name + delivery time + address line.
- Items list: VegIcon, name, stepper, line total. "+ Add more items" link, "Add cooking instructions" field.
- **Coupons**: "Apply coupon" row → sheet of available coupons; applied coupon shows green "You saved ₹100" banner.
- **Delivery options** (if in screenshot): Standard / Express radio cards.
- **Bill summary** (collapsible "Total bill ₹xxx" with breakdown): Item total, Delivery fee (strike-through if free), Platform fee, GST & restaurant charges, Discount (green, negative), **To Pay** bold.
- Bottom sticky bar: payment method preview ("Pay using UPI ▴") + brand-red "Place Order ₹xxx ▸" button.
- Empty cart → illustration placeholder + "Browse restaurants" CTA.
- Place order → `/order-success` (animated check, mock ETA, "Track order" button) and clear cart.

### 7.6 Dining (`/dining`) — only if in references
- Same location header + search.
- Collections carousel (tall image cards with gradient overlay + title "Romantic Dining", "Rooftops").
- Filter chips + dining restaurant cards (image, name, rating, distance, "Book a table", "Flat 15% OFF" pre-book offers).

### 7.7 Profile (`/profile`)
- User card (avatar initials, name, phone/email, "View activity").
- Gold/membership card if shown.
- Grouped list sections with Lucide icons: Your orders, Favorite orders, Address book, Payments, Settings, About, Log out (mock).
- Footer: app version + disclaimer line.

### 7.8 Bottom Navigation (`BottomNav.tsx`)
- Match reference exactly: number of tabs, icons, labels (e.g. Delivery, Dining, Live, Profile — **use what the screenshot shows**).
- Active tab: brand-red icon + label, and a **top indicator bar** (≈ 3px red line above the active icon) if present in screenshot. Inactive: ink-500.
- Height ~ 56–64px + safe area. Top border `line`, `shadow-nav`.
- Uses `NavLink` for active state.

---

## 8. Lucide icon mapping

| UI element | Lucide icon |
|---|---|
| Location pin | `MapPin` (filled look: `fill="currentColor"`) |
| Chevron | `ChevronDown`, `ChevronRight`, `ChevronLeft` |
| Search | `Search` |
| Mic | `Mic` |
| Filters | `SlidersHorizontal` |
| Rating star | `Star` (filled) |
| Time | `Clock` / `Timer` |
| Offer | `BadgePercent` / `Percent` |
| Heart/Save | `Heart`, `Bookmark` |
| Hide | `EyeOff` |
| Share | `Share2` |
| More | `MoreVertical` |
| Back | `ArrowLeft` |
| Delivery tab | `Bike` |
| Dining tab | `UtensilsCrossed` |
| Live / events | `Ticket` / `Radio` |
| Profile | `UserRound` |
| Cart | `ShoppingBag` |
| Close | `X` |
| Plus/Minus | `Plus`, `Minus` |
| Bill | `ReceiptText` |
| Coupon | `TicketPercent` |
| Success | `CheckCircle2` |

Veg/Non-veg indicator: **custom SVG** in `VegIcon.tsx` (square border + inner circle for veg; triangle for non-veg) — Lucide has no exact match. Default icon `strokeWidth={2}`; tune to match screenshot weight (often 1.75–2.25). Sizes 16/18/20/24.

---

## 9. State management

### Cart (`CartContext`)
- `useReducer<CartState, CartAction>`; derived selectors: `itemCount`, `subtotal`, `getQty(dishId)`.
- Single-restaurant rule → conflict sheet (7.4 #10).
- Persist in `sessionStorage` (wrapped in try/catch; fall back to memory).

### Filters (`FilterContext`)
- `activeFilters: Set<FilterId>`, `sort: SortOption`, `category: string | null`, `vegMode: boolean`.
- Pure function `applyFilters(restaurants, state): Restaurant[]` in `src/data/selectors.ts` — unit-testable.

### Location (`LocationContext`)
- Mock saved addresses; location header opens a bottom sheet to switch (Home / Work / Other).

---

## 10. Interactions & animation

| Interaction | Implementation |
|---|---|
| Screen transitions | `framer-motion` `AnimatePresence` keyed by `location.pathname`; push = slide-in from right (x: 100% → 0, 250ms, ease `[0.32,0.72,0,1]`), back = reverse. Tabs = fade only. |
| Bottom sheets | Backdrop fade + sheet slide up, drag-to-dismiss (`drag="y"`), rounded top 24px, grab handle. Lock body scroll while open. |
| ADD → stepper | `layout` animation + scale tap feedback (`whileTap={{ scale: 0.95 }}`). |
| View cart bar | Slide up spring when count goes 0 → 1. Counter animates on change. |
| Carousels | CSS `scroll-snap-type: x mandatory`, `snap-start` on items, dots synced via `IntersectionObserver`. |
| Placeholder cycling | Vertical translate animation on search placeholder. |
| Sticky filter bar | `position: sticky; top: <header height>` with shadow appearing once stuck. |
| Loading | 600ms skeleton shimmer on first home render and restaurant page (fake delay) to show Skeleton components. |
| Tap feedback | `active:bg-surface-sunken` on list rows; `active:scale-[0.98]` on cards. |

Respect `prefers-reduced-motion` → disable slides, keep fades.

---

## 11. Build phases (do in order)

| Phase | Deliverable | Done when |
|---|---|---|
| **1. Foundation** | Vite setup, Tailwind tokens (colors sampled from screenshots), fonts, `MobileFrame`, router, empty screens, `BottomNav` | Frame looks like a phone on desktop; nav switches tabs with correct active state |
| **2. Types & data** | `types/index.ts`, all mock data, selectors, `formatINR` | `tsc --noEmit` passes; no `any` |
| **3. UI primitives** | RatingBadge, VegIcon, Chip, AddButton, BottomSheet, SearchBar, Divider, OfferTag, Skeleton | A temporary `/kitchen-sink` route shows all primitives; each matches screenshot details |
| **4. Home** | Full home screen with categories, filters, sort sheet, restaurant cards | Side-by-side visual diff with reference ≤ ~2px drift on key edges; filters/sort/category actually filter the list |
| **5. Restaurant detail** | Header, offers, menu filters, sections, dish cards, menu FAB, view-cart bar | Add/remove works; conflict sheet works; FAB scrolls to section |
| **6. Cart & checkout** | Cart, coupons sheet, bill summary, place order, success screen | Totals correct incl. discount; cart clears after order |
| **7. Search** | Search screen with recent/trending/results | Debounced results, highlighting, recent searches persist in session |
| **8. Dining & Profile** | Remaining screens per references | Match references |
| **9. Motion & polish** | Transitions, sticky/hide headers, skeletons, tap states, reduced motion | Feels native on a phone (test on real device via `vite --host`) |
| **10. QA** | Checklist in §13 | All items ticked |

After each phase, **commit** with a clear message and update `NOTES.md` (assumptions, deviations).

---

## 12. Code standards

- Function components + named exports; one component per file.
- Props interfaces named `<Component>Props`; use `React.ComponentPropsWithoutRef<'button'>` when extending native elements.
- Use discriminated unions for variants (e.g. `variant: 'toggle' | 'dropdown'`) instead of boolean soup.
- `clsx` for conditional classes; no inline `style` except for dynamic values (e.g. transforms).
- No magic numbers scattered: repeated sizes go into tokens.
- Accessibility: buttons are `<button>`, icons-only buttons have `aria-label`, images have `alt`, sheets trap focus and close on `Esc`, touch targets ≥ 44px.
- Images: `object-cover`, explicit aspect ratio boxes to prevent CLS.
- Keep screens thin — screens compose components; logic lives in hooks/selectors.

---

## 13. QA / pixel-fidelity checklist

**Visual**
- [ ] Brand red, text grays, borders, rating greens sampled from screenshots (not guessed)
- [ ] Font sizes/weights match per element (check name, meta, section dividers, prices)
- [ ] Card radius, image radius, chip radius, button radius match
- [ ] Shadows subtle and match (no heavy material shadows)
- [ ] Horizontal padding consistent (16px) and section gaps match
- [ ] Icon sizes & stroke weights match
- [ ] Bottom nav: icons, labels, active indicator, height exactly as reference
- [ ] Screens compared side-by-side at 390px and 430px width

**Behavior**
- [ ] Category tap filters list; filter chips toggle; sort sheet works; count divider updates
- [ ] Search debounces, highlights, saves recents, handles empty state
- [ ] ADD → stepper → remove back to ADD; quantities sync between menu and cart
- [ ] Cart conflict sheet when switching restaurants
- [ ] Coupon applies/removes; bill math correct
- [ ] Place order → success → cart cleared
- [ ] Transitions push/pop correctly with browser back button
- [ ] Bottom nav hidden on detail/cart/search, visible on tab screens

**Technical**
- [ ] `tsc --noEmit` clean, ESLint clean, zero `any`
- [ ] No console errors/warnings
- [ ] Lighthouse mobile: Accessibility ≥ 90
- [ ] Works on desktop Chrome (framed) and real phone (full width)

---

## 14. Deliverables

1. Source repo with the structure above
2. `README.md` — setup, scripts, screen list, architecture overview
3. `NOTES.md` — assumptions, deviations from reference, token values sampled
4. `/docs/compare/` — side-by-side screenshots (reference vs build) for each screen
