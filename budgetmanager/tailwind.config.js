/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  theme: { extend: {} },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        default: {
          primary: "#80ed99",
          secondary: "#c7f9cc",
          accent: "#4ecdc4",
          neutral: "#f7fff7",
          "base-100": "#ffffff",
          info: "#3abff8",
          success: "#57cc99",
          warning: "#ffe66d",
          error: "#ff6b6b",
        },
      },
      "dark",
    ],
  },
};
