/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Bu satır, tema sisteminin temelidir.
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Bu renk isimleri artık hem açık hem koyu tema için kullanılacak.
        // Tailwind, class'a göre hangisini seçeceğini bilecek.
        background: {
          DEFAULT: '#ffffff', // Açık Tema Arkaplanı
          dark: '#181a1b',    // Koyu Tema Arkaplanı
        },
        surface: {
          DEFAULT: '#f7f7f7',
          dark: '#242628',
        },
        primary: {
          DEFAULT: '#2e7d32',
          dark: '#6fa8dc',
        },
        secondary: {
          DEFAULT: '#e0e0e0',
          dark: '#3a3d40',
        },
        border: {
          DEFAULT: '#eeeeee',
          dark: '#3a3d40',
        },
        text: {
          primary: '#212121',
          'primary-dark': '#e8e6e3',
          secondary: '#757575',
          'secondary-dark': '#b0a89f',
        }
      },
    },
  },
  plugins: [],
};