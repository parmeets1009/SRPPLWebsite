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
                                900: 'rgb(21 51 32)',          /* Deep Forest */
                                800: 'rgb(30 70 45)',          /* Dark Pine */
                                700: 'rgb(42 93 60)',          /* Professional Green */
                                600: 'rgb(56 120 78)',         /* Medium Green */
                                500: 'rgb(71 147 95)',         /* Balanced Green */
                                400: 'rgb(95 176 124)',        /* Sage Green */
                                100: 'rgb(232 245 237)'        /* Mint Wash */
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        steel: {
                                950: 'rgb(12 15 18)',
                                900: 'rgb(23 26 31)',
                                800: 'rgb(38 43 51)',
                                700: 'rgb(55 63 75)',
                                600: 'rgb(107 114 128)',
                                500: 'rgb(156 163 175)',
                                400: 'rgb(209 213 219)',
                                300: 'rgb(229 231 235)',
                                200: 'rgb(243 244 246)',
                                100: 'rgb(249 250 251)'
                        },
                        industrial: {
                                gold: 'rgb(212 175 55)',
                                copper: 'rgb(184 115 51)',
                                orange: 'rgb(234 88 12)',
                                blue: 'rgb(37 99 235)',
                                cyan: 'rgb(6 182 212)'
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