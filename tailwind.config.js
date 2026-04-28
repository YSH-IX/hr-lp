/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        navy: {
          50:  '#eef2ff',
          100: '#dce8ff',
          200: '#b9d0ff',
          300: '#8ab1f5',
          400: '#5b87e8',
          500: '#3a64d4',
          600: '#1e3a8a',
          700: '#172d6e',
          800: '#0f1f52',
          900: '#09163a',
          950: '#050d22',
        },
        sky: {
          light: '#d9eeff',
          DEFAULT: '#b3d9ff',
        },
        gold: {
          DEFAULT: '#c8963c',
          light: '#f0c97a',
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #050d22 0%, #0f1f52 50%, #172d6e 100%)',
        'gradient-section': 'linear-gradient(180deg, #f0f5ff 0%, #ffffff 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(30,58,138,0.08) 0%, rgba(14,31,82,0.04) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-left': 'slideLeft 0.6s ease forwards',
        'counter': 'counter 2s ease forwards',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
