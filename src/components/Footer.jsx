import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🍱</span>
              <span className="logo-text">Tiffinbox</span>
            </div>
            <p className="footer-description">
              Bringing homemade goodness to your doorstep, one meal at a time. 
              Fresh, healthy, and delicious tiffin service for everyone.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="WhatsApp">💬</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#plans">Plans</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#subscribe">Subscribe</a></li>
              <li><a href="#customize">Customize Menu</a></li>
              <li><a href="#bulk-orders">Bulk Orders</a></li>
              <li><a href="#corporate">Corporate Plans</a></li>
              <li><a href="#gift">Gift Cards</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>📞 +91 98765 43210</li>
              <li>📧 hello@tiffinbox.com</li>
              <li>📍 Mumbai, Maharashtra, India</li>
              <li>🕒 Mon-Sun: 7 AM - 10 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Tiffinbox. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
            <span>•</span>
            <a href="#refund">Refund Policy</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: linear-gradient(135deg, var(--text-dark) 0%, var(--secondary) 100%);
          color: var(--white);
          padding: var(--spacing-3xl) 0 var(--spacing-lg);
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: var(--spacing-2xl);
          margin-bottom: var(--spacing-2xl);
          padding-bottom: var(--spacing-2xl);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-section h4 {
          font-size: 1.125rem;
          margin-bottom: var(--spacing-md);
          color: var(--white);
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: var(--spacing-sm);
        }

        .logo-icon {
          font-size: 1.75rem;
        }

        .footer-description {
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.7;
          margin-bottom: var(--spacing-md);
        }

        .footer-social {
          display: flex;
          gap: var(--spacing-sm);
        }

        .footer-social a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          transition: all var(--transition-base);
        }

        .footer-social a:hover {
          background: var(--primary);
          transform: translateY(-4px);
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-section ul li {
          margin-bottom: var(--spacing-sm);
        }

        .footer-section ul li a {
          color: rgba(255, 255, 255, 0.7);
          transition: color var(--transition-fast);
        }

        .footer-section ul li a:hover {
          color: var(--white);
          padding-left: 4px;
        }

        .footer-contact li {
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: var(--spacing-sm);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--spacing-sm);
        }

        .footer-bottom p {
          color: rgba(255, 255, 255, 0.5);
          margin: 0;
        }

        .footer-links {
          display: flex;
          gap: var(--spacing-sm);
          align-items: center;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.875rem;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--white);
        }

        .footer-links span {
          color: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 1024px) {
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer