# Lumen 🌙 — The notes app that just gets it.

A polished landing page built with **React** and **Vite**. It showcases real React features: `useState`, `useEffect` (a typewriter effect + theme sync), context for shared state, list rendering with `.map()`, and form validation.

## ✨ Features
- 🌙/☀️ Dark & light themes — toggle anytime from the navbar
- ⌨️ Typing animation in the hero that cycles through taglines
- 📊 Interactive stat cards (tap any card to make its number grow)
- ✉️ Contact form with validation and success feedback
- 📱 Fully responsive layout

## 🚀 How to run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
npm run dev
```
Then open **http://localhost:5173/** in your browser. Vite's Hot Module Replacement (HMR) will reload the page instantly as you edit files in `src/`.

### 3. Build for production
```bash
npm run build
```
Outputs an optimized static bundle to the `dist/` folder. Preview it locally with:
```bash
npm run preview
```

### 4. Run linting (optional)
```bash
npm run lint
```

## 📁 Project structure
```
my-app/
├── index.html          # entry HTML + meta tags, favicon
├── vite.config.js      # Vite configuration
└── src/
    ├── main.jsx        # application bootstrap (StrictMode)
    ├── App.jsx         # layout composition, theme applied to <html>, footer
    ├── context.jsx     # ThemeProvider + useApp hook (dark/light state)
    ├── index.css       # design tokens, theming variables, responsive styles
    └── components/
        ├── Navbar.jsx          # sticky nav, mobile menu, theme toggle
        ├── Hero.jsx            # typewriter tagline effect
        ├── Features.jsx        # feature cards rendered via .map()
        ├── Stats.jsx           # interactive counters (tap to increment)
        ├── Testimonials.jsx    # review cards
        └── Contact.jsx         # validated form with mock submission
```

## 🛠️ Tech stack
- [React](https://react.dev/) 19 — UI library & hooks
- [Vite](https://vitejs.dev/) — fast dev server + production bundler (Oxc-powered)
- Oxlint — lightweight linter
