// Location: src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronLeft, ChevronRight, Star, Trash2 } from 'lucide-react';
import { products, categoriesData } from '../data';


const carouselSlides = [
  {
    id: 1, title: "Baked with Love,", highlight: "Made for You!",
    desc: "Delicious cakes, fresh breads, and sweet treats crafted to make every moment special.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80",
    targetCategory: "Cakes"
  },
  {
    id: 2, title: "Artisan Breads,", highlight: "Fresh Daily!",
    desc: "Experience the crunch of our authentic sourdough and the softness of our buttery croissants.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    targetCategory: "Breads"
  },
  {
    id: 3, title: "Sweeten Your", highlight: "Special Moments!",
    desc: "Order custom desserts and pastries for birthdays, weddings, and unforgettable anniversaries.",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=600&q=80",
    targetCategory: "Pastries"
  }
];

const customerReviews = [
  { id: 1, name: "Rahul S.", text: "Absolutely the best artisan sourdough in Coimbatore! The crust is perfect every single time.", rating: 5, date: "2 days ago", avatar: "R" },
  { id: 2, name: "Priya M.", text: "Ordered a custom Black Forest cake for my daughter's birthday. It was incredibly moist and beautifully decorated. Highly recommend!", rating: 5, date: "1 week ago", avatar: "P" },
  { id: 3, name: "Karthik V.", text: "The Filter Coffee Éclair is a masterpiece. I stop by every morning just to grab one with my tea.", rating: 5, date: "3 weeks ago", avatar: "K" }
];

// Helper component to render product cards cleanly (WITH ZOOM ANIMATION)
const ProductCard = ({ product, cart, addToCart, updateQuantity }) => {
  const cartItem = cart.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  
  return (
    <div className="new-product-card" data-aos="zoom-in" data-aos-duration="600">
      {product.special && <span className="card-badge special-badge">CHEF<br/>SPECIAL</span>}
      {!product.special && product.fresh && <span className="card-badge fresh-badge">FRESH<br/>OVEN</span>}
      {!product.special && !product.fresh && product.popular && <span className="card-badge">BEST<br/>SELLER</span>}
      
      <img src={product.image} alt={product.name} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{product.name}</h3>
        <div className="card-separator">♥</div>
        <p className="card-desc">{product.description}</p>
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
              <span className="split-text">ADD TO CART</span>
              <span className="split-icon"><ShoppingBag size={16} /></span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

function Home({ cart, addToCart, updateQuantity }) {
  const navigate = useNavigate();
  
  const specialProducts = products.filter(p => p.special).slice(0, 4);
  const popularProducts = products.filter(p => p.popular).slice(0, 4);
  const freshProducts = products.filter(p => p.fresh).slice(0, 4);
  
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));

  return (
    <>
      {/* 1. CAROUSEL HERO */}
      <section className="carousel-section" data-aos="fade-down" data-aos-duration="1000">
        <div className="carousel-container">
          <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {carouselSlides.map((slide) => (
              <div key={slide.id} className="carousel-slide">
                <div className="carousel-content">
                  <h1 className="brand-font carousel-title">
                    {slide.title} <br />
                    <span className="carousel-highlight">{slide.highlight}</span>
                  </h1>
                  <p className="carousel-desc">{slide.desc}</p>
                  <button className="carousel-order-btn" onClick={() => navigate('/menu', { state: { category: slide.targetCategory } })}>
                    ORDER NOW
                  </button>
                </div>
                <div className="carousel-image-container">
                  <img src={slide.image} alt={slide.title} className="carousel-image" />
                </div>
              </div>
            ))}
          </div>
          <button className="carousel-arrow left-arrow" onClick={prevSlide}><ChevronLeft size={28} /></button>
          <button className="carousel-arrow right-arrow" onClick={nextSlide}><ChevronRight size={28} /></button>
          <div className="carousel-dots">
            {carouselSlides.map((_, index) => (
              <button key={index} className={`carousel-dot ${currentSlide === index ? 'active' : ''}`} onClick={() => setCurrentSlide(index)} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. VISUAL SHORTCUTS */}
      <section className="category-showcase">
        <h2 className="brand-font" data-aos="fade-up">Sweet, Fluffy & Delicious</h2>
        <div className="category-circles">
          {categoriesData.map((cat, index) => (
            /* NEW: We put the AOS animation on this outer div so it doesn't fight the hover */
            <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <Link 
                to="/menu" 
                className="circle-item" 
                state={{ category: cat.name }}
              >
                <img src={cat.image} alt={cat.name} className="circle-image" />
                <span>{cat.name}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TODAY'S SPECIAL */}
      <section className="home-section special-section">
        <div className="section-header" data-aos="fade-right">
          <h2 className="brand-font">Today's Special ✨</h2>
          <Link to="/menu" className="view-more-btn">Explore Menu</Link>
        </div>
        <div className="grid mobile-swipe-row">
          {specialProducts.map((product) => (
            <ProductCard key={product.id} product={product} cart={cart} addToCart={addToCart} updateQuantity={updateQuantity} />
          ))}
        </div>
      </section>

      {/* 4. POPULAR ITEMS */}
      <section className="home-section">
        <div className="section-header" data-aos="fade-right">
          <h2 className="brand-font">Our Popular Items</h2>
          <Link to="/menu" className="view-more-btn">View All Favorites</Link>
        </div>
        <div className="grid mobile-swipe-row">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} cart={cart} addToCart={addToCart} updateQuantity={updateQuantity} />
          ))}
        </div>
      </section>

      {/* 5. FRESH FROM OVEN */}
      <section className="home-section fresh-section">
        <div className="section-header" data-aos="fade-right">
          <h2 className="brand-font">Fresh From The Oven ♨️</h2>
          <Link to="/menu" className="view-more-btn">See What's Hot</Link>
        </div>
        <div className="grid mobile-swipe-row">
          {freshProducts.map((product) => (
            <ProductCard key={product.id} product={product} cart={cart} addToCart={addToCart} updateQuantity={updateQuantity} />
          ))}
        </div>
      </section>

      {/* 6. GOOGLE CLOUD REVIEWS */}
      <section className="reviews-section">
        <div className="reviews-header" data-aos="fade-up">
          <h2 className="brand-font">What Our Customers Say</h2>
          <p>Loved by the community on Google</p>
        </div>
        
        <div className="reviews-grid">
          {customerReviews.map((review, index) => (
            <div 
              key={review.id} 
              className="review-cloud-card"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="review-top">
                <div className="reviewer-avatar">{review.avatar}</div>
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="google-icon">G</div>
              </div>
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#FFB400" color="#FFB400" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              
              <div className="cloud-tail"></div>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}

export default Home;