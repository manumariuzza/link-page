import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:         '#0c0c0c',
        surface:    '#151515',
        'surface-hi': '#1e1e1e',
        border:     'rgba(255,255,255,0.07)',
        'border-hi':'rgba(255,255,255,0.15)',
        gold:       '#d4a843',
        celeste:    '#6ab0d4',
        muted:      '#686868',
        'muted-2':  '#3d3d3d',
        wa:         '#22c55e',
        yt:         '#ef4444',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
      borderRadius: {
        'xl2': '18px',
      },
      boxShadow: {
        sm:  '0 2px 8px rgba(0,0,0,0.35)',
        md:  '0 6px 24px rgba(0,0,0,0.5)',
        lg:  '0 12px 40px rgba(0,0,0,0.65)',
      },
      animation: {
        'page-enter': 'pageEnter 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'btn-enter':  'btnEnter 0.25s cubic-bezier(0.22,1,0.36,1) both',
        'pulsate':    'pulsate 2.2s ease-in-out infinite',
        'line-sweep': 'lineSweep linear infinite',
      },
      keyframes: {
        pageEnter: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        btnEnter: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        pulsate: {
          '0%':   { boxShadow: '0 0 0 0 rgba(34,197,94,0.5)' },
          '60%':  { boxShadow: '0 0 0 5px rgba(34,197,94,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
        },
        lineSweep: {
          '0%':   { transform: 'translateX(0)',    opacity: '0' },
          '8%':   { opacity: '1' },
          '92%':  { opacity: '1' },
          '100%': { transform: 'translateX(200%)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
