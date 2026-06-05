/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171412",
        clay: "#b46f3d",
        walnut: "#7a4f2a",
        burgundy: "#7f173f",
        sage: "#6e7f69",
        stone: "#f4efe7",
        linen: "#f6f0e8",
        smoke: "#d8d1c7",
      },
      boxShadow: {
        soft: "0 24px 70px rgba(23, 20, 18, 0.12)",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "serif"],
        sans: ["Inter", "Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};
