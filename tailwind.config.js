/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          '"Helvetica Neue"',
          '"Segoe UI"',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          'sans-serif',
        ],
      },
      colors: {
        ink: {
          950: '#070b18',
          900: '#0a1024',
          800: '#0e1530',
          700: '#141c3d',
          600: '#1b234c',
          500: '#2a3568',
        },
        moon: {
          50: '#eaf3ff',
          100: '#cfe3ff',
          200: '#9cc3ff',
          300: '#6aa1ff',
          400: '#4f87ee',
          500: '#3a6dd6',
          600: '#2952b4',
        },
        cyanish: {
          200: '#a8eaff',
          300: '#7adcff',
          400: '#43c8ff',
          500: '#1fb4f5',
        },
        silver: {
          100: '#e9eef7',
          200: '#c8d1e2',
          300: '#9aa6c1',
          400: '#6b7799',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(122, 220, 255, 0.18), 0 18px 60px -20px rgba(58, 109, 214, 0.45)',
        soft: '0 10px 40px -16px rgba(8, 12, 30, 0.7)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(122,220,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(122,220,255,0.06) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(800px 400px at 20% 0%, rgba(74,135,238,0.25), transparent 60%), radial-gradient(700px 300px at 90% 10%, rgba(122,220,255,0.18), transparent 60%)',
      },
      borderRadius: {
        '2xl': '1.1rem',
        '3xl': '1.6rem',
      },
    },
  },
  plugins: [],
};
