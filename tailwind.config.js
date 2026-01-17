/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'media', 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This replaces the default sans font with Plus Jakarta Sans
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Adding custom letter spacing for that "Google/Premium" look
      letterSpacing: {
        tightest: '-.04em',
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
}