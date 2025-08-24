/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        accent: '#8b5cf6',
        red: '#ef4444',
        redDark: '#991b1b',
        redLight: '#fca5a5',
        black: '#18181b',
        glass: 'rgba(255,255,255,0.7)',
        darkglass: 'rgba(30,41,59,0.7)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
