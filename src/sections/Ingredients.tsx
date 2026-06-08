import React from 'react';
import type { Ingredient } from '../data/skincareData';

interface IngredientsProps {
  ingredients: Ingredient[];
  activeIngredientIndex: number;
  setActiveIngredientIndex: (index: number) => void;
}

export const Ingredients: React.FC<IngredientsProps> = ({
  ingredients,
  activeIngredientIndex,
  setActiveIngredientIndex,
}) => {
  const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );

  return (
    <section id="ingredients" className="ingredients-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Bio-Luxury Core</span>
          <h2 className="section-title">Signature Active Ingredients</h2>
          <p style={{ color: 'var(--c-grey)' }}>
            We harness the brilliance of earth's rarest elements. The active nutrients of white truffle, peony blush, champagne grape bio-ferments, and gold flakes combine to target skin glow at its core.
          </p>
        </div>

        <div className="ingredients-container">
          <div className="ingredients-list">
            {ingredients.map((ing, idx) => (
              <button
                key={idx}
                className={`ingredient-tab ${activeIngredientIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveIngredientIndex(idx)}
              >
                <div className="ingredient-tab-header">
                  <span className="ingredient-tab-title">
                    <span className="ingredient-tab-dot" style={{ color: 'var(--c-gold-dark)', fontSize: '1.5rem', lineHeight: 1 }}>•</span>
                    {ing.name}
                  </span>
                  <ArrowRightIcon />
                </div>
                <span className="ingredient-tab-desc">{ing.benefit}</span>
              </button>
            ))}
          </div>

          <div className="ingredient-display animate-fade-in" key={activeIngredientIndex}>
            <div className="ingredient-display-img-container">
              <img 
                src={ingredients[activeIngredientIndex].image} 
                alt={ingredients[activeIngredientIndex].name} 
                className="ingredient-display-img"
              />
            </div>
            <div className="ingredient-display-content">
              <span style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.15em', fontWeight: 600, color: 'var(--c-gold-dark)' }}>
                {ingredients[activeIngredientIndex].benefit}
              </span>
              <h3 className="ingredient-display-title">{ingredients[activeIngredientIndex].name}</h3>
              <p className="ingredient-display-full">{ingredients[activeIngredientIndex].fullDesc}</p>
              <div className="ingredient-display-benefits">
                {ingredients[activeIngredientIndex].badges.map((badge, bIdx) => (
                  <span className="ingredient-benefit-badge" key={bIdx}>{badge}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Ingredients;
