import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('maison_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('maison_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, selectedSizeName = '100ml') => {
    // Find the price for the selected size
    const sizeObj = product.sizes.find(s => s.size === selectedSizeName) || product.sizes[0];
    const price = sizeObj.price;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.id === product.id && item.size === selectedSizeName
      );

      if (existingIndex > -1) {
        const nextItems = [...prev];
        nextItems[existingIndex].quantity += 1;
        return nextItems;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            slug: product.slug,
            size: selectedSizeName,
            price: price,
            image: product.images[0],
            quantity: 1,
            scentFamily: product.scentFamily
          }
        ];
      }
    });

    // Auto-open cart drawer when adding an item for premium feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (productId, size) => {
    setCartItems(prev => prev.filter(item => !(item.id === productId && item.size === size)));
  };

  const updateQuantity = (productId, size, count) => {
    if (count <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId && item.size === size ? { ...item, quantity: count } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
