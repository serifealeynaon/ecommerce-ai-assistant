const OpenAI = require("openai");
const config = require("../config");
const { buildSystemPrompt, buildMessages } = require("../utils/promptBuilder");

const openai = new OpenAI({
  apiKey: config.openai.apiKey,
});

// In-memory session store (swap with Redis/DB in production)
const sessions = new Map();

const MAX_HISTORY = 20; // Keep last 20 messages per session

class LLMService {
  /**
   * Send a user message and get an AI response.
   * Maintains conversation history per session.
   */
  async chat(sessionId, userMessage) {
    // Get or create session history
    if (!sessions.has(sessionId)) {
      sessions.set(sessionId, []);
    }
    const history = sessions.get(sessionId);

    // Build the full prompt with product/order context
    const systemPrompt = buildSystemPrompt();
    const messages = buildMessages(systemPrompt, history, userMessage);

    try {
      const response = await openai.chat.completions.create({
        model: config.openai.model,
        messages,
        max_tokens: config.openai.maxTokens,
        temperature: 0.7,
      });

      const assistantMessage = response.choices[0].message.content;

      // Update session history
      history.push({ role: "user", content: userMessage });
      history.push({ role: "assistant", content: assistantMessage });

      // Trim history if too long
      if (history.length > MAX_HISTORY) {
        history.splice(0, history.length - MAX_HISTORY);
      }

      return {
        reply: assistantMessage,
        usage: {
          promptTokens: response.usage.prompt_tokens,
          completionTokens: response.usage.completion_tokens,
          totalTokens: response.usage.total_tokens,
        },
      };
    } catch (error) {
      if (error.status === 401) {
        throw new Error("Invalid OpenAI API key. Check your .env file.");
      }
      if (error.status === 429) {
        throw new Error("Rate limit exceeded. Please try again later.");
      }
      throw error;
    }
  }

  /**
   * Clear a session's conversation history.
   */
  clearSession(sessionId) {
    sessions.delete(sessionId);
  }

  /**
   * Get session count (for monitoring).
   */
  getActiveSessionCount() {
    return sessions.size;
  }
}

module.exports = new LLMService();
