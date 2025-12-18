const express = require("express");
const { getCart, addToCart, removeFromCart, clearCart } = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/cart - Get user's cart
router.get("/", protect, getCart);

// POST /api/cart - Add item to cart
router.post("/", protect, addToCart);

// DELETE /api/cart/:itemId - Remove item from cart
router.delete("/:itemId", protect, removeFromCart);

// DELETE /api/cart - Clear cart
router.delete("/", protect, clearCart);

module.exports = router;