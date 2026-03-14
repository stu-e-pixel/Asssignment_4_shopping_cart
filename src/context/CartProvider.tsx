import { useReducer, type ReactNode } from "react";
import { CartCreateContext } from "./CreateCartContext";
import { CartReducer, InitialCartState } from "../reducr/CartReducer";

const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(CartReducer, InitialCartState);
  const cartCount = state.cart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = state.cart.reduce(
    (total, item) => Math.floor(total + item.price * item.qty),
    0,
  );
  return (
    <CartCreateContext
      value={{ cart: state.cart, dispatch, cartCount, totalPrice }}
    >
      {children}
    </CartCreateContext>
  );
};

export default CartProvider;
