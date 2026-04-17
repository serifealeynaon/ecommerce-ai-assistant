const products = require("../data/products.json");

class ProductService {
  getAll() {
    return products;
  }

  getById(id) {
    return products.find((p) => p.id === id) || null;
  }

  search(query) {
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.includes(q))
    );
  }

  filterByCategory(category) {
    return products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  filterByPriceRange(min, max) {
    return products.filter((p) => p.price >= min && p.price <= max);
  }

  getInStock() {
    return products.filter((p) => p.stock > 0);
  }

  /**
   * Build a compact product catalog string for the LLM context.
   * Keeps token usage low while giving the model enough info.
   */
  getCatalogForLLM() {
    return products
      .map(
        (p) =>
          `[${p.id}] ${p.name} | $${p.price} | ⭐${p.rating} | Stock: ${p.stock} | Category: ${p.category} | ${p.description}`
      )
      .join("\n");
  }
}

module.exports = new ProductService();
