import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Products.css';

const allProducts = [
  // Fruits & Veggies
  { id: 1, name: 'Fresh Apples', price: 180, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', category: 'fruits-veggies', rating: 4.5, description: 'Crisp and sweet' },
  { id: 2, name: 'Fresh Bananas', price: 50, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', category: 'fruits-veggies', rating: 4.4, description: 'Rich in potassium' },
  { id: 3, name: 'Fresh Tomatoes', price: 60, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400', category: 'fruits-veggies', rating: 4.3, description: 'Vine-ripened' },
  { id: 4, name: 'Fresh Carrots', price: 40, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', category: 'fruits-veggies', rating: 4.6, description: 'Organic carrots' },
  { id: 5, name: 'Fresh Broccoli', price: 70, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400', category: 'fruits-veggies', rating: 4.5, description: 'Farm fresh' },
  { id: 6, name: 'Fresh Strawberries', price: 200, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400', category: 'fruits-veggies', rating: 4.8, description: 'Sweet berries' },

  // Dairy Products
  { id: 7, name: 'Organic Milk', price: 65, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', category: 'dairy', rating: 4.8, description: 'Whole milk' },
  { id: 8, name: 'Greek Yogurt', price: 80, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', category: 'dairy', rating: 4.9, description: 'Protein-rich' },
  { id: 9, name: 'Cheese Slices', price: 150, image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400', category: 'dairy', rating: 4.7, description: 'Premium quality' },
  { id: 10, name: 'Fresh Butter', price: 120, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400', category: 'dairy', rating: 4.6, description: 'Unsalted butter' },
  { id: 11, name: 'Cream Cheese', price: 110, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400', category: 'dairy', rating: 4.7, description: 'Smooth & creamy' },

  // Snacks & Drinks
  { id: 12, name: 'Fresh Bread', price: 40, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', category: 'snacks-drinks', rating: 4.6, description: 'Freshly baked' },
  { id: 13, name: 'Orange Juice', price: 120, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400', category: 'snacks-drinks', rating: 4.7, description: 'Fresh squeezed' },
  { id: 14, name: 'Chocolate Cookies', price: 90, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400', category: 'snacks-drinks', rating: 4.8, description: 'Delicious treats' },
  { id: 15, name: 'Potato Chips', price: 70, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400', category: 'snacks-drinks', rating: 4.5, description: 'Crispy snacks' },
  { id: 16, name: 'Coffee Beans', price: 450, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400', category: 'snacks-drinks', rating: 4.9, description: 'Premium blend' },

  // Electronics
  { id: 17, name: 'Wireless Earbuds', price: 2499, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', category: 'electronics', rating: 4.6, description: 'Crystal clear sound' },
  { id: 18, name: 'Smart Watch', price: 8999, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400', category: 'electronics', rating: 4.7, description: 'Track your fitness' },
  { id: 19, name: 'Bluetooth Speaker', price: 3999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', category: 'electronics', rating: 4.8, description: 'Powerful audio' },
  { id: 20, name: 'Phone Charger', price: 799, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400', category: 'electronics', rating: 4.5, description: 'Fast charging' },

  // Fashion & Selfcare
  { id: 21, name: 'Face Cream', price: 899, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400', category: 'fashion-selfcare', rating: 4.7, description: 'Anti-aging formula' },
  { id: 22, name: 'Shampoo', price: 350, image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400', category: 'fashion-selfcare', rating: 4.6, description: 'Nourishing hair care' },
  { id: 23, name: 'Perfume', price: 1999, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', category: 'fashion-selfcare', rating: 4.8, description: 'Elegant fragrance' },
  { id: 24, name: 'Sunglasses', price: 1299, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400', category: 'fashion-selfcare', rating: 4.5, description: 'UV protection' },

  // Household Essentials
  { id: 25, name: 'Laundry Detergent', price: 499, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400', category: 'household', rating: 4.7, description: 'Deep cleaning' },
  { id: 26, name: 'Paper Towels', price: 299, image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400', category: 'household', rating: 4.6, description: 'Super absorbent' },
  { id: 27, name: 'Dish Soap', price: 199, image: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=400', category: 'household', rating: 4.8, description: 'Grease-fighting' },
  { id: 28, name: 'Trash Bags', price: 399, image: 'https://images.unsplash.com/photo-1621891334295-c14abaa4e102?w=400', category: 'household', rating: 4.5, description: 'Extra strong' },

  // Kids
  { id: 29, name: 'Baby Diapers', price: 1299, image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400', category: 'kids', rating: 4.8, description: 'Ultra soft' },
  { id: 30, name: 'Kids Snacks', price: 150, image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400', category: 'kids', rating: 4.6, description: 'Healthy treats' },
  { id: 31, name: 'Coloring Books', price: 249, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', category: 'kids', rating: 4.7, description: 'Creative fun' },
  { id: 32, name: 'Baby Wipes', price: 299, image: 'https://images.unsplash.com/photo-1584866595418-360e6361da5b?w=400', category: 'kids', rating: 4.9, description: 'Gentle & safe' },

  // Trending
  { id: 33, name: 'Avocado', price: 120, image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400', category: 'trending', rating: 4.9, description: 'Super food' },
  { id: 34, name: 'Protein Bar', price: 80, image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=400', category: 'trending', rating: 4.7, description: 'Energy boost' },
  { id: 35, name: 'Green Tea', price: 350, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', category: 'trending', rating: 4.8, description: 'Antioxidant rich' },
  { id: 36, name: 'Kombucha', price: 180, image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400', category: 'trending', rating: 4.6, description: 'Probiotic drink' },
];

const categoryNames = {
  'fruits-veggies': 'Fruits & Veggies',
  'dairy': 'Dairy Products',
  'snacks-drinks': 'Snacks & Drinks',
  'electronics': 'Electronics',
  'fashion-selfcare': 'Fashion & Selfcare',
  'household': 'Household Essentials',
  'kids': 'Kids',
  'trending': 'Trending'
};

function Products({ addToCart }) {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:8080/api/products');
        if (response.ok) {
          const data = await response.json();
          // Map backend data to frontend format
          const mappedProducts = data.map(product => ({
            ...product,
            image: product.imageUrl || allProducts.find(p => p.name === product.name)?.image || 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=400'
          }));
          setProducts(mappedProducts.length > 0 ? mappedProducts : allProducts);
        } else {
          // Fallback to sample data if API fails
          setProducts(allProducts);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to sample data if API fails
        setProducts(allProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (category && category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
  }, [products, category, searchQuery, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedToCart({ ...addedToCart, [product.id]: true });
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const categoryTitle = category ? categoryNames[category] || 'All Products' : 'All Products';

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <div className="container">
          <h1 className="page-title">{categoryTitle}</h1>
          <p className="page-subtitle">
            {filteredProducts.length} products available
          </p>
        </div>
      </div>

      <div className="container">
        <div className="products-controls">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="filter-search"
            />
          </div>

          <div className="sort-filter">
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <span className="no-products-icon">📦</span>
            <h2>No products found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} className="product-emoji" />
                  <span className="product-badge">Fresh</span>
                </div>
                <div className="product-info">
                  <span className="product-category">
                    {categoryNames[product.category]}
                  </span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-rating">
                    <span className="stars">⭐</span>
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  <div className="product-footer">
                    <span className="product-price">₹{product.price}</span>
                    <button
                      className={`btn-add-cart ${addedToCart[product.id] ? 'added' : ''}`}
                      onClick={() => handleAddToCart(product)}
                      disabled={addedToCart[product.id]}
                    >
                      {addedToCart[product.id] ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
