import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';

import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-layout">
        {/* Navy Header & Navigation */}
        <Navbar />

        {/* Dynamic Route Content */}
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Common Navy Footer with Full Legal Name, GST, Copyright 2026, and 5 Page Links */}
        <Footer />

        {/* Floating Quick Action Dial */}
        <aside className="floating-quick-contact" aria-label="Quick Commercial Communication">
          <a
            href="https://wa.me/919488552684?text=Hello%20P2V%20Traders,%20I%20would%20like%20to%20inquire%20about%20commercial%20trading%20and%20business%20partnerships."
            target="_blank"
            rel="noopener noreferrer"
            className="float-btn float-whatsapp"
            aria-label="Chat directly on WhatsApp with P2V Traders"
            title="WhatsApp Inquiry"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.529 1.761.782 2.791.782h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.768-5.765-5.768zm3.375 8.163c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.12-.49-1.823-.718-2.986-2.56-3.076-2.68-.09-.12-.74-1.009-.74-1.926 0-.916.48-1.365.65-1.554.17-.189.37-.236.495-.236.124 0 .248.001.356.006.114.006.267-.043.418.318.155.371.533 1.298.58 1.393.047.095.078.207.016.332-.063.125-.094.204-.187.312-.093.109-.196.244-.28.328-.093.093-.19.195-.082.38.109.186.482.796 1.034 1.288.71.633 1.309.829 1.495.922.186.094.296.079.406-.048.11-.126.467-.544.592-.731.125-.187.25-.156.42-.094.172.062 1.09.514 1.277.608.187.093.312.14.359.218.046.078.046.452-.098.857z"/>
            </svg>
            <span className="float-tooltip">Chat with us</span>
          </a>

          <a
            href="tel:+919488552684"
            className="float-btn float-call"
            aria-label="Direct Call P2V Traders"
            title="Direct Call"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span className="float-tooltip">Call: 9488552684</span>
          </a>
        </aside>
      </div>
    </Router>
  );
}

export default App;
