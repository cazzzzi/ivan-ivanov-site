export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E0F11',
        surface: '#17191C',
        ink: '#F4F1EA',
        inkMuted: '#A7A39B',
        accent: '#C6A15B',
        sage: '#7C9A92',
        line: 'rgba(244, 241, 234, 0.08)',
      },
      fontFamily: {
        display: ['Unbounded', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
