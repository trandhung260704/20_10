/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: "#f8c7d8",
        softCream: "#fff6ee",
        rose: "#e85d75",
        gold: "#d4af37",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Quicksand", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,0.08)",
      },
      keyframes: {
        petalFall: {
          '0%': { transform: 'translateY(-20%) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(120vh) rotate(360deg)', opacity: '0.9' },
        },
      },
      animation: {
        petalFall: 'petalFall var(--petal-duration, 12s) linear infinite',
      },
    },
  },
  plugins: [],
};


