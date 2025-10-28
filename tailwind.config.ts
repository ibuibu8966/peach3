import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#FFFDF7',
          100: '#FFF9E6',
          200: '#FFEFC4',
          300: '#FFE29D',
          400: '#FFD166',
          500: '#D4A556',
          600: '#B8860B',
          700: '#8B6F09',
          800: '#6B5506',
          900: '#4A3B04',
        },
        gold: {
          50: '#FFFEF5',
          100: '#FFFCE8',
          200: '#FFF9D0',
          300: '#FFF3A8',
          400: '#FFE66D',
          500: '#DAA520',
          600: '#B8860B',
          700: '#8B6914',
          800: '#6B5410',
          900: '#4A3A0C',
        },
      },
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'system-ui', 'sans-serif'],
        serif: ['Noto Serif JP', 'serif'],
      },
      letterSpacing: {
        'luxury': '0.05em',
      },
    },
  },
  plugins: [],
}
export default config
