import { useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { companyInfo, serviceAreas } from '../data/westlineContent';
import landscapeYard from '../assets/images/landscape-yard.jpg';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Landscaping Estimate Request',
    message: '',
  });

  const mailtoUrl = `mailto:${companyInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.location.href = mailtoUrl;
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#1C1917', paddingBottom: '72px' }}>
      
      {/* Header */}
      <section style={{ padding: '48px 0 36px', borderBottom: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <div className="badge-sage" style={{ marginBottom: '12px' }}>CONTACT WESTLINE</div>
          <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', fontWeight: 800, color: '#1C1917', marginBottom: '12px' }}>
            Get in Touch With Our Team
          </h1>
          <p style={{ fontSize: '1.075rem', color: '#57534E', maxWidth: '640px', margin: '0 auto' }}>
            Reach out for residential lawn care, commercial grounds maintenance, irrigation repairs, or property cleanups across the Antelope Valley.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section style={{ padding: '44px 0' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '48px' }}>
            <div className="botanical-card" style={{ padding: '24px', borderTop: '4px solid #15803D' }}>
              <Mail size={24} color="#15803D" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>Email Dispatch</h3>
              <p style={{ fontSize: '0.875rem', color: '#57534E', marginBottom: '12px' }}>Send photos or scope details directly to our team.</p>
              <a href={`mailto:${companyInfo.email}`} style={{ color: '#15803D', fontWeight: 700, textDecoration: 'none' }}>{companyInfo.email}</a>
            </div>

            <div className="botanical-card" style={{ padding: '24px', borderTop: '4px solid #1C1917' }}>
              <MapPin size={24} color="#15803D" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>Office Location</h3>
              <p style={{ fontSize: '0.875rem', color: '#57534E', margin: 0, lineHeight: 1.5 }}>{companyInfo.address}</p>
            </div>

            <div className="botanical-card" style={{ padding: '24px', borderTop: '4px solid #15803D' }}>
              <Clock size={24} color="#15803D" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>Hours of Operation</h3>
              <p style={{ fontSize: '0.875rem', color: '#57534E', margin: 0, lineHeight: 1.5 }}>
                Mon–Fri: 9:00 AM – 5:00 PM<br />Saturday &amp; Sunday: Closed
              </p>
            </div>
          </div>

          {/* Form + Image */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'start' }}>
            <form onSubmit={handleSubmit} className="botanical-card" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '18px' }}>Send Us a Message</h3>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={40} color="#15803D" style={{ marginBottom: '10px' }} />
                  <p style={{ color: '#57534E', marginBottom: '16px' }}>Email prepared for <strong>{companyInfo.email}</strong>.</p>
                  <a href={mailtoUrl} className="btn-forest">Open Email App</a>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Your Name *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Full Name" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1' }} />
                  </div>
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Your Email *</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@example.com" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1' }} />
                  </div>
                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 600, marginBottom: '5px' }}>Message *</label>
                    <textarea rows={4} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="How can we help with your property?" style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D6D3D1', resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn-forest" style={{ width: '100%' }}>
                    <Send size={16} /> Send Message
                  </button>
                </>
              )}
            </form>

            <div className="botanical-card" style={{ padding: '12px' }}>
              <img src={landscapeYard} alt="Clean landscaped yard by Westline Property Management LLC" style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section style={{ padding: '44px 0 0', borderTop: '1px solid #E7E5E4' }}>
        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 20px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, textAlign: 'center', marginBottom: '24px' }}>
            Antelope Valley Coverage
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {serviceAreas.map((area, idx) => (
              <div key={idx} className="botanical-card" style={{ padding: '18px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} color="#15803D" /> {area.name}
                </div>
                <div style={{ fontSize: '0.825rem', color: '#57534E', lineHeight: 1.5 }}>{area.areas}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
