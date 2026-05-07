/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // FORGE palette: deep matte black + ember accent
        ink: {
          950: '#06080A',
          900: '#0B0E12',
          850: '#10141A',
          800: '#161B22',
          700: '#1F2630',
          600: '#2A323D',
          500: '#3A4452'
        },
        ember: {
          50:  '#FFF5EC',
          100: '#FFE3CB',
          200: '#FFC591',
          300: '#FFA45A',
          400: '#FF7A1A',
          500: '#F25C05',  // primary accent
          600: '#C94704',
          700: '#9C3603',
          800: '#702603'
        },
        moss: {
          400: '#7FE0A1',
          500: '#34D27A'
        },
        bone: {
          50: '#F5F2EC',
          100: '#E7E2D6',
          200: '#C9C2B2',
          300: '#9A9181'
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        'ember-glow': '0 0 0 1px rgba(242,92,5,0.35), 0 8px 30px -8px rgba(242,92,5,0.45)',
        'card': '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 30px -12px rgba(0,0,0,0.6)'
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at 50% 0%, rgba(242,92,5,0.12), transparent 60%)',
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")"
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.6s ease-out both',
        'shine': 'shine 2.4s linear infinite'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        shine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    }
  },
  plugins: []
}
