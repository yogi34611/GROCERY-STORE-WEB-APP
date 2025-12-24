import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Products from './pages/Products';
import Cart from './pages/Cart';
import './App.css';
// Firebase removed: initialization not needed

function App() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Load cart from localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleLogin = async (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Load cart from backend after login
    if (userData.id) {
      try {
        const response = await fetch(`http://localhost:8080/api/cart/${userData.id}`);
        if (response.ok) {
          const backendCart = await response.json();
          // Merge with local cart if any
          const mergedCart = [...cartItems];
          backendCart.forEach(backendItem => {
            const existingIndex = mergedCart.findIndex(item => item.id === backendItem.productId);
            if (existingIndex >= 0) {
              mergedCart[existingIndex].quantity += backendItem.quantity;
            } else {
              mergedCart.push({
                id: backendItem.productId,
                name: backendItem.productName,
                image: backendItem.imageUrl,
                price: backendItem.price,
                quantity: backendItem.quantity
              });
            }
          });
          setCartItems(mergedCart);
        }
      } catch (error) {
        console.error('Failed to load cart from backend:', error);
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const addToCart = async (product, quantity = 1) => {
    // Update local state first for immediate UI feedback
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });

    // If user is logged in, sync with backend
    if (user && user.id) {
      try {
        await fetch(`http://localhost:8080/api/cart/${user.id}/add?productId=${product.id}&qty=${quantity}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          }
        });
      } catch (error) {
        console.error('Failed to sync cart with backend:', error);
      }
    }
  };

  const updateCartItem = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = async (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    
    // Sync with backend if user is logged in
    if (user && user.id) {
      try {
        // Backend doesn't have individual item delete, so we clear and re-add
        await fetch(`http://localhost:8080/api/cart/${user.id}/clear`, {
          method: 'DELETE'
        });
        
        // Re-add remaining items
        const remainingItems = cartItems.filter(item => item.id !== productId);
        for (const item of remainingItems) {
          await fetch(`http://localhost:8080/api/cart/${user.id}/add?productId=${item.id}&qty=${item.quantity}`, {
            method: 'POST'
          });
        }
      } catch (error) {
        console.error('Failed to sync cart removal with backend:', error);
      }
    }
  };

  const clearCart = async () => {
    setCartItems([]);
    
    // Clear backend cart if user is logged in
    if (user && user.id) {
      try {
        await fetch(`http://localhost:8080/api/cart/${user.id}/clear`, {
          method: 'DELETE'
        });
      } catch (error) {
        console.error('Failed to clear backend cart:', error);
      }
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} cartCount={cartItems.length} />
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/products/:category" element={<Products addToCart={addToCart} />} />
          <Route 
            path="/cart" 
            element={
              <Cart 
                cartItems={cartItems}
                updateCartItem={updateCartItem}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
                user={user}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
