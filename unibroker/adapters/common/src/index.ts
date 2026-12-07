import { BrokerAdapter } from "@unibroker/broker-interface";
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
import { getBrokerCapabilities, OFFICIAL_BROKER_REGISTRY } from "@unibroker/capability-registry";

export class GenericBrokerAdapter implements BrokerAdapter {
  readonly brokerId: string;

  constructor(brokerId: string) {
    this.brokerId = brokerId;
  }

  getCapabilities(): BrokerCapabilities {
    return getBrokerCapabilities(this.brokerId) || {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
    };
  }

  async authenticate(credentials: BrokerCredentials): Promise<BrokerSession> {
    const token = credentials.accessToken || credentials.apiKey || `mock_token_${this.brokerId}`;
    return {
      sessionId: `sess_${this.brokerId}_${Date.now()}`,
      brokerId: this.brokerId,
      accountId: credentials.clientId || `${this.brokerId.toUpperCase()}_ACC_01`,
      accessToken: token,
      expiresAt: new Date(Date.now() + 86400 * 1000),
    };
  }

  async getProfile(session: BrokerSession): Promise<BrokerProfile> {
    const registryEntry = OFFICIAL_BROKER_REGISTRY[this.brokerId];
    return {
      brokerId: this.brokerId,
      accountId: session.accountId,
      userName: `${registryEntry?.name || this.brokerId} User`,
      brokerUserCode: session.accountId,
      exchanges: ["NSE", "BSE"],
      products: ["CNC", "MIS"],
    };
  }

  async getFunds(session: BrokerSession): Promise<UnifiedFunds> {
    return {
      broker: this.brokerId,
      accountId: session.accountId,
      availableCash: 100000.0,
      usedMargin: 10000.0,
      totalPayin: 0.0,
      collateral: 0.0,
      availableMargin: 90000.0,
    };
  }

  async getOrders(session: BrokerSession): Promise<UnifiedOrder[]> {
    return [];
  }

  async placeOrder(
    session: BrokerSession,
    order: UnifiedOrderRequest
  ): Promise<UnifiedOrder> {
    return {
      id: `ord_${this.brokerId}_${Date.now()}`,
      brokerOrderId: `${this.brokerId.toUpperCase()}_ORDER_${Date.now()}`,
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
      symbol: "SAMPLE",
      transactionType: "BUY",
      quantity: request.quantity || 1,
      filledQuantity: 0,
      orderType: "LIMIT",
      product: "CNC",
      price: request.price || 100,
      triggerPrice: request.triggerPrice,
      averagePrice: 0,
      status: "OPEN",
      validity: "DAY",
      orderTimestamp: new Date(),
    };
  }

  async cancelOrder(session: BrokerSession, orderId: string): Promise<void> {}

  async getTrades(session: BrokerSession): Promise<UnifiedTrade[]> {
    return [];
  }

  async getPositions(session: BrokerSession): Promise<UnifiedPosition[]> {
    return [];
  }

  async getHoldings(session: BrokerSession): Promise<UnifiedHolding[]> {
    return [];
  }

  async getQuotes(
    session: BrokerSession,
    instruments: Instrument[]
  ): Promise<UnifiedQuote[]> {
    return instruments.map((inst) => ({
      exchange: inst.exchange,
      symbol: inst.symbol,
      lastPrice: 500.0,
      open: 495.0,
      high: 510.0,
      low: 490.0,
      close: 495.0,
      volume: 500000,
      change: 5.0,
      changePercent: 1.01,
      timestamp: new Date(),
    }));
  }

  async getHistoricalData(
    session: BrokerSession,
    request: HistoricalDataRequest
  ): Promise<Candle[]> {
    return [];
  }
}

export class AngelOneAdapter extends GenericBrokerAdapter {
  constructor() {
    super("angel-one");
  }
}

export class DhanAdapter extends GenericBrokerAdapter {
  constructor() {
    super("dhan");
  }
}

export class FyersAdapter extends GenericBrokerAdapter {
  constructor() {
    super("fyers");
  }
}

export class UpstoxAdapter extends GenericBrokerAdapter {
  constructor() {
    super("upstox");
  }
}

export class PaytmMoneyAdapter extends GenericBrokerAdapter {
  constructor() {
    super("paytm-money");
  }
}

export class GrowwAdapter extends GenericBrokerAdapter {
  constructor() {
    super("groww");
  }
}

export class IciciDirectAdapter extends GenericBrokerAdapter {
  constructor() {
    super("icici-direct");
  }
}

export class KotakNeoAdapter extends GenericBrokerAdapter {
  constructor() {
    super("kotak-neo");
  }
}

export class FivePaisaAdapter extends GenericBrokerAdapter {
  constructor() {
    super("five-paisa");
  }
}

export class MotilalOswalAdapter extends GenericBrokerAdapter {
  constructor() {
    super("motilal-oswal");
  }
}

export class PocketfulAdapter extends GenericBrokerAdapter {
  constructor() {
    super("pocketful");
  }
}

export class SharekhanAdapter extends GenericBrokerAdapter {
  constructor() {
    super("sharekhan");
  }
}

export class IiflAdapter extends GenericBrokerAdapter {
  constructor() {
    super("iifl");
  }
}

export class BrokerAdapterFactory {
  private static adapters: Map<string, BrokerAdapter> = new Map();

  static registerAdapter(adapter: BrokerAdapter): void {
    this.adapters.set(adapter.brokerId, adapter);
  }

  static getAdapter(brokerId: string): BrokerAdapter {
    const adapter = this.adapters.get(brokerId);
    if (!adapter) {
      // Lazy instantiation fallback
      const generic = new GenericBrokerAdapter(brokerId);
      this.adapters.set(brokerId, generic);
      return generic;
    }
    return adapter;
  }
}
