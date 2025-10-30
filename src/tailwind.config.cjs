// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // -----------------------------------------------------------------
  // 1. Content – where Tailwind looks for class names
  // -----------------------------------------------------------------
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}', // all React files
  ],

  // -----------------------------------------------------------------
  // 2. Dark mode (optional but recommended)
  // -----------------------------------------------------------------
  darkMode: 'class', // toggle with <html class="dark">

  // -----------------------------------------------------------------
  // 3. Theme – extend Tailwind’s default design tokens
  // -----------------------------------------------------------------
  theme: {
    extend: {
      // Custom colors (feel free to edit or delete)
      colors: {
        primary: '#1c1f3a',
        secondary: '#333559',
        accent: '#4f46e5',
      },

      // Custom font family (if you use Poppins)
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },

      // Optional: custom spacing, shadows, etc.
      spacing: {
        18: '4.5rem',
      },
    },
  },

  // -----------------------------------------------------------------
  // 4. Plugins – add extra functionality
  // -----------------------------------------------------------------
  plugins: [
    // Example: forms plugin (nice reset for inputs)
    require('@tailwindcss/forms'),
    // Example: typography plugin (for rich text)
    // require('@tailwindcss/typography'),
  ],
};