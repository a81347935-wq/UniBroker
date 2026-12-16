import {
  UnifiedOrder,
  UnifiedOrderRequest,
  UnifiedHolding,
  UnifiedPosition,
  UnifiedFunds,
  BrokerCredentials,
  BrokerSession
} from "@unibroker/normalized-models";
import { BrokerAdapterFactory } from "@unibroker/adapter-common";
import { ZerodhaAdapter } from "@unibroker/adapter-zerodha";
import { DeviceSecureLocalStore } from "@unibroker/authentication";
import { OrderEngine } from "@unibroker/order-manager";
import { PortfolioManager } from "@unibroker/portfolio-manager";

/**
 * UniBroker SDK is permanently device-local.
 * It connects directly to broker APIs from the user's device.
 * Financial data and credentials never leave the device except to go directly to the broker.
 */

// Register default local adapters
BrokerAdapterFactory.registerAdapter(new ZerodhaAdapter());

export interface UniBrokerOptions {
  localPassphrase?: string;
}

export class UniBroker {
  readonly localStore: DeviceSecureLocalStore;
  readonly orderEngine: OrderEngine;
  readonly portfolioManager: PortfolioManager;

  readonly accounts: AccountsClient;
  readonly orders: OrdersClient;
  readonly holdings: HoldingsClient;
  readonly positions: PositionsClient;
  readonly funds: FundsClient;

  constructor(options: UniBrokerOptions = {}) {
    this.localStore = new DeviceSecureLocalStore(options.localPassphrase);
    this.orderEngine = new OrderEngine();
    this.portfolioManager = new PortfolioManager();

    this.accounts = new AccountsClient(this);
    this.orders = new OrdersClient(this);
    this.holdings = new HoldingsClient(this);
    this.positions = new PositionsClient(this);
    this.funds = new FundsClient(this);
  }
}

class BaseClient {
  constructor(protected sdk: UniBroker) {}
}

export class AccountsClient extends BaseClient {
  /**
   * Connect a broker account locally.
   * Credentials and tokens are stored ONLY on this device in encrypted storage.
   */
  async connect(broker: string, credentials: BrokerCredentials): Promise<{ success: boolean; session: BrokerSession }> {
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    const session = await adapter.authenticate(credentials);
    await this.sdk.localStore.saveSession(session);
    return { success: true, session };
  }

  /**
   * List connected broker accounts stored on this device.
   */
  async list(): Promise<Array<{ broker: string; accountId: string; expiresAt: Date }>> {
    const sessions = await this.sdk.localStore.listSessions();
    return sessions.map((s) => ({
      broker: s.brokerId,
      accountId: s.accountId,
      expiresAt: new Date(s.expiresAt),
    }));
  }

  async disconnect(broker: string, accountId: string): Promise<boolean> {
    return this.sdk.localStore.deleteSession(broker, accountId);
  }
}

export class OrdersClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedOrder[]> {
    const broker = params.broker || "zerodha";
    const accountId = params.accountId || "ACC_01";
    const session = await this.sdk.localStore.getSession(broker, accountId);
    if (!session) return [];
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    return adapter.getOrders(session);
  }

  /**
   * Place an order directly to the broker API.
   * Logic executes on-device.
   */
  async place(order: UnifiedOrderRequest): Promise<UnifiedOrder> {
    const adapter = BrokerAdapterFactory.getAdapter(order.broker);
    const session = await this.sdk.localStore.getSession(order.broker, order.accountId);

    if (!session && !order.isDryRun) {
        throw new Error(`No active session found for broker ${order.broker} and account ${order.accountId}. Please connect first.`);
    }

    const effectiveSession = session || {
      sessionId: `sess_local_${Date.now()}`,
      brokerId: order.broker,
      accountId: order.accountId,
      accessToken: "local_device_token",
      expiresAt: new Date(Date.now() + 86400 * 1000),
    };

    return this.sdk.orderEngine.executeOrder(adapter, effectiveSession, order);
  }
}

export class HoldingsClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedHolding[]> {
    const broker = params.broker || "zerodha";
    const accountId = params.accountId || "ACC_01";
    const session = await this.sdk.localStore.getSession(broker, accountId);
    if (!session) return [];
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    return adapter.getHoldings(session);
  }
}

export class PositionsClient extends BaseClient {
  async getAll(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedPosition[]> {
    const broker = params.broker || "zerodha";
    const accountId = params.accountId || "ACC_01";
    const session = await this.sdk.localStore.getSession(broker, accountId);
    if (!session) return [];
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    return adapter.getPositions(session);
  }
}

export class FundsClient extends BaseClient {
  async get(params: { broker?: string; accountId?: string } = {}): Promise<UnifiedFunds> {
    const broker = params.broker || "zerodha";
    const accountId = params.accountId || "ACC_01";
    const session = await this.sdk.localStore.getSession(broker, accountId);
    if (!session) {
      return {
        broker,
        accountId,
        availableCash: 0,
        usedMargin: 0,
        totalPayin: 0,
        collateral: 0,
        availableMargin: 0,
      };
    }
    const adapter = BrokerAdapterFactory.getAdapter(broker);
    return adapter.getFunds(session);
  }
}
