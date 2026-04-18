import { useState } from "react";
import Cart from "./Cart";
import Checkout from "./Checkout";

export default function App() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Shoes", price: 50, qty: 1 },
    { id: 2, name: "T-Shirt", price: 20, qty: 2 },
  ]);

  const [showCheckout, setShowCheckout] = useState(false);

  // Update quantity
  const updateQty = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Number(qty) } : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      {!showCheckout ? (
        <>
          <Cart
            items={cartItems}
            updateQty={updateQty}
            removeItem={removeItem}
          />

          <h3>Total: ${total}</h3>

          <button onClick={() => setShowCheckout(true)}>
            Proceed to Checkout
          </button>
        </>
      ) : (
        <Checkout total={total} items={cartItems} />
      )}
    </div>
  );
}