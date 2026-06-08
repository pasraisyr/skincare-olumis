import React from 'react';

export const TrustRibbon: React.FC = () => {
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 8a7 7 0 0 1-9 10Z" />
      <path d="M9 22v-4" />
    </svg>
  );

  const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
    </svg>
  );

  const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 11 2 2 4-4" />
    </svg>
  );

  const RecycleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="trust-icon">
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );

  return (
    <section className="trust-ribbon">
      <div className="container trust-grid">
        <div className="trust-item">
          <LeafIcon />
          <span className="trust-title">100% Organic Extracts</span>
          <span className="trust-desc">Pure botanical sourcing</span>
        </div>
        <div className="trust-item">
          <ShieldCheckIcon />
          <span className="trust-title">Dermatologist Tested</span>
          <span className="trust-desc">Gentle on all skin types</span>
        </div>
        <div className="trust-item">
          <SparklesIcon />
          <span className="trust-title">Premium Glow Formulation</span>
          <span className="trust-desc">Infused with 24K Gold</span>
        </div>
        <div className="trust-item">
          <RecycleIcon />
          <span className="trust-title">Sustainable Luxury</span>
          <span className="trust-desc">Eco-conscious packaging</span>
        </div>
      </div>
    </section>
  );
};
export default TrustRibbon;
