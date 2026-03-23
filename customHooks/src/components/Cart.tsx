import CartItem from "./CartItem.tsx";
import type { Product } from "../types.ts";

export default function Cart({ cart, onUpdateQuantity, onRemove, total }) {
  if (cart.length === 0) {
    return <div className="cart empty">Your cart is empty</div>
  }
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {
        cart.map((item:Product) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))
      }
      <div className="cart-total">
        <h3>Total: ${total}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}