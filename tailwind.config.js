/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513', // Saddle Brown - earthy, warm
        secondary: '#F5DEB3', // Wheat - soft, creamy
        accent: '#6B8E23', // Olive Drab - fresh, natural green
        dark: '#333333',
        light: '#F8F8F8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // A modern, clean sans-serif font
      },
    },
  },
  plugins: [],
};