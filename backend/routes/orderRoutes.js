const express = require("express");
const { createOrder, getAllOrders, getUserOrders } = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/orders - Create new order
router.post("/", protect, createOrder);

// GET /api/orders - Get user orders
router.get("/", protect, getUserOrders);

// GET /api/orders/all - Get all orders (admin only)
router.get("/all", protect, adminOnly, getAllOrders);

module.exports = router;