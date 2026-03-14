/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#D9542D',
        },
        primary: '#D9542D',
        secondary: '#5E7E8B',
        'background-light': '#F7FAFB',
        'border-light': '#E5E7EB',
        'text-primary': '#1A1C1E',
        'text-secondary': '#5E7E8B',
      },
      boxShadow: {
        standard: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      borderRadius: {
        standard: '6px',
        card: '16px',
      },
      spacing: {
        section: '80px',
        container: '40px',
      },
      fontSize: {
        h2: '36px',
        h3: '24px',
        body: '16px',
        small: '12px',
      },
    },
  },
  plugins: [],
}
