// Location: src/pages/Checkout.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react';

function Checkout({ cart, totalAmount, setCart }) {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Show success message, clear cart, and redirect after 3 seconds
    setIsSuccess(true);
    setTimeout(() => {
      setCart([]);
      navigate('/');
    }, 3000);
  };

  // If cart is empty and they haven't just placed an order, don't let them stay here
  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="checkout-page-container empty-checkout">
        <h2 className="brand-font">Your cart is empty!</h2>
        <Link to="/menu" className="order-btn" style={{ marginTop: '1rem', display: 'inline-block' }}>Back to Menu</Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="checkout-page-container success-checkout">
        <CheckCircle size={80} color="#4CAF50" style={{ marginBottom: '1rem' }} />
        <h1 className="brand-font">Order Placed Successfully!</h1>
        <p>Thank you for choosing Sri Senthur Bakery. Your delicious treats are being prepared.</p>
        <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '2rem' }}>Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="checkout-page-container">
      <Link to="/menu" className="back-link"><ChevronLeft size={20} /> Back to Menu</Link>
      <h1 className="brand-font checkout-title">Checkout</h1>

      <div className="checkout-grid">
        
        {/* LEFT COLUMN: Order Summary */}
        <div className="order-summary-box">
          <h3 className="brand-font">Order Summary</h3>
          <div className="checkout-items-list">
            {cart.map((item, index) => (
              <div key={index} className="checkout-item">
                <img src={item.image} alt={item.name} className="checkout-item-img" />
                <div className="checkout-item-details">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <div className="checkout-item-price">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>
          <div className="checkout-total">
            <span>Total to Pay:</span>
            <span className="brand-font total-amount">₹{totalAmount}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Delivery Form */}
        <div className="checkout-form-box">
          <h3 className="brand-font">Delivery Details</h3>
          <form onSubmit={handlePlaceOrder} className="detailed-checkout-form">
            
            <div className="form-row">
              <input type="text" placeholder="Full Name *" required />
              <input type="tel" placeholder="Phone Number *" required />
            </div>
            
            <input type="email" placeholder="Email Address (Optional)" />
            
            <textarea placeholder="Complete Delivery Address *" rows="3" required></textarea>
            
            <textarea placeholder="Any specific delivery instructions? (Optional)" rows="2"></textarea>
            
            <div className="form-group">
              <label>Preferred Delivery Time *</label>
              <select required>
                <option value="">Select a time...</option>
                <option value="asap">As soon as possible</option>
                <option value="morning">Morning (9 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                <option value="evening">Evening (4 PM - 8 PM)</option>
              </select>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order (₹{totalAmount})
            </button>
            <p className="payment-note">Payment will be collected upon delivery.</p>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Checkout;