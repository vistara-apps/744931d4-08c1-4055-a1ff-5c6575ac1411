/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 40% 30%)',
        accent: 'hsl(210 70% 50%)',
        bg: 'hsl(210 10% 95%)',
        surface: 'hsl(0 0% 100%)',
        success: 'hsl(140 50% 45%)',
        warning: 'hsl(35 70% 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 50%, 10%, 0.04), 0 1px 2px hsla(0, 0%, 0%, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.2, 0.0, 0.0, 1.0)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.2, 0.0, 0.0, 1.0)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
