export const checkout = async (req, res) => {
  try {
    const { cartItems } = req.body;
    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const receipt = {
      total,
      timestamp: new Date().toISOString(),
    };
    res.json(receipt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
