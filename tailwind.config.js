/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        purple: {
          DEFAULT: '#a29bfe',
          dark: '#7c6af7',
        },
        surface: {
          light: '#ffffff',
          dark: '#1e1e2e',
        },
      },
      keyframes: {
        taskIn: {
          '0%':   { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        taskOut: {
          '0%':   { opacity: '1', transform: 'translateX(0)',    maxHeight: '80px' },
          '60%':  { opacity: '0', transform: 'translateX(40px)', maxHeight: '80px' },
          '100%': { opacity: '0', transform: 'translateX(40px)', maxHeight: '0',   marginBottom: '0', paddingTop: '0', paddingBottom: '0' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
      },
      animation: {
        'task-in':  'taskIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both',
        'task-out': 'taskOut 0.35s ease forwards',
        'fade-in':  'fadeIn 0.25s ease both',
        shake:      'shake 0.4s ease',
      },
    },
  },
  plugins: [],
}
