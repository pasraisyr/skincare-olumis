import React from 'react';
import type { Product } from '../data/skincareData';

interface ProductsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Products: React.FC<ProductsProps> = ({
  products,
  onQuickView,
  onAddToCart,
}) => {
  const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );

  return (
    <section id="collection" className="section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">The Signature Line</span>
          <h2 className="section-title">Nourish. Illuminate. Renew.</h2>
          <p style={{ color: 'var(--c-grey)' }}>
            Explore our curation of premium skincare formulations. Each product is engineered to reflect light, nourish deep barrier layers, and provide a sensory skincare ritual.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <button 
                  className="product-quick-view"
                  onClick={() => onQuickView(product)}
                >
                  Quick View
                </button>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <StarIcon />
                  <span style={{ fontWeight: 600 }}>{product.rating}</span>
                  <span className="product-rating-text">({product.reviewsCount} reviews)</span>
                </div>
                <div className="product-footer">
                  <span className="product-price">RM {product.price.toFixed(2)}</span>
                  <button 
                    className="product-add-btn"
                    onClick={() => onAddToCart(product)}
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Products;
