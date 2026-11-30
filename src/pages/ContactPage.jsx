import { useState } from 'react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    category: 'Wholesale Commercial Procurement',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) {
      alert('Please provide your Name and Contact Phone Number.');
      return;
    }
    const text = encodeURIComponent(
      `Hello P2V Traders,\n\nName/Firm: ${formState.name}\nContact Number: ${formState.phone}\nInquiry Type: ${formState.category}\nMessage: ${formState.message || 'I would like to inquire about commercial trading opportunities and wholesale supply terms.'}`
    );
    window.open(`https://wa.me/919488552684?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="ivory-page-wrapper">
      <div className="container">
        {/* Ivory Page Header */}
        <div className="ivory-page-header">
          <span className="ivory-badge">Official Communication Desk</span>
          <h1 className="ivory-page-title">
            Contact <span style={{ color: 'var(--royal-purple)' }}>P2V TRADERS</span>
          </h1>
          <p className="ivory-page-subtitle">
            Connect directly with our commercial trading desk for wholesale procurement, retail trade supply, and regional transport consignment arrangements.
          </p>
        </div>

        {/* 2-Column Ivory Layout */}
        <div className="contact-ivory-grid">
          {/* Left Column: Official Contact Information */}
          <div className="contact-info-card-ivory">
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--midnight-navy)', marginBottom: '0.5rem' }}>
              Official Business Details
            </h2>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-on-ivory-muted)', marginBottom: '1.75rem', lineHeight: '1.6' }}>
              Direct contact desk for verified commercial inquiries and partnership coordination.
            </p>

            {/* Clickable Phone / WhatsApp */}
            <div className="contact-item-ivory">
              <div className="contact-icon-ivory">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div>
                <span className="contact-item-lbl">Telephone (Click to Call)</span>
                <div className="contact-item-val">
                  <a href="tel:+919488552684">+91 9488552684</a>
                </div>
                <p className="contact-item-desc">Available for direct phone calls and WhatsApp messaging</p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="contact-item-ivory">
              <div className="contact-icon-ivory">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div>
                <span className="contact-item-lbl">Business Operating Hours</span>
                <div className="contact-item-val" style={{ fontSize: '0.975rem' }}>
                  Mon - Sat: 9:00 AM - 8:00 PM IST
                </div>
                <p className="contact-item-desc">Sunday: Prior appointment / urgent consignment dispatch only</p>
              </div>
            </div>

            {/* Complete Business Address */}
            <div className="contact-item-ivory">
              <div className="contact-icon-ivory">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div>
                <span className="contact-item-lbl">Complete Registered Business Address</span>
                <address className="contact-item-val" style={{ fontStyle: 'normal', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  83A/3, K. Duraisamypuram West Street,<br />
                  Kilalipatti, Thoothukudi,<br />
                  Tamil Nadu – 628502.
                </address>
                <p className="contact-item-desc">Thoothukudi District • South India</p>
              </div>
            </div>

            {/* GSTIN */}
            <div className="contact-item-ivory">
              <div className="contact-icon-ivory">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 12 11 14 15 10"></polyline>
                </svg>
              </div>
              <div>
                <span className="contact-item-lbl">Copyright</span>
                <div className="contact-item-val" style={{ fontSize: '0.92rem', marginBottom: '0.35rem', lineHeight: '1.4' }}>
                  MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS
                </div>
                <span className="contact-item-lbl">Official GSTIN (Tamil Nadu)</span>
                <div className="contact-item-val" style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>
                  33BNEPP6223N2ZQ
                </div>
                <p className="contact-item-desc">State Jurisdiction: Tamil Nadu (Code 33)</p>
              </div>
            </div>

            {/* Quick Action Dial Buttons */}
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
              <a href="tel:+919488552684" className="btn btn-gold" style={{ flex: '1 1 auto', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>Call 9488552684</span>
              </a>

              <a
                href="https://wa.me/919488552684?text=Hello%20P2V%20Traders,%20I%20would%20like%20to%20inquire%20about%20commercial%20trading%20and%20business%20partnerships."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ flex: '1 1 auto', justifyContent: 'center' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Commercial Inquiry Form on Ivory Card */}
          <div className="contact-form-card-ivory">
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--midnight-navy)', marginBottom: '0.5rem' }}>
              Submit Commercial Trade Inquiry
            </h2>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-on-ivory-muted)', marginBottom: '1.75rem', lineHeight: '1.6' }}>
              Fill out your procurement specifications below to transmit directly to our trade desk.
            </p>

            {submitted && (
              <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', color: '#166534', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong>Inquiry Initiated!</strong>
                  <p style={{ margin: 0, fontSize: '0.875rem' }}>Your inquiry details are forwarded to our WhatsApp trade desk. We look forward to connecting with you.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleWhatsAppSend}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div>
                  <label htmlFor="name" className="ivory-input-label">
                    Your Name / Business Name <span style={{ color: '#DC2626' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh / Sri Enterprises"
                    className="ivory-form-control"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="ivory-input-label">
                    Contact Phone Number <span style={{ color: '#DC2626' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className="ivory-form-control"
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="category" className="ivory-input-label">
                  Trading Requirement Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formState.category}
                  onChange={handleChange}
                  className="ivory-form-control"
                >
                  <option value="Wholesale Commercial Procurement">Wholesale Commercial Procurement</option>
                  <option value="Retail Distribution Supply">Retail Distribution Supply</option>
                  <option value="Commercial Trade Partnership">Commercial Trade Partnership</option>
                  <option value="Bulk Consignment Booking">Bulk Consignment Booking</option>
                  <option value="General Commercial Inquiry">General Commercial Inquiry</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <label htmlFor="message" className="ivory-input-label">
                  Requirement Details / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Specify order volume, intended dispatch location, or commercial inquiries..."
                  className="ivory-form-control"
                  style={{ resize: 'vertical' }}
                ></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-gold" style={{ flex: '1 1 auto', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
                  </svg>
                  <span>Submit Inquiry via WhatsApp</span>
                </button>

                <a href="tel:+919488552684" className="btn btn-secondary" style={{ flex: '1 1 auto', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>Direct Call Desk</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
