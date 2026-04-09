import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8f7f2',
        foreground: '#1f2a1f',
        card: '#fefdf8',
        muted: '#ece8dd',
        accent: '#315f4d',
        tan: '#b79b77'
      }
    }
  },
  plugins: []
};

export default config;
