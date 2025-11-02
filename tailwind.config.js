/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#E95F31',
        background: '#161819',
        card: '#2B2C2E',
        text: '#F5F5F5',
        success: '#3CE37C',
      },
    },
  },
  plugins: [],
}