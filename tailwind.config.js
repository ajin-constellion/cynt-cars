/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          25: '#EEF0FF',
          50: '#F5F5FF',
          100: '#E4E6FF',
          200: '#C9CCFF',
          300: '#4736FE',
          400: '#3222D9',
          500: '#2417B0',
          600: '#1A1085',
          900: '#0D0A3A',
        },
        lime: {
          DEFAULT: '#9EF01A',
          400: '#B4F545',
          500: '#9EF01A',
          600: '#7FCB0F',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        semi: ['"Barlow Semi Condensed"', '"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(13, 10, 58, 0.18)',
        'card-hover': '0 24px 48px -16px rgba(71, 54, 254, 0.35)',
        pill: '0 8px 24px -6px rgba(71, 54, 254, 0.55)',
        mega: '0 30px 60px -20px rgba(13, 10, 58, 0.28)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'road-dash': {
          to: { strokeDashoffset: '-48' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        'road-dash': 'road-dash 1.6s linear infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
