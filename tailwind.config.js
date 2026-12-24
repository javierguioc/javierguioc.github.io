/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pine: { DEFAULT: '#0c2a20', light: '#1c4435' },
        leaf: { DEFAULT: '#0b6b45', dark: '#08553a' },
        mint: { DEFAULT: '#86e8bb', pale: '#dcefe4' },
        paper: '#f2f5f2',
        ink: { DEFAULT: '#10211a', soft: '#46574f' },
        line: '#d3ddd6',
        stop: { DEFAULT: '#a3361a', pale: '#fbe9e3' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
}
