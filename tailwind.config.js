/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#EAF4EA",
          100: "#CDE5CE",
          200: "#A8D2AA",
          300: "#81C784",
          400: "#5CA860",
          500: "#2E7D32",
          600: "#276B2A",
          700: "#1F5722",
          800: "#17431A",
          900: "#0F2F12",
          950: "#0A210C",
        },
        sage: {
          DEFAULT: "#81C784",
          light: "#B9E0BB",
        },
        marigold: {
          DEFAULT: "#F9A825",
          deep: "#E17C05",
          light: "#FFD778",
        },
        cream: "#FBF9F2",
        ink: "#182619",
        mute: "#6C7B6D",
      },
      fontFamily: {
        display: ["'Baloo 2'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 14px rgba(23, 67, 26, 0.06)",
        card: "0 8px 30px rgba(15, 47, 18, 0.08)",
        lift: "0 14px 40px rgba(15, 47, 18, 0.14)",
      },
      backgroundImage: {
        "forest-gradient": "linear-gradient(135deg, #1F5722 0%, #2E7D32 55%, #4C9950 100%)",
        "marigold-gradient": "linear-gradient(135deg, #E17C05 0%, #F9A825 100%)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0,0) rotate(0deg)" },
          "50%": { transform: "translate(14px,-18px) rotate(6deg)" },
        },
        "pop-in": {
          "0%": { opacity: 0, transform: "scale(0.94) translateY(6px)" },
          "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        drift: "drift 7s ease-in-out infinite",
        "drift-slow": "drift 11s ease-in-out infinite",
        "pop-in": "pop-in 0.35s cubic-bezier(0.16,1,0.3,1)",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
