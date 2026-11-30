import { useState } from 'react';

export default function Contact() {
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
    <section id="contact" className="section-wrapper contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">
            Contact <span className="text-gold">P2V Traders</span>
          </h2>
          <p className="section-subtitle">
            Have questions regarding wholesale commercial trade, partner supply, or consignment bookings? Contact our desk directly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details & Direct Cards */}
          <div className="contact-info-column">
            <div className="contact-card primary-contact-card">
              <h3 className="contact-card-heading">Direct Contact Information</h3>
              <p className="contact-card-sub">
                Official contact desk for <strong>MEENAKSHI SUNDARAM PRABHAHARAN - VISALATCHI TRADERS - P2V TRADERS</strong>.
              </p>

              <div className="contact-detail-items">
                {/* Phone Item */}
                <div className="detail-item">
                  <div className="detail-icon phone-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <span className="detail-label">Official Phone Support (Direct Call / WhatsApp)</span>
                    <a href="tel:+919488552684" className="detail-link phone-link">
                      +91 9488552684
                    </a>
                    <span className="detail-note">Available Mon - Sat for commercial trade & partner inquiries</span>
                  </div>
                </div>

                {/* Address Item */}
                <div className="detail-item">
                  <div className="detail-icon location-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <span className="detail-label">Registered Office & Trading Establishment</span>
                    <address className="detail-address">
                      83A/3, K. Duraisamypuram West Street,<br />
                      Kilalipatti, Thoothukudi,<br />
                      Tamil Nadu - 628502.
                    </address>
                  </div>
                </div>

                {/* GST Item */}
                <div className="detail-item">
                  <div className="detail-icon gst-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      <polyline points="9 12 11 14 15 10"></polyline>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <span className="detail-label">Copyright</span>
                    <span className="detail-legal-entity">
                      MEENAKSHI SUNDARAM PRABHAHARAN-VISALATCHI TRADERS-P2V TRADERS
                    </span>
                    <span className="detail-label" style={{ marginTop: '0.5rem' }}>Official Registered GSTIN</span>
                    <span className="detail-code">33BNEPP6223N2ZQ</span>
                  </div>
                </div>
              </div>

              {/* Quick Contact Buttons Row */}
              <div className="quick-contact-actions">
                <a href="tel:+919488552684" className="btn btn-gold">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>Call 9488552684</span>
                </a>

                <a
                  href="https://wa.me/919488552684?text=Hello%20P2V%20Traders,%20I%20would%20like%20to%20inquire%20about%20commercial%20trading%20and%20business%20partnerships."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="contact-form-column">
            <div className="inquiry-form-card">
              <div className="form-header">
                <span className="form-tag">Quick Inquiry</span>
                <h3 className="form-title">Submit Commercial Inquiry</h3>
                <p className="form-subtitle">
                  Specify your trading requirements below to connect directly with our desk via WhatsApp or phone.
                </p>
              </div>

              {submitted && (
                <div className="form-success-banner">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <div>
                    <strong>Inquiry Prepared!</strong>
                    <p>Your message has been initiated. You can also reach our desk directly at +91 9488552684.</p>
                  </div>
                </div>
              )}

              <form className="inquiry-form" onSubmit={handleWhatsAppSend}>
                <div className="form-row-2col">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name / Business Name <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar / Sri Enterprises"
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Contact Phone Number <span className="req-star">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="form-control"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="category" className="form-label">
                    Trading Requirement Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formState.category}
                    onChange={handleChange}
                    className="form-control form-select"
                  >
                    <option value="Wholesale Commercial Procurement">Wholesale Commercial Procurement</option>
                    <option value="Retail Distribution Supply">Retail Distribution Supply</option>
                    <option value="Commercial Trade Partnership">Commercial Trade Partnership</option>
                    <option value="Bulk Consignment Booking">Bulk Consignment Booking</option>
                    <option value="General Commercial Inquiry">General Commercial Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Requirement Details / Notes
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Specify volume requirements, delivery destination, or commercial questions..."
                    className="form-control form-textarea"
                  ></textarea>
                </div>

                <div className="form-action-buttons">
                  <button
                    type="submit"
                    className="btn btn-gold form-submit-btn"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
                    </svg>
                    <span>Send via WhatsApp</span>
                  </button>

                  <a
                    href="tel:+919488552684"
                    className="btn btn-secondary form-submit-btn"
                  >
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
    </section>
  );
}
