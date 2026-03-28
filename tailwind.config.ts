/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        'luxury-ivory': '#F9F8F3',
        'luxury-sand': '#D2B48C',
        'luxury-emerald': '#043927',
        'luxury-onyx': '#0F0F0F',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'serif'], // For those big bold headings
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};