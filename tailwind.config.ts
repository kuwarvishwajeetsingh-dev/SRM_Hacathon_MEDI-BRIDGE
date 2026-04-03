import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#f0fffe',
          100: '#dffffe',
          500: '#5BA3A0',
          600: '#4A9995',
          700: '#3A7A78',
        },
        sky: {
          500: '#7AB5D4',
          600: '#6AA5C4',
        },
        sage: {
          400: '#8FAF8F',
          500: '#5A6B5A',
          600: '#4A6A4A',
        },
      },
      animation: {
        floatSlow: 'floatSlowAnim 9s ease-in-out infinite',
        float: 'floatAnim 5s ease-in-out infinite',
      },
      keyframes: {
        floatSlowAnim: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        floatAnim: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-mesh': 'linear-gradient(135deg, #fafaf8 0%, #f3f4f0 50%, #ecede8 100%)',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
} satisfies Config;
