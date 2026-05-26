/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0f0f0f',
        'darker': '#050505',
        'surface': '#1a1a1a',
      },
      backgroundColor: {
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      backdropBlur: {
        glass: '10px',
      },
    },
  },
  plugins: [],
}
