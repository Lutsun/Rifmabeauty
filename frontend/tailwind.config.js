/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Thème Noël « velours rouge et or » (concept A)
        noel: {
          night: '#3a0610',
          deep: '#4a0812',
          wine: '#6e0f1c',
          top: '#7a0f20',
          velvet: '#8f1426',
          red: '#c4142c',
          cream: '#f8efe4',
          ivory: '#fbf6ef',
          blush: '#f3dcc0',
          gold: '#d8b26e',
          goldlight: '#f3d9a4',
          muted: '#8a5560',
          pink: '#f4a7c8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        didone: ['"Playfair Display"', '"Bodoni 72"', 'Didot', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
