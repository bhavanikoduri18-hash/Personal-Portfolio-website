import { useState, useEffect } from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Resume from "./components/Resume.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

import { navLinks } from "./data/portfolioData.js";

// App = the main page. It puts all the sections one below another.
function App() {
  // Which section is currently visible on screen (used to highlight the navbar)
  const [activeSection, setActiveSection] = useState("home");
  // Show the "back to top" button only after the user scrolls down
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    // Runs every time the user scrolls
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 400);

      // Find which section is at the top of the screen right now
      let current = "home";
      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section && window.scrollY >= section.offsetTop - 120) {
          current = link.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    // Cleanup when the component is removed
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Resume />
        <Certificates />
        <Contact />
      </main>

      <Footer />

      {showTopButton && (
        <button
          className="top-button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}
    </>
  );
}

export default App;
