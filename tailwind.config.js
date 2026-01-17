/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      rotate: {
        'x-70': '70deg',
        'x-75': '75deg',
      }
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.perspective-1500': {
          perspective: '1500px',
        },
        '.translate-z-0': {
          transform: 'translateZ(0px)',
        },
        '.translate-z-300': {
          transform: 'translateZ(-300px)',
        },
        '.rotate-x-75': {
          transform: 'rotateX(75deg)',
        },
      })
    }
  ],
}