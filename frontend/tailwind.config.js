/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628', 950: '#07101E', 900: '#0A1628', 800: '#142338', 700: '#1E2D42', 600: '#2A3B54'
        },
        gold: {
          DEFAULT: '#C9A961', 300: '#E6C97A', 400: '#D4B776', 500: '#C9A961', 600: '#A88A48', 700: '#8B7038', 800: '#6E572A'
        },
        cream: {
          DEFAULT: '#F5EFE0', 100: '#F5EFE0', 200: '#EAE2CC', 300: '#DDD1B0'
        },
        ivory:  { DEFAULT: '#FBF9F5' },
        muted:  { DEFAULT: '#9AA4B8', 500: '#8892A6', 600: '#5C6B85' },
        ink:    { DEFAULT: '#0A1628' }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans:    ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6.5vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.8vw, 4.5rem)',  { lineHeight: '1.04', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.85rem, 3.6vw, 3.1rem)',  { lineHeight: '1.1',  letterSpacing: '-0.01em' }]
      },
      boxShadow: {
        'gold-glow':   '0 0 40px rgba(201,169,97,0.35)',
        'gold-soft':   '0 12px 32px -8px rgba(201,169,97,0.28)',
        'luxe':        '0 24px 48px -16px rgba(10,22,40,0.45)',
        'luxe-hover':  '0 32px 64px -16px rgba(10,22,40,0.55)',
        'inner-gold':  'inset 0 0 0 1px rgba(201,169,97,0.35)'
      },
      backgroundImage: {
        'gold-gradient':   'linear-gradient(135deg,#E6C97A 0%,#C9A961 50%,#A88A48 100%)',
        'navy-gradient':   'linear-gradient(180deg,#0A1628 0%,#142338 100%)',
        'navy-radial':     'radial-gradient(ellipse at top,#1E2D42 0%,#0A1628 65%)',
        'hero-overlay':    'linear-gradient(180deg, rgba(10,22,40,0.45) 0%, rgba(10,22,40,0.85) 100%)',
        'card-dark':       'linear-gradient(180deg,#142338 0%,#0F1B2E 100%)'
      },
      animation: {
        'marquee':     'marqueeAnim 45s linear infinite',
        'blink':       'blink 1.6s steps(2, end) infinite',
        'pulse-gold':  'pulseGold 3s ease-in-out infinite',
        'shimmer':     'shimmer 3s linear infinite'
      },
      keyframes: {
        marqueeAnim: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        blink: { '0%,50%': { opacity: 1 }, '51%,100%': { opacity: 0 } },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(201,169,97,0.5)' },
          '50%':     { boxShadow: '0 0 0 10px rgba(201,169,97,0)' }
        },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
      }
    }
  },
  plugins: []
}
