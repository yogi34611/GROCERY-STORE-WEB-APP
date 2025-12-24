import api from './api';

export const cartService = {
  // Get user's cart
  getCart: async (userId) => {
    try {
      const response = await api.get(`/cart/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch cart';
    }
  },

  // Add item to cart
  addToCart: async (userId, productId, quantity = 1) => {
    try {
      const response = await api.post('/cart/add', {
        userId,
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to add item to cart';
    }
  },

  // Update cart item
  updateCartItem: async (userId, productId, quantity) => {
    try {
      const response = await api.put('/cart/update', {
        userId,
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update cart item';
    }
  },

  // Remove item from cart
  removeFromCart: async (userId, productId) => {
    try {
      const response = await api.delete(`/cart/${userId}/item/${productId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to remove item from cart';
    }
  },

  // Clear cart
  clearCart: async (userId) => {
    try {
      const response = await api.delete(`/cart/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to clear cart';
    }
  },
};

export default cartService;
