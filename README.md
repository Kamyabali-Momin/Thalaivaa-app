# Zomato Mobile UI Clone

A high-precision mobile web UI clone built with **React + TypeScript + Tailwind CSS + Framer Motion + Lucide React**, rendered inside a centered mobile frame (`max-w-[430px]`).

## Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Type-check & build production bundle
npm run lint     # Run ESLint
```

## Implemented Screens

- `/` — Home / Delivery (festive red hero, location selector, cycling search, Veg Mode toggle, promo carousel, category strip, sticky filter bar, 3-col recommended grid, full-width restaurant cards, floating pill bottom nav)
- `/search` — Debounced search with recent searches and trending dishes
- `/restaurant/:id` — Restaurant detail, offers sheet, menu filters, collapsible sections, dish customization sheet, pairing upsells, Menu FAB, sticky View Cart bar
- `/cart` — Cart & Checkout (dining voucher offer, item steppers, meal upsells, coupons sheet, expandable bill breakdown, Feeding India donation, sticky Place Order bar)
- `/payment` — Payment methods selector
- `/order-success` — Order confirmation screen
- `/profile` — User profile, Gold card, preferences, Feeding India impact, and settings
- `/dining` — Dining collections and pre-book offers
- `/login` & `/otp` — Login and interactive 6-digit OTP verification
