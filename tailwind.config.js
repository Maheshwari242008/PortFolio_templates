export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    colors: { navy: { 950: '#070a1c', 900: '#0b1030' } },
    keyframes: { float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      rise: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'none' } } },
    animation: { float: 'float 6s ease-in-out infinite', rise: 'rise .6s ease both' } } },
  plugins: [],
}
