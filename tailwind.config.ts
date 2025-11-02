import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#ebefff',
          200: '#d6dbff',
          300: '#aeb8ff',
          400: '#7c8bff',
          500: '#5569ff',
          600: '#3a4df5',
          700: '#2c3bd1',
          800: '#2532a3',
          900: '#222e7f'
        }
      }
    }
  },
  plugins: []
} satisfies Config;
