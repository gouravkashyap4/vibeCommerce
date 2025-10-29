import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = async (productId) => {
    try {
      await axios.post("http://localhost:5000/api/cart", { productId, qty: 1 });
      alert("Added to cart");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🛍️ Products</h2>
      <div className="row g-3">
        {products.length === 0 && (
          <div className="col-12 text-center">No products found.</div>
        )}
        {products.map((p) => (
          <div key={p._id} className="col-6 col-md-4 col-lg-3">
            <ProductCard product={p} onAdd={addToCart} />
          </div>
        ))}
      </div>
    </div>
  );
}
