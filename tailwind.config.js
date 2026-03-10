/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        barber: {
          dark: '#111111',
          light: '#222222',
          gold: '#C5A880',
          goldHover: '#B09570'
        }
      }
    },
  },
  plugins: [],
}
