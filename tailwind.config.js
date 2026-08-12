/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F7F8FB',
          100: '#EEF0F5',
          200: '#E1E4EC',
          300: '#C7CCDA',
          400: '#8B93A7',
          500: '#6B7385',
          600: '#232B3D',
          700: '#1B2334',
          800: '#121826',
          900: '#0B0F19',
          950: '#080B12',
        },
        paper: {
          50: '#F7F8FB',
          100: '#EFF1F7',
          200: '#E4E7EE',
          300: '#C7CCDA',
          400: '#A7AEC0',
          500: '#8B93A7',
        },
        amber: {
          DEFAULT: '#FFB454',
          soft: '#FFD9A0',
          deep: '#B5730A',
        },
        cyan: {
          DEFAULT: '#7DD3FC',
          deep: '#0E7FA6',
        },
        violet: {
          DEFAULT: '#B39DFF',
          deep: '#6C4FCE',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,180,84,0.15), 0 8px 30px -8px rgba(255,180,84,0.25)',
        soft: '0 4px 24px -8px rgba(8,11,18,0.35)',
        'soft-light': '0 4px 24px -8px rgba(16,21,33,0.08)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(rgba(16,21,33,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(16,21,33,0.045) 1px, transparent 1px)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
