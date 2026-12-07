import { BrokerCapabilities, IntegrationStatus } from "@unibroker/normalized-models";

export interface BrokerRegistryEntry {
  brokerId: string;
  name: string;
  officialApiName: string;
  documentationUrl: string;
  status: IntegrationStatus;
  capabilities: BrokerCapabilities;
}

export const OFFICIAL_BROKER_REGISTRY: Record<string, BrokerRegistryEntry> = {
  zerodha: {
    brokerId: "zerodha",
    name: "Zerodha",
    officialApiName: "Kite Connect v3",
    documentationUrl: "https://kite.trade/docs/connect/v3/",
    status: "DEVELOPMENT",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "angel-one": {
    brokerId: "angel-one",
    name: "Angel One",
    officialApiName: "SmartAPI",
    documentationUrl: "https://smartapi.angelone.in/docs",
    status: "DEVELOPMENT",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  dhan: {
    brokerId: "dhan",
    name: "Dhan",
    officialApiName: "DhanHQ API v1",
    documentationUrl: "https://dhanhq.co/docs/v1/",
    status: "DEVELOPMENT",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  fyers: {
    brokerId: "fyers",
    name: "FYERS",
    officialApiName: "FYERS API v3",
    documentationUrl: "https://fyers.in/api-docs/",
    status: "DEVELOPMENT",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  upstox: {
    brokerId: "upstox",
    name: "Upstox",
    officialApiName: "Developer API v2",
    documentationUrl: "https://upstox.com/developer/api-documentation/",
    status: "DEVELOPMENT",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "paytm-money": {
    brokerId: "paytm-money",
    name: "Paytm Money",
    officialApiName: "Open API",
    documentationUrl: "https://developer.paytmmoney.com/docs/api/login",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  groww: {
    brokerId: "groww",
    name: "Groww",
    officialApiName: "Groww Trade API",
    documentationUrl: "https://groww.in/trade-api/docs",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "icici-direct": {
    brokerId: "icici-direct",
    name: "ICICI Direct",
    officialApiName: "Breeze API",
    documentationUrl: "https://api.icicidirect.com/breezeapi/documents/index.html",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "kotak-neo": {
    brokerId: "kotak-neo",
    name: "Kotak Neo",
    officialApiName: "Neo Trade API",
    documentationUrl: "https://www.kotakneo.com/platform/kotak-neo-trade-api/",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "motilal-oswal": {
    brokerId: "motilal-oswal",
    name: "Motilal Oswal",
    officialApiName: "OpenAPI",
    documentationUrl: "https://invest.motilaloswal.com/moAPI/APIDocumentation/Introduction",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  pocketful: {
    brokerId: "pocketful",
    name: "Pocketful",
    officialApiName: "Pocketful API",
    documentationUrl: "https://api.pocketful.in/docs/curl",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  "five-paisa": {
    brokerId: "five-paisa",
    name: "5paisa",
    officialApiName: "Xstream API",
    documentationUrl: "https://xstream.5paisa.com/dev-docs",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: true,
      websocket: true,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  sharekhan: {
    brokerId: "sharekhan",
    name: "Sharekhan",
    officialApiName: "Trading API",
    documentationUrl: "https://www.sharekhan.com/trading-api/documentation/overview",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
  iifl: {
    brokerId: "iifl",
    name: "IIFL Markets",
    officialApiName: "Trading API",
    documentationUrl: "https://developers.iiflcapital.com/apidocs/",
    status: "DOCUMENTED",
    capabilities: {
      authentication: true,
      orders: true,
      positions: true,
      holdings: true,
      funds: true,
      historicalData: false,
      websocket: false,
      modifyOrder: true,
      cancelOrder: true,
    },
  },
};

export const PENDING_BROKERS = [
  { brokerId: "axis-securities", name: "Axis Securities", reason: "API access pending verification" },
  { brokerId: "sbi-securities", name: "SBI Securities", reason: "API access pending verification" },
  { brokerId: "ful", name: "FUL", reason: "Identity and product confirmation required" },
];

export function getSupportedBrokers(): BrokerRegistryEntry[] {
  return Object.values(OFFICIAL_BROKER_REGISTRY);
}

export function getBrokerCapabilities(brokerId: string): BrokerCapabilities | undefined {
  return OFFICIAL_BROKER_REGISTRY[brokerId]?.capabilities;
}

export function isFeatureSupported(
  brokerId: string,
  feature: keyof BrokerCapabilities
): boolean {
  const caps = getBrokerCapabilities(brokerId);
  return caps ? !!caps[feature] : false;
}

export function getIntegrationStatus(brokerId: string): IntegrationStatus {
  return OFFICIAL_BROKER_REGISTRY[brokerId]?.status || "ACCESS_PENDING";
}
