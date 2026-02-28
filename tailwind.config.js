/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3f8',
          100: '#d9e1ed',
          200: '#b3c3db',
          300: '#8da5c9',
          400: '#6787b7',
          500: '#4169a5',
          600: '#345484',
          700: '#273f63',
          800: '#1a2a42',
          900: '#0d1521',
        },
      },
    },
  },
  plugins: [],
}
