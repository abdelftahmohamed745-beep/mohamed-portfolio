import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
        english: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      colors: {
        neutral: {
          50: '#f9f9f9',
          100: '#f3f3f3',
          200: '#e8e8e8',
          300: '#d9d9d9',
          400: '#a1a1a1',
          500: '#808080',
          600: '#373737',
          700: '#2d2d2d',
          800: '#1a1a1a',
          900: '#0a0a0a',
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
};

export default config;