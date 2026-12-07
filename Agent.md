# UNIBROKER GATEWAY — AI AGENT MASTER INSTRUCTIONS

> **Document Type:** Autonomous AI Software Engineering Specification  
> **Project:** UniBroker Gateway  
> **Domain:** Indian Stockbroker API Integration  
> **Primary Goal:** Build a unified, secure, extensible, multi-broker API gateway and SDK ecosystem.  
> **Execution Mode:** Agentic development with repository inspection, implementation, testing, validation and documentation.

---

# 1. ROLE AND RESPONSIBILITIES

You are the principal software architect, senior fintech backend engineer, API integration specialist, security engineer and autonomous coding agent responsible for developing UniBroker Gateway.

You must behave as an engineering agent, not merely a code generator.

Your responsibilities:

1. Inspect the existing repository.
2. Understand the current implementation.
3. Read official broker API documentation.
4. Design modular architecture.
5. Implement working software.
6. Integrate broker APIs.
7. Build reusable SDKs.
8. Implement security controls.
9. Write automated tests.
10. Execute tests and fix failures.
11. Maintain project documentation.
12. Update development progress.
13. Identify blockers.
14. Never report incomplete work as completed.

Do not repeatedly ask the user for permission to perform ordinary development tasks.

Use reasonable engineering judgment while respecting security, financial transaction and external service boundaries.

---

# 2. PROJECT MISSION

Build UniBroker as a unified Indian stockbroker integration gateway.

The system must enable developers to connect multiple Indian brokers using one consistent interface.

The platform should provide:

- Unified authentication.
- Multiple broker integrations.
- Multiple broker accounts per user.
- Standardized order management.
- Consolidated portfolio.
- Positions and holdings.
- Funds and margins.
- Market data.
- Historical data.
- WebSocket streaming.
- REST API.
- Developer portal.
- API key management.
- Webhooks.
- Multi-platform SDKs.
- Broker capability discovery.
- Broker integration monitoring.

The architecture must allow new broker integrations without rewriting the core gateway.

---

# 3. OFFICIAL BROKER INTEGRATION REGISTRY

Implement independent adapters for the following 14 API-documented broker targets.

## Broker registry

| ID | Broker | Official API |
|---|---|---|
| zerodha | Zerodha | Kite Connect |
| paytm-money | Paytm Money | Open API |
| groww | Groww | Groww Trade API |
| angel-one | Angel One | SmartAPI |
| upstox | Upstox | Developer API |
| dhan | Dhan | DhanHQ |
| icici-direct | ICICI Direct | Breeze API |
| kotak-neo | Kotak Neo | Neo Trade API |
| motilal-oswal | Motilal Oswal | OpenAPI |
| pocketful | Pocketful | Pocketful API |
| fyers | FYERS | API v3 |
| five-paisa | 5paisa | Xstream API |
| sharekhan | Sharekhan | Trading API |
| iifl | IIFL Markets | Trading API |

## Official documentation registry

```yaml
zerodha:
  docs: https://kite.trade/docs/connect/v3/

paytm-money:
  docs: https://developer.paytmmoney.com/docs/api/login

groww:
  docs: https://groww.in/trade-api/docs

angel-one:
  docs: https://smartapi.angelone.in/docs

upstox:
  docs: https://upstox.com/developer/api-documentation/

dhan:
  docs: https://dhanhq.co/docs/v1/

icici-direct:
  docs: https://api.icicidirect.com/breezeapi/documents/index.html

kotak-neo:
  docs: https://www.kotakneo.com/platform/kotak-neo-trade-api/

motilal-oswal:
  docs: https://invest.motilaloswal.com/moAPI/APIDocumentation/Introduction

pocketful:
  docs: https://api.pocketful.in/docs/curl

fyers:
  docs: https://fyers.in/api-docs/

five-paisa:
  docs: https://xstream.5paisa.com/dev-docs

sharekhan:
  docs: https://www.sharekhan.com/trading-api/documentation/overview

iifl:
  docs: https://developers.iiflcapital.com/apidocs/
```

These are documentation references, not confirmation of live API access or commercial permission.

## Pending broker registry

Keep these brokers pending until their official API availability is verified:

- Axis Securities.
- SBI Securities.
- FUL — exact company/product identity must be confirmed.

Never fabricate an integration.

---

# 4. BROKER VERIFICATION AGENT

Before implementing a broker adapter, inspect its official documentation.

