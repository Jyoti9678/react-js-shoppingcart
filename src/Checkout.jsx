import { useState } from "react";

export default function Checkout({ total, items }) {
  const [form, setForm] = useState({
    name: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    alert(
      `Order placed!\nName: ${form.name}\nTotal: $${total}`
    );
  };

  return (
    <div>
      <h2>Checkout</h2>

      <h3>Order Summary</h3>
      {items.map((item) => (
        <p key={item.id}>
          {item.name} x {item.qty} = ${item.price * item.qty}
        </p>
      ))}

      <h3>Total: ${total}</h3>

      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />
      <br />

      <input
        name="address"
        placeholder="Address"
        onChange={handleChange}
      />
      <br />

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}