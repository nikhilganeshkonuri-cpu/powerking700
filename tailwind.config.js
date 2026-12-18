/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          950: '#022C22',
        },
        emeraldBrand: {
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
        },
        solar: {
          50: '#FEFCE8',
          100: '#FEF9C3',
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 10px 30px -10px rgba(6, 78, 59, 0.12)',
        glow: '0 0 24px rgba(16, 185, 129, 0.28)',
        solar: '0 0 24px rgba(250, 204, 21, 0.35)',
      },
    },
  },
  plugins: [],
}
