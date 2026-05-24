/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#050d1a',
          800: '#0a1628',
          700: '#0f2040',
          600: '#162d58',
        },
        saffron: {
          500: '#FF9933',
          400: '#FFB347',
          300: '#FFC87A',
        },
        india: {
          green: '#138808',
          white: '#FFFFFF',
          orange: '#FF9933',
          blue: '#000080',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
