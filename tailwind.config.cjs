/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#080d1c',
          mid: '#0d1428',
          soft: '#111b35',
        },
        'blue-deep': '#1a2a5e',
        'blue-royal': '#1f3b8a',
        'blue-light': '#2e54c0',
        'blue-glow': '#3d6eff',
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e8c97a',
          pale: '#f5e6b8',
        },
        slate: {
          DEFAULT: '#6b7a99',
          light: '#9aabc7',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'orb-float': 'orbFloat 12s ease-in-out infinite',
        'pulse-slow': 'pulse 2s ease infinite',
        'scroll-drop': 'scrollDrop 2s ease infinite',
        spin: 'spin 1s linear infinite',
      },
      keyframes: {
        fadeUp: {
          to: { opacity: '1', transform: 'translateY(0)' },
          from: { opacity: '0', transform: 'translateY(20px)' },
        },
        fadeIn: {
          to: { opacity: '1' },
        },
        orbFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 20px) scale(0.97)' },
        },
        scrollDrop: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}