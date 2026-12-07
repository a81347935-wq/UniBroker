export type IntegrationStatus =
  | "DOCUMENTED"
  | "DEVELOPMENT"
  | "TESTING"
  | "LIVE"
  | "ACCESS_PENDING"
  | "DISABLED";

export type TransactionType = "BUY" | "SELL";

export type OrderType = "MARKET" | "LIMIT" | "SL" | "SL-M";

export type ProductType = "CNC" | "MIS" | "NRML" | "BO" | "CO";

export type OrderStatus =
  | "PENDING"
  | "OPEN"
  | "REJECTED"
  | "CANCELLED"
  | "COMPLETE"
  | "TRIGGER_PENDING";

export type Validity = "DAY" | "IOC" | "GTC";

export interface BrokerCapabilities {
  authentication: boolean;
  orders: boolean;
  positions: boolean;
  holdings: boolean;
  funds: boolean;
  historicalData: boolean;
  websocket: boolean;
  modifyOrder?: boolean;
  cancelOrder?: boolean;
}

export interface BrokerCredentials {
  brokerId: string;
  apiKey?: string;
  apiSecret?: string;
  clientId?: string;
  accessToken?: string;
  requestToken?: string;
  totpSecret?: string;
  password?: string;
  pin?: string;
  redirectUrl?: string;
}

export interface BrokerSession {
  sessionId: string;
  brokerId: string;
  accountId: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
  metadata?: Record<string, unknown>;
}

export interface BrokerProfile {
  brokerId: string;
  accountId: string;
  userName: string;
  email?: string;
  brokerUserCode?: string;
  exchanges: string[];
  products: string[];
}

export interface UnifiedOrderRequest {
  broker: string;
  accountId: string;
  exchange: string;
  symbol: string;
  tradingSymbol?: string;
  transactionType: TransactionType;
  quantity: number;
  orderType: OrderType;
  product: ProductType;
  price?: number;
  triggerPrice?: number;
  validity?: Validity;
  disclosedQuantity?: number;
  idempotencyKey?: string;
  tag?: string;
  isDryRun?: boolean;
}

export interface UnifiedOrder {
  id: string;
  brokerOrderId: string;
  broker: string;
  accountId: string;
  exchange: string;
  symbol: string;
  transactionType: TransactionType;
  quantity: number;
  filledQuantity: number;
  orderType: OrderType;
  product: ProductType;
  price: number;
  triggerPrice?: number;
  averagePrice: number;
  status: OrderStatus;
  statusMessage?: string;
  validity: Validity;
  orderTimestamp: Date;
  updateTimestamp?: Date;
  tag?: string;
  isDryRun?: boolean;
}

export interface UnifiedTrade {
  tradeId: string;
  orderId: string;
  brokerOrderId: string;
  broker: string;
  accountId: string;
  exchange: string;
  symbol: string;
  transactionType: TransactionType;
  quantity: number;
  price: number;
  tradeTimestamp: Date;
}

export interface UnifiedPosition {
  broker: string;
  accountId: string;
  exchange: string;
  symbol: string;
  product: ProductType;
  quantity: number;
  buyQuantity: number;
  sellQuantity: number;
  buyPrice: number;
  sellPrice: number;
  buyValue: number;
  sellValue: number;
  lastPrice: number;
  pnl: number;
  unrealizedPnl: number;
  realizedPnl: number;
}

export interface UnifiedHolding {
  broker: string;
  accountId: string;
  exchange: string;
  symbol: string;
  isin?: string;
  quantity: number;
  t1Quantity: number;
  usedQuantity: number;
  averagePrice: number;
  lastPrice: number;
  closePrice: number;
  pnl: number;
  dayChange: number;
  dayChangePercentage: number;
}

export interface UnifiedFunds {
  broker: string;
  accountId: string;
  availableCash: number;
  usedMargin: number;
  totalPayin: number;
  collateral: number;
  availableMargin: number;
}

export interface UnifiedMargin {
  broker: string;
  accountId: string;
  initialMargin: number;
  maintenanceMargin: number;
  availableMargin: number;
  usedMargin: number;
}

export interface Instrument {
  exchange: string;
  symbol: string;
  instrumentToken?: string;
  lotSize?: number;
  tickSize?: number;
}

export interface UnifiedQuote {
  exchange: string;
  symbol: string;
  lastPrice: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  change: number;
  changePercent: number;
  timestamp: Date;
}

export interface Candle {
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface HistoricalDataRequest {
  exchange: string;
  symbol: string;
  interval: "1m" | "5m" | "15m" | "60m" | "1d";
  fromDate: Date;
  toDate: Date;
}
