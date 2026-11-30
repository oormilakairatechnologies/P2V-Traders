import partnershipImg from '../assets/business_partnership.jpg';
import logisticsImg from '../assets/trading_logistics.jpg';

export default function About() {
  const stats = [
    { value: '10+', label: 'Years in Business', detail: 'Verified commercial trading experience' },
    { value: 'GSTIN', label: '33BNEPP6223N2ZQ', detail: 'Copyright: MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS' },
    { value: 'Regional', label: 'South India Reach', detail: 'Comprehensive wholesale logistics network' },
    { value: 'B2B', label: 'Commercial Trading', detail: 'Flexible wholesale & retail trade structures' },
  ];

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Company Profile</span>
          <h2 className="section-title">
            About <span className="text-gold">P2V Traders</span>
          </h2>
          <p className="section-subtitle">
            A registered commercial trading and distribution enterprise committed to business integrity, dependable logistics, and long-term commercial relationships.
          </p>
        </div>

        {/* Primary Story Row */}
        <div className="about-grid">
          {/* Left Column: Visual Showcase */}
          <div className="about-visual-column">
            <div className="about-image-wrapper">
              <img
                src={partnershipImg}
                alt="P2V Traders Business Partnership"
                className="about-primary-img"
              />
              <div className="experience-badge">
                <span className="exp-years">10+</span>
                <span className="exp-text">Years of Trusted Trading Partnerships</span>
              </div>
            </div>

            {/* Supporting Commercial Image */}
            <div className="about-sub-single">
              <div className="sub-img-box">
                <img src={logisticsImg} alt="Commercial Distribution and Logistics Network" />
                <div className="sub-img-caption">
                  <span>Wholesale Distribution & Logistics Fleet</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Content & Statistic Cards */}
          <div className="about-content-column">
            <div className="entity-tag">
              <span className="entity-name">Registered Commercial Trading Enterprise</span>
            </div>

            <h3 className="about-heading">
              Your Reliable Commercial <span className="text-gold">Trading Partner</span>
            </h3>

            <p className="about-paragraph">
              <strong>P2V Traders</strong> is a verified commercial trading enterprise based in Kilalipatti, Thoothukudi, Tamil Nadu. Over the past decade, we have established ourselves as a reliable trading firm, specializing in seamless wholesale and retail distribution, ethical business dealings, and structured partner fulfillment across South India.
            </p>

            {/* Structured Statistic Cards Grid */}
            <div className="about-stats-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-detail">{stat.detail}</div>
                </div>
              ))}
            </div>

            {/* Core Strategic Pillars */}
            <div className="about-pillars-grid">
              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </div>
                <div>
                  <h4 className="pillar-title">Commercial Integrity</h4>
                  <p className="pillar-desc">Strict statutory compliance, verified billing, and transparent corporate ethics.</p>
                </div>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="pillar-title">Reliable Logistics</h4>
                  <p className="pillar-desc">Streamlined procurement, structured warehousing, and dependable regional delivery.</p>
                </div>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="pillar-title">Mutual Growth</h4>
                  <p className="pillar-desc">Tailored commercial supply terms designed to support retail partners and businesses.</p>
                </div>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                </div>
                <div>
                  <h4 className="pillar-title">Regional Distribution</h4>
                  <p className="pillar-desc">Direct wholesale supply and transit coordination across all districts of Tamil Nadu.</p>
                </div>
              </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="vision-mission-wrap">
              <div className="vm-box vision-box">
                <div className="vm-header">
                  <span className="vm-tag">Our Vision</span>
                </div>
                <p className="vm-text">
                  To be a leading commercial trading enterprise recognized for dependable wholesale and retail solutions, operational excellence, and enduring business trust.
                </p>
              </div>

              <div className="vm-box mission-box">
                <div className="vm-header">
                  <span className="vm-tag">Our Mission</span>
                </div>
                <p className="vm-text">
                  To empower trade partners through verified commercial integrity, robust supply-chain reliability, and competitive trading terms that drive sustained mutual growth.
                </p>
              </div>
            </div>

            <div className="about-action-row">
              <a href="#contact" className="btn btn-gold">
                Initiate Trade Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
