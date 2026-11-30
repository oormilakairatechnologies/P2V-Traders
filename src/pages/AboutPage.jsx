import { Link } from 'react-router-dom';
import partnershipImg from '../assets/business_partnership.jpg';
import logisticsImg from '../assets/trading_logistics.jpg';

export default function AboutPage() {
  const stats = [
    { value: '10+', label: 'Years in Business', detail: 'Verified commercial trading experience' },
    { value: 'GSTIN', label: '33BNEPP6223N2ZQ', detail: 'Copyright: MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS' },
    { value: 'Regional', label: 'South India Reach', detail: 'Wholesale & retail distribution network' },
    { value: 'B2B', label: 'Commercial Trading', detail: 'Structured partner supply & trade terms' },
  ];

  return (
    <div className="ivory-page-wrapper">
      <div className="container">
        {/* Ivory Page Header */}
        <div className="ivory-page-header">
          <span className="ivory-badge">Enterprise Profile</span>
          <h1 className="ivory-page-title">
            About <span style={{ color: 'var(--royal-purple)' }}>P2V TRADERS</span>
          </h1>
          <p className="ivory-page-subtitle">
            A registered commercial trading and distribution enterprise committed to business integrity, statutory compliance, and dependable regional supply networks.
          </p>
        </div>

        {/* Short, Structured Description (No Long Paragraphs) */}
        <div className="ivory-card" style={{ marginBottom: '2.5rem' }}>
          <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="ivory-card-title">
              Your Trusted Commercial Trading Partner
            </h2>
            <p className="ivory-card-text" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
              <strong>P2V Traders</strong> is a registered commercial trading firm based in Kilalipatti, Thoothukudi, Tamil Nadu. Operating for over a decade, we specialize in seamless wholesale and retail distribution, ethical business dealings, and structured partner fulfillment across Tamil Nadu and South India.
            </p>
          </div>
        </div>

        {/* Verified Statistic Cards on Ivory Background */}
        <div className="ivory-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="ivory-stat-card">
              <div className="ivory-stat-number">{stat.value}</div>
              <div className="ivory-stat-label">{stat.label}</div>
              <div className="ivory-stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>

        {/* Visual Showcase Row: Partnership & Logistics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="ivory-card" style={{ padding: '0', overflow: 'hidden' }}>
            <img
              src={partnershipImg}
              alt="P2V Traders Corporate Handshake and Partnership"
              style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1.25rem 1.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--midnight-navy)', fontWeight: 700, marginBottom: '0.35rem' }}>
                Trusted Commercial Relationships
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-on-ivory-muted)', lineHeight: '1.5' }}>
                Building transparent, statutory-compliant B2B trading partnerships with regional retailers and commercial distributors.
              </p>
            </div>
          </div>

          <div className="ivory-card" style={{ padding: '0', overflow: 'hidden' }}>
            <img
              src={logisticsImg}
              alt="Wholesale Distribution Logistics Fleet"
              style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1.25rem 1.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--midnight-navy)', fontWeight: 700, marginBottom: '0.35rem' }}>
                Dependable Logistics & Warehousing
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-on-ivory-muted)', lineHeight: '1.5' }}>
                Streamlined commercial inventory handling, secure consignment packing, and on-time transit across South India.
              </p>
            </div>
          </div>
        </div>

        {/* Core Strategic Pillars */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--midnight-navy)', textAlign: 'center', marginBottom: '1.75rem' }}>
            Core Trading Principles
          </h2>
          <div className="ivory-pillars-grid">
            <div className="ivory-pillar-item">
              <div className="ivory-pillar-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <div>
                <h3 className="ivory-pillar-title">Commercial Integrity</h3>
                <p className="ivory-pillar-desc">
                  Strict statutory tax compliance, verified GST billing on every trade, and adherence to transparent corporate standards.
                </p>
              </div>
            </div>

            <div className="ivory-pillar-item">
              <div className="ivory-pillar-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div>
                <h3 className="ivory-pillar-title">Reliable Logistics</h3>
                <p className="ivory-pillar-desc">
                  Coordinated transit with authorized transport parcel agencies ensuring safe, documented regional consignment deliveries.
                </p>
              </div>
            </div>

            <div className="ivory-pillar-item">
              <div className="ivory-pillar-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 6v6l4 2"></path>
                </svg>
              </div>
              <div>
                <h3 className="ivory-pillar-title">Structured Trade Terms</h3>
                <p className="ivory-pillar-desc">
                  Clear, confirmed pricing and flexible supply structures tailored to both bulk wholesale buyers and retail merchants.
                </p>
              </div>
            </div>

            <div className="ivory-pillar-item">
              <div className="ivory-pillar-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div>
                <h3 className="ivory-pillar-title">Direct Desk Support</h3>
                <p className="ivory-pillar-desc">
                  Direct telephone and WhatsApp communication with our official office for prompt inquiry handling and order updates.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Bar */}
        <div className="ivory-card" style={{ textAlign: 'center', backgroundColor: '#F9F8F2' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--midnight-navy)', fontWeight: 700, marginBottom: '0.65rem' }}>
            Ready to Inquire About Commercial Supply?
          </h3>
          <p style={{ color: 'var(--text-on-ivory-muted)', marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
            Connect with our registered commercial trade desk for product availability, consignment rates, and delivery scheduling.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">
              <span>Go to Contact Page</span>
            </Link>
            <a href="tel:+919488552684" className="btn btn-secondary">
              <span>Call: 9488552684</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
