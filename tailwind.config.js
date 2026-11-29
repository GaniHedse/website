/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: "#FFF8EE",
          100: "#FFEFDA",
          200: "#F8DCB0",
          400: "#F0B429",
          500: "#E39B12",
        },
        ember: {
          500: "#E25B1A",
          600: "#C2410C",
          700: "#9A3412",
        },
        leaf: {
          500: "#3F7D4E",
          700: "#1F5C38",
          900: "#143526",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 40px -24px rgba(154, 52, 18, 0.45)",
      },
    },
  },
  plugins: [],
};
