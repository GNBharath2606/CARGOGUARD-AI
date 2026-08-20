/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060913',
          900: '#0b1021',
          850: '#11172e',
          800: '#18203d',
          700: '#232e54',
        },
        cyber: {
          blue: '#00f2fe',
          cyan: '#4facfe',
          danger: '#ff0844',
          warning: '#ffb199',
          success: '#00e676',
          purple: '#7f00ff',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-spin': 'spin 4s linear infinite',
        'glow-pulse': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 242, 254, 0.4)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 242, 254, 0.9)' },
        }
      }
    },
  },
  plugins: [],
}
