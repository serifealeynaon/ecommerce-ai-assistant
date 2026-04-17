const { v4: uuidv4 } = require("uuid");
const llmService = require("../services/llmService");
const productService = require("../services/productService");
const orderService = require("../services/orderService");

/**
 * POST /api/chat
 * Main chat endpoint — sends user message to LLM with context.
 */
async function handleChat(req, res, next) {
  try {
    const { message, sessionId } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required." });
    }

    const session = sessionId || uuidv4();
    const result = await llmService.chat(session, message.trim());

    // Extract mentioned product IDs from the AI response
    const mentionedProducts = extractProductIds(result.reply);

    res.json({
      reply: result.reply,
      sessionId: session,
      products: mentionedProducts,
      usage: result.usage,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/products
 * List all products with optional category filter.
 */
function getProducts(req, res) {
  const { category } = req.query;

  const results = category
    ? productService.filterByCategory(category)
    : productService.getAll();

  res.json({ count: results.length, products: results });
}

/**
 * GET /api/products/search?q=keyword
 * Search products by keyword.
 */
function searchProducts(req, res) {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: "Search query (q) is required." });
  }

  const results = productService.search(q);
  res.json({ query: q, count: results.length, products: results });
}

/**
 * GET /api/orders/:orderId
 * Get order status.
 */
function getOrder(req, res) {
  const { orderId } = req.params;
  const order = orderService.getById(orderId);

  if (!order) {
    return res.status(404).json({ error: `Order ${orderId} not found.` });
  }

  res.json({
    ...order,
    statusText: orderService.getStatusText(order),
  });
}

/**
 * POST /api/chat/clear
 * Clear conversation history for a session.
 */
function clearChat(req, res) {
  const { sessionId } = req.body;
  if (sessionId) {
    llmService.clearSession(sessionId);
  }
  res.json({ message: "Conversation cleared." });
}

/**
 * Extract product IDs mentioned in the AI response.
 */
function extractProductIds(text) {
  const matches = text.match(/PRD-\d{3}/g);
  if (!matches) return [];

  const unique = [...new Set(matches)];
  return unique
    .map((id) => productService.getById(id))
    .filter(Boolean);
}

module.exports = { handleChat, getProducts, searchProducts, getOrder, clearChat };
