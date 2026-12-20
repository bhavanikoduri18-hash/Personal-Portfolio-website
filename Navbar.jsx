import { useState } from "react";
import { navLinks, profile } from "../data/portfolioData.js";

// Top navigation bar. Becomes a slide-down menu on mobile.
function Navbar({ activeSection }) {
  // true = mobile menu is open
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="logo">
          {/* Shows only the first word of the name as the logo */}
          {profile.name.split(" ")[0]}
        </a>

        {/* Hamburger button (visible only on small screens) */}
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              className={activeSection === link.id ? "active" : ""}
              onClick={() => setMenuOpen(false)} // close menu after clicking
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
