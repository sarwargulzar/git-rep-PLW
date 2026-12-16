window.tailwind = window.tailwind || {};
window.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Geist', 'sans-serif'],
        geist: ['Geist', 'Poppins', 'sans-serif'],
      },
      colors: {
        obsidian: '#050507',
        glass: '#0C0D14',
        plBlue: '#2563EB',
        plViolet: '#7C3AED',
      },
      animation: {
        marquee: 'marqueeScroll 22s linear infinite',
      },
      keyframes: {
        marqueeScroll: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
};
