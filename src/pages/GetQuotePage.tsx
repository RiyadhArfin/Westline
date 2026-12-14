import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Sparkles, CheckCircle2, Send, ShieldCheck, Calendar, Camera } from 'lucide-react';
import { companyInfo } from '../data/westlineContent';

export default function GetQuotePage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'lawn';

  const [category, setCategory] = useState(initialCategory);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    propertyType: 'Single-Family Home',
    timing: 'Within 1–2 Weeks',
    details: '',
    smsConsent: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const categoryLabel =
    category === 'irrigation'
      ? 'Desert-Smart & Irrigation'
      : category === 'cleanup'
      ? 'Full Yard Cleanup & Make-Ready'
      : 'Lawn & Grounds Care';

  const mailSubject = encodeURIComponent(`Landscaping Quote Request — ${formData.name || 'Website Visitor'}`);
  const mailBody = encodeURIComponent(
`Company: ${companyInfo.name}
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Category: ${categoryLabel}
Property Address: ${formData.address}
Property Type: ${formData.propertyType}
Desired Timeline: ${formData.timing}

Project Details:
${formData.details}

SMS Consent: ${formData.smsConsent ? 'Yes' : 'No'}`
  );
  const mailtoUrl = `mailto:${companyInfo.email}?subject=${mailSubject}&body=${mailBody}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoUrl;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#1C1917', padding: '44px 0 84px' }}>
      <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 20px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="badge-sage" style={{ marginBottom: '12px' }}>
            <Sparkles size={14} /> Free, No-Obligation Landscaping Quotes
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, color: '#1C1917', lineHeight: 1.2, marginBottom: '12px' }}>
            Request a Free Landscaping Estimate
          </h1>
          <p style={{ fontSize: '1.075rem', color: '#57534E', maxWidth: '660px', margin: '0 auto' }}>
            Tell us about your lawn care, xeriscape, irrigation, or property cleanup project in Lancaster and the Antelope Valley.
          </p>
        </div>

        {submitted ? (
          <div className="botanical-card" style={{ maxWidth: '680px', margin: '0 auto', padding: '48px 32px', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle2 size={32} />
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1C1917', marginBottom: '10px' }}>
              Estimate Request Ready
            </h2>
            <p style={{ fontSize: '1rem', color: '#57534E', lineHeight: 1.6, marginBottom: '24px' }}>
              Your email client should open addressed to <strong>{companyInfo.email}</strong>. If it did not open automatically, click below:
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={mailtoUrl} className="btn-forest">
                <Send size={16} /> Open Email to Send
              </a>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-outline-charcoal">
                Edit Request
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'start' }}>
            
            <form onSubmit={handleSubmit} className="botanical-card" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1C1917', marginBottom: '20px' }}>
                Project Scope &amp; Contact Details
              </h3>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#44403C', marginBottom: '8px' }}>
                  Service Category
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {[
                    { id: 'lawn', label: 'Lawn & Grounds Care' },
                    { id: 'irrigation', label: 'Desert-Smart & Irrigation' },
                    { id: 'cleanup', label: 'Cleanups & Make-Ready' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCategory(item.id)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '9999px',
                        border: category === item.id ? '1.5px solid #15803D' : '1px solid #D6D3D1',
                        background: category === item.id ? '#F0FDF4' : '#FFFFFF',
                        color: category === item.id ? '#15803D' : '#44403C',
                        fontWeight: 700,
                        fontSize: '0.825rem',
                        cursor: 'pointer',
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Full Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Alex Rivera" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Email Address *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="you@example.com" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="(661) 555-0199" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Property Type</label>
                  <select name="propertyType" value={formData.propertyType} onChange={handleChange} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem', background: '#FFFFFF' }}>
                    <option value="Single-Family Home">Single-Family Home</option>
                    <option value="Rental / Multi-Unit">Rental / Multi-Unit</option>
                    <option value="Commercial / HOA">Commercial / HOA</option>
                    <option value="Vacant Lot">Vacant Lot</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Property Address / City *</label>
                <input type="text" name="address" required value={formData.address} onChange={handleChange} placeholder="e.g. Lancaster, Quartz Hill, or Palmdale" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem' }} />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Project Notes *</label>
                <textarea name="details" rows={4} required value={formData.details} onChange={handleChange} placeholder="Describe lawn size, shrub trimming, irrigation repairs, or cleanup needs..." style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', fontSize: '0.925rem', resize: 'vertical' }} />
              </div>

              <div style={{ background: '#FAFAF9', border: '1px solid #E7E5E4', borderRadius: '10px', padding: '12px', marginBottom: '18px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', fontSize: '0.8rem', color: '#57534E', lineHeight: 1.45 }}>
                  <input type="checkbox" name="smsConsent" checked={formData.smsConsent} onChange={handleChange} style={{ marginTop: '2px', accentColor: '#15803D' }} />
                  <span>
                    I agree to receive service updates from {companyInfo.name}. See our <Link to="/privacy" style={{ color: '#15803D' }}>Privacy &amp; SMS Policy</Link>.
                  </span>
                </label>
              </div>

              <button type="submit" className="btn-forest" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                <Send size={16} /> Send Quote Request
              </button>
            </form>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="botanical-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1C1917', marginBottom: '16px' }}>
                  What to Expect
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <ShieldCheck size={20} color="#15803D" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.875rem', color: '#44403C' }}>
                      <strong>Licensed &amp; Insured:</strong> Dependable California landscaping crews.
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <Camera size={20} color="#15803D" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.875rem', color: '#44403C' }}>
                      <strong>Photo Documentation:</strong> Before &amp; after photos on every cleanup or make-ready.
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <Calendar size={20} color="#15803D" style={{ flexShrink: 0 }} />
                    <div style={{ fontSize: '0.875rem', color: '#44403C' }}>
                      <strong>Working Hours:</strong> Mon–Fri 9:00 AM – 5:00 PM.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
