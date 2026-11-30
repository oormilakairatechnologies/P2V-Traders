import { Link } from 'react-router-dom';
import p2vLogo from '../assets/p2v_logo.png';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-main">
      <div className="container">
        {/* Top Footer Section */}
        <div className="footer-top-grid">
          {/* Column 1: Branding and Official Entity */}
          <div className="footer-col footer-col-brand">
            <div className="footer-logo-row">
              <img src={p2vLogo} alt="P2V Traders Official Logo" className="footer-logo-img" />
              <div>
                <span className="footer-brand-title">
                  <span className="text-gold">P2V</span> Traders
                </span>
              </div>
            </div>

            <p className="footer-legal-name">
              <strong>MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</strong>
            </p>

            <p className="footer-desc">
              Registered commercial trading enterprise committed to statutory compliance, dependable wholesale and retail distribution networks, and long-term business partnerships across Tamil Nadu and South India.
            </p>

            <div className="footer-gst-chip">
              <span className="chip-legal-label">Copyright:</span>
              <strong className="chip-legal-val">MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</strong>
              <div className="chip-gst-row">
                <span className="chip-label">GSTIN:</span>
                <span className="chip-value">33BNEPP6223N2ZQ</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links to all 5 Pages */}
          <div className="footer-col footer-col-nav">
            <h4 className="footer-heading">Website Navigation</h4>
            <ul className="footer-links">
              <li>
                <a href="/#hero" className="footer-link">Home</a>
              </li>
              <li>
                <a href="/#about" className="footer-link">About Us</a>
              </li>
              <li>
                <a href="/#contact" className="footer-link">Contact Us</a>
              </li>
              <li>
                <Link to="/terms" className="footer-link">Terms and Conditions</Link>
              </li>
              <li>
                <Link to="/privacy" className="footer-link">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Registered Location */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-heading">Official Business Desk</h4>
            <ul className="footer-contact-list">
              <li>
                <div className="footer-icon-inline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div>
                  <span className="contact-sub-lbl">Telephone & WhatsApp</span>
                  <a href="tel:+919488552684" className="footer-contact-link">
                    +91 9488552684
                  </a>
                </div>
              </li>

              <li>
                <div className="footer-icon-inline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div>
                  <span className="contact-sub-lbl">Business Operating Hours</span>
                  <span className="footer-timing-text">
                    Mon - Sat: 9:00 AM - 8:00 PM IST
                  </span>
                </div>
              </li>

              <li>
                <div className="footer-icon-inline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <span className="contact-sub-lbl">Registered Office Address</span>
                  <span className="footer-address-text">
                    83A/3, K. Duraisamypuram West Street, Kilalipatti, Thoothukudi, Tamil Nadu - 628502.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright 2026, Full Business Name, GST, Links */}
        <div className="footer-bottom-bar">
          <div className="footer-legal-bar-block">
            <p className="footer-copyright-text">
              Copyright © 2026
            </p>
            <p className="footer-copyright-text">
              <strong>MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</strong>
            </p>
            <p className="footer-gst-text">
              GSTIN: <strong>33BNEPP6223N2ZQ</strong>
            </p>
          </div>

          <div className="footer-policy-links">
            <a href="/#hero" className="policy-link-btn">Home</a>
            <span className="policy-separator">•</span>
            <a href="/#about" className="policy-link-btn">About Us</a>
            <span className="policy-separator">•</span>
            <a href="/#contact" className="policy-link-btn">Contact Us</a>
            <span className="policy-separator">•</span>
            <Link to="/terms" className="policy-link-btn">Terms and Conditions</Link>
            <span className="policy-separator">•</span>
            <Link to="/privacy" className="policy-link-btn">Privacy Policy</Link>
          </div>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
