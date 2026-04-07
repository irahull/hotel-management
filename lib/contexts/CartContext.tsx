"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  roomId: string;
  roomName: string;
  price: number;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  totalPrice: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (roomId: string) => void;
  updateItem: (roomId: string, item: CartItem) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to load cart from localStorage", error);
      }
    }
    setMounted(true);
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("cart", JSON.stringify(items));
    }
  }, [items, mounted]);

  const addToCart = (item: CartItem) => {
    setItems((prevItems) => {
      // Check if item with same roomId and dates already exists
      const existingIndex = prevItems.findIndex(
        (i) =>
          i.roomId === item.roomId &&
          i.checkInDate === item.checkInDate &&
          i.checkOutDate === item.checkOutDate
      );

      if (existingIndex > -1) {
        // Update quantity if exists
        const updated = [...prevItems];
        updated[existingIndex].guests = item.guests;
        updated[existingIndex].totalPrice = item.totalPrice;
        return updated;
      }

      return [...prevItems, item];
    });
  };

  const removeFromCart = (roomId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.roomId !== roomId));
  };

  const updateItem = (roomId: string, item: CartItem) => {
    setItems((prevItems) =>
      prevItems.map((i) => (i.roomId === roomId ? item : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.totalPrice, 0);
  };

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateItem, clearCart, getTotalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
