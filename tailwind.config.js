/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        heading: ["System"],
        body: ["System"],
      },
      colors: {
        primary: {
          DEFAULT: "#639922",
          light: "#7db82f",
          dark: "#4a7319",
          50: "#f4f8ed",
          100: "#e6f0d5",
          200: "#cfe2af",
          300: "#b0cf80",
          400: "#8fba56",
          500: "#639922",
          600: "#527f1c",
          700: "#406318",
          800: "#354f16",
          900: "#2d4316",
        },
        accent: "#8bc34a",
      },
    },
  },
  plugins: [],
};
