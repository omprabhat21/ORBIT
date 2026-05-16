export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'orbit-bg': '#0a0a0f',
        'orbit-card': '#111118',
        'orbit-elevated': '#1a1a24',
        'orbit-border': '#1e1e2e',
        'orbit-border-hover': '#33334a',
        'orbit-accent': '#6c63ff',
        'orbit-pink': '#ff6584',
        'orbit-green': '#43e97b',
        'orbit-text': '#f0f0f8',
        'orbit-muted': '#8888aa',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
