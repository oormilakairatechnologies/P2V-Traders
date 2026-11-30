import corporateHeroBg from '../assets/corporate_trading_hero.jpg';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Background Corporate Trading Geometric Asset */}
      <div
        className="hero-banner-backdrop"
        style={{ backgroundImage: `url(${corporateHeroBg})` }}
        role="presentation"
        aria-hidden="true"
      ></div>

      {/* Atmospheric Royal Purple & Midnight Navy Gradient Overlays */}
      <div className="hero-gradient-overlay"></div>
      <div className="hero-ambient-nebula"></div>

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Main Hero Content - Expanded Executive Layout */}
          <div className="hero-content">
            <div className="hero-badge-wrap">
              <span className="hero-badge">
                <span className="badge-spark">✦</span>
                <span className="hero-badge-text">
                  Copyright: <strong>MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS</strong> • GSTIN: <strong>33BNEPP6223N2ZQ</strong>
                </span>
              </span>
            </div>

            {/* Display P2V Traders as main business name */}
            <h1 className="hero-title">
              <span className="text-gold">P2V Traders</span>
            </h1>

            <p className="hero-tagline">
              Your Trusted Commercial Trading Partner
            </p>

            {/* Short professional one-line business introduction */}
            <p className="hero-subtitle">
              P2V Traders is a registered commercial trading and wholesale distribution enterprise committed to statutory compliance, dependable supply networks, and trusted long-term business partnerships.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-gold btn-hero">
                <span>Inquire / Contact Us</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              <a href="tel:+919488552684" className="btn btn-secondary btn-hero">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>Call 9488552684</span>
              </a>

              <a
                href="https://wa.me/919488552684?text=Hello%20P2V%20Traders,%20I%20would%20like%20to%20inquire%20about%20commercial%20trading%20and%20business%20partnerships."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold btn-hero"
                aria-label="Chat on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Credential Cards Bar */}
            <div className="hero-credentials-bar">
              <div className="credential-item">
                <div className="credential-icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    <polyline points="9 12 11 14 15 10"></polyline>
                  </svg>
                </div>
                <div className="credential-text">
                  <span className="credential-title">GST Registered • 33BNEPP6223N2ZQ</span>
                  <span className="credential-detail">
                    Copyright: MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS
                  </span>
                </div>
              </div>

              <div className="credential-item">
                <div className="credential-icon-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div className="credential-text">
                  <span className="credential-title">10+ Years</span>
                  <span className="credential-detail">Trading Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
