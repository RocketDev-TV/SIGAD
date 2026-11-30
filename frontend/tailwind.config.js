/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sigad: {
          navy: '#0F2537',
          blue: '#1B365D',
          teal: '#0D9488',
          light: '#F4F7FA',
        },
      },
    },
  },
  plugins: [],
};
