/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        racing: {
          black: '#0A0A0A',
          darkgrey: '#1A1A1A',
          grey: '#2A2A2A',
          red: '#E63946',
          'red-dark': '#C1121F',
          blue: '#00D9FF',
          'blue-dark': '#00B8D4',
          yellow: '#FFD60A',
          green: '#06FFA5',
          white: '#F8F9FA',
          orange: '#FF6B35',
        },
      },
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        racing: ['Orbitron', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'speed-lines': 'speedLines 0.5s ease-out infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'boost': 'boost 0.5s ease-out',
      },
      keyframes: {
        speedLines: {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(-100%)', opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        boost: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'glow-red': '0 0 20px rgba(230, 57, 70, 0.5)',
        'glow-blue': '0 0 20px rgba(0, 217, 255, 0.5)',
        'glow-green': '0 0 20px rgba(6, 255, 165, 0.5)',
        'racing': '0 10px 40px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
}
