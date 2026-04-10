import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        panel: 'rgb(var(--color-panel) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
      },
      boxShadow: {
        glass: '0 12px 40px rgba(44, 138, 255, 0.18), inset 0 1px 0 rgba(255,255,255,0.18)',
        glow: '0 0 40px rgba(61, 178, 255, 0.28)',
      },
      backdropBlur: {
        glass: '20px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.96)', opacity: '0.5' },
          '70%': { transform: 'scale(1.04)', opacity: '0.12' },
          '100%': { transform: 'scale(1.08)', opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        shimmer: {
          '0%,100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pulseRing: 'pulseRing 2.2s ease-out infinite',
        scan: 'scan 2.6s linear infinite',
        shimmer: 'shimmer 2.4s ease-in-out infinite',
        blink: 'blink 1s steps(1, end) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
