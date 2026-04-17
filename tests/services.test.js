const productService = require("../src/services/productService");
const orderService = require("../src/services/orderService");

describe("ProductService", () => {
  test("getAll returns all products", () => {
    const products = productService.getAll();
    expect(products.length).toBeGreaterThan(0);
  });

  test("getById returns correct product", () => {
    const product = productService.getById("PRD-001");
    expect(product).not.toBeNull();
    expect(product.name).toBe("Premium Chef's Knife Set");
  });

  test("getById returns null for invalid ID", () => {
    const product = productService.getById("PRD-999");
    expect(product).toBeNull();
  });

  test("search finds products by name", () => {
    const results = productService.search("knife");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].name.toLowerCase()).toContain("knife");
  });

  test("search finds products by tag", () => {
    const results = productService.search("gaming");
    expect(results.length).toBeGreaterThan(0);
  });

  test("search returns empty array for no match", () => {
    const results = productService.search("xyznonexistent");
    expect(results.length).toBe(0);
  });

  test("filterByCategory returns correct products", () => {
    const results = productService.filterByCategory("Electronics");
    expect(results.length).toBeGreaterThan(0);
    results.forEach((p) => {
      expect(p.category).toBe("Electronics");
    });
  });

  test("filterByPriceRange works correctly", () => {
    const results = productService.filterByPriceRange(20, 50);
    results.forEach((p) => {
      expect(p.price).toBeGreaterThanOrEqual(20);
      expect(p.price).toBeLessThanOrEqual(50);
    });
  });

  test("getCatalogForLLM returns formatted string", () => {
    const catalog = productService.getCatalogForLLM();
    expect(typeof catalog).toBe("string");
    expect(catalog).toContain("PRD-001");
  });
});

describe("OrderService", () => {
  test("getById returns correct order", () => {
    const order = orderService.getById("ORD-2024-001");
    expect(order).not.toBeNull();
    expect(order.status).toBe("in_transit");
  });

  test("getById is case-insensitive", () => {
    const order = orderService.getById("ord-2024-001");
    expect(order).not.toBeNull();
  });

  test("getById returns undefined for invalid order", () => {
    const order = orderService.getById("ORD-9999-999");
    expect(order).toBeUndefined();
  });

  test("getStatusText returns formatted status", () => {
    const order = orderService.getById("ORD-2024-001");
    const status = orderService.getStatusText(order);
    expect(status).toContain("In Transit");
    expect(status).toContain("TRK-998877");
  });

  test("getStatusText returns null for null order", () => {
    const status = orderService.getStatusText(null);
    expect(status).toBeNull();
  });
});
