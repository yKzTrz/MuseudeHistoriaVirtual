/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Cormorant Garamond', 'serif'],
      },
      colors: {
        'marble': '#F5F5F0',
        'gold': '#D4AF37',
        'bronze': '#CD7F32',
        'stone': '#8B8680',
        'goldlight' : '#FFD966', 
        'softgold' : '#FFE599', 
      },
    },
  },
  plugins: [],
}

