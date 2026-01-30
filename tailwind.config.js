/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
      './pages/**/*.{js,jsx}',
      './components/**/*.{js,jsx}',
      './app/**/*.{js,jsx}',
      './src/**/*.{js,jsx}',
    ],
    prefix: "",
    theme: {
        container: {
                center: true,
                padding: '2rem',
                screens: {
                        '2xl': '1400px'
                }
        },
        extend: {
                colors: {
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))',
                                50: 'rgb(236 253 245)',
                                100: 'rgb(209 250 229)',
                                200: 'rgb(167 243 208)',
                                300: 'rgb(110 231 183)',
                                400: 'rgb(52 211 153)',
                                500: 'rgb(16 185 129)',
                                600: 'rgb(5 150 105)',
                                700: 'rgb(4 120 87)',
                                800: 'rgb(6 95 70)',
                                900: 'rgb(6 78 59)'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        gray: {
                                950: 'rgb(0 0 0)',             /* Pure Black */
                                900: 'rgb(17 24 39)',
                                800: 'rgb(31 41 55)',
                                700: 'rgb(55 65 81)',
                                600: 'rgb(75 85 99)',
                                500: 'rgb(107 114 128)',
                                400: 'rgb(156 163 175)',
                                300: 'rgb(209 213 219)',
                                200: 'rgb(229 231 235)',
                                100: 'rgb(243 244 246)',
                                50: 'rgb(249 250 251)'
                        },
                        status: {
                                success: 'rgb(var(--status-success))',
                                warning: 'rgb(var(--status-warning))',
                                error: 'rgb(var(--status-error))',
                                info: 'rgb(var(--status-info))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        }
                },
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                keyframes: {
                        'accordion-down': {
                                from: {
                                        height: '0'
                                },
                                to: {
                                        height: 'var(--radix-accordion-content-height)'
                                }
                        },
                        'accordion-up': {
                                from: {
                                        height: 'var(--radix-accordion-content-height)'
                                },
                                to: {
                                        height: '0'
                                }
                        }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out'
                }
        }
    },
    plugins: [require("tailwindcss-animate")],
  }