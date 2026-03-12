import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <a href="#home" className="logo">
          <span className="logo-icon">❤️</span>
          <span className="logo-text">CardioVida</span>
        </a>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Início</a></li>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Sobre</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Serviços</a></li>
            <li><a href="#team" onClick={() => setIsMenuOpen(false)}>Especialistas</a></li>
            <li><a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Depoimentos</a></li>
            <li><a href="#contact" className="btn btn-primary nav-btn" onClick={() => setIsMenuOpen(false)}>Agendar</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
