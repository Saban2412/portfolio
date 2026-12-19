module.exports = {
  content: ["./*.html", "./_includes/**/*.njk", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        darkBg: "#060813",
        cardBg: "#0b1120",
        accentPurp: "#6366f1",
        accentBlue: "#2563eb",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
    },
  },
};
