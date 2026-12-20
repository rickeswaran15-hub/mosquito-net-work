
import { useState } from "react";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="nav-container">

        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-main">BALU</span>
          <span className="logo-sub">
            MOSQUITO NET & ALUMINIUM WORKS
          </span>
        </a>

        <div
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >

          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

        </div>

        <a href="#contact" className="nav-button">
          Contact Us
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
