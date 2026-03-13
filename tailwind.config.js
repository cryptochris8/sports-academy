/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Main menu gradient colors
        periwinkle: '#667eea',
        grape: '#764ba2',
        bubblegum: '#f093fb',
        coral: '#f5576c',
        // Text gradient colors
        gold: '#FFD700',
        'coral-light': '#FF6B6B',
        tangerine: '#FF8E53',
        teal: '#4ECDC4',
        lavender: '#A18CD1',
        // UI accents
        orange: '#FF6B35',
        emerald: '#2ECC71',
        electric: '#3B82F6',
        crimson: '#E74C3C',
        purple: '#9C27B0',
      },
      fontFamily: {
        heading: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out 1s infinite',
        'float-slow': 'float 4s ease-in-out 0.5s infinite',
        'float-slower': 'float 6s ease-in-out 2s infinite',
        'bubble-rise': 'bubbleRise 8s ease-in infinite',
        'bubble-rise-slow': 'bubbleRise 12s ease-in 2s infinite',
        'bubble-rise-fast': 'bubbleRise 6s ease-in 1s infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'pop': 'pop 0.4s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-up-delayed': 'fadeInUp 0.6s ease-out 0.2s forwards',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        bubbleRise: {
          '0%': { transform: 'translateY(100vh) scale(0.5)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-20vh) scale(1.2)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(240, 147, 251, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(240, 147, 251, 0.6)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '80%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
