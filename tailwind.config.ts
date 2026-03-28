/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-ivory': '#F9F8F3', // The base canvas
        'brand-sand': '#D2B48C',  // Accents and borders
        'brand-emerald': '#043927', // The primary "Couture" signature
        'brand-onyx': '#0F0F0F',    // Deep text for authority
      },
      fontFamily: {
        // We will link these to Google Fonts or local files next
        serif: ['var(--font-playfair)', 'serif'], 
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-ivory': '#F9F8F3', // The base canvas
        'brand-sand': '#D2B48C',  // Accents and borders
        'brand-emerald': '#043927', // The primary "Couture" signature
        'brand-onyx': '#0F0F0F',    // Deep text for authority
      },
      fontFamily: {
        // We will link these to Google Fonts or local files next
        serif: ['var(--font-playfair)', 'serif'], 
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}