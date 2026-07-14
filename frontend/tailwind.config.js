/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blood-red': '#DC2626',
        'midnight': '#050505',
        'obsidian': '#0A0A0A',
      },
      fontFamily: {
        'heading': ['Oswald', 'Anton', 'sans-serif'],
        'accent': ['Playfair Display', 'serif'],
        'body': ['Manrope', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-20px) scale(1.05)' },
        },
      },
      animation: {
        drift: 'drift 10s ease-in-out infinite',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}