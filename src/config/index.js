require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3000,
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
    maxTokens: parseInt(process.env.MAX_TOKENS) || 500,
  },
  nodeEnv: process.env.NODE_ENV || "development",
};
