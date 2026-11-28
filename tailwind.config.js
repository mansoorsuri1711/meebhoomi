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
        primary: '#FFFFFF',
        secondary: '#F0F7FF',
        ink: '#061428',
        muted: '#4A5B73',
        accent: '#0088E8',
        sky: '#00C8E0',
      },
      fontFamily: {
        sans: [
          'var(--font-noto-deva)',
          'var(--font-outfit)',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        display: [
          'var(--font-syne)',
          'var(--font-noto-deva)',
          'var(--font-outfit)',
          'system-ui',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
