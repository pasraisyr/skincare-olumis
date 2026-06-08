import React from 'react';
import heroImg from '../assets/testimoni1.jpeg';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section container animate-fade-in">
      <div className="hero-wrapper">
        <div className="hero-content">
          <span className="hero-subtitle">Organic Luxury Skincare</span>
          <h1 className="hero-title">
            Illuminate Your <span>Natural Grace</span>
          </h1>
          <p className="hero-description">
            O’LUMIS is meticulously crafted with pure French rosewater, rare white truffle extract, and genuine 24K gold flakes. Experience the luxury of scientifically backed ingredients that work in harmony to deliver a satin, radiant glow.
          </p>
          <div className="hero-actions">
            <a href="#collection" className="btn btn-primary">
              Explore Collection
            </a>
            <a href="#story" className="btn btn-secondary">
              Our Story
            </a>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="hero-image-bg"></div>
          <img 
            src={heroImg} 
            alt="O'LUMIS skincare glowing model testimonial portrait" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
