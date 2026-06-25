// Location: src/pages/Menu.jsx
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Trash2, ChevronDown, Search, List, Coffee, Heart, ShoppingCart, Truck, Leaf, ShieldCheck } from 'lucide-react';
import { products, categoriesData as categories } from '../data';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Custom Utensils Icon for "All Items"
const UtensilsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A0938A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
  </svg>
);

function Menu({ cart, addToCart, updateQuantity }) {
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [sortOrder, setSortOrder] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  
  // NEW: Memory state for user's favorite items
  const [favorites, setFavorites] = useState([]);

  // Dynamic Greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning!' : hour < 18 ? 'Good Afternoon!' : 'Good Evening!';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => AOS.refresh(), 100);
  }, [activeCategory, sortOrder]);

  // NEW: Function to add/remove a product ID from favorites
  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // UPDATED: Filtering Logic (Handles Favorites)
  let displayedProducts = products;
  if (activeCategory === 'Favorites') {
    displayedProducts = products.filter(p => favorites.includes(p.id));
  } else if (activeCategory !== 'All Items') {
    displayedProducts = products.filter(p => p.category === activeCategory);
  }
  
  if (searchQuery) { displayedProducts = displayedProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())); }
  if (sortOrder === 'low-high') { displayedProducts.sort((a, b) => a.price - b.price); }
  else if (sortOrder === 'high-low') { displayedProducts.sort((a, b) => b.price - a.price); }

  return (
    <div className="menu-page-container">
      
      {/* ================= LEFT COLUMN (Desktop Fixed | Mobile Stacked) ================= */}
      <div className="menu-left-column">
        
        {/* 1. Greeting & Search */}
        <div className="menu-top-bar">
          <div className="greeting-box">
            <h2 className="brand-font">{greeting} <span className="tiny-heart">♥</span></h2>
            <p>Freshly baked. Just for you.</p>
          </div>
          <div className="menu-search-box">
            <Search size={18} color="#A0938A" />
            <input type="text" placeholder="Search menu..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>

        {/* 2. Categories */}
        <div className="menu-sidebar-smart">
          <div className="menu-header-flex">
            <div className="title-with-icon">
              <List size={26} color="var(--primary-dark)" />
              <h2 className="brand-font">Categories</h2>
            </div>
          </div>
          
          <div className="category-cards-wrapper">
            <ul className="category-cards-list">
              <li className={activeCategory === 'All Items' ? 'active' : ''} onClick={() => setActiveCategory('All Items')}>
                <div className="cat-icon-wrapper"><UtensilsIcon /></div>
                <span className="cat-text">All Items</span>
                <span className="cat-count">{products.length}+</span>
              </li>
              
              {/* NEW: Favorites Category Button */}
              <li className={activeCategory === 'Favorites' ? 'active' : ''} onClick={() => setActiveCategory('Favorites')}>
                <div className="cat-icon-wrapper">
                  <Heart size={20} color="#D66D4B" fill={activeCategory === 'Favorites' ? "#D66D4B" : "none"} />
                </div>
                <span className="cat-text">Favorites</span>
                <span className="cat-count">{favorites.length}</span>
              </li>
              
              {categories.map((cat, index) => {
                const count = products.filter(p => p.category === cat.name).length;
                return (
                  <li key={index} className={activeCategory === cat.name ? 'active' : ''} onClick={() => setActiveCategory(cat.name)}>
                    <img src={cat.image} alt={cat.name} className="cat-card-image" />
                    <span className="cat-text">{cat.name}</span>
                    <span className="cat-count">{count > 0 ? count : '5'}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* ================= RIGHT COLUMN (Products) ================= */}
      <div className="menu-content">
        
        {/* Sticky Title & Sort */}
        <div className="menu-content-header-sticky">
          <div className="menu-title-filter-row">
            <div className="title-with-icon">
              <Coffee size={24} color="var(--primary-dark)" />
              <h2 className="brand-font">{activeCategory === 'All Items' ? 'Full Menu' : `${activeCategory} Menu`}</h2>
            </div>
            <div className="sort-dropdown-container">
              <select className="sort-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="popular">Popular</option>
                <option value="low-high">Low to High</option>
                <option value="high-low">High to Low</option>
              </select>
              <ChevronDown size={16} className="sort-icon" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <p className="empty-state-text">No items found matching your search.</p>
        ) : (
          <div className="grid category-animate-grid" key={activeCategory + sortOrder}>
            {displayedProducts.map((product) => {
              const cartItem = cart.find(item => item.id === product.id);
              const quantity = cartItem ? cartItem.quantity : 0;
              const isFav = favorites.includes(product.id); // NEW: Check if favorited

              return (
                <div key={product.id} className="new-product-card menu-product-card" data-aos="fade-up">
                  {product.badge && (
                    <div className={`card-badge ${product.badge === 'Chef Special' ? 'special-badge' : 'fresh-badge'}`}>
                      {product.badge === 'Best Seller' ? 'BEST SELLER' : "CHEF'S SPECIAL"}
                    </div>
                  )}
                  <img src={product.image} alt={product.name} className="card-image" />
                  
                  <div className="card-content">
                    <h3 className="card-title">{product.name}</h3>
                    <p className="card-desc">{product.description}</p>
                    
                    <div className="card-price-row">
                      <span className="card-price">₹{product.price}</span>
                      {/* UPDATED: Functional Heart Button */}
                      <button className="fav-btn" onClick={() => toggleFavorite(product.id)}>
                        <Heart size={18} color="#D66D4B" fill={isFav ? "#D66D4B" : "none"} style={{ transition: '0.2s' }} />
                      </button>
                    </div>
                    
                    <div className="card-action">
                      {quantity > 0 ? (
                        <div className="qty-controller ref-style">
                          <button onClick={() => updateQuantity(product.id, -1)}>{quantity === 1 ? <Trash2 size={16} /> : '-'}</button>
                          <span className="qty-number">{quantity}</span>
                          <button onClick={() => updateQuantity(product.id, 1)}>+</button>
                        </div>
                      ) : (
                        <button className="ref-add-btn" onClick={() => addToCart(product)}>
                          <ShoppingCart size={16} />
                          <span>ADD TO CART</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Features Footer */}
        <div className="features-section">
          <div className="feature-item"><Truck size={24} color="var(--primary-dark)" /><h4>Freshly Baked</h4><p>Everyday</p></div>
          <div className="feature-item"><Leaf size={24} color="var(--primary-dark)" /><h4>Quality Ingredients</h4><p>100% Premium</p></div>
          <div className="feature-item"><Heart size={24} color="var(--primary-dark)" /><h4>Made with Love</h4><p>Just for you</p></div>
          <div className="feature-item"><ShieldCheck size={24} color="var(--primary-dark)" /><h4>Hygienic & Safe</h4><p>Always</p></div>
        </div>
      </div>
    </div>
  );
}
export default Menu;