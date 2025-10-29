# Frontend
React + Bootstrap frontend for the provided backend.

Features:
- Products list (GET /api/products)
- Add to cart (POST /api/cart)
- View cart (GET /api/cart)
- Remove item from cart (DELETE /api/cart/:id)
- Checkout simulation (POST /api/checkout)

How to run:
1. Install dependencies: `npm install`
2. Start dev server: `npm start`
3. Ensure backend is running and accessible at the same domain/port or use a proxy in package.json or setup CORS on backend.
