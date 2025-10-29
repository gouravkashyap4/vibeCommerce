import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cart");
      setCart(res.data);
    } catch (err) {
      console.error("Fetch cart error:", err);
      setCart({ items: [], total: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);


  const removeItem = async (productId) => {
  try {
    await axios.delete(`http://localhost:5000/api/cart/${productId}`);
    await fetchCart(); 
  } catch (err) {
    console.error("Remove failed:", err);
    alert(" Failed to remove item");
  }
};

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🛒 Your Cart</h2>

      {cart.items.length === 0 ? (
        <div className="text-center">
          <p>Cart is empty.</p>
          <Link to="/" className="btn btn-outline-dark">
            Go to Products
          </Link>
        </div>
      ) : (
        <>
          <div className="list-group mb-3">
            {cart.items.map((it) => (
              <div
                key={it.productId}
                className="list-group-item d-flex align-items-center"
              >
                <img
                  src={it.product.image}
                  alt={it.product.name}
                  style={{ width: 80, height: 60, objectFit: "cover" }}
                  className="me-3"
                />
                <div className="flex-grow-1">
                  <div className="fw-bold">{it.product.name}</div>
                  <div>Qty: {it.qty}</div>
                </div>
                <div className="text-end">
                  <div>₹ {it.product.price * it.qty}</div>
                  <button
                    className="btn btn-sm btn-outline-dark mt-2"
                    onClick={() => removeItem(it.productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div className="fw-bold">Total: ₹ {cart.total}</div>
            <Link to="/checkout" className="btn btn-dark">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
