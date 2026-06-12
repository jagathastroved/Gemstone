/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    DEFAULT: '#C88A43',
                    light: '#E8B86D',
                    pale: '#FAF0E0',
                },
                navy: {
                    DEFAULT: '#071B3A',
                    mid: '#0D2A5E',
                },
                emerald: {
                    DEFAULT: '#1FBF75',
                    dark: '#0D9B5A',
                },
                bg: '#FAF8F5',
                card: '#FFFFFF',
                text: '#1A1A2E',
                subtle: '#9CA3AF',
                danger: '#F87171',
                success: '#22C55E',
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'serif'],
                sans: ['"DM Sans"', 'sans-serif'],
            },
            animation: {
                'float': 'float 4s ease-in-out infinite',
                'shadow-pulse': 'shadow-pulse 4s ease-in-out infinite',
                'twinkle': 'twinkle var(--d, 3s) ease-in-out infinite var(--delay, 0s)',
                'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
                'dot-bounce': 'dot-bounce 1.2s ease-in-out infinite',
                'spin-pulse': 'spin-pulse 1s ease-in-out infinite',
                'fill-bar': 'fill-bar 1.5s ease-out forwards',
                'fadeIn': 'fadeIn 0.5s ease forwards',
                'stepIn': 'stepIn 0.4s ease forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-16px) rotate(3deg)' },
                },
                'shadow-pulse': {
                    '0%, 100%': { opacity: '0.6', transform: 'translateX(-50%) scaleX(1)' },
                    '50%': { opacity: '0.3', transform: 'translateX(-50%) scaleX(0.7)' },
                },
                twinkle: {
                    '0%, 100%': { opacity: '0.2' },
                    '50%': { opacity: '1' },
                },
                'pulse-dot': {
                    '0%, 100%': { transform: 'scale(1)', opacity: '1' },
                    '50%': { transform: 'scale(1.5)', opacity: '0.7' },
                },
                'dot-bounce': {
                    '0%, 60%, 100%': { transform: 'translateY(0)' },
                    '30%': { transform: 'translateY(-8px)' },
                },
                'spin-pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.15)' },
                },
                'fill-bar': {
                    'from': { width: '0' },
                    'to': { width: '92%' },
                },
                fadeIn: {
                    'from': { opacity: '0', transform: 'translateY(20px)' },
                    'to': { opacity: '1', transform: 'translateY(0)' },
                },
                stepIn: {
                    'from': { opacity: '0', transform: 'translateX(30px)' },
                    'to': { opacity: '1', transform: 'translateX(0)' },
                },
            }
        },
    },
    plugins: [],
}
