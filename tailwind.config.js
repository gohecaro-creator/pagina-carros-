/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#1a1a2e',
          mid: '#16213e',
          light: '#0f3460',
        },
        accent: '#e94560',
        'accent-hover': '#ff6b81',
      }
    },
  },
  plugins: [],
}