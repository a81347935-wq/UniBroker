import {
  getSupportedBrokers,
  getBrokerCapabilities,
  isFeatureSupported,
  getIntegrationStatus
} from "../packages/capability-registry/src";

describe("Capability Registry Tests", () => {
  it("should list all 14 official brokers", () => {
    const brokers = getSupportedBrokers();
    expect(brokers.length).toBe(14);
    const ids = brokers.map((b) => b.brokerId);
    expect(ids).toContain("zerodha");
    expect(ids).toContain("angel-one");
    expect(ids).toContain("dhan");
    expect(ids).toContain("fyers");
    expect(ids).toContain("upstox");
    expect(ids).toContain("paytm-money");
    expect(ids).toContain("groww");
    expect(ids).toContain("icici-direct");
    expect(ids).toContain("kotak-neo");
    expect(ids).toContain("five-paisa");
    expect(ids).toContain("motilal-oswal");
    expect(ids).toContain("pocketful");
    expect(ids).toContain("sharekhan");
    expect(ids).toContain("iifl");
  });

  it("should verify Zerodha capabilities", () => {
    const caps = getBrokerCapabilities("zerodha");
    expect(caps).toBeDefined();
    expect(caps?.authentication).toBe(true);
    expect(caps?.orders).toBe(true);
    expect(caps?.websocket).toBe(true);
    expect(isFeatureSupported("zerodha", "orders")).toBe(true);
  });

  it("should report status correctly for documented brokers", () => {
    expect(getIntegrationStatus("zerodha")).toBe("DEVELOPMENT");
    expect(getIntegrationStatus("paytm-money")).toBe("DOCUMENTED");
  });
});
