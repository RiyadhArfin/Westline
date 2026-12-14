import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';
import { companyInfo } from '../data/westlineContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* ── Top Utility Strip ── */}
      <div className="wl-top-strip">
        <div className="wl-container wl-top-strip-inner">
          <div className="wl-utility-group">
            <span className="wl-utility-item">
              <MapPin size={14} color="#4ADE80" />
              <span>Lancaster, CA 93534</span>
            </span>
            <span className="wl-sep">|</span>
            <span className="wl-utility-item">
              <ShieldCheck size={14} color="#4ADE80" />
              <span>Licensed &amp; Insured Landscaping</span>
            </span>
          </div>

          <div className="wl-utility-group">
            <a href={`mailto:${companyInfo.email}`} className="wl-utility-link">
              <Mail size={14} color="#4ADE80" />
              <span>{companyInfo.email}</span>
            </a>
            <span className="wl-sep wl-desktop-only">·</span>
            <span className="wl-desktop-only" style={{ color: '#D6D3D1' }}>Mon–Fri 9:00 AM – 5:00 PM</span>
          </div>
        </div>
      </div>

      {/* ── Main Sticky Header (Pure White) ── */}
      <header className={`wl-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="wl-container wl-header-inner">
          
          <Link to="/" className="wl-brand" onClick={closeMobileMenu}>
            <img src={logo} alt="Westline Property Management LLC Logo" className="wl-logo-img" />
            <div className="wl-brand-col">
              <span className="wl-brand-name">
                WEST<span style={{ color: '#15803D' }}>LINE</span>
              </span>
              <span className="wl-brand-sub">LANDSCAPING &amp; OUTDOOR CARE</span>
            </div>
          </Link>

          <nav className="wl-nav-desktop">
            <Link to="/" className={`wl-nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/about" className={`wl-nav-link ${location.pathname === '/about' ? 'active' : ''}`}>
              About Us
            </Link>
            <Link to="/get-quote" className={`wl-nav-link ${location.pathname === '/get-quote' ? 'active' : ''}`}>
              Get a Quote
            </Link>
            <Link to="/contact" className={`wl-nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
              Contact
            </Link>
          </nav>

          <div className="wl-header-actions">
            <Link to="/get-quote" className="btn-forest wl-desktop-only" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              <span>Free Estimate</span>
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              className="wl-hamburger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`wl-mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="wl-mobile-drawer-inner">
            <Link to="/" className={`wl-mobile-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMobileMenu}>
              Home
            </Link>
            <Link to="/about" className={`wl-mobile-link ${location.pathname === '/about' ? 'active' : ''}`} onClick={closeMobileMenu}>
              About Us
            </Link>
            <Link to="/get-quote" className={`wl-mobile-link ${location.pathname === '/get-quote' ? 'active' : ''}`} onClick={closeMobileMenu}>
              Get a Quote
            </Link>
            <Link to="/contact" className={`wl-mobile-link ${location.pathname === '/contact' ? 'active' : ''}`} onClick={closeMobileMenu}>
              Contact
            </Link>
            <Link to="/get-quote" className="btn-forest" onClick={closeMobileMenu} style={{ width: '100%', marginTop: '8px' }}>
              <span>Request Free Estimate</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <style>{`
        .wl-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .wl-top-strip {
          background-color: #1C1917;
          color: #E7E5E4;
          font-size: 0.8125rem;
          padding: 8px 0;
        }
        .wl-top-strip-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .wl-utility-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .wl-utility-item, .wl-utility-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #E7E5E4;
          text-decoration: none;
        }
        .wl-utility-link:hover {
          color: #4ADE80;
        }
        .wl-sep {
          color: #57534E;
        }
        .wl-header {
          position: sticky;
          top: 0;
          z-index: 50;
          background-color: #FFFFFF;
          border-bottom: 1px solid #E7E5E4;
          transition: box-shadow 0.2s ease;
        }
        .wl-header.scrolled {
          box-shadow: 0 6px 24px rgba(28, 25, 23, 0.06);
        }
        .wl-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 74px;
        }
        .wl-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .wl-logo-img {
          height: 40px;
          width: auto;
          object-fit: contain;
        }
        .wl-brand-col {
          display: flex;
          flex-direction: column;
        }
        .wl-brand-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem;
          font-weight: 800;
          color: #1C1917;
          letter-spacing: -0.02em;
          line-height: 1.05;
        }
        .wl-brand-sub {
          font-size: 0.65rem;
          font-weight: 700;
          color: #78716C;
          letter-spacing: 0.08em;
          margin-top: 2px;
        }
        .wl-nav-desktop {
          display: none;
          align-items: center;
          gap: 28px;
        }
        .wl-nav-link {
          font-size: 0.95rem;
          font-weight: 600;
          color: #44403C;
          text-decoration: none;
          padding: 6px 0;
          border-bottom: 2px solid transparent;
          transition: color 0.15s ease, border-color 0.15s ease;
        }
        .wl-nav-link:hover, .wl-nav-link.active {
          color: #15803D;
          border-bottom-color: #15803D;
        }
        .wl-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .wl-hamburger {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid #E7E5E4;
          border-radius: 10px;
          padding: 8px;
          color: #1C1917;
          cursor: pointer;
        }
        .wl-desktop-only {
          display: none;
        }
        .wl-mobile-drawer {
          display: none;
          background: #FFFFFF;
          border-top: 1px solid #E7E5E4;
          padding: 16px 20px 24px;
        }
        .wl-mobile-drawer.open {
          display: block;
        }
        .wl-mobile-drawer-inner {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .wl-mobile-link {
          padding: 10px 12px;
          border-radius: 10px;
          font-weight: 600;
          color: #1C1917;
          text-decoration: none;
        }
        .wl-mobile-link.active {
          background-color: #F0FDF4;
          color: #15803D;
        }
        @media (min-width: 900px) {
          .wl-nav-desktop {
            display: flex;
          }
          .wl-desktop-only {
            display: inline-flex;
          }
          .wl-hamburger {
            display: none;
          }
          .wl-mobile-drawer.open {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
