/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro', 'sans-serif'],
      },
      colors: {
        'vta-black': '#1D1D1F',
        'vta-white': '#FFFFFF',
        'status-correct': '#34D399',
        'status-wrong': '#F87171',
      },
      letterSpacing: {
        tightest: '-.05em',
      }
    },
  },
  plugins: [],
}
