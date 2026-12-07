import express, { Request, Response } from "express";
import cors from "cors";
import {
  getSupportedBrokers,
  getBrokerCapabilities,
  getIntegrationStatus
} from "@unibroker/capability-registry";
import { SessionManager } from "@unibroker/authentication";
import { OrderEngine } from "@unibroker/order-manager";
import { PortfolioManager } from "@unibroker/portfolio-manager";
import { ZerodhaAdapter } from "@unibroker/adapter-zerodha";
import { BrokerAdapterFactory, GenericBrokerAdapter } from "@unibroker/adapter-common";
import { UnifiedOrderRequest } from "@unibroker/normalized-models";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const sessionManager = new SessionManager();
const orderEngine = new OrderEngine();
const portfolioManager = new PortfolioManager();

// Register Adapters
BrokerAdapterFactory.registerAdapter(new ZerodhaAdapter());

// Health check
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok", service: "UniBroker Gateway API", timestamp: new Date() });
});

// Broker Capability Registry
app.get("/api/v1/brokers", (req: Request, res: Response) => {
  const brokers = getSupportedBrokers();
  res.json({ success: true, count: brokers.length, brokers });
});

app.get("/api/v1/brokers/:id/capabilities", (req: Request, res: Response) => {
  const { id } = req.params;
  const capabilities = getBrokerCapabilities(id);
  if (!capabilities) {
    return res.status(404).json({ success: false, error: "Broker not found" });
  }
  res.json({
    success: true,
    brokerId: id,
    status: getIntegrationStatus(id),
    capabilities,
  });
});

// Authentication Endpoints
app.post("/api/v1/auth/:broker/connect", async (req: Request, res: Response) => {
  const { broker } = req.params;
  const { apiKey, clientId, accessToken } = req.body;
  try {
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    const session = await adapter.authenticate({ brokerId: broker, apiKey, clientId, accessToken });
    res.json({ success: true, session });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.get("/api/v1/auth/:broker/callback", (req: Request, res: Response) => {
  const { broker } = req.params;
  const { request_token, state } = req.query;
  res.json({
    success: true,
    broker,
    requestToken: request_token,
    state,
    message: "OAuth callback processed successfully",
  });
});

// Accounts Endpoints
app.get("/api/v1/accounts", (req: Request, res: Response) => {
  res.json({
    success: true,
    accounts: [
      { id: "acc_123", broker: "zerodha", accountName: "Zerodha Main", status: "CONNECTED" },
      { id: "acc_456", broker: "angel-one", accountName: "Angel Trading", status: "CONNECTED" },
    ],
  });
});

// Order Endpoints
app.get("/api/v1/orders", async (req: Request, res: Response) => {
  const { broker = "zerodha", accountId = "ACC_01" } = req.query as Record<string, string>;
  const adapter = BrokerAdapterFactory.getAdapter(broker);
  const session = { sessionId: "sess_temp", brokerId: broker, accountId, accessToken: "token", expiresAt: new Date(Date.now() + 3600000) };
  const orders = await adapter.getOrders(session);
  res.json({ success: true, count: orders.length, orders });
});

app.post("/api/v1/orders", async (req: Request, res: Response) => {
  try {
    const orderRequest: UnifiedOrderRequest = req.body;
    const adapter = BrokerAdapterFactory.getAdapter(orderRequest.broker);
    const session = { sessionId: "sess_temp", brokerId: orderRequest.broker, accountId: orderRequest.accountId, accessToken: "token", expiresAt: new Date(Date.now() + 3600000) };
    const order = await orderEngine.executeOrder(adapter, session, orderRequest);
    res.json({ success: true, order });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Portfolio Endpoints
app.get("/api/v1/holdings", async (req: Request, res: Response) => {
  const { broker = "zerodha", accountId = "ACC_01" } = req.query as Record<string, string>;
  const adapter = BrokerAdapterFactory.getAdapter(broker);
  const session = { sessionId: "sess_temp", brokerId: broker, accountId, accessToken: "token", expiresAt: new Date(Date.now() + 3600000) };
  const holdings = await adapter.getHoldings(session);
  res.json({ success: true, count: holdings.length, holdings });
});

app.get("/api/v1/positions", async (req: Request, res: Response) => {
  const { broker = "zerodha", accountId = "ACC_01" } = req.query as Record<string, string>;
  const adapter = BrokerAdapterFactory.getAdapter(broker);
  const session = { sessionId: "sess_temp", brokerId: broker, accountId, accessToken: "token", expiresAt: new Date(Date.now() + 3600000) };
  const positions = await adapter.getPositions(session);
  res.json({ success: true, count: positions.length, positions });
});

app.get("/api/v1/funds", async (req: Request, res: Response) => {
  const { broker = "zerodha", accountId = "ACC_01" } = req.query as Record<string, string>;
  const adapter = BrokerAdapterFactory.getAdapter(broker);
  const session = { sessionId: "sess_temp", brokerId: broker, accountId, accessToken: "token", expiresAt: new Date(Date.now() + 3600000) };
  const funds = await adapter.getFunds(session);
  res.json({ success: true, funds });
});

export { app };

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`UniBroker Gateway API running on port ${PORT}`);
  });
}
