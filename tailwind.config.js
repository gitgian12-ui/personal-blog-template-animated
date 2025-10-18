/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // ← INI YANG PENTING!
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#1E293B',
      },
    },
  },
  plugins: [],
}