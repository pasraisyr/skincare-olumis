import React from 'react';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  scrolled: boolean;
  onShopClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  scrolled,
  onShopClick,
}) => {
  // SVGs for Icons
  const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );

  const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="container navbar-container">
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <a href="#" className="logo-text">
          O’LUMIS<span className="logo-dot">.</span>
        </a>

        <nav>
          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <li>
              <a 
                href="#collection" 
                className="nav-link" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Collection
              </a>
            </li>
            <li>
              <a 
                href="#ingredients" 
                className="nav-link" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Ingredients
              </a>
            </li>
            <li>
              <a 
                href="#story" 
                className="nav-link" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Story
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button 
            onClick={onShopClick} 
            className="btn btn-primary" 
            style={{ padding: '0.6rem 1.4rem', fontSize: '0.75rem' }}
          >
            Shop Now
          </button>
        </div>
      </div>
    </header>
  );
};
export default Header;
