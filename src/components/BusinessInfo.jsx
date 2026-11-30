import { useState } from 'react';

export default function BusinessInfo() {
  const [copiedKey, setCopiedKey] = useState(null);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2500);
  };

  const businessCards = [
    {
      id: 'entity',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      ),
      badge: 'Copyright',
      title: 'Official Business Name',
      primaryText: 'MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS',
      secondaryText: 'Commercial Trading Brand: P2V TRADERS',
      copyable: true,
      copyValue: 'MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS'
    },
    {
      id: 'gst',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <polyline points="9 12 11 14 15 10"></polyline>
        </svg>
      ),
      badge: 'Tax Registration',
      title: 'Goods & Services Tax (GSTIN)',
      primaryText: 'MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS',
      secondaryText: 'Official GSTIN: 33BNEPP6223N2ZQ • State: Tamil Nadu (Code 33)',
      copyable: true,
      copyValue: '33BNEPP6223N2ZQ'
    },
    {
      id: 'address',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      ),
      badge: 'Principal Place of Business',
      title: 'Registered Office Address',
      primaryText: '83A/3, K. Duraisamypuram West Street, Kilalipatti, Thoothukudi, Tamil Nadu - 628502',
      secondaryText: 'District: Thoothukudi • Pincode: 628502 • South India',
      copyable: true,
      copyValue: '83A/3, K. Duraisamypuram West Street, Kilalipatti, Thoothukudi, Tamil Nadu - 628502'
    },
    {
      id: 'contact',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
      badge: 'Direct Communication',
      title: 'Official Contact Desk',
      primaryText: '+91 9488552684',
      secondaryText: 'Direct telephone & WhatsApp line for wholesale procurement and commercial trade inquiries',
      actionUrl: 'tel:+919488552684',
      actionLabel: 'Call 9488552684'
    },
    {
      id: 'scope',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      ),
      badge: 'Commercial Scope',
      title: 'Wholesale & Retail Trading Network',
      primaryText: 'Commercial Trading & Regional Distribution',
      secondaryText: 'Serving retail stores, commercial buyers, and event procurement across Tamil Nadu and South India',
      copyable: false
    },
    {
      id: 'status',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      ),
      badge: 'Enterprise Status',
      title: 'Statutory Verification & Tax Compliance',
      primaryText: 'Active Commercial Trading Establishment',
      secondaryText: 'Strict compliance with Indian commerce laws, GST filing regulations, and transparent commercial invoicing',
      copyable: false
    }
  ];

  return (
    <section id="business-info" className="section-wrapper business-info-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Verified Credentials</span>
          <h2 className="section-title">
            Official Business <span className="text-gold">Information</span>
          </h2>
          <p className="section-subtitle">
            Authentic statutory registration, taxation identity, and registered establishment details for transparent commercial partnership.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="info-callout-banner">
          <div className="callout-left">
            <div className="callout-shield">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <div>
              <h3 className="callout-title">Verified Commercial Establishment</h3>
              <p className="callout-text">
                P2V Traders is a legitimate, GST-registered trading enterprise operating under strict adherence to all statutory trade regulations, commercial compliance, and ethical business practices.
              </p>
            </div>
          </div>
          <div className="callout-right">
            <div className="gst-quick-box">
              <span className="gst-quick-label">Copyright</span>
              <span className="gst-quick-legal" style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--midnight-navy)', lineHeight: 1.35, marginBottom: '0.35rem' }}>
                MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS
              </span>
              <span className="gst-quick-label">Official GSTIN</span>
              <strong className="gst-quick-code">33BNEPP6223N2ZQ</strong>
              <button
                className="btn btn-sm btn-gold copy-btn"
                onClick={() => copyToClipboard('33BNEPP6223N2ZQ', 'banner-gst')}
              >
                {copiedKey === 'banner-gst' ? '✓ Copied' : 'Copy GSTIN'}
              </button>
            </div>
          </div>
        </div>

        {/* Business Cards Grid */}
        <div className="business-cards-grid">
          {businessCards.map((card) => (
            <div key={card.id} className="biz-card">
              <div className="biz-card-header">
                <div className="biz-icon-box">{card.icon}</div>
                <span className="biz-badge">{card.badge}</span>
              </div>

              <h4 className="biz-title">{card.title}</h4>
              <p className="biz-primary">{card.primaryText}</p>
              <p className="biz-secondary">{card.secondaryText}</p>

              <div className="biz-card-footer">
                {card.copyable && (
                  <button
                    className="biz-action-btn"
                    onClick={() => copyToClipboard(card.copyValue, card.id)}
                    aria-label={`Copy ${card.title}`}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span>{copiedKey === card.id ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
                  </button>
                )}

                {card.actionUrl && (
                  <a href={card.actionUrl} className="biz-action-btn action-link">
                    <span>{card.actionLabel}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
