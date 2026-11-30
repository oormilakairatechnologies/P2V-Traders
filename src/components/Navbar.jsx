import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import p2vLogo from '../assets/p2v_logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const location = useLocation();
  const navigate = useNavigate();

  // Scroll detection for sticky shadow & scrollspy on homepage
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Only calculate scrollspy on the main homepage
      if (location.pathname === '/') {
        const heroEl = document.getElementById('hero');
        const aboutEl = document.getElementById('about');
        const contactEl = document.getElementById('contact');

        const scrollPos = scrollY + 160;

        if (contactEl && scrollPos >= contactEl.offsetTop - 120) {
          setActiveSection('contact');
        } else if (aboutEl && scrollPos >= aboutEl.offsetTop - 120) {
          setActiveSection('about');
        } else if (heroEl) {
          setActiveSection('hero');
        }
      } else {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Handle hash scrolling if navigating from another page
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top official ticker - Midnight Navy background with Celebration Gold highlights */}
      <div className="navbar-topbar">
        <div className="container topbar-container">
          <div className="topbar-left">
            <span className="topbar-legal-entity">
              Copyright: <strong>MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</strong>
            </span>
            <span className="topbar-divider">|</span>
            <span className="topbar-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              GSTIN: 33BNEPP6223N2ZQ
            </span>
            <span className="topbar-location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              Kilalipatti, Thoothukudi
            </span>
          </div>
          <div className="topbar-right">
            <a href="tel:+919488552684" className="topbar-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              +91 9488552684
            </a>
            <span className="topbar-divider">|</span>
            <span className="topbar-scope">
              Commercial Trading Network
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="navbar-main" aria-label="Main Navigation">
        <div className="container nav-container">
          {/* Left Side: Original P2V Traders Logo + P2V TRADERS brand name */}
          <Link
            to="/"
            className="brand-logo-container"
            onClick={(e) => handleNavClick(e, 'hero')}
            aria-label="P2V Traders Home"
          >
            <img
              src={p2vLogo}
              alt="P2V Traders Official Logo"
              className="brand-logo-img"
            />
            <div className="brand-text-block">
              <div className="brand-main-title">
                <span className="brand-gold">P2V</span>
                <span className="brand-white">Traders</span>
              </div>
            </div>
          </Link>

          {/* Centre: Exact THREE navigation items */}
          <ul className="nav-links-desktop">
            <li>
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, 'hero')}
                className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Right Side: Highlighted Gold Call Button */}
          <div className="nav-actions-desktop">
            <a
              href="tel:+919488552684"
              className="btn btn-gold nav-call-btn"
              aria-label="Direct Phone Call to 9488552684"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>Call 9488552684</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-header">
            <div className="mobile-brand-row">
              <img src={p2vLogo} alt="P2V Traders Logo" className="mobile-logo-img" />
              <span className="mobile-nav-title">P2V Traders</span>
            </div>
            <button className="mobile-close-btn" onClick={closeMenu} aria-label="Close menu">✕</button>
          </div>

          {/* Exact THREE navigation items on mobile */}
          <ul className="mobile-nav-links">
            <li>
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, 'hero')}
                className={`mobile-nav-link ${activeSection === 'hero' ? 'active' : ''}`}
              >
                <span className="link-num">01</span> Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
                className={`mobile-nav-link ${activeSection === 'about' ? 'active' : ''}`}
              >
                <span className="link-num">02</span> About Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className={`mobile-nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              >
                <span className="link-num">03</span> Contact Us
              </a>
            </li>
          </ul>

          <div className="mobile-nav-footer">
            {/* Mobile Call Button */}
            <a
              href="tel:+919488552684"
              className="btn btn-gold w-full mobile-call-action"
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Call 9488552684
            </a>
            <div className="mobile-gst-note">
              <span className="mobile-legal-name">MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</span>
              <span>GSTIN: 33BNEPP6223N2ZQ</span>
              <span>Kilalipatti, Thoothukudi</span>
            </div>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && <div className="mobile-backdrop" onClick={closeMenu}></div>}
    </header>
  );
}
