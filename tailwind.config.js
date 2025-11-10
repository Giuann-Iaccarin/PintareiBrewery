/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx}"
    ],
    theme: {
        extend: {
            animation: {
                'fade-in-up': 'fade-in-up 0.8s ease-out both',
                'fade-in': 'fade-in 0.8s ease-out both',
                'slide-in': 'slide-in 0.6s ease-out both',
                'slide-down': 'slide-down 0.7s ease-out both',
                'pop-in': 'pop-in 0.5s ease-out both',
                'bounce-in': 'bounce-in 0.8s ease-out both',
                'bounce-slow': 'bounce-slow 3s ease-in-out infinite',
                'float-slow': 'float-slow 8s ease-in-out infinite',
                'float-reverse': 'float-reverse 6s ease-in-out infinite',
                'float': 'float 5s ease-in-out infinite',
                'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'scale-x': 'scale-x 0.8s ease-out both',
                'gradient-shift': 'gradient-shift 3s ease infinite',
                'stagger-fade-in': 'stagger-fade-in 0.6s ease-out both',
                'move-pattern': 'move-pattern 20s linear infinite',
                'beer-pour': 'beer-pour 3s ease-in-out infinite',
                'bubble-float': 'bubble-float 2s ease-in-out infinite',
                'hop-bounce': 'hop-bounce 4s ease-in-out infinite',
                'spinner': 'spinner 1s linear infinite',
                'checkmark': 'checkmark 0.6s ease-in-out both',
            },
            backdropBlur: {
                xs: '2px',
            },
            boxShadow: {
                '3xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }
        },
    },
    variants: {
        extend: {
            animation: ['hover', 'focus', 'group-hover'],
            backdropBlur: ['hover', 'focus'],
            boxShadow: ['hover', 'focus'],
        },
    },
    plugins: [],
}
