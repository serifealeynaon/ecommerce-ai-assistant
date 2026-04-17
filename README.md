# 🛒 ShopMind AI — LLM-Powered E-Commerce Assistant

An intelligent e-commerce assistant that uses Large Language Models to provide natural language product search, personalized recommendations, and order support. Built with Node.js, Express, and OpenAI API.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991?style=flat-square&logo=openai&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## ✨ Features

- **Natural Language Search** — Find products by describing what you need in plain language
- **Smart Recommendations** — Get personalized product suggestions based on preferences and context
- **Order Tracking** — Query order status through conversational interface
- **Multi-turn Conversations** — Context-aware chat that remembers what you discussed
- **Product Comparison** — Ask the assistant to compare products side by side
- **Inventory-Aware Responses** — Real-time stock status integrated into answers

## 🏗️ Architecture

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│  Express API │────▶│  LLM Service │
│  (Chat UI)   │◀────│  Controller  │◀────│  (OpenAI)    │
└──────────────┘     └──────┬───────┘     └──────────────┘
                           │
                    ┌──────▼───────┐
                    │   Product    │
                    │   Database   │
                    └──────────────┘
```

## 📦 Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 18+ |
| Framework | Express.js |
| LLM Provider | OpenAI GPT API |
| Database | JSON (extendable to MongoDB/PostgreSQL) |
| Frontend | Vanilla JS + HTML/CSS |
| Testing | Jest |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- An OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ecommerce-ai-assistant.git
cd ecommerce-ai-assistant

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your OpenAI API key

# Start the development server
npm run dev
```

The app will be running at `http://localhost:3000`

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `OPENAI_API_KEY` | Your OpenAI API key | — |
| `OPENAI_MODEL` | Model to use | `gpt-3.5-turbo` |
| `MAX_TOKENS` | Max response tokens | `500` |
| `NODE_ENV` | Environment | `development` |

## 📁 Project Structure

```
ecommerce-ai-assistant/
├── src/
│   ├── config/          # App configuration
│   │   └── index.js
│   ├── controllers/     # Request handlers
│   │   └── chatController.js
│   ├── data/            # Product & order data
│   │   ├── products.json
│   │   └── orders.json
│   ├── middleware/       # Express middleware
│   │   └── errorHandler.js
│   ├── routes/          # API routes
│   │   └── chatRoutes.js
│   ├── services/        # Business logic
│   │   ├── llmService.js
│   │   ├── productService.js
│   │   └── orderService.js
│   └── utils/           # Helper functions
│       └── promptBuilder.js
├── public/              # Static frontend files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── chat.js
│   └── index.html
├── tests/               # Test files
│   └── services.test.js
├── .env.example
├── package.json
├── server.js
└── README.md
```

## 🔌 API Endpoints

### `POST /api/chat`

Send a message to the assistant.

**Request:**
```json
{
  "message": "I need a waterproof jacket under $100",
  "sessionId": "optional-session-id"
}
```

**Response:**
```json
{
  "reply": "I found 3 waterproof jackets under $100 for you...",
  "products": [...],
  "sessionId": "abc-123"
}
```

### `GET /api/products`

List all available products with optional filters.

### `GET /api/products/search?q=keyword`

Search products by keyword.

### `GET /api/orders/:orderId`

Get order status by ID.

## 💡 Example Conversations

```
User: "I'm looking for a birthday gift for my mom who loves cooking"
AI:   "Here are some great cooking gift ideas:
       1. Premium Chef's Knife Set — $89.99 ⭐ 4.8
       2. Artisan Cutting Board — $45.00 ⭐ 4.9
       3. Smart Kitchen Scale — $34.99 ⭐ 4.7
       Would you like more details on any of these?"

User: "Compare the first two"
AI:   "Here's a quick comparison: ..."

User: "Where's my order ORD-2024-001?"
AI:   "Your order ORD-2024-001 is currently in transit.
       Estimated delivery: March 15, 2025."
```

## 🧪 Running Tests

```bash
npm test
```

## 🗺️ Roadmap

- [x] Core chat functionality
- [x] Product search & recommendation
- [x] Order tracking
- [ ] User authentication & session persistence
- [ ] MongoDB/PostgreSQL integration
- [ ] Streaming responses (SSE)
- [ ] Multi-language support (TR/EN)
- [ ] Admin dashboard for product management
- [ ] Rate limiting & caching
- [ ] Docker support

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built by <a href="https://github.com/YOUR_USERNAME">Your Name</a> — bridging e-commerce and AI.
</p>
