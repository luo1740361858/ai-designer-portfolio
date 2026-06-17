/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
        display: [
          "Instrument Sans",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#151515",
        paper: "#f7f2ea",
        shell: "#eee4d5",
        signal: "#e7502f",
        mint: "#8bb7a2",
        cobalt: "#2f5f9f",
        clay: "#b8684f",
      },
      boxShadow: {
        lift: "0 22px 60px rgba(21, 21, 21, 0.14)",
        soft: "0 16px 36px rgba(21, 21, 21, 0.1)",
      },
      animation: {
        "rise-in": "riseIn 760ms cubic-bezier(.2,.8,.2,1) both",
        "fade-in": "fadeIn 640ms ease both",
        drift: "drift 10s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
        pulsebar: "pulsebar 3.2s ease-in-out infinite",
      },
      keyframes: {
        riseIn: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(14px, -12px, 0) rotate(1.5deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulsebar: {
          "0%, 100%": { transform: "scaleX(.42)" },
          "50%": { transform: "scaleX(1)" },
        },
      },
    },
  },
  plugins: [],
};
