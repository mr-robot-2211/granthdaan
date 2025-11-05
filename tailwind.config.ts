import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        royal: ['var(--font-playfair)', 'serif'],
      },
      colors: {
        royal: {
          blue: {
            50: '#e6f0ff',
            100: '#b3d9ff',
            200: '#80c2ff',
            300: '#4dabff',
            400: '#1a94ff',
            500: '#0077e6',
            600: '#005fb3',
            700: '#004780',
            800: '#002f4d',
            900: '#00171a',
          },
          gold: {
            50: '#fffef5',
            100: '#fffce6',
            200: '#fff9cc',
            300: '#fff6b3',
            400: '#fff399',
            500: '#ffd700',
            600: '#e6c200',
            700: '#ccad00',
            800: '#b39900',
            900: '#998500',
          },
        },
      },
    },
  },
  plugins: [],
}
export default config

