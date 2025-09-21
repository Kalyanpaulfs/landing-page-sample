/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dubai-inspired Gold (enhanced)
        'dubai-gold': {
          50: '#FFFDF0',
          100: '#FFF9D9',
          200: '#FFF2B3',
          300: '#FFE666',
          400: '#FFD700',
          500: '#D4AF37',
          600: '#B8941F',
          700: '#9C7A0A',
          800: '#7F5F00',
          900: '#624400',
        },
        // Indian-inspired Saffron/Orange
        'indian-saffron': {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        // Deep Burgundy (Dubai + Indian fusion)
        'fusion-burgundy': {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#F9D1E7',
          300: '#F4A6D1',
          400: '#EC6BB0',
          500: '#E91E63',
          600: '#C2185B',
          700: '#9C0F4A',
          800: '#800020',
          900: '#5C0017',
        },
        // Deep Navy (Dubai skyline inspired)
        'dubai-navy': {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#102A43',
        },
        // Warm Cream (Indian hospitality)
        'warm-cream': {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        // Rich Brown (Indian spices)
        'spice-brown': {
          50: '#F5F3F0',
          100: '#E8E2D9',
          200: '#D1C4B3',
          300: '#B8A68D',
          400: '#9F8867',
          500: '#866A41',
          600: '#6D5534',
          700: '#544027',
          800: '#3C2415',
          900: '#2A1A0F',
        },
        // Desert Sand (Dubai desert)
        'desert-sand': {
          50: '#FEFEFE',
          100: '#FDFDFB',
          200: '#FBFBF7',
          300: '#F8F8F0',
          400: '#F5F5DC',
          500: '#F0F0D6',
          600: '#E8E8C7',
          700: '#DCDCB8',
          800: '#D0D0A9',
          900: '#C4C49A',
        },
        // Indian Red (traditional)
        'indian-red': {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
        },
        // Emerald Green (Dubai luxury)
        'dubai-emerald': {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        }
      },
      fontFamily: {
        'arabic': ['Amiri', 'serif'],
        'elegant': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'dubai-skyline': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 400\"%3E%3Cdefs%3E%3ClinearGradient id=\"sky\" x1=\"0%25\" y1=\"0%25\" x2=\"0%25\" y2=\"100%25\"%3E%3Cstop offset=\"0%25\" style=\"stop-color:%23FFD700;stop-opacity:1\" /%3E%3Cstop offset=\"50%25\" style=\"stop-color:%23D4AF37;stop-opacity:1\" /%3E%3Cstop offset=\"100%25\" style=\"stop-color:%23800020;stop-opacity:1\" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\"1200\" height=\"400\" fill=\"url(%23sky)\"/%3E%3C/svg%3E')",
        'arabic-pattern': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"%3E%3Cdefs%3E%3Cpattern id=\"arabic\" x=\"0\" y=\"0\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M10 0L20 10L10 20L0 10Z\" fill=\"%23D4AF37\" opacity=\"0.1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100\" height=\"100\" fill=\"url(%23arabic)\"/%3E%3C/svg%3E')",
        'indian-mandala': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"%3E%3Cdefs%3E%3Cpattern id=\"mandala\" x=\"0\" y=\"0\" width=\"40\" height=\"40\" patternUnits=\"userSpaceOnUse\"%3E%3Ccircle cx=\"20\" cy=\"20\" r=\"15\" fill=\"none\" stroke=\"%23F97316\" stroke-width=\"1\" opacity=\"0.1\"/%3E%3Ccircle cx=\"20\" cy=\"20\" r=\"8\" fill=\"none\" stroke=\"%23D4AF37\" stroke-width=\"0.5\" opacity=\"0.1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100\" height=\"100\" fill=\"url(%23mandala)\"/%3E%3C/svg%3E')",
        'desert-sunset': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 600\"%3E%3Cdefs%3E%3ClinearGradient id=\"sunset\" x1=\"0%25\" y1=\"0%25\" x2=\"0%25\" y2=\"100%25\"%3E%3Cstop offset=\"0%25\" style=\"stop-color:%23FFD700;stop-opacity:0.8\" /%3E%3Cstop offset=\"30%25\" style=\"stop-color:%23F97316;stop-opacity:0.6\" /%3E%3Cstop offset=\"70%25\" style=\"stop-color:%23E91E63;stop-opacity:0.4\" /%3E%3Cstop offset=\"100%25\" style=\"stop-color:%23102A43;stop-opacity:0.8\" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\"1200\" height=\"600\" fill=\"url(%23sunset)\"/%3E%3C/svg%3E')",
        'spice-pattern': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 60 60\"%3E%3Cdefs%3E%3Cpattern id=\"spice\" x=\"0\" y=\"0\" width=\"30\" height=\"30\" patternUnits=\"userSpaceOnUse\"%3E%3Ccircle cx=\"15\" cy=\"15\" r=\"2\" fill=\"%23F97316\" opacity=\"0.1\"/%3E%3Ccircle cx=\"5\" cy=\"5\" r=\"1\" fill=\"%23D4AF37\" opacity=\"0.1\"/%3E%3Ccircle cx=\"25\" cy=\"25\" r=\"1.5\" fill=\"%23E91E63\" opacity=\"0.1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"60\" height=\"60\" fill=\"url(%23spice)\"/%3E%3C/svg%3E')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}