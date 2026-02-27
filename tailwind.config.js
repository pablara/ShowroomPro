/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A',
        background: '#F4F5F7',
        accent: '#C6A665'
      },
      fontFamily: {
        editorial: ['Playfair Display'],
        ui: ['Switzer', 'General Sans', 'System']
      }
    }
  },
  plugins: []
};
