/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 10%, 96%)',
        text: 'hsl(220, 10%, 15%)',
        muted: 'hsl(220, 10%, 50%)',
        accent: 'hsl(13, 70%, 50%)',
        primary: 'hsl(217, 70%, 50%)',
        surface: 'hsl(220, 10%, 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '20px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
    },
  },
  plugins: [],
}