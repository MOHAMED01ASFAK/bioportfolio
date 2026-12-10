/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#06090F',
        surface: '#0D131F',
        card: '#111927',
        borderSubtle: '#1E293B',
        emeraldAccent: '#10B981',
        cyanAccent: '#06B6D4',
      },
    },
  },
  plugins: [],
};
