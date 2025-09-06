/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'logo': ['Fredoka One', 'cursive'],
        'fun': ['Nunito', 'sans-serif'],
      },
      colors: {
        'logo': {
          'primary': '#FF6B6B',
          'secondary': '#4ECDC4', 
          'accent': '#45B7D1',
          'yellow': '#FFA726',
          'purple': '#AB47BC',
          'green': '#66BB6A',
          'orange': '#FF7043',
          'pink': '#EC407A',
        }
      },
      animation: {
        'bounce-fun': 'bounce-fun 2s infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'rainbow': 'rainbow 3s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'shine': 'shine 2s infinite',
      },
      backgroundImage: {
        'gradient-rainbow': 'linear-gradient(135deg, #FF6B6B, #FFA726, #66BB6A, #45B7D1, #AB47BC)',
        'gradient-fun': 'linear-gradient(135deg, #FFA726, #FF7043, #EC407A)',
        'gradient-money': 'linear-gradient(135deg, #66BB6A, #45B7D1)',
      }
    },
  },
  plugins: [],
};