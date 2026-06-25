// Location: src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, X, ShoppingCart, MapPin, Clock, Search, User, Menu as MenuIcon, Home as HomeIcon, Grid, MessageSquare, Image as ImageIcon, Info, Trash2, Cake } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import { products } from './data';
import './App.css';
import Checkout from './pages/Checkout';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState({ name: '', phone: '', address: '' });
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 100 });
  }, []);

  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.id === productId) return { ...item, quantity: item.quantity + delta }; 
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (productId) => setCart(cart.filter(item => item.id !== productId));
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    alert(`Order placed successfully for ${checkoutData.name}!`);
    setCart([]);
    setIsCartOpen(false);
    setCheckoutData({ name: '', phone: '', address: '' });
  };

  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        
        {/* TOP NAVBAR */}
        <header className={`smart-header ${isScrolled ? 'is-floating' : ''}`}>
          <div className="nav-main-row">
            <button className="mobile-menu-btn" onClick={() => alert("Account Profile coming soon!")}>
              <User size={28} />
            </button>
            <div className="nav-logo">
              <Link to="/">
                <img src="/logo.png" alt="Sri Senthur Bakery" />
              </Link>
            </div>
            <nav className="nav-links hide-mobile">
              <NavLink to="/">HOME</NavLink>
              <NavLink to="/menu">MENU</NavLink>
              <NavLink to="/about">ABOUT US</NavLink>
              <NavLink to="/gallery">GALLERY</NavLink>
              <NavLink to="/contact">CONTACT</NavLink>
            </nav>
            <div className="nav-right">
              <button className="icon-btn hide-mobile" onClick={() => setIsSearchOpen(true)}>
                <Search size={22} />
              </button>
              <button className="icon-btn hide-mobile"><User size={22} /></button>
              <button className="cart-btn-nav" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag size={22} />
                {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
              </button>
              <button className="order-btn hide-mobile" onClick={() => setIsCartOpen(true)}>
                ORDER NOW
              </button>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home cart={cart} addToCart={addToCart} updateQuantity={updateQuantity} />} />
            <Route path="/menu" element={<Menu cart={cart} addToCart={addToCart} updateQuantity={updateQuantity} />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout cart={cart} totalAmount={totalAmount} setCart={setCart} />} />
          </Routes>
        </main>

        {/* MAIN FOOTER */}
        <footer className="main-footer">
          <div className="footer-content">
            <div className="footer-info-block">
              <MapPin size={28} className="footer-icon" />
              <div>
                <h4>Visit Us</h4>
                <p>123 Bakery St, Coimbatore<br/>Tamil Nadu 641001</p>
              </div>
            </div>
            <div className="footer-logo">
              {/* NOTE: filter on a specific img element is fine — it has no fixed children */}
              <img src="/logo.png" alt="Sri Senthur Bakery" style={{ filter: 'brightness(0) invert(1)' }} />
              <p>Delight in Every Bite!</p>
            </div>
            <div className="footer-info-block">
              <Clock size={28} className="footer-icon" />
              <div>
                <h4>Opening Hours</h4>
                <p>Mon - Sat: 9:00AM - 9:00PM<br/>Sunday: Closed</p>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Sri Senthur Bakery. All rights reserved.</p>
          </div>
        </footer>

        {/* MOBILE BOTTOM NAVIGATION */}
        <div className="mobile-bottom-nav">
          <div className="bottom-nav-links">
            <NavLink to="/menu" className="bottom-nav-item">
              <Grid size={22} />
              <span>Menu</span>
            </NavLink>
            <NavLink to="/gallery" className="bottom-nav-item">
              <ImageIcon size={22} />
              <span>Gallery</span>
            </NavLink>
          </div>
          <div className="bottom-nav-center-wrapper">
            <NavLink to="/" className="bottom-nav-center-btn">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10h16l-2 11H6L4 10z" />
                <path d="M7 10l1.5-4.5A2.5 2.5 0 0 1 11 4h2a2.5 2.5 0 0 1 2.5 1.5L17 10" />
                <path d="M12 10v4" />
                <path d="M9 10v3" />
                <path d="M15 10v3" />
              </svg>
            </NavLink>
          </div>
          <div className="bottom-nav-links">
            <NavLink to="/about" className="bottom-nav-item">
              <Info size={22} />
              <span>About</span>
            </NavLink>
            <NavLink to="/contact" className="bottom-nav-item">
              <MessageSquare size={22} />
              <span>Contact</span>
            </NavLink>
          </div>
        </div>

        {/* OVERLAYS */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="mobile-menu-panel" onClick={e => e.stopPropagation()}>
              <div className="mobile-menu-header">
                <img src="/logo.png" alt="Logo" style={{ height: '50px' }} />
                <button className="close-btn" onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={28} />
                </button>
              </div>
              <nav className="mobile-nav-links">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>HOME</Link>
                <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)}>MENU</Link>
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>ABOUT US</Link>
                <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)}>GALLERY</Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>CONTACT</Link>
              </nav>
            </div>
          </div>
        )}

        {isSearchOpen && (
          <div className="search-overlay" onClick={() => setIsSearchOpen(false)}>
            <div className="search-modal" onClick={(e) => e.stopPropagation()}>
              <div className="search-header">
                <Search size={28} color="var(--nav-brown)" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Search for breads, pastries, cakes..." 
                  className="search-input-large"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="close-btn" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                  <X size={28} />
                </button>
              </div>
              <div className="search-results-container">
                {searchQuery.trim() === '' ? (
                  <div className="search-empty-state">
                    <Search size={48} opacity={0.2} />
                    <p>What are you craving today?</p>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="search-empty-state">
                    <p>No delicious results found for "{searchQuery}"</p>
                  </div>
                ) : (
                  <div className="search-grid">
                    {searchResults.map((product) => {
                      const cartItem = cart.find(item => item.id === product.id);
                      const quantity = cartItem ? cartItem.quantity : 0;
                      return (
                        <div key={product.id} className="new-product-card search-card">
                          <img src={product.image} alt={product.name} className="card-image" />
                          <div className="card-content">
                            <h3 className="card-title">{product.name}</h3>
                            <span className="card-price">₹{product.price}</span>
                            <div className="card-action">
                              {quantity > 0 ? (
                                <div className="qty-controller">
                                  <button onClick={() => updateQuantity(product.id, -1)}>{quantity === 1 ? <Trash2 size={14} /> : '-'}</button>
                                  <span className="qty-number">{quantity}</span>
                                  <button onClick={() => updateQuantity(product.id, 1)}>+</button>
                                </div>
                              ) : (
                                <button className="split-add-btn" onClick={() => addToCart(product)}>
                                  <span className="split-text">ADD</span>
                                  <span className="split-icon"><ShoppingBag size={14} /></span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {isCartOpen && (
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
            <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
              <div className="cart-header">
                <h2 className="brand-font">Your Box</h2>
                <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              {/*
                FIXED: Added minHeight: 0 here.
                Without it, flex children won't shrink below their content size,
                so the items list pushes the checkout button off the bottom.
                minHeight: 0 allows this div to shrink and scroll properly.
              */}
              <div style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '5px', minHeight: 0 }}>
                {cart.length === 0 ? (
                  <div style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
                    <ShoppingCart size={48} style={{ margin: '0 auto', opacity: 0.2 }} />
                    <p style={{ marginTop: '1rem' }}>Your box is empty</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={index} className="cart-item" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <img src={item.image} alt={item.name} style={{ width: '65px', height: '65px', objectFit: 'cover', borderRadius: '10px' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ color: 'var(--nav-brown)', marginBottom: '4px', fontSize: '0.95rem' }}>{item.name}</h4>
                        <div className="cart-item-qty-controls">
                          <button onClick={() => updateQuantity(item.id, -1)}>
                            {item.quantity === 1 ? <Trash2 size={14} /> : '-'}
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className="price" style={{ display: 'block', fontSize: '1rem', fontWeight: 'bold' }}>₹{item.price * item.quantity}</span>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Proceed to Checkout — stays pinned at bottom of panel */}
              {cart.length > 0 && (
                <div style={{ paddingTop: '1rem', borderTop: '2px solid rgba(0,0,0,0.05)', flexShrink: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 700, color: 'var(--nav-brown)', marginBottom: '1rem' }}>
                    <span>Total:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                  <Link 
                    to="/checkout" 
                    className="checkout-btn" 
                    onClick={() => setIsCartOpen(false)}
                    style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </Router>
  );
}

export default App;