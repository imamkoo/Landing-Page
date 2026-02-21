import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        pitch: '#0A0A0A',
        charcoal: '#111111',
        lime: '#BFFF00'
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)'],
        body: ['var(--font-inter)']
      }
    }
  },
  plugins: [],
};

export default config;
