/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F2',
          100: '#F5F1E8',
          200: '#EDE6D6',
          300: '#E0D6BF',
          400: '#C9BC9E',
        },
        ink: {
          900: '#0E0E0E',
          800: '#161616',
          700: '#242424',
          600: '#3A3A3A',
          500: '#525252',
          400: '#5F5F5F',
          300: '#A3A3A3',
        },
        electric: {
          50: '#E6EFFF',
          100: '#CCE0FF',
          200: '#99C2FF',
          300: '#66A3FF',
          400: '#3385FF',
          500: '#0052FF',
          600: '#0042CC',
          700: '#003299',
        },
        mint: {
          100: '#E0F5E8',
          200: '#B8E6C9',
          300: '#8FD4A8',
          400: '#5DBF84',
          500: '#1F7A45',
          700: '#14532D',
        },
        coral: {
          100: '#FFE8E5',
          200: '#FFC9C2',
          300: '#FFA89E',
          400: '#FF8B7A',
          500: '#C93A2A',
          600: '#E54E3F',
        },
      },
      fontFamily: {
        display: ['"system-ui"', 'system-ui', 'sans-serif'],
        sans: ['system-ui', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '8xl': ['6.5rem', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        '9xl': ['8.5rem', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
