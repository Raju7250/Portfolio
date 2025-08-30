import React, { useState, useEffect } from 'react';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <span className="logo-text">RKG</span>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li><a href="#home" onClick={() => handleNavClick('home')}>Home</a></li>
              <li><a href="#about" onClick={() => handleNavClick('about')}>About</a></li>
              <li><a href="#projects" onClick={() => handleNavClick('projects')}>Projects</a></li>
              <li><a href="#skills" onClick={() => handleNavClick('skills')}>Skills</a></li>
              <li><a href="#achievements" onClick={() => handleNavClick('achievements')}>Achievements</a></li>
              <li><a href="#contact" onClick={() => handleNavClick('contact')}>Contact</a></li>
            </ul>
          </nav>
          
          <div className="nav-actions">
            <a 
              href="https://drive.google.com/file/d/1h_sFD1H12CpD_65gOzoApJxqiVgsFUln/view?usp=drivesdk" 
              className="btn resume-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
            
            <button 
              className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
