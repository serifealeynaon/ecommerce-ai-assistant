const express = require("express");
const cors = require("cors");
const path = require("path");
const config = require("./src/config");
const chatRoutes = require("./src/routes/chatRoutes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api", chatRoutes);

// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Error handling
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`🛒 ShopMind AI running on http://localhost:${config.port}`);
  console.log(`📦 Environment: ${config.nodeEnv}`);
});

module.exports = app;
