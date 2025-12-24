import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const featuredCategories = [
  { name: 'Fruits & Veggies', icon: '🥗', path: '/products/fruits-veggies', color: '#10b981' },
  { name: 'Dairy Products', icon: '🥛', path: '/products/dairy', color: '#3b82f6' },
  { name: 'Snacks & Drinks', icon: '🍿', path: '/products/snacks-drinks', color: '#f59e0b' },
  { name: 'Electronics', icon: '📱', path: '/products/electronics', color: '#8b5cf6' },
  { name: 'Fashion & Selfcare', icon: '💄', path: '/products/fashion-selfcare', color: '#ec4899' },
  { name: 'Household', icon: '🏠', path: '/products/household', color: '#06b6d4' },
  { name: 'Kids', icon: '👶', path: '/products/kids', color: '#f97316' },
  { name: 'Trending', icon: '🔥', path: '/products/trending', color: '#ef4444' }
];

const benefits = [
  { icon: '🚚', title: 'Free Delivery', description: 'On orders above $50' },
  { icon: '⚡', title: 'Quick Delivery', description: 'Within 2 hours' },
  { icon: '🎯', title: 'Best Quality', description: 'Fresh products daily' },
  { icon: '💳', title: 'Secure Payment', description: '100% protected' }
];

const sampleProducts = [
  { id: 1, name: 'Fresh Apples', price: 180, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', category: 'Fruits & Veggies', rating: 4.5 },
  { id: 2, name: 'Organic Milk', price: 65, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', category: 'Dairy Products', rating: 4.8 },
  { id: 3, name: 'Fresh Bread', price: 40, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', category: 'Snacks & Drinks', rating: 4.6 },
  { id: 4, name: 'Orange Juice', price: 120, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400', category: 'Snacks & Drinks', rating: 4.7 },
  { id: 5, name: 'Fresh Bananas', price: 50, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', category: 'Fruits & Veggies', rating: 4.4 },
  { id: 6, name: 'Greek Yogurt', price: 80, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', category: 'Dairy Products', rating: 4.9 },
  { id: 7, name: 'Fresh Tomatoes', price: 60, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400', category: 'Fruits & Veggies', rating: 4.3 },
  { id: 8, name: 'Cheese Slices', price: 150, image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400', category: 'Dairy Products', rating: 4.7 }
];

function Home({ addToCart }) {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/products');
        if (response.ok) {
          const data = await response.json();
          const mappedProducts = data.slice(0, 8).map(product => ({
            ...product,
            image: product.imageUrl || sampleProducts.find(p => p.name === product.name)?.image || 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=400'
          }));
          setFeaturedProducts(mappedProducts.length > 0 ? mappedProducts : sampleProducts);
        } else {
          setFeaturedProducts(sampleProducts);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        setFeaturedProducts(sampleProducts);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home">
      {/* Top Promo Banner */}
      <div className="promo-banner">
        <div className="container">
          <div className="promo-content">
            <span className="promo-icon">🎉</span>
            <p className="promo-text">
              <strong>GRAND OPENING SALE!</strong> Get 50% OFF on your first order + FREE delivery! Use code: <span className="promo-code">FRESH50</span>
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title fade-in">
                Fresh Groceries
                <span className="highlight"> Delivered</span>
                <br />to Your Doorstep
              </h1>
              <p className="hero-description fade-in">
                Shop from a wide range of fresh products and get them delivered within 2 hours.
                Quality guaranteed, satisfaction delivered!
              </p>
              <div className="hero-actions fade-in">
                <Link to="/products" className="btn btn-primary btn-large">
                  Shop Now
                </Link>
                <Link to="/products/trending" className="btn btn-outline btn-large">
                  View Trending
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-image-content">
                <span className="hero-emoji">🛒</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="offers-section">
        <div className="container">
          <div className="offers-grid">
            <div className="offer-card offer-card-large">
              <div className="offer-content">
                <span className="offer-badge">Limited Time</span>
                <h3 className="offer-title">50% OFF</h3>
                <p className="offer-subtitle">On First Order</p>
                <p className="offer-description">Get amazing discounts on your first purchase</p>
                <Link to="/products" className="btn-offer">Shop Now →</Link>
              </div>
              <div className="offer-image">
                <span className="offer-emoji">🎁</span>
              </div>
            </div>

            <div className="offer-card offer-card-delivery">
              <div className="offer-content">
                <span className="offer-icon">⚡</span>
                <h3 className="offer-title">Express Delivery</h3>
                <p className="offer-description">Get your groceries delivered in just 15 minutes</p>
                <Link to="/products" className="btn-offer-secondary">Order Now →</Link>
              </div>
            </div>

            <div className="offer-card offer-card-fresh">
              <div className="offer-content">
                <span className="offer-icon">🌿</span>
                <h3 className="offer-title">Farm Fresh</h3>
                <p className="offer-description">100% organic products directly from farms</p>
                <Link to="/products/fruits-veggies" className="btn-offer-secondary">Explore →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card fade-in">
                <span className="benefit-icon">{benefit.icon}</span>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {featuredCategories.map((category, index) => (
              <Link 
                key={index} 
                to={category.path} 
                className="category-card"
                style={{ '--category-color': category.color }}
              >
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-name">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} className="product-emoji" />
                  <span className="product-badge">Fresh</span>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-rating">
                    <span className="stars">⭐</span>
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  <div className="product-footer">
                    <span className="product-price">₹{product.price}</span>
                    <button 
                      className="btn-add-cart"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Shopping?</h2>
            <p className="cta-description">
              Join thousands of satisfied customers and get fresh groceries delivered today!
            </p>
            <Link to="/products" className="btn btn-primary btn-large">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
