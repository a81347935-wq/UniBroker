import { OrderEngine } from "../packages/order-manager/src";
import { ZerodhaAdapter } from "../adapters/zerodha/src";
import { UnifiedOrderRequest } from "../packages/normalized-models/src";

describe("Order Engine Tests", () => {
  const orderEngine = new OrderEngine();
  const adapter = new ZerodhaAdapter();
  const session = {
    sessionId: "sess_test",
    brokerId: "zerodha",
    accountId: "ACC_01",
    accessToken: "test_token",
    expiresAt: new Date(Date.now() + 3600000),
  };

  it("should execute dry-run paper trading order successfully", async () => {
    const req: UnifiedOrderRequest = {
      broker: "zerodha",
      accountId: "ACC_01",
      exchange: "NSE",
      symbol: "RELIANCE",
      transactionType: "BUY",
      quantity: 5,
      orderType: "MARKET",
      product: "CNC",
      isDryRun: true,
    };

    const order = await orderEngine.executeOrder(adapter, session, req);
    expect(order.isDryRun).toBe(true);
    expect(order.status).toBe("COMPLETE");
    expect(order.symbol).toBe("RELIANCE");
    expect(order.quantity).toBe(5);
  });

  it("should reject duplicate order submission with same idempotency key", async () => {
    const req: UnifiedOrderRequest = {
      broker: "zerodha",
      accountId: "ACC_01",
      exchange: "NSE",
      symbol: "INFY",
      transactionType: "BUY",
      quantity: 10,
      orderType: "LIMIT",
      price: 1500,
      product: "CNC",
      idempotencyKey: "idem_key_unique_123",
      isDryRun: true,
    };

    await orderEngine.executeOrder(adapter, session, req);

    await expect(orderEngine.executeOrder(adapter, session, req)).rejects.toThrow(
      "Duplicate order submission blocked by idempotency key: idem_key_unique_123"
    );
  });

  it("should validate invalid order params (quantity <= 0)", async () => {
    const req: UnifiedOrderRequest = {
      broker: "zerodha",
      accountId: "ACC_01",
      exchange: "NSE",
      symbol: "INFY",
      transactionType: "BUY",
      quantity: 0,
      orderType: "MARKET",
      product: "CNC",
    };

    await expect(orderEngine.executeOrder(adapter, session, req)).rejects.toThrow(
      "Quantity must be greater than zero"
    );
  });
});
