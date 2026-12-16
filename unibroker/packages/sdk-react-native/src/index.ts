export interface UniBrokerReactNativeConfig {
  baseUrl: string;
  apiKey: string;
}

export class UniBrokerReactNative {
  private baseUrl: string;
  private apiKey: string;

  constructor(config: UniBrokerReactNativeConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, "");
    this.apiKey = config.apiKey;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        "X-UniBroker-API-Key": this.apiKey,
        ...(options.headers || {}),
      },
    });
    const json = (await res.json()) as any;
    if (!res.ok || json.success === false) {
      throw new Error(json.error || "UniBroker API Request Failed");
    }
    return json as T;
  }

  async getAccounts(): Promise<any[]> {
    const res = await this.request<{ accounts: any[] }>("/api/v1/accounts");
    return res.accounts;
  }

  async getOrders(broker = "zerodha", accountId = "ACC_01"): Promise<any[]> {
    const res = await this.request<{ orders: any[] }>(`/api/v1/orders?broker=${broker}&accountId=${accountId}`);
    return res.orders;
  }

  async placeOrder(order: Record<string, any>): Promise<any> {
    const res = await this.request<{ order: any }>("/api/v1/orders", {
      method: "POST",
      body: JSON.stringify(order),
    });
    return res.order;
  }
}
