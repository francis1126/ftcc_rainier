/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ftcc-blue': '#155e9e',
        'ftcc-cyan': '#0ca0d7',
        'ftcc-sky': '#73a0c1',
        'ftcc-gray': '#d7d8d9',
        'ftcc-white': '#fcfcfc',
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          lg: '1024px',
          xl: '1200px',
          '2xl': '1920px',
        },
      },
    },
  },
  plugins: [],
};


