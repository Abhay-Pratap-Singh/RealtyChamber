/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brandRed: "#A04141",
        brandWhite: "#FFFFFF",
        brandBlack: "#000000"
      },
    },
  },
  plugins: [],
}