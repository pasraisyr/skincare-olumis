import React, { useState } from 'react';
import { quizQuestions, getQuizRecommendation } from '../data/quizData';

interface QuizProps {
  onAddToCart: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ onAddToCart }) => {
  // Encapsulated States
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<{ skinType: string; skinConcern: string }>({
    skinType: '',
    skinConcern: '',
  });

  const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );

  // Compute recommendation internally
  const rec = getQuizRecommendation(quizAnswers.skinType, quizAnswers.skinConcern);

  return (
    <section id="quiz" className="quiz-section section-padding">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '40px' }}>
          <span className="section-subtitle">Glow Concierge</span>
          <h2 className="section-title">Luminous Skin Finder</h2>
          <p style={{ color: 'var(--c-grey)' }}>
            Take our 30-second diagnostics quiz to discover your tailored O’LUMIS routine. Let us match your skin concerns with the perfect combination of botanicals, champagne peptides, and gold.
          </p>
        </div>

        <div className="quiz-card">
          {/* Progress bar */}
          <div 
            className="quiz-progress-bar" 
            style={{ width: `${(quizStep / 3) * 100}%` }}
          ></div>

          {/* Intro Step */}
          {quizStep === 0 && (
            <div className="animate-fade-in">
              <span className="quiz-step-indicator">Personalized Experience</span>
              <h3 className="quiz-question" style={{ marginBottom: '16px' }}>Ready to discover your radiance formula?</h3>
              <p style={{ color: 'var(--c-grey)', marginBottom: '32px', maxWidth: '500px', marginInline: 'auto' }}>
                Answer two quick questions about your skin texture and goals, and our algorithm will suggest your ideal morning and evening companion.
              </p>
              <button 
                className="btn btn-gold"
                onClick={() => setQuizStep(1)}
              >
                Start Diagnostics
              </button>
            </div>
          )}

          {/* Dynamic Questions (Step 1 and 2) */}
          {quizStep > 0 && quizStep <= quizQuestions.length && (() => {
            const currentQuestion = quizQuestions[quizStep - 1];
            return (
              <div className="animate-fade-in">
                <span className="quiz-step-indicator">{currentQuestion.stepIndicator}</span>
                <h3 className="quiz-question">{currentQuestion.question}</h3>
                <div className="quiz-options">
                  {currentQuestion.options.map((option) => {
                    const isSelected = quizAnswers[currentQuestion.field] === option.value;
                    return (
                      <div 
                        key={option.value}
                        className={`quiz-option ${isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          setQuizAnswers(prev => ({ ...prev, [currentQuestion.field]: option.value }));
                          setQuizStep(quizStep + 1);
                        }}
                      >
                        <span className="quiz-option-title">{option.title}</span>
                        <span className="quiz-option-desc">{option.desc}</span>
                      </div>
                    );
                  })}
                </div>
                <button 
                  className="quiz-btn-prev"
                  onClick={() => setQuizStep(quizStep - 1)}
                >
                  <ArrowLeftIcon /> Back
                </button>
              </div>
            );
          })()}

          {/* Result Step */}
          {quizStep === 3 && (
            <div className="animate-fade-in">
              <span className="quiz-step-indicator" style={{ color: 'var(--c-gold)' }}>Your Custom Diagnosis</span>
              <h3 className="recommendation-title">{rec.title}</h3>
              <p className="recommendation-desc">{rec.desc}</p>
              
              <div className="quiz-product-recs">
                {rec.steps.map((stepItem, index) => (
                  <div className="rec-product-card" key={index}>
                    <img src={stepItem.product.image} alt={stepItem.product.name} className="rec-product-image" />
                    <div className="rec-product-details">
                      <span className="rec-product-step">{stepItem.step}</span>
                      <h4 className="rec-product-name">{stepItem.product.name}</h4>
                      <span className="rec-product-price">RM {stepItem.product.price.toFixed(2)}</span>
                    </div>
                    <button 
                      className="btn btn-outline-gold" 
                      style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}
                      onClick={onAddToCart}
                    >
                      Add to Routine
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    setQuizStep(0);
                    setQuizAnswers({ skinType: '', skinConcern: '' });
                  }}
                >
                  Retake Quiz
                </button>
                <button 
                  className="btn btn-gold"
                  onClick={() => {
                    onAddToCart();
                    onAddToCart();
                  }}
                >
                  Buy Entire Routine
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Quiz;
