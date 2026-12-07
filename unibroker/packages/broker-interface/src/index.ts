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

export interface BrokerAdapter {
  readonly brokerId: string;

  getCapabilities(): BrokerCapabilities;

  authenticate(credentials: BrokerCredentials): Promise<BrokerSession>;

  getProfile(session: BrokerSession): Promise<BrokerProfile>;

  getFunds(session: BrokerSession): Promise<UnifiedFunds>;

  getOrders(session: BrokerSession): Promise<UnifiedOrder[]>;

  placeOrder(
    session: BrokerSession,
    order: UnifiedOrderRequest
  ): Promise<UnifiedOrder>;

  modifyOrder?(
    session: BrokerSession,
    request: {
      orderId: string;
      price?: number;
      quantity?: number;
      triggerPrice?: number;
    }
  ): Promise<UnifiedOrder>;

  cancelOrder?(session: BrokerSession, orderId: string): Promise<void>;

  getTrades(session: BrokerSession): Promise<UnifiedTrade[]>;

  getPositions(session: BrokerSession): Promise<UnifiedPosition[]>;

  getHoldings(session: BrokerSession): Promise<UnifiedHolding[]>;

  getQuotes?(
    session: BrokerSession,
    instruments: Instrument[]
  ): Promise<UnifiedQuote[]>;

  getHistoricalData?(
    session: BrokerSession,
    request: HistoricalDataRequest
  ): Promise<Candle[]>;
}
