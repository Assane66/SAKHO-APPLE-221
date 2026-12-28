// src/context/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string; // Combination of productId and storage
  productId: string;
  name: string;
  storage: string;
  price: number;
  quantity: number;
  thumbnail: string;
  isSinglePiece?: boolean; // Pièce unique (stock réel en boutique ou vente flash)
  maxQuantity?: number; // Quantité maximum autorisée
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  badgePulse: number;
  addWithFeedback: (item: CartItem, source?: HTMLElement | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(0);

  // Load cart from localStorage on initial render
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      if (existingItem) {
        // Si pièce unique ou maxQuantity = 1, ne pas dépasser 1
        if (existingItem.isSinglePiece || existingItem.maxQuantity === 1) {
          return prevCart;
        }
        const maxQ = existingItem.maxQuantity || Infinity;
        const newQ = Math.min(existingItem.quantity + 1, maxQ);
        return prevCart.map(i =>
          i.id === item.id ? { ...i, quantity: newQ } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(prevCart =>
        prevCart.map(item => {
          if (item.id !== itemId) return item;
          // Si pièce unique ou maxQuantity = 1, forcer la quantité à 1
          if (item.isSinglePiece || item.maxQuantity === 1) {
            return { ...item, quantity: 1 };
          }
          const maxQ = item.maxQuantity || Infinity;
          return { ...item, quantity: Math.min(quantity, maxQ) };
        })
      );
    }
  };
  
  const clearCart = () => {
    setCart([]);
  }

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  // Ajout avec envol de la photo vers le panier, rebond du badge, puis panneau latéral.
  const addWithFeedback = (item: CartItem, source?: HTMLElement | null) => {
    addToCart(item);
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = typeof document !== 'undefined'
      ? Array.from(document.querySelectorAll<HTMLElement>('[data-cart-target]')).reverse().find(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; })
      : null;
    if (reduced || !source || !target || !item.thumbnail) {
      setBadgePulse(p => p + 1);
      setDrawerOpen(true);
      return;
    }
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const img = document.createElement('img');
    img.src = item.thumbnail;
    img.alt = '';
    img.style.cssText = `position:fixed;z-index:90;pointer-events:none;object-fit:contain;border-radius:1rem;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;filter:drop-shadow(0 12px 20px rgba(8,127,60,.35));`;
    document.body.appendChild(img);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const anim = img.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.55}px,${dy * 0.55 - 70}px) scale(0.55)`, opacity: 0.95, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(0.12)`, opacity: 0.35 },
    ], { duration: 680, easing: 'cubic-bezier(.22,.9,.3,1)' });
    anim.onfinish = () => {
      img.remove();
      setBadgePulse(p => p + 1);
      setDrawerOpen(true);
    };
    anim.oncancel = () => img.remove();
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, drawerOpen, openDrawer, closeDrawer, badgePulse, addWithFeedback }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