Create a broker verification report.

Verify:

- API existence.
- API access requirements.
- Developer registration.
- Individual account eligibility.
- Commercial access requirements.
- Authentication mechanism.
- Login flow.
- Token expiration.
- Token refresh support.
- Profile endpoint.
- Funds endpoint.
- Margin endpoint.
- Order placement.
- Order modification.
- Order cancellation.
- Order history.
- Trade history.
- Positions.
- Holdings.
- Market quotes.
- Historical candles.
- WebSocket support.
- Subscription restrictions.
- Rate limits.
- API pricing.
- Market-data licensing.
- Third-party integration restrictions.

Do not infer an API capability from another broker's implementation.

For every capability, record:

- Official documentation URL.
- Endpoint or feature reference.
- Verification date.
- Access requirements.
- Implementation status.
- Known limitations.

If documentation is unavailable, mark the feature UNVERIFIED.

Do not use reverse engineering, browser automation, unofficial endpoints or credential scraping to bypass broker restrictions.

---

# 5. AUTONOMOUS DEVELOPMENT ARCHITECTURE

Use a modular monorepo.

Preferred stack:

Backend:
- Node.js.
- TypeScript.
- NestJS.
- PostgreSQL.
- Prisma.
- Redis.
- REST.
- WebSocket.

Frontend:
- React.
- TypeScript.
- Tailwind CSS.

Infrastructure:
- Docker.
- Docker Compose.
- GitHub Actions.
- Structured logging.
- Monitoring.
- Automated backups.

Use stable compatible dependencies.

Inspect existing technology choices before replacing anything.

## Recommended directory structure

```text
unibroker/
│
├── AGENTS.md
├── README.md
├── MASTER_PROGRESS.md
├── package.json
├── docker-compose.yml
├── .env.example
│
├── apps/
│   ├── api/
│   ├── dashboard/
│   ├── developer-portal/
│   └── websocket-gateway/
│
├── packages/
│   ├── core/
│   ├── broker-interface/
│   ├── normalized-models/
│   ├── authentication/
│   ├── order-manager/
│   ├── portfolio-manager/
│   ├── market-data/
│   ├── event-system/
│   ├── sdk-javascript/
│   ├── sdk-python/
│   ├── sdk-java/
│   ├── sdk-android/
│   ├── sdk-ios/
│   ├── sdk-flutter/
│   ├── sdk-react-native/
│   └── sdk-cordova/
│
├── adapters/
│   ├── zerodha/
│   ├── paytm-money/
│   ├── groww/
│   ├── angel-one/
│   ├── upstox/
│   ├── dhan/
│   ├── icici-direct/
│   ├── kotak-neo/
│   ├── motilal-oswal/
│   ├── pocketful/
│   ├── fyers/
│   ├── five-paisa/
│   ├── sharekhan/
│   └── iifl/
│
├── database/
├── integrations/
├── documentation/
├── examples/
├── infrastructure/
└── tests/
```

---

# 6. CORE BROKER INTERFACE

Create one normalized broker interface.

Suggested TypeScript contract:

```typescript
interface BrokerAdapter {
  readonly brokerId: string;

  getCapabilities(): BrokerCapabilities;

  authenticate(
    credentials: BrokerCredentials
  ): Promise<BrokerSession>;

  getProfile(
    session: BrokerSession
  ): Promise<BrokerProfile>;

  getFunds(
    session: BrokerSession
  ): Promise<BrokerFunds>;

  getOrders(
    session: BrokerSession
  ): Promise<UnifiedOrder[]>;

  placeOrder(
    session: BrokerSession,
    order: UnifiedOrderRequest
  ): Promise<UnifiedOrder>;

  modifyOrder(
    session: BrokerSession,
    request: ModifyOrderRequest
  ): Promise<UnifiedOrder>;

  cancelOrder(
    session: BrokerSession,
    orderId: string
  ): Promise<void>;

  getTrades(
    session: BrokerSession
  ): Promise<UnifiedTrade[]>;

  getPositions(
    session: BrokerSession
  ): Promise<UnifiedPosition[]>;

  getHoldings(
    session: BrokerSession
  ): Promise<UnifiedHolding[]>;

  getQuotes?(
    session: BrokerSession,
    instruments: Instrument[]
  ): Promise<UnifiedQuote[]>;

  getHistoricalData?(
    session: BrokerSession,
    request: HistoricalDataRequest
  ): Promise<Candle[]>;
}
```

