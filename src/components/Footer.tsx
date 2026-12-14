import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, Globe } from 'lucide-react';
import { companyInfo } from '../data/westlineContent';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="wl-footer-root">
      <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* ── Horizontal Brand Bar ── */}
        <div className="wl-footer-brand-bar">
          <div className="wl-footer-brand-group">
            <Link to="/" className="wl-footer-brand-anchor">
              <div style={{ background: '#FFFFFF', borderRadius: '10px', padding: '6px 8px', display: 'inline-flex', alignItems: 'center' }}>
                <img src={logo} alt="Westline Property Management LLC Logo" style={{ height: '32px', width: 'auto' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  WEST<span style={{ color: '#4ADE80' }}>LINE</span> PROPERTY MANAGEMENT LLC
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#A8A29E', letterSpacing: '0.08em' }}>
                  LANDSCAPING &amp; OUTDOOR PROPERTY CARE
                </span>
              </div>
            </Link>
            <p style={{ fontSize: '0.875rem', color: '#A8A29E', lineHeight: 1.55, maxWidth: '520px', margin: 0 }}>
              {companyInfo.tagline}
            </p>
          </div>

          <div className="wl-footer-contacts">
            <div className="wl-footer-contact-row">
              <MapPin size={16} color="#4ADE80" />
              <span>{companyInfo.address}</span>
            </div>
            <div className="wl-footer-contact-row">
              <Mail size={16} color="#4ADE80" />
              <a href={`mailto:${companyInfo.email}`} className="wl-footer-link-light">
                {companyInfo.email}
              </a>
            </div>
            <div className="wl-footer-contact-row">
              <Globe size={16} color="#4ADE80" />
              <span>{companyInfo.domain}</span>
            </div>
          </div>
        </div>

        {/* ── 2 Clean Columns: Service Areas & Assurance ── */}
        <div className="wl-footer-columns">
          <div>
            <h4 className="wl-footer-heading">Service Areas (Antelope Valley)</h4>
            <p style={{ fontSize: '0.875rem', color: '#A8A29E', marginBottom: '14px' }}>
              Serving residential and commercial properties across the High Desert:
            </p>
            <ul className="wl-footer-area-list">
              <li>• Lancaster • Quartz Hill • Westside</li>
              <li>• Palmdale • Rancho Vista • Anaverde</li>
              <li>• Rosamond • Littlerock • Pearblossom</li>
              <li>• Acton • Agua Dulce • Leona Valley</li>
              <li>• Lake Los Angeles • Sun Village</li>
            </ul>
          </div>

          <div>
            <h4 className="wl-footer-heading">Contractor Assurance</h4>
            <div className="wl-assurance-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', fontWeight: 700, fontSize: '0.95rem', marginBottom: '8px' }}>
                <ShieldCheck size={20} color="#4ADE80" />
                <span>Licensed &amp; Insured California Grounds Care</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#A8A29E', lineHeight: 1.55, margin: '0 0 14px' }}>
                Dedicated crews delivering dependable lawn maintenance, desert-smart xeriscaping, and documented property cleanups.
              </p>
              <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '12px 14px', fontSize: '0.825rem', color: '#E7E5E4' }}>
                Questions or estimate requests? Email us anytime at{' '}
                <a href={`mailto:${companyInfo.email}`} style={{ color: '#4ADE80', fontWeight: 700, textDecoration: 'none' }}>
                  {companyInfo.email}
                </a>.
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Legal Strip ── */}
        <div className="wl-footer-bottom">
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} {companyInfo.name}. Lancaster, CA. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/privacy" className="wl-footer-legal-link">Privacy &amp; SMS Policy</Link>
            <span style={{ color: '#57534E' }}>•</span>
            <Link to="/contact" className="wl-footer-legal-link">Contact Dispatch</Link>
          </div>
        </div>

      </div>

      <style>{`
        .wl-footer-root {
          background-color: #111C16;
          color: #A8A29E;
          padding: 56px 0 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .wl-footer-brand-bar {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-bottom: 36px;
          margin-bottom: 36px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        @media (min-width: 900px) {
          .wl-footer-brand-bar {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .wl-footer-brand-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wl-footer-brand-anchor {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }
        .wl-footer-contacts {
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 0.875rem;
          color: #E7E5E4;
        }
        @media (min-width: 600px) {
          .wl-footer-contacts {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 20px;
          }
        }
        .wl-footer-contact-row {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .wl-footer-link-light {
          color: #FFFFFF;
          font-weight: 600;
          text-decoration: none;
        }
        .wl-footer-link-light:hover {
          color: #4ADE80;
        }
        .wl-footer-columns {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
          margin-bottom: 40px;
        }
        @media (min-width: 768px) {
          .wl-footer-columns {
            grid-template-columns: 1.2fr 1fr;
            gap: 48px;
          }
        }
        .wl-footer-heading {
          font-size: 1.05rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 14px;
        }
        .wl-footer-area-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 0.875rem;
          color: #D6D3D1;
        }
        .wl-assurance-box {
          background-color: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 20px;
        }
        .wl-footer-bottom {
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 0.8125rem;
          color: #78716C;
        }
        @media (min-width: 768px) {
          .wl-footer-bottom {
            flex-direction: row;
          }
        }
        .wl-footer-legal-link {
          color: #A8A29E;
          text-decoration: none;
        }
        .wl-footer-legal-link:hover {
          color: #4ADE80;
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
}
