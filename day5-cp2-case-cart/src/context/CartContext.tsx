import { createContext } from "react";
import type { CartItem } from "../types/CartItem";

export interface CartContextType {
  cart: CartItem[];
  loading: boolean;

  addToCart: (product: { id: number; name: string; price: number }) => void;

  updateQuantity: (id: number, quantity: number) => void;

  removeItem: (id: number) => void;
}

export const CartContext = createContext<CartContextType | null>(null);
