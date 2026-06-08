
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C5C', // Teal
          50: '#f0f7f9',
          100: '#d9ebf0',
          200: '#b6d7e2',
          300: '#85bbcd',
          400: '#4e98b1',
          500: '#327d97',
          600: '#2a657c',
          700: '#255367',
          800: '#234656',
          900: '#0F4C5C',
          950: '#11313e',
        },
        secondary: {
          DEFAULT: '#1B7F5A', // Forest Green
          50: '#f0fdf6',
          100: '#dcfce9',
          200: '#bbf7d5',
          300: '#86efb9',
          400: '#4ade90',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#1B7F5A',
          900: '#14532d',
          950: '#052e16',
        },
        accent: {
          DEFAULT: '#D4A017', // Gold
          50: '#fdfaef',
          100: '#fbf3d6',
          200: '#f6e4aa',
          300: '#f0d075',
          400: '#eab842',
          500: '#e29e1c',
          600: '#D4A017',
          700: '#a36c14',
          800: '#855518',
          900: '#714719',
          950: '#412509',
        },
        background: '#F8FAFC',
        ink: '#0F172A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
