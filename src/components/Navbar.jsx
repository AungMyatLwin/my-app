import { useState } from "react";
import { useApp } from "../context.jsx";

export default function Navbar() {
  const { theme, setTheme } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <span className="logo-dot" /> Lumen
        </a>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#stats" onClick={() => setMenuOpen(false)}>Why Lumen</a></li>
          <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button className="theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button className="nav-hamburger" aria-label="Menu" onClick={() => setMenuOpen(o => !o)}>
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}