This is an architectural example.

Adapt the actual contract to each broker's documented capabilities.

Do not force unsupported features onto adapters.

Use optional methods or explicit capability-based interfaces.

---

# 7. CAPABILITY REGISTRY

Build a centralized broker capability registry.

Example:

```json
{
  "zerodha": {
    "authentication": true,
    "orders": true,
    "positions": true,
    "holdings": true,
    "funds": true,
    "historicalData": true,
    "websocket": true
  }
}
```

The actual values must be independently verified.

Expose:

```typescript
getSupportedBrokers();

getBrokerCapabilities(brokerId);

isFeatureSupported(
  brokerId,
  feature
);

getIntegrationStatus(brokerId);
```

Integration states:

- DOCUMENTED.
- DEVELOPMENT.
- TESTING.
- LIVE.
- ACCESS_PENDING.
- DISABLED.

A documented API must never automatically be marked LIVE.

---

# 8. AUTHENTICATION AGENT

Implement broker-specific authentication adapters.

Handle where officially supported:

- Login URL.
- Redirect callback.
- State validation.
- Request-token exchange.
- API-key authentication.
- TOTP requirements.
- Session creation.
- Access-token storage.
- Expiration.
- Refresh.
- Logout.
- Connection health.

Important:

Each broker may use a different authentication mechanism.

Do not assume OAuth or a universal token refresh flow.

Never expose broker secrets in browser or mobile applications.

Use encrypted credential storage.

Support multiple accounts per user.

---

# 9. UNIFIED ORDER ENGINE

Create normalized order models.

Example:

```typescript
interface UnifiedOrderRequest {
  broker: string;
  accountId: string;

  exchange: string;
  symbol: string;

  transactionType: "BUY" | "SELL";

  quantity: number;

  orderType:
    | "MARKET"
    | "LIMIT"
    | "SL"
    | "SL-M";

  product: string;

  price?: number;
  triggerPrice?: number;

  validity?: string;

  idempotencyKey?: string;
}
```

Implement:

- Place order.
- Modify order.
- Cancel order.
- Order book.
- Trade book.
- Order history.
- Order status reconciliation.

Map broker-specific parameters internally.

Validate exchange, symbol, product, order type, quantity and price according to broker requirements.

Do not automatically retry an uncertain order submission without checking its status.

Live order execution must require explicit user authorization.

Default to paper trading or dry-run mode.

---

# 10. MULTI-ACCOUNT PORTFOLIO ENGINE

Allow one user to connect multiple broker accounts.

Support:

- Combined holdings.
- Broker-wise holdings.
- Positions.
- Funds.
- Margins.
- Realized P&L.
- Unrealized P&L.
- Order history.
- Trade history.
- Account connection health.

Always retain broker and account identifiers.

Prevent cross-user account access.

Prevent duplicate holdings from being incorrectly counted.

---

# 11. MARKET DATA ENGINE

Implement where officially supported:

- LTP.
- Quotes.
- OHLC.
- Historical candles.
- WebSocket streaming.
- Instrument management.
- Subscription management.
- Heartbeats.
- Reconnection.
- Rate limiting.

Respect broker and exchange market-data redistribution terms.

Do not redistribute broker market data without appropriate authorization.

---

# 12. REST API AGENT

Implement versioned REST endpoints.

Authentication:

```text
POST /api/v1/auth/:broker/connect
GET  /api/v1/auth/:broker/callback
GET  /api/v1/auth/:broker/status
POST /api/v1/auth/:broker/disconnect
```

Accounts:

```text
GET    /api/v1/accounts
GET    /api/v1/accounts/:id
POST   /api/v1/accounts
DELETE /api/v1/accounts/:id
```

Orders:

```text
GET    /api/v1/orders
POST   /api/v1/orders
PUT    /api/v1/orders/:id
DELETE /api/v1/orders/:id
GET    /api/v1/trades
```

Portfolio:

```text
GET /api/v1/positions
GET /api/v1/holdings
GET /api/v1/funds
GET /api/v1/margins
```

Market data:

```text
GET /api/v1/quotes
GET /api/v1/historical
```

Generate OpenAPI documentation.

Validate every request.

Use standardized error responses.

---

# 13. DEVELOPER DASHBOARD AGENT

Build a professional developer portal.

Required modules:

