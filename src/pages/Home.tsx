import { useState, useEffect } from 'react';

// Data Imports
import { productsData, ingredientsData } from '../data/skincareData';
import type { Product } from '../data/skincareData';

// Component Imports
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductModal from '../components/ProductModal';

// Section Imports
import Hero from '../sections/Hero';
import TrustRibbon from '../sections/TrustRibbon';
import Products from '../sections/Products';
import Ingredients from '../sections/Ingredients';
import Reviews from '../sections/Reviews';
import BrandStory from '../sections/BrandStory';

export const Home = () => {
  // Shared States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeIngredientIndex, setActiveIngredientIndex] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Monitor scroll for header background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // WhatsApp Redirect Handlers
  const handleOrderProduct = (product: Product) => {
    const message = `Hello O'LUMIS, I would like to order the *${product.name}* (RM ${product.price.toFixed(2)}).`;
    const url = `https://wa.me/60168856845?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleOrderGeneral = () => {
    const message = `Hello O'LUMIS, I am interested in exploring and ordering your skincare products!`;
    const url = `https://wa.me/60168856845?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Sticky Premium Navigation Header */}
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        scrolled={scrolled}
        onShopClick={handleOrderGeneral}
      />

      {/* Hero Header */}
      <Hero />

      {/* Trust Philosophy Banner */}
      <TrustRibbon />

      {/* Signature Collections Section */}
      <Products
        products={productsData}
        onQuickView={setSelectedProduct}
        onAddToCart={handleOrderProduct}
      />

      {/* Ingredient Glossaries Spotlight */}
      <Ingredients
        ingredients={ingredientsData}
        activeIngredientIndex={activeIngredientIndex}
        setActiveIngredientIndex={setActiveIngredientIndex}
      />

      {/* Reviews & Testimonials Carousel */}
      <Reviews />

      {/* Brand Story Editorial Split */}
      <BrandStory />

      {/* Footer (Simple, no newsletter) */}
      <Footer />

      {/* Quick View Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleOrderProduct}
      />
    </>
  );
};

export default Home;
