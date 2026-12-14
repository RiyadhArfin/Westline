import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Clock, CheckCircle2, ArrowRight, Sprout } from 'lucide-react';
import { companyInfo } from '../data/westlineContent';
import landscapeTeam from '../assets/images/landscape-team.jpg';

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#1C1917', paddingBottom: '72px' }}>
      
      {/* Hero */}
      <section style={{ padding: '48px 0 64px', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            <div>
              <div className="badge-sage" style={{ marginBottom: '16px' }}>
                <Sprout size={14} /> ABOUT WESTLINE PROPERTY MANAGEMENT LLC
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.1rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.15, marginBottom: '18px' }}>
                Clean Curb Appeal. Desert-Smart Care. Local to Lancaster.
              </h1>
              <p style={{ fontSize: '1.1rem', color: '#57534E', lineHeight: 1.65, marginBottom: '24px' }}>
                Based at {companyInfo.address}, we help homeowners, landlords, and commercial property managers across the Antelope Valley maintain thriving lawns, efficient irrigation, and code-compliant outdoor spaces.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '28px' }}>
                <span className="badge-stone"><ShieldCheck size={14} color="#15803D" /> Licensed &amp; Insured</span>
                <span className="badge-stone"><MapPin size={14} color="#15803D" /> Lancaster &amp; Antelope Valley</span>
                <span className="badge-stone"><Clock size={14} color="#15803D" /> Mon–Fri 9:00 AM – 5:00 PM</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to="/get-quote" className="btn-forest">
                  Get a Free Estimate <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-outline-charcoal">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="botanical-card" style={{ padding: '12px' }}>
              <img
                src={landscapeTeam}
                alt="Westline outdoor landscaping and turf care in Lancaster, CA"
                style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.4rem)', fontWeight: 800, color: '#1C1917', marginBottom: '12px' }}>
              Why Property Owners Choose Westline
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#57534E', margin: 0 }}>
              Built for California’s High Desert climate with punctual crews and clear photo reporting.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              {
                title: 'Antelope Valley Climate Expertise',
                desc: 'We understand High Desert winds, heat, and water conservation — designing and maintaining yards that stay clean year-round.',
              },
              {
                title: 'Photo-Documented Visits',
                desc: 'Every cleanup, trim, or make-ready visit includes crisp before-and-after photos sent straight to your inbox.',
              },
              {
                title: 'Clear, Itemized Estimates',
                desc: 'Competitive pricing with zero surprise add-ons. You approve the scope before our crew gets to work.',
              },
            ].map((item, idx) => (
              <div key={idx} className="botanical-card" style={{ padding: '28px' }}>
                <CheckCircle2 size={24} color="#15803D" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.925rem', color: '#57534E', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office & Hours */}
      <section style={{ padding: '64px 0 0' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ background: '#14241B', color: '#FFFFFF', borderRadius: '24px', padding: '40px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '10px' }}>
                Ready to schedule a walkthrough?
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#D6D3D1', lineHeight: 1.6, margin: 0 }}>
                Office: {companyInfo.address}<br />
                Hours: Monday – Friday: 9:00 AM – 5:00 PM<br />
                Email: {companyInfo.email}
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <Link to="/get-quote" style={{ background: '#FFFFFF', color: '#14241B', fontWeight: 700, padding: '14px 28px', borderRadius: '9999px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Request Free Estimate <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
