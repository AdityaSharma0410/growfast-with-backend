/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      boxShadow: {
        'skeu-1': 'inset 2px 2px 6px rgba(0,0,0,0.15), inset -2px -2px 6px rgba(255,255,255,0.6), 0 10px 20px rgba(0,0,0,0.15)',
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [],
};