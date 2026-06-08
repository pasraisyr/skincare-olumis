import React from 'react';
import type { Product } from '../data/skincareData';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button 
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          <CloseIcon />
        </button>
        <div className="modal-grid">
          <div className="modal-image-container">
            <img 
              src={product.image} 
              alt={product.name} 
              className="modal-image" 
            />
          </div>
          <div className="modal-details">
            <span className="product-category">{product.category}</span>
            <h3 className="modal-title">{product.name}</h3>
            <div className="modal-price">RM {product.price.toFixed(2)}</div>
            
            <div className="modal-divider"></div>
            
            <h4 className="modal-section-title">Description</h4>
            <p className="modal-desc">{product.description}</p>
            
            <h4 className="modal-section-title">Key Ingredients</h4>
            <p className="modal-desc">{product.ingredients}</p>

            <h4 className="modal-section-title">How to Use</h4>
            <p className="modal-desc">{product.usage}</p>

            <div className="modal-meta-grid">
              <div>
                <div className="modal-meta-label">Size</div>
                <div className="modal-meta-val">{product.size}</div>
              </div>
              <div>
                <div className="modal-meta-label">Suitable For</div>
                <div className="modal-meta-val">{product.skinType}</div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                style={{ flexGrow: 1 }}
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductModal;
