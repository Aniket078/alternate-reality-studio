/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#090B10',
          sidebar: '#10141C',
          card: '#171D27',
          'card-hover': '#1C2431',
          accent: '#A78BFA',
          'accent-strong': '#8B5CF6',
          secondary: '#38BDF8',
          text: '#F5F5F7',
          muted: '#9299A8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'accent-glow': '0 0 28px -6px rgba(167, 139, 250, 0.45)',
        'accent-glow-lg': '0 8px 36px -6px rgba(167, 139, 250, 0.5)',
        'secondary-glow': '0 0 24px -6px rgba(56, 189, 248, 0.35)',
        'card-subtle': '0 12px 32px -18px rgba(0, 0, 0, 0.85)',
      },
      backgroundImage: {
        'studio-radial':
          'radial-gradient(60% 55% at 85% 12%, rgba(167, 139, 250, 0.14) 0%, rgba(167, 139, 250, 0) 70%), radial-gradient(50% 50% at 15% 88%, rgba(56, 189, 248, 0.08) 0%, rgba(56, 189, 248, 0) 70%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};
