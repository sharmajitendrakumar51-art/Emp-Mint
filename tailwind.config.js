/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom palette extracted from the provided images
        'emp-green': {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e', // Vibrant green
          600: '#16a34a',
          700: '#15803d',
          800: '#3f6212', // Darker mossy green for text
        },
        'emp-blue': {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
        },
        'emp-orange': {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c',
        },
        'emp-beige': '#fdfbf7', // Warm background from the image
        'emp-card-bg': '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'inner-glow': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
