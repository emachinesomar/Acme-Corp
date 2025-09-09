/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography';
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class', // Enable dark mode via class (needed for theme toggle button)
  theme: {
    extend: {
      colors: {
        'corporate-red': '#e74c3c',
        'dark-gray': '#2d3748',
        'light-gray': '#f7fafc',
      },
      fontFamily: {
        'sans': ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [
    typography,
  ],
}