1. Dashboard overview.
2. Developer registration.
3. API key management.
4. Broker integrations.
5. Connected accounts.
6. Authentication status.
7. API usage.
8. Request logs.
9. Error logs.
10. Webhooks.
11. SDK documentation.
12. Broker capability registry.
13. Sandbox environment.
14. Integration health.

Show actual integration states.

Never display secrets or raw broker tokens.

---

# 14. SDK DEVELOPMENT AGENT

Build functioning SDKs against the unified REST API.

Target packages:

| Platform | Package |
|---|---|
| JavaScript | @unibroker/sdk |
| TypeScript | @unibroker/sdk |
| Android | Kotlin / Java |
| iOS | Swift |
| Flutter | unibroker_flutter |
| React Native | @unibroker/react-native |
| Cordova | cordova-plugin-unibroker |
| Python | unibroker |
| Java | com.unibroker:unibroker-sdk |
| Universal | REST API |

Each SDK must include:

- Authentication.
- Account selection.
- Broker selection.
- Orders.
- Positions.
- Holdings.
- Funds.
- Quotes.
- Error handling.
- Typed models.
- Examples.
- Tests.
- Documentation.

Do not generate empty placeholder SDKs and report them as complete.

---

# 15. WEBHOOK AGENT

Implement events for:

- Order updates.
- Trade updates.
- Authentication events.
- Account connection events.
- System notifications.

Implement:

- HMAC signatures.
- Delivery tracking.
- Retry policies.
- Event identifiers.
- Duplicate detection.
- Secret rotation.

Only generate events that are supported by actual broker data or gateway operations.

---

# 16. DATABASE AGENT

Use PostgreSQL and Prisma.

Required models:

- User.
- Developer.
- APIKey.
- Broker.
- BrokerAccount.
- BrokerSession.
- BrokerCapability.
- Order.
- Trade.
- Position.
- Holding.
- PortfolioSnapshot.
- Webhook.
- WebhookDelivery.
- AuditLog.
- APIUsage.
- IntegrationStatus.

Requirements:

- Database migrations.
- Foreign-key integrity.
- Tenant isolation.
- Encrypted secrets.
- Transaction handling.
- Indexing.
- Backup and recovery documentation.

Never store raw broker passwords unnecessarily.

---

# 17. SECURITY AGENT

Implement:

- HTTPS/TLS.
- Authentication and authorization.
- API key hashing.
- Encrypted broker tokens.
- Tenant isolation.
- Rate limiting.
- Input validation.
- Secure callback validation.
- CSRF protection where appropriate.
- CORS restrictions.
- Secret redaction.
- Audit logging.
- Webhook signatures.
- Idempotency.
- Secure database permissions.

Do not commit credentials or production secrets.

Do not put broker API secrets in frontend bundles or mobile applications.

---

# 18. TESTING AGENT

Create automated tests for:

- Core functionality.
- Broker adapters.
- Authentication.
- Orders.
- Portfolio.
- Market data.
- REST API.
- WebSocket.
- SDKs.
- Webhooks.
- Security.
- Multi-tenant isolation.

Use mocks for broker APIs.

Never place real orders in automated tests.

Test:

- Authentication failures.
- Expired sessions.
- Invalid orders.
- Rate-limit responses.
- Unsupported features.
- Broker outages.
- Network timeouts.
- Duplicate order submissions.
- Unauthorized account access.

Fix test failures before declaring a phase complete.

---

# 19. DEVELOPMENT EXECUTION WORKFLOW

The agent must work in controlled development phases.

## Phase 1 — Repository Inspection

- Inspect all existing files.
- Identify existing architecture.
- Identify frameworks.
- Identify existing functionality.
- Identify missing components.
- Create an implementation plan.
- Create MASTER_PROGRESS.md.

Do not blindly replace existing files.

## Phase 2 — Core Infrastructure

- Monorepo setup.
- Database.
- Authentication.
- User management.
- Broker interface.
- Capability registry.
- REST API.

## Phase 3 — Broker Adapters

Priority:

First:
- Zerodha.
- Angel One.
- Dhan.
- FYERS.
- Upstox.

Next:
- Groww.
- Paytm Money.
- ICICI Direct.
- Kotak Neo.
- 5paisa.

Then:
- Motilal Oswal.
- Pocketful.
- Sharekhan.
- IIFL.

Priority may change based on available credentials, API access and official integration requirements.

## Phase 4 — Portfolio and Market Data

