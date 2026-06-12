/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        smoke: '#111111',
        bone: '#f4f1ea',
        mist: '#a8aaa5',
        steel: '#6f7772',
        copper: '#2F7BFF',
        moss: '#617266',
        blueAccent: '#2F7BFF'
      },
      boxShadow: {
        premium: '0 32px 100px rgba(0, 0, 0, 0.62)',
        glow: '0 0 48px rgba(196, 147, 98, 0.22)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
