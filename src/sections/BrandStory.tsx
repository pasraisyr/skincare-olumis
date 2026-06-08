import React from 'react';
import storyImg from '../assets/testimoni2.jpeg';

export const BrandStory: React.FC = () => {
  return (
    <section id="story" className="story-section section-padding">
      <div className="container story-grid">
        <div className="story-image-container">
          <div className="story-image-bg"></div>
          <img 
            src={storyImg} 
            alt="O'LUMIS skin radiance model testimonial portrait" 
            className="story-image"
          />
        </div>
        <div className="story-content">
          <span style={{ fontSize: '0.80rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 600, color: 'var(--c-gold-dark)' }}>
            Philosophy
          </span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>
            Born From Light
          </h2>
          <p className="story-lead">
            "We believe skincare should be an act of quiet luxury—a ritual of light."
          </p>
          <p className="story-text">
            O’LUMIS was founded with a single mission: to create clean, botanically active skincare that enhances natural luminosity rather than masking it. 
            <br /><br />
            We source our white truffles from northern Italy, peonies from small organic farms in France, and blend them under state-of-the-art dermatological processes. Our formulas are completely cruelty-free, vegan-friendly, and free from synthetic parabens, phthalates, and sulfates.
          </p>
          <div>
            <a href="#collection" className="btn btn-outline-gold">
              Learn About Our Standards
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default BrandStory;
