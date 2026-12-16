import { UniBroker } from "../packages/sdk-javascript/src";

describe("Local-First Device-Side SDK Tests", () => {
  const client = new UniBroker({ localPassphrase: "device_secret_key_123" });

  it("should connect broker locally and store encrypted session on device", async () => {
    const res = await client.accounts.connect("zerodha", {
      brokerId: "zerodha",
      apiKey: "local_kite_key",
      clientId: "ZERODHA_LOCAL_01",
      accessToken: "local_token_abc_123",
    });

    expect(res.success).toBe(true);
    expect(res.session.brokerId).toBe("zerodha");
    expect(res.session.accountId).toBe("ZERODHA_LOCAL_01");

    const accounts = await client.accounts.list();
    expect(accounts.length).toBeGreaterThan(0);
    expect(accounts[0].broker).toBe("zerodha");
  });

  it("should execute dry-run paper trading order locally without backend server", async () => {
    const order = await client.orders.place({
      broker: "zerodha",
      accountId: "ZERODHA_LOCAL_01",
      exchange: "NSE",
      symbol: "TATAMOTORS",
      transactionType: "BUY",
      quantity: 10,
      orderType: "MARKET",
      product: "CNC",
      isDryRun: true,
    });

    expect(order.isDryRun).toBe(true);
    expect(order.status).toBe("COMPLETE");
    expect(order.symbol).toBe("TATAMOTORS");
    expect(order.quantity).toBe(10);
  });

  it("should fetch holdings and positions directly from local adapter engine", async () => {
    const holdings = await client.holdings.getAll({ broker: "zerodha", accountId: "ZERODHA_LOCAL_01" });
    const positions = await client.positions.getAll({ broker: "zerodha", accountId: "ZERODHA_LOCAL_01" });

    expect(holdings.length).toBeGreaterThan(0);
    expect(holdings[0].symbol).toBe("INFY");
    expect(positions.length).toBeGreaterThan(0);
  });
});
