/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#ffdd00",
        price: "#f84444",
        tag: "#161300",
        primary: "#161300",
        secondary: "#626260",
        tertiary: "#9b9b9b",
        surface: "#f7f7f7",
        card: "#ffffff",
      },
      borderRadius: {
        tokenSm: "4px",
        tokenMd: "4px",
        tokenLg: "16px",
      },
      spacing: {
        tokenXs: "2px",
        tokenSm: "8px",
      },
      boxShadow: {
        card: "0 10px 24px rgba(22, 19, 0, 0.06)",
      },
    },
  },
  plugins: [],
};
