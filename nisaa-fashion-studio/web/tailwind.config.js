/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nisaa: {
          gold: "#C9A227",
          deep: "#8B1E3F",
          emerald: "#106B4F",
          dusk: "#1F1B2D",
          blush: "#F5E6EA",
        }
      }
    },
  },
  plugins: [],
};
