"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
}

interface CartContextValue extends CartState {
  addItem: (product: Product, size: string, color: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; productId: string; size: string }
  | { type: "UPDATE_QUANTITY"; productId: string; size: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; payload: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.payload };
    case "ADD_ITEM": {
      const existing = state.items.findIndex(
        (i) => i.product.id === action.payload.product.id && i.selectedSize === action.payload.selectedSize
      );
      if (existing >= 0) {
        const items = [...state.items];
        items[existing] = { ...items[existing], quantity: items[existing].quantity + action.payload.quantity };
        return { items };
      }
      return { items: [...state.items, action.payload] };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => !(i.product.id === action.productId && i.selectedSize === action.size)) };
    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return { items: state.items.filter((i) => !(i.product.id === action.productId && i.selectedSize === action.size)) };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === action.productId && i.selectedSize === action.size
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    }
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("rfh-cart");
      if (saved) {
        try {
          dispatch({ type: "HYDRATE", payload: JSON.parse(saved) });
        } catch {
          // ignore corrupted data
        }
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("rfh-cart", JSON.stringify(state.items));
    }
  }, [state.items]);

  const addItem = (product: Product, size: string, color: string) => {
    dispatch({ type: "ADD_ITEM", payload: { product, quantity: 1, selectedSize: size, selectedColor: color } });
  };

  const removeItem = (productId: string, size: string) => {
    dispatch({ type: "REMOVE_ITEM", productId, size });
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId, size, quantity });
  };

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
