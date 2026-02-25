/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#8B4557',
          light: '#A65D70',
          dark: '#6B3544',
        },
        secondary: {
          DEFAULT: '#F5F0E8',
          light: '#FFFDF8',
          dark: '#E8E0D4',
        },
        accent: {
          DEFAULT: '#C9A962',
          light: '#D4BC7D',
          dark: '#B8964F',
        },
      },
    },
  },
  plugins: [],
}
