module.exports = {
    darkMode: 'class',
    content: [
        "./layouts/**/*.{html,gohtml}",
        "./content/**/*.{md,html}",
        "./assets/**/*.{js,ts}"
    ],
    theme: {
        extend: {
            colors: {
                "custom-teal": "#00becc",
                "custom-teal-dark": "#009DA8",
                "primary": "#4eb5e9",
                "muted-foreground": "#64748b",
                "dark-muted-foreground": "#94a3b8",
                "accent": "#3caee7",
                "foreground": "#0f172a",
                "muted": "#f1f5f980",
                "dark-foreground": "#f8fafc",
                "dark-border": "#1e293b",
                "destructive": "#ef4444",
                "dark-destructive": "#d03232"
            },
            backgroundImage: {
                'button-light': 'linear-gradient(135deg, #3dc9e8 0%, #2c9dd8 100%)',
                'button-dark': 'linear-gradient(135deg, #84d4f0 0%, #5cbde9 100%)'
            },
            container: {
                center: true,
                padding: '1rem',
                maxWidth: {
                    sm: '640px',
                    md: '768px',
                    lg: '1024px',
                    xl: '1280px',
                    '2xl': '1280px',
                }
            }
        }
    },
    plugins: []
}