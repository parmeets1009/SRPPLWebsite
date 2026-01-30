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
                                900: 'rgb(60 130 50)',        /* Deep Lime-Green */
                                800: 'rgb(70 150 60)',        /* Rich Lime */
                                700: 'rgb(80 170 70)',        /* Brand Lime */
                                600: 'rgb(100 200 80)',       /* Bright Lime */
                                500: 'rgb(144 238 144)',      /* Vibrant Lime #90EE90 */
                                400: 'rgb(170 245 170)',      /* Light Lime */
                                100: 'rgb(230 250 230)'       /* Mint Tint */
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        steel: {
                                900: 'rgb(var(--color-steel-900))',
                                800: 'rgb(var(--color-steel-800))',
                                700: 'rgb(var(--color-steel-700))',
                                600: 'rgb(var(--color-steel-600))',
                                400: 'rgb(var(--color-steel-400))',
                                200: 'rgb(var(--color-steel-200))',
                                100: 'rgb(var(--color-steel-100))'
                        },
                        safety: {
                                orange: 'rgb(var(--color-safety-orange))',
                                red: 'rgb(var(--color-heat-red))'
                        },
                        industrial: {
                                oil: 'rgb(var(--color-oil-blue))',
                                gold: 'rgb(var(--color-gold))',
                                teal: 'rgb(var(--color-cyber-teal))'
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