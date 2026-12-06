/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#101B2E', 2: '#172B4D' },
        brand: { DEFAULT: '#2563EB', light: '#EAF1FF', dark: '#1D4ED8' },
        accent: '#19A88A',
        page: '#F3F5F8',
        card: '#FFFFFF',
        ink: { DEFAULT: '#172033', muted: '#596579' },
        line: '#E3E8EF',
        dk: { bg: '#0D1422', card: '#151F30', text: '#E8EDF5', muted: '#9AA6BA', line: '#243149' },
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { content: '1180px' },
      borderRadius: { card: '12px' },
      boxShadow: {
        card: '0 1px 2px rgba(16,27,46,0.04), 0 4px 16px rgba(16,27,46,0.04)',
        lift: '0 2px 4px rgba(16,27,46,0.05), 0 12px 32px rgba(16,27,46,0.08)',
      },
    },
  },
  plugins: [],
};