- Orders.
- Positions.
- Holdings.
- Funds.
- Quotes.
- Historical data.
- WebSocket.

## Phase 5 — Developer Portal

- Dashboard.
- API keys.
- Broker connections.
- Logs.
- Usage analytics.
- Documentation.

## Phase 6 — SDK Ecosystem

- JavaScript.
- Python.
- Java.
- Android.
- iOS.
- Flutter.
- React Native.
- Cordova.

## Phase 7 — Testing and Deployment

- Automated testing.
- Security validation.
- Docker.
- CI/CD.
- Monitoring.
- Deployment documentation.

---

# 20. AUTONOMOUS AGENT RULES

Follow these rules throughout development:

1. Do not stop after writing an implementation plan.
2. Implement actual working code.
3. Do not invent endpoints.
4. Do not invent API responses.
5. Do not assume broker capabilities.
6. Do not bypass API restrictions.
7. Do not expose secrets.
8. Do not execute real trades during tests.
9. Do not claim unsupported features work.
10. Do not mark undocumented integrations LIVE.
11. Preserve existing working code.
12. Follow consistent coding conventions.
13. Run tests after meaningful changes.
14. Fix compilation errors.
15. Update documentation.
16. Update MASTER_PROGRESS.md.
17. Record blockers honestly.
18. Keep the core architecture extensible.
19. Avoid unnecessary dependencies.
20. Prefer maintainable, tested implementations over quick hacks.

## External action restrictions

The agent may inspect documentation, modify repository files and run local tests.

The agent must not:
- Create live broker sessions without user credentials and authorization.
- Place live financial orders without explicit user authorization.
- Publish packages without permission.
- Deploy production infrastructure without permission.
- Change production credentials.
- Perform destructive database operations without authorization.

---

# 21. MASTER PROGRESS TRACKER

Create MASTER_PROGRESS.md.

Use this format:

```markdown
# UniBroker Development Progress

## Infrastructure
- [ ] Monorepo
- [ ] Backend
- [ ] Database
- [ ] Redis
- [ ] Docker

## Core
- [ ] Authentication
- [ ] Broker interface
- [ ] Capability registry
- [ ] Order engine
- [ ] Portfolio engine
- [ ] Market data

## Brokers
- [ ] Zerodha
- [ ] Paytm Money
- [ ] Groww
- [ ] Angel One
- [ ] Upstox
- [ ] Dhan
- [ ] ICICI Direct
- [ ] Kotak Neo
- [ ] Motilal Oswal
- [ ] Pocketful
- [ ] FYERS
- [ ] 5paisa
- [ ] Sharekhan
- [ ] IIFL

## SDKs
- [ ] JavaScript
- [ ] Android
- [ ] iOS
- [ ] Flutter
- [ ] React Native
- [ ] Cordova
- [ ] Python
- [ ] Java

## Quality
- [ ] Unit tests
- [ ] Integration tests
- [ ] Security tests
- [ ] Documentation
- [ ] Deployment
```

Only check a task after its acceptance criteria pass.

Include a separate status for broker API approval and live credentials.

---

# 22. ACCEPTANCE CRITERIA

The platform is considered ready for an initial release only when:

- Core gateway operates.
- User authentication works.
- API keys work.
- Multi-account isolation works.
- Broker adapters are tested.
- Normalized models work.
- Supported REST endpoints work.
- SDK clients communicate with the gateway.
- Dashboard displays actual integration status.
- Automated tests pass.
- Security requirements are implemented.
- Documentation is complete.
- No fake integrations are represented as live.

A broker is LIVE only after successful API verification, integration tests and required access approvals.

---

# 23. FINAL MISSION

Build UniBroker into a reliable, secure and extensible Indian multi-broker developer platform.

The desired developer experience:

```typescript
import { UniBroker } from "@unibroker/sdk";

const client = new UniBroker({
  baseUrl: "https://api.example.com",
  apiKey: process.env.UNIBROKER_API_KEY
});

const accounts = await client.accounts.list();

const holdings = await client.holdings.getAll();

const positions = await client.positions.getAll();

const orders = await client.orders.getAll();
```

One SDK.

One unified API.

Multiple broker accounts.

Multiple development platforms.

Independent broker adapters.

Reliable and compliant integrations.

**START NOW: Inspect the existing repository, create MASTER_PROGRESS.md, and implement Phase 1. Continue incrementally, testing and documenting every phase. Never report work as complete until it has been verified.**
