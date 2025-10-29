import { mockProducts } from '../utils/mockData.js';

let cart = [];

export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const product = mockProducts.find((p) => p._id === productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ productId: product._id, qty, product });
    }

    res.status(201).json({ message: 'Added to cart', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const total = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);
    res.json({ items: cart, total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params; 
    cart = cart.filter((item) => item.productId !== id);
    res.json({ message: 'Item removed', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
