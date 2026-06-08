import React from 'react';
import testimoni1 from '../assets/testimoni1.jpeg';
import testimoni2 from '../assets/testimoni2.jpeg';
import testimoni3 from '../assets/testimoni3.jpeg';

export const Reviews: React.FC = () => {
  const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );

  return (
    <section className="reviews-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">The O’LUMIS Glow</h2>
          <p style={{ color: 'var(--c-grey)' }}>
            See what our customers are saying about their skin transformation. Over 15,000 clients have redefined their routine with O’LUMIS.
          </p>
        </div>

        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p className="review-quote">
              "The Luminous Serum has completely changed my dry skin. It absorbs like satin and leaves a healthy, natural shine that isn't greasy. Highly recommend!"
            </p>
            <div className="review-author">
              <img src={testimoni1} alt="Sarah Miller" className="review-author-img" />
              <div>
                <h4 className="review-author-name">Sarah Miller</h4>
                <span className="review-author-title">Verified Buyer — Age 28</span>
              </div>
            </div>
          </div>

          <div className="review-card">
            <div className="review-stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p className="review-quote">
              "I was skeptical about the 24K Gold oil, but it is pure magic. I mix one drop with my daily CC cream and my skin looks lit-from-within all day. No heavy feeling."
            </p>
            <div className="review-author">
              <img src={testimoni2} alt="Alyssa Tan" className="review-author-img" />
              <div>
                <h4 className="review-author-name">Alyssa Tan</h4>
                <span className="review-author-title">Verified Buyer — Age 34</span>
              </div>
            </div>
          </div>

          <div className="review-card">
            <div className="review-stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p className="review-quote">
              "The Champagne Peptide cream makes my face feel like a dream. It has faded my fine lines around my eyes in just 3 weeks. The texture is whipped perfection."
            </p>
            <div className="review-author">
              <img src={testimoni3} alt="Elena Rostova" className="review-author-img" />
              <div>
                <h4 className="review-author-name">Elena Rostova</h4>
                <span className="review-author-title">Verified Buyer — Age 42</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Reviews;
