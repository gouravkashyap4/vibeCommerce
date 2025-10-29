import React, { useState } from "react";
import axios from "axios";

export default function Checkout() {
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      const cartRes = await axios.get("http://localhost:5000/api/cart");
      const items = cartRes.data.items.map((i) => ({
        price: i.product.price,
        qty: i.qty,
      }));

      const res = await axios.post("http://localhost:5000/api/checkout", {
        cartItems: items,
      });

      setMessage(
        `Payment simulated. Receipt total ₹${res.data.total} at ${res.data.timestamp}`
      );
    } catch (err) {
      console.error(err);
      setMessage("Checkout failed");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="container mt-4 text-center">
      <h2 className="mb-4">💳 Checkout</h2>
      <button
        className="btn btn-dark"
        onClick={handleCheckout}
        disabled={processing}
      >
        {processing ? "Processing..." : "Simulate Payment"}
      </button>
      {message && <div className="alert alert-secondary mt-3">{message}</div>}
    </div>
  );
}
