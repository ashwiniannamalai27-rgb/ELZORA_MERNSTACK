import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  fetchCart,
  addToCartApi,
  updateCartItemApi,
  removeCartItemApi,
  clearCartApi,
} from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { token, user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  // Safely extract populated cart items regardless of backend wrapper shape
  const parseCartItems = (responseData) => {
    const rawItems =
      responseData?.cart?.items ||
      responseData?.items ||
      (Array.isArray(responseData) ? responseData : []);

    return rawItems.filter(
      (item) => item && item.productId && typeof item.productId === 'object'
    );
  };

  const loadCart = useCallback(async () => {
    const activeToken = token || localStorage.getItem('elzoraToken');

    if (!activeToken || activeToken === 'null' || activeToken === 'undefined') {
      setCartItems([]);
      setCartLoading(false);
      return;
    }

    setCartLoading(true);
    try {
      const res = await fetchCart();
      setCartItems(parseCartItems(res.data));
    } catch (err) {
      console.error('Error loading cart:', err.response?.data || err.message);
      setCartItems([]);
    } finally {
      setCartLoading(false);
    }
  }, [token]);

  // Reload cart whenever auth token or user changes
  useEffect(() => {
    loadCart();
  }, [loadCart, user]);

  const addItem = async (productId, quantity = 1) => {
    const activeToken = token || localStorage.getItem('elzoraToken');
    if (!activeToken) {
      throw new Error('Please log in to add items to your cart.');
    }
    const res = await addToCartApi(productId, quantity);
    setCartItems(parseCartItems(res.data));
    return res.data;
  };

  const updateItemQuantity = async (productId, quantity) => {
    const res = await updateCartItemApi(productId, quantity);
    setCartItems(parseCartItems(res.data));
    return res.data;
  };

  const removeItem = async (productId) => {
    const res = await removeCartItemApi(productId);
    setCartItems(parseCartItems(res.data));
    return res.data;
  };

  const clearCart = async () => {
    try {
      await clearCartApi();
    } finally {
      setCartItems([]);
    }
  };

  const clearCartState = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + (item.productId?.price || 0) * (item.quantity || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartLoading,
        cartCount,
        cartSubtotal,
        addItem,
        updateItemQuantity,
        removeItem,
        clearCart,
        loadCart,
        clearCartState,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};