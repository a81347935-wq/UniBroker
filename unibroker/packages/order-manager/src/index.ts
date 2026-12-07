import {
  UnifiedOrderRequest,
  UnifiedOrder,
  BrokerSession,
  OrderStatus
} from "@unibroker/normalized-models";
import { BrokerAdapter } from "@unibroker/broker-interface";
import { isFeatureSupported } from "@unibroker/capability-registry";

export class OrderEngine {
  private processedIdempotencyKeys: Set<string> = new Set();
  private mockOrderBook: Map<string, UnifiedOrder> = new Map();

  validateOrderRequest(order: UnifiedOrderRequest): void {
    if (!order.symbol || order.symbol.trim() === "") {
      throw new Error("Symbol is required");
    }
    if (!order.exchange || order.exchange.trim() === "") {
      throw new Error("Exchange is required");
    }
    if (order.quantity <= 0) {
      throw new Error("Quantity must be greater than zero");
    }
    if (order.orderType === "LIMIT" && (!order.price || order.price <= 0)) {
      throw new Error("Limit orders require a price greater than zero");
    }
    if (order.orderType === "SL" && (!order.triggerPrice || order.triggerPrice <= 0)) {
      throw new Error("Stop loss orders require a trigger price");
    }
    if (!isFeatureSupported(order.broker, "orders")) {
      throw new Error(`Broker '${order.broker}' does not support order placement`);
    }
  }

  async executeOrder(
    adapter: BrokerAdapter,
    session: BrokerSession,
    orderRequest: UnifiedOrderRequest
  ): Promise<UnifiedOrder> {
    this.validateOrderRequest(orderRequest);

    if (orderRequest.idempotencyKey) {
      if (this.processedIdempotencyKeys.has(orderRequest.idempotencyKey)) {
        throw new Error(`Duplicate order submission blocked by idempotency key: ${orderRequest.idempotencyKey}`);
      }
      this.processedIdempotencyKeys.add(orderRequest.idempotencyKey);
    }

    if (orderRequest.isDryRun) {
      const dryRunOrder: UnifiedOrder = {
        id: `dry_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        brokerOrderId: `DRY_RUN_${Date.now()}`,
        broker: orderRequest.broker,
        accountId: orderRequest.accountId,
        exchange: orderRequest.exchange,
        symbol: orderRequest.symbol,
        transactionType: orderRequest.transactionType,
        quantity: orderRequest.quantity,
        filledQuantity: orderRequest.quantity,
        orderType: orderRequest.orderType,
        product: orderRequest.product,
        price: orderRequest.price || 0,
        averagePrice: orderRequest.price || 100,
        status: "COMPLETE",
        statusMessage: "Simulated paper trade executed successfully",
        validity: orderRequest.validity || "DAY",
        orderTimestamp: new Date(),
        isDryRun: true,
      };
      this.mockOrderBook.set(dryRunOrder.id, dryRunOrder);
      return dryRunOrder;
    }

    return await adapter.placeOrder(session, orderRequest);
  }
}
