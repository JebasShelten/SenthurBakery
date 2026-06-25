// Location: src/pages/Category.jsx
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { products, categoriesData } from '../data'; // Fixed import

function Category({ cart, addToCart, updateQuantity }) {
  const { categoryName } = useParams();
  
  const formattedCategory = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  
  // Fixed validation check to use the new categoriesData
  const isValid = categoriesData.some(cat => cat.name === formattedCategory);
  if (!isValid) {
    return <Navigate to="/" />;
  }

  const categoryProducts = products.filter(p => p.category === formattedCategory);

  return (
    <div className="category-page">
      <h1 className="brand-font" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '3rem' }}>
        All {formattedCategory}
      </h1>
      
      <div className="grid">
        {categoryProducts.map((product) => {
          const cartItem = cart.find(item => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div key={product.id} className="new-product-card">
              {product.popular && <span className="card-badge">BEST<br/>SELLER</span>}
              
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
        })}
      </div>
    </div>
  );
}

export default Category;