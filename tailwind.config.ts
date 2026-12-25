import type { Config } from 'tailwindcss'
// @ts-expect-error daisyui lacks type declarations
import daisyui from 'daisyui'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#060608',
        'surface-elevated': '#0E1015',
        'surface-hover': '#141720',
        'border-hairline': 'rgba(255, 255, 255, 0.08)',
        'border-hover': 'rgba(255, 255, 255, 0.16)',
        'text-primary': '#F5F5F7',
        'text-secondary': '#8A8F98',
        'accent-primary': '#4F7DF3',
        // Legacy aliases preserved for locked sections
        'ather-black': '#060608',
        'ather-dark': '#0E1015',
        'ather-gray': '#141720',
        'ather-cyan': '#00E5FF',
        'ather-purple': '#7C3AED',
        'ather-white': '#F5F5F7',
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(79, 125, 243, 0.25)' },
          '50%': { boxShadow: '0 0 36px rgba(79, 125, 243, 0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        glow: 'glow 3s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [daisyui],
  // @ts-expect-error daisyui theme config option
  daisyui: {
    themes: [
      {
        atherlabs: {
          primary: '#4F7DF3',
          secondary: '#8A8F98',
          neutral: '#060608',
          'base-100': '#060608',
        },
      },
    ],
  },
}

export default config
