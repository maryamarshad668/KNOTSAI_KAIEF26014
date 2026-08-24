module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0f",
        panel: "#12121a",
        border: "#22222e",
        accent: "#6d5efc",
        accent2: "#00d4b8"
      },
      fontFamily: { sans: ["Inter", "sans-serif"] }
    }
  },
  plugins: []
};
