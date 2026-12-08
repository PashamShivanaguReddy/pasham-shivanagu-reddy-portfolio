import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen);
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar" aria-label="Primary navigation" onKeyDown={handleKeyDown}>
          <a href="#home" className="logo">Pasham<span>.</span></a>

          <div className="navbar-actions">
            <div
              className={`nav-links ${isMenuOpen ? 'active' : ''}`}
              id="primary-navigation"
            >
              <a href="#home" onClick={closeMenu}>Home</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#experience" onClick={closeMenu}>Experience</a>
              <a href="#projects" onClick={closeMenu}>Projects</a>
              <a href="#skills" onClick={closeMenu}>Skills</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>

            <button
              className="menu-btn"
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              onClick={toggleMenu}
            >
              <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'} aria-hidden="true"></i>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
