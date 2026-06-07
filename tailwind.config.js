/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          50:  '#f0fafb',
          100: '#d9f2f7',
          200: '#b3e5ef',
          300: '#7dd0e3',
          400: '#3fb4ce',
          500: '#1e96b5',
          600: '#197a96',
          700: '#19637a',
          800: '#1b5165',
          900: '#1a4456',
        },
        crisis: {
          low:      '#22c55e',
          moderate: '#eab308',
          high:     '#f97316',
          critical: '#ef4444',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}