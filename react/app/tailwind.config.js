/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        // Основные шрифты из твоего проекта
        kyivsans: ['KyivSans', 'sans-serif'],
        bonanova: ['BonaNova', 'serif'],
        lexend: ['Lexend', 'sans-serif'],
        
        // Запасные варианты
        sans: ['KyivSans', 'system-ui', 'sans-serif'],
        serif: ['BonaNova', 'Georgia', 'serif'],
      },
      fontWeight: {
        // Если используешь переменные шрифты (variable fonts)
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
    },
  },
  plugins: [],
}