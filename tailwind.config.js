/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#05120d', light: '#0b1f17' },
        mint: '#86e8bb',
        ink: { DEFAULT: '#eef6f1', soft: '#a9bdb3' },
        line: '#22453a',
        stop: { DEFAULT: '#ffab93', dark: '#3a1a12' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
}
