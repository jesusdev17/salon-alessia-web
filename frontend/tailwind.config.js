/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5EDE7',
        blush: '#D8B9B0',
        mauve: '#9B716D',
        espresso: '#342724',
        gold: '#C5A46D',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(52, 39, 36, 0.10)',
      },
    },
  },
  plugins: [],
};