import { useEffect } from 'react';

export default function PolicyModal({ isOpen, type, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-badge">Official Policy</span>
            <h3 className="modal-title">
              {type === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
            </h3>
            <p className="modal-subtitle">
              MEENAKSHI SUNDARAM PRABHAHARAN - VISALATCHI TRADERS - P2V TRADERS
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {type === 'terms' ? (
            <div className="policy-content">
              <h4>1. Commercial Scope & Acceptance</h4>
              <p>
                These Terms and Conditions govern all commercial trade inquiries, wholesale procurement, and business transactions with <strong>MEENAKSHI SUNDARAM PRABHAHARAN - VISALATCHI TRADERS - P2V TRADERS</strong> (GSTIN: <code>33BNEPP6223N2ZQ</code>), having its registered office at 83A/3, K. Duraisamypuram West Street, Kilalipatti, Thoothukudi, Tamil Nadu - 628502.
              </p>

              <h4>2. Statutory & Commercial Compliance</h4>
              <p>
                As a registered trading enterprise, P2V Traders conducts all operations in strict compliance with applicable commercial regulations, state trade mandates, and statutory directives. Invoicing and logistics documentation strictly adhere to GST standards.
              </p>

              <h4>3. Pricing, Procurement & Confirmations</h4>
              <p>
                All wholesale quotations, consignment rates, and stock availability are subject to written confirmation at the time of order placement. Invoices are generated in complete alignment with statutory GST guidelines and transport transit rules.
              </p>

              <h4>4. Logistics & Regional Transit</h4>
              <p>
                Commercial dispatches across Tamil Nadu and South India are coordinated via certified transport parcel agencies adhering to standard industrial transit norms. Consignees are responsible for receiving and inspecting deliveries at designated regional transit points.
              </p>

              <h4>5. Jurisdiction</h4>
              <p>
                Any legal dispute arising from transactions with P2V Traders shall be subject to the exclusive jurisdiction of the competent courts of Thoothukudi district, Tamil Nadu.
              </p>
            </div>
          ) : (
            <div className="policy-content">
              <h4>1. Commitment to Privacy</h4>
              <p>
                <strong>MEENAKSHI SUNDARAM PRABHAHARAN - VISALATCHI TRADERS - P2V TRADERS</strong> is committed to safeguarding any contact details, business data, or communications shared with us.
              </p>

              <h4>2. Information We Collect</h4>
              <p>
                We only collect basic commercial contact information provided voluntarily by you when you reach out via our website, telephone (+91 9488552684), or WhatsApp, such as your name, business name, contact phone number, and commercial inquiry requirements.
              </p>

              <h4>3. Use of Information</h4>
              <p>
                Your contact details are strictly utilized to:
              </p>
              <ul>
                <li>Respond to your wholesale and retail commercial trading inquiries</li>
                <li>Provide accurate pricing estimates and commercial confirmations</li>
                <li>Coordinate logistics and delivery fulfillment for confirmed trade orders</li>
              </ul>

              <h4>4. Non-Disclosure & Security</h4>
              <p>
                We do not sell, rent, or share your contact information with unauthorized third parties. Information is only shared with approved logistics services solely for consignment delivery.
              </p>

              <h4>5. Contact Our Desk</h4>
              <p>
                For any privacy questions or requests to update your business records, please contact us directly at <strong>+91 9488552684</strong>.
              </p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-gold" onClick={onClose}>
            Understood & Close
          </button>
        </div>
      </div>
    </div>
  );
}
