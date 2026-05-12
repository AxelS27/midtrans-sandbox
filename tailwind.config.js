export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Nunito Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Lora", "Georgia", "serif"]
      },
      colors: {
        ink: "#22211f",
        muted: "#6f6b64",
        line: "#ebe7df",
        paper: "#fbfaf7",
        accent: "#0f766e",
        "accent-dark": "#0b5e58"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(34, 33, 31, 0.08)"
      }
    }
  },
  plugins: []
};
