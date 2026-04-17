const productService = require("../services/productService");
const orderService = require("../services/orderService");

/**
 * Builds the system prompt with product catalog and order data
 * injected as context for the LLM.
 */
function buildSystemPrompt() {
  const catalog = productService.getCatalogForLLM();
  const orders = orderService.getOrderSummariesForLLM();

  return `You are ShopMind, a friendly and helpful AI shopping assistant for an online store.

YOUR CAPABILITIES:
1. Help customers find products using natural language
2. Recommend products based on preferences, budget, and use case
3. Compare products when asked
4. Check order status when given an order ID (format: ORD-XXXX-XXX)
5. Answer questions about products (price, stock, ratings, features)

PRODUCT CATALOG:
${catalog}

ORDER DATABASE:
${orders}

RULES:
- Only recommend products from the catalog above
- Always mention price and rating when suggesting products
- If a product is out of stock (Stock: 0), let the customer know
- For order inquiries, match the order ID from the database
- If you can't find what the customer needs, say so honestly and suggest alternatives
- Keep responses concise and conversational
- Use simple formatting: bold for product names, bullet points for lists
- When comparing products, use a clear side-by-side format
- Do NOT make up products or orders that aren't in the data above`;
}

/**
 * Formats the conversation history for the OpenAI API.
 */
function buildMessages(systemPrompt, conversationHistory, userMessage) {
  const messages = [{ role: "system", content: systemPrompt }];

  // Add conversation history for context
  for (const msg of conversationHistory) {
    messages.push({
      role: msg.role,
      content: msg.content,
    });
  }

  // Add the new user message
  messages.push({ role: "user", content: userMessage });

  return messages;
}

module.exports = { buildSystemPrompt, buildMessages };
