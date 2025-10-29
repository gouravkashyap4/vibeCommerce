import Product from '../models/productModel.js';
import { mockProducts } from '../utils/mockData.js';


export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (products.length === 0) return res.json(mockProducts);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
