import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        ink2: '#475569',
        line: '#E2E8F0',
        brand: {
          DEFAULT: '#1E3A8A',
          dark: '#172554',
          light: '#EFF6FF',
        },
        trust: '#0F766E',
        surface: '#FFFFFF',
        bg: '#F8FAFC',
      },
      fontFamily: {
        display: ['var(--font-manrope)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -6px rgba(15, 23, 42, 0.06)',
        cardHover: '0 4px 12px rgba(15, 23, 42, 0.05), 0 16px 32px -8px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};

export default config;
