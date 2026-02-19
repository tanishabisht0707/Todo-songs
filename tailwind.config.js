/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
   extend: {
  colors: {
    primaryBlue: "#2F80ED",
    softBlue: "#EAF4FF",
    lightCyan: "#CFEFF7",
    lavender: "#E8DFFF",
    textDark: "#1F2937",
    textMuted: "#6B7280",
    bgApp: "#CFEFF7",
  },
  borderRadius: {
    xl2: "1.25rem",
    xl3: "1.75rem",
  },
},

  },
  plugins: [],
  animation: {
  slideUp: "slideUp 0.3s ease-out",
},
keyframes: {
  slideUp: {
    "0%": { transform: "translateY(100%)" },
    "100%": { transform: "translateY(0)" },
  },
},

};
