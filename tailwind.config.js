/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#05050a',
        secondary: '#0d0d16',
        card: '#11111c',
        accent: '#6366f1',
        accent2: '#a855f7',
        accent3: '#ec4899',
        accent4: '#06b6d4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'spin-reverse': 'spin-reverse 18s linear infinite',
        'blob': 'blob 8s infinite',
        'tilt': 'tilt 10s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(40px,-60px) scale(1.15)' },
          '66%': { transform: 'translate(-30px,30px) scale(0.85)' },
        },
        tilt: {
          '0%, 100%': { transform: 'rotate3d(1,1,0, 0deg)' },
          '50%': { transform: 'rotate3d(1,1,0, 8deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.35)' },
          '50%': { boxShadow: '0 0 45px rgba(168,85,247,0.6)' },
        },
      },
    },
  },
  plugins: [],
};