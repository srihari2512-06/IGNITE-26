/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        bg: {
          primary: "#070c14",
          secondary: "#0c1220",
          card: "#0f1828",
          border: "#1a2d45",
        },
        accent: {
          cyan: "#00d4ff",
          green: "#00e5a0",
          yellow: "#f5c842",
          orange: "#ff8c42",
          red: "#ff4d6d",
        },
        text: {
          primary: "#e2eaf6",
          secondary: "#8892a4",
          muted: "#4a5568",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "scan": "scan 2s linear infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(0, 212, 255, 0.1)" },
          "100%": { boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)" },
        },
      },
    },
  },
  plugins: [],
};
