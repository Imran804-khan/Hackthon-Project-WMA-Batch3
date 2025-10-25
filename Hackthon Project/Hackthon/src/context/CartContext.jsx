import React, { createContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';

const CartContext = createContext();

// Initial state
const initialState = [];

const validateProduct = (product) => {
  if (!product || typeof product !== 'object') {
    throw new Error('Invalid product object');
  }
  if (!product.id || !product.price || typeof product.price !== 'number') {
    throw new Error('Product must have valid id and price properties');
  }
  return true;
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CART': {
      try {
        if (!Array.isArray(action.payload)) {
          throw new Error('Invalid cart data format');
        }
        return action.payload;
      } catch (error) {
        console.error('Error loading cart:', error);
        return state;
      }
    }
    
    case 'ADD_TO_CART': {
      try {
        validateProduct(action.payload);
        const existingItem = state.find(item => item.id === action.payload.id);
        if (existingItem) {
          return state.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...state, { ...action.payload, quantity: 1 }];
      } catch (error) {
        console.error('Error adding to cart:', error);
        return state;
      }
    }
    
    case 'REMOVE_FROM_CART': {
      try {
        if (!action.payload) {
          throw new Error('Product ID is required');
        }
        return state.filter(item => item.id !== action.payload);
      } catch (error) {
        console.error('Error removing from cart:', error);
        return state;
      }
    }
    
    case 'UPDATE_QUANTITY': {
      try {
        const { id, quantity } = action.payload;
        if (!id || typeof quantity !== 'number' || quantity < 0) {
          throw new Error('Invalid quantity update parameters');
        }
        return state.map(item =>
          item.id === id
            ? { ...item, quantity }
            : item
        );
      } catch (error) {
        console.error('Error updating quantity:', error);
        return state;
      }
    }
    
    case 'CLEAR_CART': {
      return [];
    }
    
    default: {
      console.warn(`Unknown action type: ${action.type}`);
      return state;
    }
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('ecommerce-cart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('ecommerce-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  const addToCart = useCallback((product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
    }
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const getCartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const itemTotal = item.price * item.quantity;
      return Number((total + itemTotal).toFixed(2));
    }, 0);
  }, [cart]);

  const getCartItemsCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const isInCart = useCallback((productId) => {
    return cart.some(item => item.id === productId);
  }, [cart]);

  const contextValue = useMemo(() => ({
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    isInCart
  }), [
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    isInCart
  ]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Export the context for use in the custom hook
export { CartContext };