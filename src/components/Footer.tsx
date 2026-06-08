import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '24px' }}>
        <div className="footer-brand" style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="footer-logo">
            O’LUMIS<span>.</span>
          </span>
          <p className="footer-desc" style={{ marginTop: '12px', marginBottom: '16px' }}>
            Premium, light-reflecting organic skincare crafted for eternal luminosity and barrier health. Inspired by nature, validated by science.
          </p>
          <div className="footer-socials" style={{ justifyContent: 'center' }}>
            <a href="#" className="footer-social-link" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="footer-social-link" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="footer-social-link" aria-label="Pinterest">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="2" x2="22" y2="6" />
                <path d="M7.5 10.5C7.5 7 10 3 13.5 3c3.5 0 5.5 3 5.5 6 0 4-3.5 8-7 10.5a1 1 0 0 1-1 0c-2.5-1.5-6.5-6-6.5-9.5z" />
                <path d="M11.5 7.5c.5.5.5 1.5 0 2" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom" style={{ marginTop: '40px' }}>
        <span>&copy; {new Date().getFullYear()} O’LUMIS Skincare. All Rights Reserved.</span>
        <span style={{ display: 'flex', gap: '20px' }}>
          <a href="#" className="footer-link" style={{ fontSize: '0.8rem' }}>Privacy Policy</a>
          <a href="#" className="footer-link" style={{ fontSize: '0.8rem' }}>Terms of Service</a>
        </span>
      </div>
    </footer>
  );
};
export default Footer;
