import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        <div className="footer-top">
          <div className="brand-box text-left">
            <a href="#home" className="footer-logo">
              <span className="logo-emoji-footer">📦⚡</span>
              <div className="logo-text-footer">
                <span className="logo-main-footer">Kriya Jastip</span>
                <span className="logo-sub-footer">KRIYA WEB STUDIO</span>
              </div>
            </a>
            <p className="brand-desc-footer">
              Custom web engineering tailored specifically for international shoppers, travelers, and boutique importers. 
            </p>
          </div>

          <div className="footer-links-box text-left">
            <h4>Quick Links</h4>
            <ul className="links-list-footer">
              <li><a href="#home">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#trial">Start Trial</a></li>
            </ul>
          </div>

          <div className="footer-contact-box text-left">
            <h4>Contact Studio</h4>
            <p>For custom domain mappings, design custom requests, or general inquiries:</p>
            <a href="https://wa.me/6281289653355" target="_blank" rel="noopener noreferrer" className="footer-wa-btn btn">
              💬 WhatsApp Developer
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="divider-footer"></div>
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} Kriya Jastip. All Rights Reserved.</p>
            <p className="creator-credit">
              Designed & Developed by <a href="https://kriya.web.id" target="_blank" rel="noopener noreferrer">Kriya Web Studio</a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
