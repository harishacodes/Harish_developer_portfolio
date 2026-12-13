/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: 'var(--bg)',
          surface: 'var(--surface)',
          cyan: 'var(--cyan)',
          pink: 'var(--pink)',
          amber: 'var(--amber)',
          green: 'var(--green)',
          white: 'var(--white)',
          gray: 'var(--gray)',
          border: 'var(--border)',
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', '"Bebas Neue Fallback"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"JetBrains Mono Fallback"', 'monospace'],
        playfair: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
