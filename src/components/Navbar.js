import React, { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const menuBtnRef = useRef(null);
  const navLinksRef = useRef(null);

  // Toggle theme (updates <html data-theme="...">)
  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  // Close menu on outside click (mobile)
  useEffect(() => {
    const handleClick = (e) => {
      if (
        navLinksRef.current &&
        menuBtnRef.current &&
        !navLinksRef.current.contains(e.target) &&
        !menuBtnRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // Close menu when navigating via a link
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header>
      <nav className="navbar">
        <div className="logo">Srinivas Portfolio</div>

        <button
          ref={menuBtnRef}
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul ref={navLinksRef} className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#about" onClick={handleLinkClick}>About</a></li>
          <li><a href="#projects" onClick={handleLinkClick}>Projects</a></li>
          <li><a href="#experience" onClick={handleLinkClick}>Experience</a></li>
          <li><a href="#technology" onClick={handleLinkClick}>Technology</a></li>
          <li><a href="#certifications" onClick={handleLinkClick}>Certifications</a></li>
          <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
        </ul>

        <div className="toggle-container">
          <div className="toggle-switch">
            <input
              type="checkbox"
              id="themeToggle"
              checked={darkMode}
              onChange={toggleTheme}
            />
            <label htmlFor="themeToggle" className="slider"></label>
          </div>
          <p className="toggle-label">Theme Toggle</p>
        </div>
      </nav>
    </header>
  );
};

export default Navbar; 