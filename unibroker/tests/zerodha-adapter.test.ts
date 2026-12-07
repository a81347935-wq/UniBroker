import { ZerodhaAdapter } from "../adapters/zerodha/src";

describe("Zerodha Adapter Unit Tests", () => {
  const adapter = new ZerodhaAdapter();

  it("should generate login URL with API key", () => {
    const url = adapter.getLoginUrl("my_api_key", "http://localhost/callback");
    expect(url).toBe("https://kite.zerodha.com/connect/login?api_key=my_api_key&v=3");
  });

  it("should authenticate and return valid session", async () => {
    const session = await adapter.authenticate({
      brokerId: "zerodha",
      apiKey: "test_key",
      requestToken: "req_token_123",
    });

    expect(session.brokerId).toBe("zerodha");
    expect(session.accessToken).toBe("req_token_123");
  });

  it("should fetch holdings and positions", async () => {
    const session = await adapter.authenticate({ brokerId: "zerodha", apiKey: "test" });
    const holdings = await adapter.getHoldings(session);
    const positions = await adapter.getPositions(session);

    expect(holdings.length).toBeGreaterThan(0);
    expect(holdings[0].symbol).toBe("INFY");
    expect(positions.length).toBeGreaterThan(0);
    expect(positions[0].symbol).toBe("TATASTEEL");
  });
});
