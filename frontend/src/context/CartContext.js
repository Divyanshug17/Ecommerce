import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user) fetchCart();
    else setCart({ items: [], totalPrice: 0 });
  }, [user]);

  useEffect(() => {
    setCartCount(cart.items.reduce((acc, item) => acc + item.quantity, 0));
  }, [cart]);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get('/api/cart');
      setCart(data.cart || { items: [], totalPrice: 0 });
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await axios.post('/api/cart', { productId, quantity });
    setCart(data.cart);
    return data;
  };

  const updateQuantity = async (productId, quantity) => {
    const { data } = await axios.put(`/api/cart/${productId}`, { quantity });
    setCart(data.cart);
  };

  const removeFromCart = async (productId) => {
    const { data } = await axios.delete(`/api/cart/${productId}`);
    setCart(data.cart);
  };

  const clearCart = async () => {
    await axios.delete('/api/cart/clear');
    setCart({ items: [], totalPrice: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, updateQuantity, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};
