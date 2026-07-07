/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0b0a12',
        surface: '#14121d',
        primary: {
          DEFAULT: '#6C4BF4',
          hover: '#5a3de0',
        },
        accent: '#c9b8ff',
      },
      borderRadius: {
        card: '28px',
        pill: '999px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
