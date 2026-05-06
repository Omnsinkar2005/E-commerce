/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        amazon: {
          dark:   '#131921',
          nav:    '#232f3e',
          yellow: '#febd69',
          orange: '#f90',
          light:  '#f3f3f3',
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({ '.scrollbar-hide': { '-ms-overflow-style': 'none', 'scrollbar-width': 'none', '&::-webkit-scrollbar': { display: 'none' } } });
    },
  ],
};
