import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';

function Cart({ cartItems, updateCartItem, removeFromCart, clearCart, user }) {
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const deliveryFee = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    try {
      // Place order in backend
      const orderRequest = {
        userId: user.id,
        address: user.address || 'Default Address',
        paymentMethod: 'COD',
        items: cartItems.map(item => ({
          productId: item.id,
          productName: item.name,
          imageUrl: item.image,
          price: item.price,
          quantity: item.quantity
        }))
      };

      const response = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderRequest)
      });

      if (response.ok) {
        // Show success message
        setOrderPlaced(true);
        setTimeout(() => {
          clearCart();
          setOrderPlaced(false);
          navigate('/');
        }, 3000);
      } else {
        const errorData = await response.json();
        alert('Failed to place order: ' + (errorData.message || 'Please try again.'));
      }
    } catch (error) {
      console.error('Order placement error:', error);
      alert('Failed to connect to server. Please try again.');
    }
  };

  if (orderPlaced) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="order-success">
            <span className="success-icon">✓</span>
            <h1>Order Placed Successfully!</h1>
            <p>Thank you for your order. Your groceries will be delivered within 2 hours.</p>
            <div className="success-animation">🎉</div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <span className="empty-icon">🛒</span>
            <h1>Your Cart is Empty</h1>
            <p>Add some items to get started!</p>
            <Link to="/products" className="btn btn-primary btn-large">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="page-title">Shopping Cart</h1>
          <button onClick={clearCart} className="btn-clear-cart">
            Clear Cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items-section">
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} className="item-emoji" />
                  </div>

                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-category">{item.category}</p>
                    <span className="item-price">₹{item.price.toFixed(2)}</span>
                  </div>

                  <div className="item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => updateCartItem(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateCartItem(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="item-total">
                    <span className="total-price">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  <button
                    className="btn-remove"
                    onClick={() => removeFromCart(item.id)}
                    title="Remove item"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="cart-summary-section">
            <div className="cart-summary">
              <h2 className="summary-title">Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="free-delivery">FREE</span>
                  ) : (
                    `₹${deliveryFee.toFixed(2)}`
                  )}
                </span>
              </div>

              {subtotal < 50 && (
                <div className="free-delivery-banner">
                  Add ₹{(50 - subtotal).toFixed(2)} more for free delivery!
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="summary-row summary-total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>

              <button
                className="btn btn-primary btn-full btn-checkout"
                onClick={handleCheckout}
              >
                {user ? 'Place Order' : 'Login to Checkout'}
              </button>

              <Link to="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </div>

            <div className="cart-benefits">
              <h3 className="benefits-title">Why Shop With Us?</h3>
              <div className="benefit-item">
                <span className="benefit-icon">🚚</span>
                <div>
                  <strong>Fast Delivery</strong>
                  <p>Within 2 hours</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎯</span>
                <div>
                  <strong>Fresh Products</strong>
                  <p>Quality guaranteed</p>
                </div>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">💳</span>
                <div>
                  <strong>Secure Payment</strong>
                  <p>100% protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
