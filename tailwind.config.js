/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Burgundy - Rich, dramatic, classic elegance
        primary: '#800020',
        'primary-light': '#A0002A',
        'primary-dark': '#600018',
        accent: '#f59e0b',
        
        // Alternative color schemes (uncomment to use):
        // Emerald Green - Luxury, sophistication
        // primary: '#2ECC71',
        // 'primary-light': '#52D98A',
        // 'primary-dark': '#27AE60',
        
        // Navy Blue - Deep, professional, timeless
        // primary: '#1E3A8A',
        // 'primary-light': '#2563EB',
        // 'primary-dark': '#1E40AF',
        
        // Plum Purple - Royal, feminine, mysterious
        // primary: '#6B348C',
        // 'primary-light': '#8B44AC',
        // 'primary-dark': '#4B246C',
      },
    },
  },
  plugins: [],
}
