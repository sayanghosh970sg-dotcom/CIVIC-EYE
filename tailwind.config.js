/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0F223B',
          900: '#142B4A', // Primary: Deep Navy Blue
          800: '#1C3A62',
          700: '#254A7B',
          600: '#2F5C96',
          500: '#4771A6',
          300: '#9BB2CE',
          200: '#C5D3E4',
          100: '#E5ECF4',
          50: '#F2F5F9',
        },
        brand: {
          700: '#1D4E85',
          600: '#2563A6', // Secondary: Professional Blue
          500: '#3574B8',
          400: '#5A90CB',
          300: '#92B8E0',
          200: '#C6DAF0',
          100: '#E3EEF9',
          50: '#F1F6FC',
        },
        teal: {
          700: '#1B6E68',
          600: '#238B83', // Accent: Muted Teal (positive / success only)
          500: '#2B9D94',
          400: '#4DB5AC',
          200: '#B5DFDC',
          100: '#DDF1EF',
          50: '#EEF8F7',
        },
        surface: {
          DEFAULT: '#F7F9FC', // Background: Soft Off-White
          card: '#FFFFFF',    // Cards: Pure White
          muted: '#F1F5F9',
        },
        ink: {
          DEFAULT: '#263445', // Main Text: Dark Charcoal
          secondary: '#64748B', // Secondary Text: Slate Gray
          muted: '#94A3B8',
        },
        line: {
          DEFAULT: '#E2E8F0', // Borders: Light Gray
          strong: '#CBD5E1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 3px rgba(20, 43, 74, 0.05), 0 1px 2px rgba(20, 43, 74, 0.03)',
        elevated: '0 6px 18px -4px rgba(20, 43, 74, 0.09), 0 2px 6px -2px rgba(20, 43, 74, 0.04)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'fade-up': 'fadeUp 0.28s ease-out forwards',
      },
    },
  },
  plugins: [],
};
