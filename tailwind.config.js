/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6C5CE7",
        secondary: "#A29BFE",
        dark: "#17171F",
        muted: "#8E8E9A",
        background: "#F8F8FC",
      },
    },
  },
  plugins: [],
};