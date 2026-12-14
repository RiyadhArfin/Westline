import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  Droplets,
  Trees,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Camera,
  DollarSign,
  ShieldCheck,
  Sparkles,
  ArrowDown,
  Leaf,
} from 'lucide-react';
import {
  companyInfo,
  lawnCareServices,
  desertIrrigationServices,
  cleanupMakeReadyServices,
  serviceAreas,
} from '../data/westlineContent';
import landscapeHero from '../assets/images/landscape-hero.jpg';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const pillarsRef = useRef<HTMLDivElement>(null);

  const scrollToPillars = () => {
    pillarsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTab = (idx: number) => {
    setActiveTab(idx);
    if (window.innerWidth < 960) {
      const el = document.getElementById(`wl-pillar-${idx}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#1C1917' }}>
      
      {/* ── 1. HERO SECTION (Pure White, Botanical Landscaping Style) ── */}
      <section style={{ padding: '48px 0 72px', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            
            <div>
              <div className="badge-sage" style={{ marginBottom: '18px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#15803D' }} />
                <span>Antelope Valley Landscaping &amp; Grounds Care</span>
              </div>

              <h1 style={{ fontSize: 'clamp(2.35rem, 5vw, 3.5rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.12, letterSpacing: '-0.03em', marginBottom: '18px' }}>
                Landscaping &amp; Outdoor Property Care
              </h1>

              <p style={{ fontSize: '1.125rem', color: '#57534E', lineHeight: 1.65, marginBottom: '30px' }}>
                From weekly lawn mowing and shrub pruning to desert-smart xeriscaping, irrigation repairs, and full yard cleanups. Westline delivers dependable workmanship, competitive pricing, and clean curb appeal across Lancaster and the Antelope Valley.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginBottom: '34px' }}>
                <Link to="/get-quote" className="btn-forest" style={{ padding: '14px 28px', fontSize: '1.02rem' }}>
                  <Leaf size={18} /> Get a Free Estimate
                </Link>
                <button
                  type="button"
                  onClick={scrollToPillars}
                  className="btn-outline-charcoal"
                  style={{ padding: '14px 24px', fontSize: '1.02rem' }}
                >
                  <span>Explore Services</span> <ArrowDown size={16} />
                </button>
              </div>

              {/* Trust Badges */}
              <div style={{ borderTop: '1px solid #E7E5E4', paddingTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: '#1C1917' }}>
                  <ShieldCheck size={18} color="#15803D" />
                  <span>Licensed &amp; Insured</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: '#1C1917' }}>
                  <DollarSign size={18} color="#15803D" />
                  <span>Competitive Pricing</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: '#1C1917' }}>
                  <Sparkles size={18} color="#15803D" />
                  <span>Free Estimates</span>
                </div>
              </div>
            </div>

            {/* Right Column: Natural Landscaping Photo */}
            <div>
              <div className="botanical-card" style={{ padding: '12px', position: 'relative' }}>
                <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
                  <img
                    src={landscapeHero}
                    alt="Manicured residential lawn and landscaped yard in Lancaster, California"
                    style={{ width: '100%', height: '460px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    background: 'rgba(255, 255, 255, 0.96)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid #E7E5E4',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(28, 25, 23, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#F0FDF4', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Sprout size={22} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C1917', lineHeight: 1.25 }}>
                        Your Antelope Valley Landscaping Partner
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: '#57534E', marginTop: '2px' }}>
                        Lancaster, Palmdale, Quartz Hill &amp; High Desert coverage
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. 3-PILLAR LANDSCAPING SERVICES ── */}
      <section ref={pillarsRef} style={{ padding: '76px 0', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 36px' }}>
            <span style={{ color: '#15803D', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'inline-block', marginBottom: '8px' }}>
              OUR LANDSCAPING SERVICES
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.2, marginBottom: '12px' }}>
              Outdoor Care Built for High Desert Homes
            </h2>
            <p style={{ fontSize: '1.075rem', color: '#57534E', lineHeight: 1.6, margin: 0 }}>
              Whether you need recurring lawn maintenance, drought-smart xeriscaping, or an overgrown lot cleared for compliance, our crews have you covered.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
            <div style={{ background: '#F5F5F4', border: '1px solid #E7E5E4', padding: '6px', borderRadius: '9999px', display: 'inline-flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => handleSelectTab(0)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: activeTab === 0 ? '#15803D' : 'transparent',
                  color: activeTab === 0 ? '#FFFFFF' : '#44403C',
                  transition: 'all 0.15s ease',
                }}
              >
                <Sprout size={16} /> Lawn &amp; Grounds Care
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab(1)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: activeTab === 1 ? '#15803D' : 'transparent',
                  color: activeTab === 1 ? '#FFFFFF' : '#44403C',
                  transition: 'all 0.15s ease',
                }}
              >
                <Droplets size={16} /> Desert-Smart &amp; Irrigation
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab(2)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: activeTab === 2 ? '#15803D' : 'transparent',
                  color: activeTab === 2 ? '#FFFFFF' : '#44403C',
                  transition: 'all 0.15s ease',
                }}
              >
                <Trees size={16} /> Cleanups &amp; Make-Ready
              </button>
            </div>
          </div>

          {/* 3 Pillar Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
            
            {/* PILLAR 1 */}
            <div
              id="wl-pillar-0"
              className="botanical-card"
              style={{
                padding: '32px 28px',
                border: activeTab === 0 ? '2px solid #15803D' : '1px solid #E7E5E4',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span className="badge-sage" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                    01 · Weekly &amp; Seasonal
                  </span>
                  <Sprout size={24} color="#15803D" />
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>
                  Lawn &amp; Grounds Care
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#57534E', lineHeight: 1.55, marginBottom: '20px' }}>
                  Consistent mowing, crisp edging, hedge trimming, and seasonal turf care to keep every yard healthy and spotless.
                </p>

                <div style={{ borderTop: '1px solid #F5F5F4', paddingTop: '16px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {lawnCareServices.map((s) => (
                    <div key={s.id} style={{ background: '#FAFAF9', border: '1px solid #E7E5E4', borderRadius: '10px', padding: '10px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.875rem', color: '#1C1917', marginBottom: '2px' }}>
                        <CheckCircle2 size={14} color="#15803D" /> {s.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#57534E' }}>{s.tagline}</div>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/get-quote?category=lawn" className="btn-forest" style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}>
                Get Lawn Care Quote <ArrowRight size={16} />
              </Link>
            </div>

            {/* PILLAR 2 */}
            <div
              id="wl-pillar-1"
              className="botanical-card"
              style={{
                padding: '32px 28px',
                border: activeTab === 1 ? '2px solid #15803D' : '1px solid #E7E5E4',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span className="badge-stone" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                    02 · Water-Smart Solutions
                  </span>
                  <Droplets size={24} color="#15803D" />
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>
                  Desert-Smart &amp; Irrigation
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#57534E', lineHeight: 1.55, marginBottom: '20px' }}>
                  Drip irrigation repairs, drought-tolerant California native plantings, and clean decorative rock conversions.
                </p>

                <div style={{ borderTop: '1px solid #F5F5F4', paddingTop: '16px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {desertIrrigationServices.map((s) => (
                    <div key={s.id} style={{ background: '#FAFAF9', border: '1px solid #E7E5E4', borderRadius: '10px', padding: '10px 12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.875rem', color: '#1C1917', marginBottom: '2px' }}>
                        <CheckCircle2 size={14} color="#15803D" /> {s.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#57534E' }}>{s.tagline}</div>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/get-quote?category=irrigation" className="btn-outline-charcoal" style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}>
                Get Xeriscape Quote <ArrowRight size={16} />
              </Link>
            </div>

            {/* PILLAR 3 */}
            <div
              id="wl-pillar-2"
              className="botanical-card"
              style={{
                padding: '32px 28px',
                border: activeTab === 2 ? '2px solid #15803D' : '1px solid #E7E5E4',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span className="badge-sage" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                    03 · Full Property Refresh
                  </span>
                  <Trees size={24} color="#15803D" />
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>
                  CLEANUPS &amp; MAKE-READY
                </h3>
                <p style={{ fontSize: '0.925rem', color: '#57534E', lineHeight: 1.55, marginBottom: '18px' }}>
                  Complete exterior cleanups to take overgrown yards and vacant lots from neglected to clean, compliant, and curb-appeal ready.
                </p>

                <div style={{ borderTop: '1px solid #F5F5F4', paddingTop: '16px', marginBottom: '20px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#78716C', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                    CORE CLEANUP SERVICES:
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '7px' }}>
                    {cleanupMakeReadyServices.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: '#44403C' }}>
                        <CheckCircle2 size={14} color="#15803D" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span style={{ fontWeight: 500 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/get-quote?category=cleanup" className="btn-outline-charcoal" style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}>
                Schedule Yard Cleanup <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. COMMITMENT SECTION (Pure White) ── */}
      <section style={{ padding: '68px 0', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <div className="badge-sage" style={{ marginBottom: '16px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#15803D' }} />
            <span>OUR COMMITMENT</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.5rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.22, marginBottom: '16px' }}>
            We Treat Every Property Like Our Own.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#57534E', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 18px' }}>
            From weekly turf care to clearing overgrown desert lots, we approach every outdoor project with care, integrity, and attention to detail. Our reputation is built on quality service, exceptional workmanship, and a commitment to keeping every yard looking its best.
          </p>
          <p style={{ fontSize: '0.975rem', fontWeight: 700, color: '#15803D', margin: 0 }}>
            Reliable service, clear communication, and outdoor spaces you can be proud of.
          </p>
        </div>
      </section>

      {/* ── 4. VISIBLE RESULTS & 3 GUARANTEES ── */}
      <section style={{ padding: '72px 0', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 40px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.65rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.2, marginBottom: '12px' }}>
              Visible Results. Lasting Curb Appeal.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#57534E', maxWidth: '660px', margin: '0 auto', lineHeight: 1.6 }}>
              Explore the difference our attention to detail makes, from initial walkthrough to final blow-off and presentation.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '1140px', margin: '0 auto' }}>
            <div className="botanical-card" style={{ padding: '28px 24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F0FDF4', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>Quality You Can Trust</h4>
                <p style={{ fontSize: '0.9rem', color: '#57534E', lineHeight: 1.6, margin: 0 }}>
                  We take pride in doing the job right. From routine mowing to full yard transformations, every project is handled with care and lasting results.
                </p>
              </div>
            </div>

            <div className="botanical-card" style={{ padding: '28px 24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F0FDF4', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Camera size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>Complete Transparency</h4>
                <p style={{ fontSize: '0.9rem', color: '#57534E', lineHeight: 1.6, margin: 0 }}>
                  Know exactly what was done and how your yard looks. We provide clear before-and-after photos so property owners and managers are never left guessing.
                </p>
              </div>
            </div>

            <div className="botanical-card" style={{ padding: '28px 24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F5F5F4', color: '#1C1917', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <DollarSign size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>Detailed Estimates, Always</h4>
                <p style={{ fontSize: '0.9rem', color: '#57534E', lineHeight: 1.6, margin: 0 }}>
                  You receive straightforward, itemized estimates before work begins. If hidden irrigation issues arise, we communicate clearly and get approval first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SLEEK DARK FOREST CTA BANNER ── */}
      <section style={{ padding: '72px 0', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{
            background: '#14241B',
            color: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(48px, 6vw, 68px) 24px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(20, 36, 27, 0.18)',
          }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2, marginBottom: '14px' }}>
              Ready to upgrade your outdoor space?
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#D6D3D1', maxWidth: '600px', margin: '0 auto 32px' }}>
              Contact us today for a free landscaping consultation or estimate.
            </p>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                color: '#14241B',
                fontWeight: 700,
                fontSize: '1rem',
                padding: '14px 34px',
                borderRadius: '9999px',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.22)',
              }}
            >
              Contact Us Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. WHERE WE WORK (Antelope Valley) ── */}
      <section style={{ padding: '72px 0', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 36px' }}>
            <h3 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.25rem)', fontWeight: 800, color: '#1C1917', marginBottom: '10px' }}>
              Where We Work Across the Antelope Valley
            </h3>
            <p style={{ color: '#57534E', fontSize: '1.05rem', margin: 0, lineHeight: 1.6 }}>
              {companyInfo.shortName} provides dependable landscaping and outdoor maintenance from our Lancaster base across High Desert communities.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {serviceAreas.map((area, idx) => (
              <div key={idx} className="botanical-card" style={{ padding: '22px 20px' }}>
                <div style={{ fontWeight: 800, color: '#1C1917', fontSize: '1rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={18} color="#15803D" />
                  {area.name}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#57534E', lineHeight: 1.55 }}>
                  {area.areas}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '0.95rem', color: '#57534E' }}>
            Don’t see your neighborhood listed? Email us at{' '}
            <a href={`mailto:${companyInfo.email}`} style={{ color: '#15803D', fontWeight: 700, textDecoration: 'none' }}>
              {companyInfo.email}
            </a>{' '}
            to confirm service availability.
          </div>
        </div>
      </section>

    </div>
  );
}
