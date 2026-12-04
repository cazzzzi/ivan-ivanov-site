eexport default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F8F6F0',          // тёплый светлый фон (слоновая кость)
        surface: '#FFFFFF',     // чистый белый для карточек
        ink: '#1A1D20',         // почти чёрный для текста
        inkMuted: '#6B7075',    // серый текст
        accent: '#0E3B43',      // глубокий изумрудно-синий (премиальный)
        accentLight: '#D4AF37', // золотой акцент для CTA
        sage: '#8A9A5B',        // оливковый для деталей
        line: 'rgba(26, 29, 32, 0.1)', // тонкие линии
      },
      fontFamily: {
        display: ['Unbounded', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
