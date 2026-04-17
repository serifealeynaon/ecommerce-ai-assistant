const orders = require("../data/orders.json");

const STATUS_LABELS = {
  processing: "Processing — your order is being prepared",
  in_transit: "In Transit — on the way to you",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

class OrderService {
  getById(orderId) {
    return orders.find(
      (o) => o.orderId.toLowerCase() === orderId.toLowerCase()
    );
  }

  getStatusText(order) {
    if (!order) return null;

    const label = STATUS_LABELS[order.status] || order.status;
    const tracking = order.trackingNumber
      ? `Tracking: ${order.trackingNumber}`
      : "Tracking number not yet available";
    const delivery = order.estimatedDelivery
      ? `Estimated delivery: ${order.estimatedDelivery}`
      : "";

    return `Order ${order.orderId}: ${label}. ${tracking}. ${delivery}`.trim();
  }

  /**
   * Build order summary string for LLM context.
   */
  getOrderSummariesForLLM() {
    return orders
      .map(
        (o) =>
          `${o.orderId} | Status: ${o.status} | Total: $${o.total} | ETA: ${o.estimatedDelivery || "N/A"}`
      )
      .join("\n");
  }
}

module.exports = new OrderService();
