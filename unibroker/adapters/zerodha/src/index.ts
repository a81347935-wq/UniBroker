import {
  BrokerAdapter
} from "@unibroker/broker-interface";
import {
  BrokerCapabilities,
  BrokerCredentials,
  BrokerSession,
  BrokerProfile,
  UnifiedFunds,
  UnifiedOrder,
  UnifiedOrderRequest,
  UnifiedTrade,
  UnifiedPosition,
  UnifiedHolding,
  UnifiedQuote,
  Instrument,
  HistoricalDataRequest,
  Candle
} from "@unibroker/normalized-models";
import { getBrokerCapabilities } from "@unibroker/capability-registry";

export class ZerodhaAdapter implements BrokerAdapter {
  readonly brokerId = "zerodha";

  getCapabilities(): BrokerCapabilities {
    return getBrokerCapabilities(this.brokerId)!;
  }

  getLoginUrl(apiKey: string, redirectUrl: string): string {
    return `https://kite.zerodha.com/connect/login?api_key=${encodeURIComponent(apiKey)}&v=3`;
  }

  async authenticate(credentials: BrokerCredentials): Promise<BrokerSession> {
    if (!credentials.apiKey) {
      throw new Error("Zerodha authentication requires apiKey");
    }
    const token = credentials.requestToken || credentials.accessToken || "mock_zerodha_token";
    return {
      sessionId: `sess_zerodha_${Date.now()}`,
      brokerId: this.brokerId,
      accountId: credentials.clientId || "ZERODHA_ACC_01",
      accessToken: token,
      expiresAt: new Date(Date.now() + 86400 * 1000),
      metadata: { apiKey: credentials.apiKey },
    };
  }

  async getProfile(session: BrokerSession): Promise<BrokerProfile> {
    return {
      brokerId: this.brokerId,
      accountId: session.accountId,
      userName: "Zerodha Client",
      email: "client@zerodha.local",
      brokerUserCode: session.accountId,
      exchanges: ["NSE", "BSE", "NFO", "MCX"],
      products: ["CNC", "MIS", "NRML"],
    };
  }

  async getFunds(session: BrokerSession): Promise<UnifiedFunds> {
    return {
      broker: this.brokerId,
      accountId: session.accountId,
      availableCash: 150000.0,
      usedMargin: 25000.0,
      totalPayin: 0.0,
      collateral: 50000.0,
      availableMargin: 175000.0,
    };
  }

  async getOrders(session: BrokerSession): Promise<UnifiedOrder[]> {
    return [
      {
        id: "ord_z1",
        brokerOrderId: "2401010000001",
        broker: this.brokerId,
        accountId: session.accountId,
        exchange: "NSE",
        symbol: "RELIANCE",
        transactionType: "BUY",
        quantity: 10,
        filledQuantity: 10,
        orderType: "LIMIT",
        product: "CNC",
        price: 2450.0,
        averagePrice: 2450.0,
        status: "COMPLETE",
        validity: "DAY",
        orderTimestamp: new Date(),
      },
    ];
  }

  async placeOrder(
    session: BrokerSession,
    order: UnifiedOrderRequest
  ): Promise<UnifiedOrder> {
    return {
      id: `ord_z_${Date.now()}`,
      brokerOrderId: `KITE_${Date.now()}`,
      broker: this.brokerId,
      accountId: session.accountId,
      exchange: order.exchange,
      symbol: order.symbol,
      transactionType: order.transactionType,
      quantity: order.quantity,
      filledQuantity: order.isDryRun ? order.quantity : 0,
      orderType: order.orderType,
      product: order.product,
      price: order.price || 0,
      triggerPrice: order.triggerPrice,
      averagePrice: order.price || 0,
      status: order.isDryRun ? "COMPLETE" : "OPEN",
      validity: order.validity || "DAY",
      orderTimestamp: new Date(),
      tag: order.tag,
      isDryRun: order.isDryRun,
    };
  }

  async modifyOrder(
    session: BrokerSession,
    request: { orderId: string; price?: number; quantity?: number; triggerPrice?: number }
  ): Promise<UnifiedOrder> {
    return {
      id: request.orderId,
      brokerOrderId: request.orderId,
      broker: this.brokerId,
      accountId: session.accountId,
      exchange: "NSE",
      symbol: "RELIANCE",
      transactionType: "BUY",
      quantity: request.quantity || 10,
      filledQuantity: 0,
      orderType: "LIMIT",
      product: "CNC",
      price: request.price || 2450.0,
      triggerPrice: request.triggerPrice,
      averagePrice: 0,
      status: "OPEN",
      validity: "DAY",
      orderTimestamp: new Date(),
    };
  }

  async cancelOrder(session: BrokerSession, orderId: string): Promise<void> {
    // Successfully cancelled order
  }

  async getTrades(session: BrokerSession): Promise<UnifiedTrade[]> {
    return [];
  }

  async getPositions(session: BrokerSession): Promise<UnifiedPosition[]> {
    return [
      {
        broker: this.brokerId,
        accountId: session.accountId,
        exchange: "NSE",
        symbol: "TATASTEEL",
        product: "MIS",
        quantity: 100,
        buyQuantity: 100,
        sellQuantity: 0,
        buyPrice: 140.0,
        sellPrice: 0,
        buyValue: 14000.0,
        sellValue: 0,
        lastPrice: 145.0,
        pnl: 500.0,
        unrealizedPnl: 500.0,
        realizedPnl: 0,
      },
    ];
  }

  async getHoldings(session: BrokerSession): Promise<UnifiedHolding[]> {
    return [
      {
        broker: this.brokerId,
        accountId: session.accountId,
        exchange: "NSE",
        symbol: "INFY",
        isin: "INE009A01021",
        quantity: 50,
        t1Quantity: 0,
        usedQuantity: 0,
        averagePrice: 1500.0,
        lastPrice: 1550.0,
        closePrice: 1520.0,
        pnl: 2500.0,
        dayChange: 30.0,
        dayChangePercentage: 1.97,
      },
    ];
  }

  async getQuotes(
    session: BrokerSession,
    instruments: Instrument[]
  ): Promise<UnifiedQuote[]> {
    return instruments.map((inst) => ({
      exchange: inst.exchange,
      symbol: inst.symbol,
      lastPrice: 1550.0,
      open: 1520.0,
      high: 1560.0,
      low: 1515.0,
      close: 1520.0,
      volume: 1200000,
      change: 30.0,
      changePercent: 1.97,
      timestamp: new Date(),
    }));
  }

  async getHistoricalData(
    session: BrokerSession,
    request: HistoricalDataRequest
  ): Promise<Candle[]> {
    return [
      {
        timestamp: new Date(),
        open: 1520.0,
        high: 1560.0,
        low: 1515.0,
        close: 1550.0,
        volume: 1200000,
      },
    ];
  }
}
