export const thalaivaaBrand = {
  name: 'Thalaivaa',
  subtitle: 'The South Indian Restaurant',
  tagline: 'Authentic Flavors, Warm Hospitality',
  subTagline: 'Where every guest is family',
  logo: '/brand/logo.png',
  favicon: '/brand/favicon-32.png',
  colors: {
    // Extracted from :root CSS variables on https://www.thalaivaa.in/
    primary: '#325C29',         // --primary: hsl(110, 38%, 26%) (Banana Leaf Green)
    primaryDark: '#26471F',     // darkened ~10% for pressed / high-contrast CTAs
    primaryLight: '#E6EFE4',    // ~10% tint for selected chips & offer highlights
    leafLight: '#D2E4CE',       // --leaf-light: hsl(110, 30%, 85%)
    accent: '#A7532F',          // --accent / --terracotta: hsl(18, 56%, 42%)
    accentLight: '#F6EAE4',     // ~10% terracotta tint
    gold: '#D9A120',            // --gold: hsl(43, 74%, 49%)
    background: '#FAF8F5',      // --background / --cream: hsl(40, 33%, 97%)
    surface: '#FDFCF9',         // --card: hsl(40, 30%, 99%)
    surfaceMuted: '#F2ECE1',    // --secondary: hsl(38, 35%, 92%)
    surfaceSunken: '#ECE7DF',   // --muted: hsl(35, 25%, 90%)
    foreground: '#3B312B',      // --foreground: hsl(25, 15%, 20%)
    ink700: '#544840',          // derived warm espresso
    ink500: '#7E7167',          // --muted-foreground: hsl(25, 10%, 45%)
    ink400: '#A69A90',          // derived tertiary
    border: '#E1DBD1',          // --border: hsl(35, 20%, 85%)
    // Functional & regulatory colors (retained per spec)
    ratingHigh: '#24963F',
    ratingMid: '#5BA829',
    ratingLow: '#E9B500',
    ratingPoor: '#DB7C38',
    veg: '#24963F',
    nonveg: '#A5432F',
  },
  fonts: {
    display: ['"Playfair Display"', 'Georgia', 'serif'],
    sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
  },
} as const;
