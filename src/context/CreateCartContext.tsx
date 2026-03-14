import { createContext } from "react";
import type { CartItem } from "../typescript/interface/cart.interface";
import type { CartAction } from "../typescript/type/cart.type";
export interface CardContextType {
  cart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
  cartCount: number;
  totalPrice: number;
}

export const CartCreateContext = createContext<CardContextType | undefined>(
  undefined,
);
