/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#080808',
          light: '#111111',
          mid: '#1a1a1a',
          soft: '#222222',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#DFC06E',
          pale: '#F0DFA0',
          deep: '#A8832A',
        },
        ivory: {
          DEFAULT: '#F5EFE0',
          soft: '#FAF7F0',
          dim: '#DDD5C0',
        },
        rose: {
          dust: '#C4937A',
          pale: '#E8C4AD',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      fontSize: {
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        '10xl': ['10rem', { lineHeight: '0.9' }],
      },
      letterSpacing: {
        widest2: '0.3em',
        widest3: '0.5em',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #F0DFA0 50%, #A8832A 100%)',
        'dark-gradient': 'linear-gradient(180deg, #080808 0%, #111111 100%)',
      },
    },
  },
  plugins: [],
}
