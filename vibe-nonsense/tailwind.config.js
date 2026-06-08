/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        slime: '#7FFF00',
        pink: '#FF2D78',
        ink: '#1a0a00',
        sticky: '#FFFACD',
      },
      fontFamily: {
        fredoka: ['"Fredoka One"', 'cursive'],
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        slam: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '70%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        bounce_in: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '60%': { transform: 'translateY(-8px)', opacity: '1' },
          '100%': { transform: 'translateY(0)' },
        },
        arrow_bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(12px)' },
        },
        // Rubber stamp: slaps in with a rotation + slight squash
        stamp: {
          '0%': { transform: 'rotate(-4deg) scale(1.3)', opacity: '0' },
          '60%': { transform: 'rotate(-4deg) scale(0.95)', opacity: '1' },
          '100%': { transform: 'rotate(-4deg) scale(1)', opacity: '1' },
        },
        // Panel slides up from below when a game opens
        panel_entry: {
          '0%': { transform: 'translateY(32px) scale(0.98)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
      },
      animation: {
        wiggle: 'wiggle 0.4s ease-in-out infinite',
        wiggle_once: 'wiggle 0.4s ease-in-out',
        slam: 'slam 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        shake: 'shake 0.4s ease-in-out',
        bounce_in: 'bounce_in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        arrow_bob: 'arrow_bob 0.9s ease-in-out infinite',
        stamp: 'stamp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        panel_entry: 'panel_entry 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
    },
  },
  plugins: [],
}
