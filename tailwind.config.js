/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#325C29',
          dark: '#26471F',
          hero: '#2A4F22',
          light: '#E6EFE4',
          leaf: '#D2E4CE',
        },
        accent: {
          DEFAULT: '#A7532F',
          light: '#F6EAE4',
        },
        ink: {
          900: '#3B312B',
          700: '#544840',
          500: '#7E7167',
          400: '#A69A90',
        },
        line: '#E1DBD1',
        surface: {
          DEFAULT: '#FDFCF9',
          cream: '#FAF8F5',
          muted: '#F2ECE1',
          sunken: '#ECE7DF',
        },
        rating: {
          high: '#24963F',
          mid: '#5BA829',
          low: '#E9B500',
          poor: '#DB7C38',
        },
        veg: '#24963F',
        nonveg: '#A5432F',
        offer: {
          DEFAULT: '#A7532F',
          light: '#F6EAE4',
        },
        gold: {
          DEFAULT: '#D9A120',
          bright: '#E8BC4A',
        },
      },
      fontSize: {
        display: ['22px', { lineHeight: '28px', fontWeight: '800' }],
        title: ['18px', { lineHeight: '24px', fontWeight: '700' }],
        section: ['12px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.12em' }],
        body: ['14px', { lineHeight: '20px', fontWeight: '400' }],
        meta: ['12px', { lineHeight: '16px', fontWeight: '400' }],
        micro: ['10px', { lineHeight: '12px', fontWeight: '600' }],
      },
      borderRadius: {
        card: '16px',
        chip: '10px',
        btn: '10px',
        sheet: '24px',
        badge: '6px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(59,49,43,0.08)',
        nav: '0 -2px 16px rgba(59,49,43,0.08)',
        float: '0 4px 16px rgba(59,49,43,0.18)',
        frame: '0 0 0 1px #E1DBD1, 0 24px 64px rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
};
