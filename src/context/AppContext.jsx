"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [exitIntentTriggered, setExitIntentTriggered] = useState(false);
  const [exitPopupDismissed, setExitPopupDismissed] = useState(false);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('ef_cart');
    const savedWishlist = localStorage.getItem('ef_wishlist');
    setTimeout(() => {
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    }, 0);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('ef_cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('ef_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Exit intent popup handler
  useEffect(() => {
    if (exitPopupDismissed) return;

    const handleMouseLeave = (e) => {
      // Trigger if mouse goes above the viewport top edge (clientY < 15)
      if (e.clientY < 15) {
        setExitIntentTriggered(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [exitPopupDismissed]);

  // Expanded addToCart to support purchase modes ('buy' | 'rent') and tenures (3 | 6 | 12)
  const addToCart = (product, mode = 'buy', duration = 12) => {
    setCart((prevCart) => {
      // Uniqueness checks id, mode, and rent tenure
      const existingIndex = prevCart.findIndex((item) =>
        item.id === product.id &&
        item.purchaseMode === mode &&
        (mode === 'rent' ? item.rentDuration === duration : true)
      );

      if (existingIndex > -1) {
        return prevCart.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      // Compute pricing and deposit
      let itemPrice = product.price;
      let securityDeposit = 0;
      if (mode === 'rent') {
        securityDeposit = product.securityDeposit || 0;
        if (duration === 3) itemPrice = product.rentPrice3Mo;
        else if (duration === 6) itemPrice = product.rentPrice6Mo;
        else if (duration === 12) itemPrice = product.rentPrice12Mo;
      }

      return [...prevCart, {
        id: product.id,
        name: product.name,
        image: product.image,
        price: itemPrice,
        purchaseMode: mode,
        rentDuration: mode === 'rent' ? duration : null,
        securityDeposit: securityDeposit,
        quantity: 1
      }];
    });
    setIsCartOpen(true); // Auto-open cart drawer on item add
  };

  const removeFromCart = (cartItem) => {
    setCart((prevCart) =>
      prevCart.filter((item) =>
        !(item.id === cartItem.id &&
          item.purchaseMode === cartItem.purchaseMode &&
          item.rentDuration === cartItem.rentDuration)
      )
    );
  };

  const updateQuantity = (cartItem, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItem);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItem.id &&
        item.purchaseMode === cartItem.purchaseMode &&
        item.rentDuration === cartItem.rentDuration
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.find((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  const dismissExitPopup = () => {
    setExitIntentTriggered(false);
    setExitPopupDismissed(true);
  };

  // Separate financial subtotals
  const cartBuyTotal = cart.reduce((sum, item) => sum + (item.purchaseMode === 'buy' ? item.price * item.quantity : 0), 0);
  const cartRentMonthlyTotal = cart.reduce((sum, item) => sum + (item.purchaseMode === 'rent' ? item.price * item.quantity : 0), 0);
  const cartDepositTotal = cart.reduce((sum, item) => sum + (item.purchaseMode === 'rent' ? item.securityDeposit * item.quantity : 0), 0);
  const cartTotal = cartBuyTotal + cartRentMonthlyTotal + cartDepositTotal;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        exitIntentTriggered,
        setExitIntentTriggered,
        dismissExitPopup,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartBuyTotal,
        cartRentMonthlyTotal,
        cartDepositTotal,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
