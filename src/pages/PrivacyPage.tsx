import { companyInfo } from '../data/westlineContent';

export default function PrivacyPage() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#1C1917', padding: '56px 0 84px' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '0 20px' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '16px' }}>
          Privacy &amp; SMS Policy
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#57534E', marginBottom: '32px' }}>
          Effective Date: {new Date().getFullYear()} · {companyInfo.name} ({companyInfo.domain})
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: 1.7, color: '#44403C' }}>
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1C1917', marginBottom: '8px' }}>1. Information We Collect</h2>
            <p style={{ margin: 0 }}>
              When you request a landscaping estimate or contact {companyInfo.name}, we collect only the contact details and property information you provide (such as your name, email address, phone number, and service address) to prepare quotes and schedule work.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1C1917', marginBottom: '8px' }}>2. SMS &amp; Email Communications</h2>
            <p style={{ margin: 0 }}>
              If you opt in to receive SMS or email updates regarding your estimate or scheduled landscaping service, we use your contact details strictly for appointment reminders, arrival notices, and before-and-after photo updates. We never sell or share your information with third-party marketers. Reply STOP at any time to opt out of SMS.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1C1917', marginBottom: '8px' }}>3. Contact Us</h2>
            <p style={{ margin: 0 }}>
              {companyInfo.name}<br />
              {companyInfo.address}<br />
              Email: <a href={`mailto:${companyInfo.email}`} style={{ color: '#15803D', fontWeight: 600 }}>{companyInfo.email}</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
