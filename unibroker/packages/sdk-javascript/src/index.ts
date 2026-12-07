import {
  UnifiedOrder,
  UnifiedOrderRequest,
  UnifiedHolding,
  UnifiedPosition,
  UnifiedFunds,
  BrokerProfile,
  BrokerSession
} from "@unibroker/normalized-models";

export interface UniBrokerOptions {
  baseUrl: string;
  apiKey: string;
}

export class UniBroker {
  private baseUrl: string;
  private apiKey: string;

  readonly accounts: AccountsClient;
  readonly orders: OrdersClient;
  readonly holdings: HoldingsClient;
  readonly positions: PositionsClient;
  readonly funds: FundsClient;

  constructor(options: UniBrokerOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.apiKey = options.apiKey;

    this.accounts = new AccountsClient(this.baseUrl, this.apiKey);
    this.orders = new OrdersClient(this.baseUrl, this.apiKey);
    this.holdings = new HoldingsClient(this.baseUrl, this.apiKey);
    this.positions = new PositionsClient(this.baseUrl, this.apiKey);
    this.funds = new FundsClient(this.baseUrl, this.apiKey);
  }
}

class BaseClient {
  constructor(protected baseUrl: string, protected apiKey: string) {}

  protected async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      "X-UniBroker-API-Key": this.apiKey,
      ...(options.headers || {}),
    };

    const res = await fetch(url, { ...options, headers });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json.error || `Request failed with status ${res.status}`);
    }
    return json;
  }
}

export class AccountsClient extends BaseClient {
  async connect(broker: string, credentials: Record<string, any>): Promise<{ success: boolean; session: BrokerSession }> {
    return this.request<{ success: boolean; session: BrokerSession }>(`/api/v1/auth/${broker}/connect`, {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async list(): Promise<Array<{ id: string; broker: string; accountName: string; status: string }>> {
    const res = await this.request<{ accounts: any[] }>("/api/v1/accounts");
    return res.accounts;
  }
}

export class OrdersClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedOrder[]> {
    const query = new URLSearchParams(params).toString();
    const res = await this.request<{ orders: UnifiedOrder[] }>(`/api/v1/orders?${query}`);
    return res.orders;
  }

  async place(order: UnifiedOrderRequest): Promise<UnifiedOrder> {
    const res = await this.request<{ order: UnifiedOrder }>("/api/v1/orders", {
      method: "POST",
      body: JSON.stringify(order),
    });
    return res.order;
  }
}

export class HoldingsClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedHolding[]> {
    const query = new URLSearchParams(params).toString();
    const res = await this.request<{ holdings: UnifiedHolding[] }>(`/api/v1/holdings?${query}`);
    return res.holdings;
  }
}

export class PositionsClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedPosition[]> {
    const query = new URLSearchParams(params).toString();
    const res = await this.request<{ positions: UnifiedPosition[] }>(`/api/v1/positions?${query}`);
    return res.positions;
  }
}

export class FundsClient extends BaseClient {
  async get(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedFunds> {
    const query = new URLSearchParams(params).toString();
    const res = await this.request<{ funds: UnifiedFunds }>(`/api/v1/funds?${query}`);
    return res.funds;
  }
}
