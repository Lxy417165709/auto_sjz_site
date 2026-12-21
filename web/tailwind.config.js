/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050b16',
          900: '#0b1a33',
          800: '#122647',
          700: '#1b3259',
          600: '#26436f',
        },
        brand: {
          50: '#eff5ff',
          100: '#dbe8ff',
          200: '#b3d8ff',
          300: '#79bbff',
          400: '#53a8ff',
          500: '#409eff',
          600: '#2f6bff',
          700: '#1d5fd8',
          800: '#184bb3',
          900: '#173f93',
        },
        accent: {
          300: '#7be3d1',
          400: '#38c9ac',
          500: '#1aa88a',
          600: '#12866f',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.03), 0 8px 24px -18px rgba(30, 64, 175, 0.18)',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
