# Thalaivaa Brand Extraction Notes

Source: `https://www.thalaivaa.in/` (rendered CSS `/assets/index-BOPHRuWF.css` & JS bundle `/assets/index-COB1Uahj.js`).

## 1. Extracted Colors (`:root` HSL → Hex)

| CSS Variable | HSL Value | Hex | Mapped Tailwind Token |
|---|---|---|---|
| `--primary` / `--leaf-green` | `110 38% 26%` | `#325C29` | `brand.DEFAULT` |
| Derived pressed primary | — | `#26471F` | `brand.dark` |
| Primary 10% tint | — | `#E6EFE4` | `brand.light` |
| `--leaf-light` | `110 30% 85%` | `#D2E4CE` | `brand.leaf` |
| `--accent` / `--terracotta` | `18 56% 42%` | `#A7532F` | `accent.DEFAULT` / `offer.DEFAULT` |
| `--gold` | `43 74% 49%` | `#D9A120` | `gold.DEFAULT` |
| `--background` / `--cream` | `40 33% 97%` | `#FAF8F5` | `surface.cream` |
| `--card` | `40 30% 99%` | `#FDFCF9` | `surface.DEFAULT` |
| `--secondary` | `38 35% 92%` | `#F2ECE1` | `surface.muted` |
| `--muted` | `35 25% 90%` | `#ECE7DF` | `surface.sunken` |
| `--foreground` | `25 15% 20%` | `#3B312B` | `ink.900` |
| `--muted-foreground` | `25 10% 45%` | `#7E7167` | `ink.500` |
| `--border` | `35 20% 85%` | `#E1DBD1` | `line` |

- **WCAG AA Contrast Check**: White (`#FFFFFF`) on `#325C29` gives **7.97:1** contrast (passes AA & AAA). White on `#26471F` gives **10.6:1**.
- **Functional colors kept**: Rating badges (`#24963F`, `#5BA829`, `#E9B500`, `#DB7C38`) and Veg/Non-veg regulatory icons (`#24963F`, `#A5432F`).

## 2. Extracted Fonts

- **Body (`font-sans`)**: `Inter` (`400`, `500`, `600`, `700`)
- **Display / Headings (`font-display`)**: `Playfair Display` (`400`, `500`, `600`, `700`)
- **Google Fonts URL**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap`

## 3. Downloaded Brand Assets (`public/brand/`)

- `public/brand/logo.png` ← `https://www.thalaivaa.in/logo.png`
- `public/brand/favicon-32.png` ← `https://www.thalaivaa.in/favicon-32.png`
- `public/brand/images/dosa-spread.jpg` ← `https://www.thalaivaa.in/images/menu/dosa-spread.jpg`
- `public/brand/images/rice-curry.jpg` ← `https://www.thalaivaa.in/images/menu/rice-curry.jpg`
- `public/brand/images/chutneys.jpg` ← `https://www.thalaivaa.in/images/menu/chutneys.jpg`
- `public/brand/images/poriyal.jpg` ← `https://www.thalaivaa.in/images/menu/poriyal.jpg`
- `public/brand/images/lemon-rice.jpg` ← `https://www.thalaivaa.in/images/menu/lemon-rice.jpg`
- `public/brand/images/payasam.jpg` ← `https://www.thalaivaa.in/images/menu/payasam.jpg`
- `public/brand/images/about-founders.jpg` ← `https://www.thalaivaa.in/images/about-founders.jpg`
- `public/brand/images/about-team.jpg` ← `https://www.thalaivaa.in/images/about-team.jpg`
- `public/brand/images/about-kathakali.jpg` ← `https://www.thalaivaa.in/images/about-kathakali.jpg`
- `public/brand/images/gallery-037.jpg`, `071`, `074`, `076`, `077`, `082`, `084`, `088`, `148`, `153`, `155`, `159` ← `https://www.thalaivaa.in/images/gallery/thalaivaa-*.jpg`

## 4. Real Outlets & Mock Additions

- **3 Real Surat Outlets** from `thalaivaa.in`:
  1. **Thalaivaa — Parle Point**: LG/7-8-21, Shaheed Veer Bhagat Singh Flyover Brg, opposite Jani Farsan, Surat (`+91 98243 69222`, `8:00 AM - 9:45 PM`)
  2. **Thalaivaa — Ring Road**: G1 Mulchand, Ring Rd, opp. Surat Textile Market, Surat (`8:00 AM - 11:00 PM`)
  3. **Thalaivaa — Vesu**: Shop no 10/11, Stalwart Insignia, near SD Jain School, beside Shantiniketan, Vesu, Surat (`+91 92747 03122`, `8:00 AM - 10:00 PM`)
- **Mock Formats** (clearly labeled in `src/data/restaurants.ts`): `Thalaivaa Express — Piplod`, `Thalaivaa Tiffin Center — Adajan`, and `Thalaivaa Filter Coffee Bar — City Light` added to populate the delivery feed cleanly.
- **Pricing & Offers**: `thalaivaa.in` does not list prices online; realistic Surat South Indian pricing (`₹80–₹350`) and offers (`Free Filter Coffee above ₹399`, `20% OFF on first order`) are marked as mock in `src/data/restaurants.ts`.
