
import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      keyframes: {
        fluidWaves: {
          '0%': {
            transform: 'rotate(0deg) scale(1)',
            borderRadius: '77% 60% 80% 70%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.5), rgba(56,189,248,0.5) 50%, rgba(30,58,138,0) 100%)',
            boxShadow: '0 0 20px rgba(14,165,233,0.8), 0 0 40px rgba(56,189,248,0.6)'
          },
          '25%': {
            borderRadius: '77% 65% 63% 72%',
            transform: 'rotate(90deg) scale(1.1)',
            background: 'radial-gradient(circle, rgba(56,189,248,0.5), rgba(14,165,233,0.5) 50%, rgba(30,58,138,0) 100%)',
            boxShadow: '0 0 30px rgba(56,189,248,0.8), 0 0 60px rgba(14,165,233,0.6)'
          },
          '50%': {
            transform: 'rotate(180deg) scale(1.2)',
            borderRadius: '80% 67% 63% 74%',
            background: 'radial-gradient(circle, rgba(30,58,138,0.5), rgba(14,165,233,0.5) 50%, rgba(56,189,248,0) 100%)',
            boxShadow: '0 0 40px rgba(14,165,233,0.8), 0 0 80px rgba(56,189,248,0.6)'
          },
          '75%': {
            transform: 'rotate(270deg) scale(1.1)',
            borderRadius: '90% 65% 74% 80%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.5), rgba(30,58,138,0.5) 50%, rgba(14,165,233,0) 100%)',
            boxShadow: '0 0 50px rgba(56,189,248,0.8), 0 0 100px rgba(30,58,138,0.6)'
          },
          '100%': {
            transform: 'rotate(360deg) scale(1)',
            borderRadius: '67% 60% 80% 70%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.5), rgba(56,189,248,0.5) 50%, rgba(30,58,138,0) 100%)',
            boxShadow: '0 0 20px rgba(14,165,233,0.8), 0 0 40px rgba(56,189,248,0.6)'
          }
        }
      },
      animation: {
        fluidWaves: 'fluidWaves 15s linear infinite'
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#0EA5E9',
          foreground: '#FFFFFF',
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        secondary: {
          DEFAULT: '#F0F9FF',
          foreground: '#0EA5E9',
        },
        accent: {
          DEFAULT: '#38BDF8',
          foreground: '#075985',
        },
        destructive: {
          DEFAULT: '#EF4444',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F3F4F6',
          foreground: '#6B7280',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#1F2937',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1F2937',
        },
      },
      borderRadius: {
        lg: '1rem',
        md: '0.75rem',
        sm: '0.5rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
