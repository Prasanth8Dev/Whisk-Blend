/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        chocolate: {
          50:  '#fdf5ee',
          100: '#fae4ce',
          200: '#f5c89a',
          300: '#eda663',
          400: '#e5883a',
          500: '#c4682a',
          600: '#a0501f',
          700: '#7a3c19',
          800: '#5c2e14',
          900: '#3D1C00',
          950: '#240f00',
        },
        cream:  '#FFF8EF',
        beige:  '#F2E4CF',
        caramel:'#C4782A',
        mocha:  '#6B3A1F',
        blush:  '#E8B4A0',
        wheat:  '#F5DEB3',
      },
      fontFamily: {
        sans:  ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee':    'marquee 25s linear infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 5px #C4782A44, 0 0 10px #C4782A22' },
          '100%': { boxShadow: '0 0 20px #C4782A88, 0 0 40px #C4782A44' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'warm':    '0 4px 24px rgba(61,28,0,0.15)',
        'warm-lg': '0 8px 48px rgba(61,28,0,0.25)',
      },
    },
  },
  plugins: [],
};
