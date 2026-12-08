import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        minty: {
          bg: '#0D0A1A',
          surface: '#120E24',
          card: '#17122B',
          elevated: '#241B40',
          border: '#2B2542',
          amber: '#FBBF24',
          amberDeep: '#F59E0B',
          coral: '#FB7185',
          coralDeep: '#F43F5E',
          text: '#F8F7FC',
          muted: '#A7A2BE',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 22px rgba(251, 191, 36, 0.22)' },
          '50%': { boxShadow: '0 0 40px rgba(244, 63, 94, 0.35)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
