import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/rajukumargupta',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/rajukumargupta',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'Email',
      href: 'mailto:rajugupta6423@gmail.com',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      )
    },
    {
      name: 'CodeChef',
      href: 'https://codechef.com/users/rajugupta6423',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.142.002C5.32-.115.305 4.484.305 10.305c0 5.82 4.862 10.57 10.837 10.695 5.975.125 11.118-4.635 11.118-10.695S17.017.117 11.142.002zM8.985 16.238c-2.05-.01-3.718-1.678-3.718-3.737S6.935 8.754 8.985 8.764c2.05.01 3.718 1.678 3.718 3.737s-1.668 3.747-3.718 3.737zm6.03 0c-2.05-.01-3.718-1.678-3.718-3.737s1.668-3.747 3.718-3.737c2.05.01 3.718 1.678 3.718 3.737s-1.668 3.747-3.718 3.737z"/>
        </svg>
      )
    },
    {
      name: 'HackerRank',
      href: 'https://hackerrank.com/rajugupta6423',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L4.271 24L12 24L19.729 0H12z"/>
        </svg>
      )
    }
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-text">RKG</span>
              </div>
              <p className="footer-tagline">
                Software Engineer
              </p>
              <p className="footer-description">
                Building exceptional digital experiences with modern technologies 
                and a passion for clean, efficient code.
              </p>
              
              <div className="footer-social">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="footer-links">
              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Professional</h4>
                <ul>
                  <li>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                      Download Resume
                    </a>
                  </li>
                  <li>
                    <a href="#projects" onClick={(e) => { e.preventDefault(); handleNavClick('#projects'); }}>
                      View Portfolio
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}>
                      Hire Me
                    </a>
                  </li>
                  <li>
                    <a href="mailto:rajugupta6423@gmail.com">
                      Consulting
                    </a>
                  </li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Technologies</h4>
                <ul>
                  <li>React & TypeScript</li>
                  <li>Node.js & Express</li>
                  <li>MongoDB & PostgreSQL</li>
                  <li>Power BI & AI Integration</li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Contact Info</h4>
                <ul>
                  <li>
                    <a href="mailto:rajugupta6423@gmail.com">
                      rajugupta6423@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919876543210">
                      +91 98765 43210
                    </a>
                  </li>
                  <li>India Standard Time (IST)</li>
                  <li>Available for opportunities</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <div className="copyright">
                <p>
                  © {currentYear} Raju Kumar Gupta. All rights reserved. 
                  Built with ❤️ using React & TypeScript.
                </p>
              </div>
              
              <div className="footer-actions">
                <button 
                  className="back-to-top"
                  onClick={handleScrollToTop}
                  aria-label="Back to top"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 14l5-5 5 5z"/>
                  </svg>
                  Top
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
