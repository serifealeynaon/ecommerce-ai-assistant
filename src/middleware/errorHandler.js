function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${err.message}`);

  if (err.message.includes("API key")) {
    return res.status(401).json({ error: err.message });
  }

  if (err.message.includes("Rate limit")) {
    return res.status(429).json({ error: err.message });
  }

  res.status(500).json({
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Something went wrong. Please try again.",
  });
}

module.exports = errorHandler;
