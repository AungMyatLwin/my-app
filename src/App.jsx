import { useApp } from "./context.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Stats from "./components/Stats.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const { theme } = useApp();

  // Reflect the active theme onto <html> so CSS variables switch instantly.
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <footer>
        <div className="container">
          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#stats">Why Lumen</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <p>Built with React + Vite • © {new Date().getFullYear()} Lumen. All thoughts reserved.</p>
        </div>
      </footer>
    </>
  );
}
