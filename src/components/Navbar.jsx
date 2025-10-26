import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <span className="logo-icon">🍱</span>
            <span className="logo-text">Tiffinbox</span>
          </div>

          <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => scrollToSection('features')}>Features</a>
            <a href="#menu" onClick={() => scrollToSection('menu')}>Menu</a>
            <a href="#plans" onClick={() => scrollToSection('plans')}>Plans</a>
            <a href="#testimonials" onClick={() => scrollToSection('testimonials')}>Reviews</a>
            <a href="#faq" onClick={() => scrollToSection('faq')}>FAQ</a>
          </div>

          <div className="navbar-actions">
            <button className="btn btn-primary">Order Now</button>
          </div>

          <button 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: var(--white);
          transition: all var(--transition-base);
          border-bottom: 1px solid transparent;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-md);
          border-bottom: 1px solid var(--border-light);
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-md) 0;
          gap: var(--spacing-lg);
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-dark);
          cursor: pointer;
          transition: transform var(--transition-fast);
        }

        .navbar-logo:hover {
          transform: scale(1.05);
        }

        .logo-icon {
          font-size: 1.75rem;
          animation: float 3s ease-in-out infinite;
        }

        .logo-text {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          flex: 1;
          justify-content: center;
        }

        .navbar-links a {
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-dark);
          position: relative;
          transition: color var(--transition-fast);
        }

        .navbar-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width var(--transition-base);
        }

        .navbar-links a:hover {
          color: var(--primary);
        }

        .navbar-links a:hover::after {
          width: 100%;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .mobile-menu-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }

        .mobile-menu-toggle span {
          width: 25px;
          height: 2px;
          background: var(--text-dark);
          transition: all var(--transition-base);
          border-radius: 2px;
        }

        .mobile-menu-toggle.active span:nth-child(1) {
          transform: rotate(45deg) translateY(10px);
        }

        .mobile-menu-toggle.active span:nth-child(2) {
          opacity: 0;
        }

        .mobile-menu-toggle.active span:nth-child(3) {
          transform: rotate(-45deg) translateY(-10px);
        }

        @media (max-width: 768px) {
          .navbar-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 70%;
            max-width: 300px;
            height: 100vh;
            background: var(--white);
            flex-direction: column;
            justify-content: flex-start;
            padding: 5rem var(--spacing-lg) var(--spacing-lg);
            box-shadow: var(--shadow-xl);
            transition: right var(--transition-base);
          }

          .navbar-links.active {
            right: 0;
          }

          .navbar-links a {
            width: 100%;
            padding: var(--spacing-sm) 0;
            border-bottom: 1px solid var(--border-light);
          }

          .mobile-menu-toggle {
            display: flex;
          }

          .navbar-actions {
            display: none;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar