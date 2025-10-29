/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        node: {
          object: '#4ade80',  // Green for objects
          array: '#60a5fa',   // Blue for arrays
          primitive: '#f87171', // Red for primitives
          matched: '#fbbf24',  // Yellow for search matches
        }
      }
    },
  },
  plugins: [],
}