const express = require("express");
const router = express.Router();
const {
  handleChat,
  getProducts,
  searchProducts,
  getOrder,
  clearChat,
} = require("../controllers/chatController");

// Chat
router.post("/chat", handleChat);
router.post("/chat/clear", clearChat);

// Products
router.get("/products", getProducts);
router.get("/products/search", searchProducts);

// Orders
router.get("/orders/:orderId", getOrder);

module.exports = router;
