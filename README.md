# UniBroker Gateway

### One API. Multiple Indian Stock Brokers. Every Major Platform.

UniBroker is an extensible multi-broker integration gateway designed to simplify connectivity with Indian stockbrokers through a unified API, standardized data models, and multi-platform SDKs.

The goal is to allow developers to integrate multiple broker accounts without implementing a separate integration for every broker.

---

## Project Overview

UniBroker aims to provide:

- Unified broker authentication.
- Multi-broker account management.
- Unified order management.
- Consolidated portfolio and holdings.
- Positions and funds management.
- Market data integration.
- WebSocket streaming where supported.
- REST API.
- Developer dashboard.
- API key management.
- Webhooks.
- Multi-platform SDKs.
- Extensible broker adapter architecture.

**Important:** Broker integrations are subject to official API availability, account eligibility, licensing, and broker approval requirements.

## Supported Broker Targets

The following brokers have identifiable official API documentation or developer portals. Actual integration status must be verified independently.

| # | Broker | API / Platform | Status |
|---|---|---|---|
| 1 | Zerodha | Kite Connect | Planned |
| 2 | Paytm Money | Open API | Planned |
| 3 | Groww | Groww Trade API | Planned |
| 4 | Angel One | SmartAPI | Planned |
| 5 | Upstox | Developer API | Planned |
| 6 | Dhan | DhanHQ API | Planned |
| 7 | ICICI Direct | Breeze API | Planned |
| 8 | Kotak Neo | Neo Trade API | Planned |
| 9 | Motilal Oswal | OpenAPI | Planned |
| 10 | Pocketful | Pocketful API | Planned |
| 11 | FYERS | API v3 | Planned |
| 12 | 5paisa | Xstream API | Planned |
| 13 | Sharekhan | Trading API | Planned |
| 14 | IIFL Markets | Trading API | Planned |

### Official API Documentation

1. Zerodha: https://kite.trade/docs/connect/v3/
2. Paytm Money: https://developer.paytmmoney.com/docs/api/login
3. Groww: https://groww.in/trade-api/docs
4. Angel One: https://smartapi.angelone.in/docs
5. Upstox: https://upstox.com/developer/api-documentation/
6. Dhan: https://dhanhq.co/docs/v1/
7. ICICI Direct: https://api.icicidirect.com/breezeapi/documents/index.html
8. Kotak Neo: https://www.kotakneo.com/platform/kotak-neo-trade-api/
9. Motilal Oswal: https://invest.motilaloswal.com/moAPI/APIDocumentation/Introduction
10. Pocketful: https://api.pocketful.in/docs/curl
11. FYERS: https://fyers.in/api-docs/
12. 5paisa: https://xstream.5paisa.com/dev-docs
13. Sharekhan: https://www.sharekhan.com/trading-api/documentation/overview
14. IIFL: https://developers.iiflcapital.com/apidocs/

### Pending Broker Integrations

- Axis Securities
- SBI Securities
- FUL (exact company/product identity needs verification)

These will be considered only after verifying official API availability and integration permissions.

---

## Platform SDK Support

UniBroker is designed to support the following platforms.

| Platform | Package / SDK |
|---|---|
| JavaScript | `@unibroker/sdk` |
| TypeScript | `@unibroker/sdk` |
| Android | Kotlin / Java SDK |
| iOS | Swift SDK |
| Flutter | `unibroker_flutter` |
| React Native | `@unibroker/react-native` |
| Cordova | `cordova-plugin-unibroker` |
| Python | `unibroker` |
| Java | `com.unibroker:unibroker-sdk` |
| Any platform | REST API |

These are planned package names, not claims of published SDK availability.

## Architecture

```text
                  Developer Applications
                           |
             +-------------+-------------+
             |             |             |
          Web SDK       Mobile SDK     REST API
             |             |             |
             +-------------+-------------+
                           |
                  UniBroker Gateway
                           |
             +-------------+-------------+
             |             |             |
       Authentication  Order Manager  Portfolio
             |             |             |
             +-------------+-------------+
                           |
                  Broker Adapter Layer
                           |
      +------+------+------+------+------+
      |      |      |      |      |      |
   Zerodha Groww Angel Upstox Dhan Paytm
      |      |      |      |      |      |
      +------+------+------+------+------+
                           |
                  Broker APIs
```

## Technology Stack

### Backend
- Node.js
- TypeScript
- NestJS
- PostgreSQL
- Prisma ORM
- Redis
- REST API
- WebSocket
- Swagger / OpenAPI

### Frontend
- React
- TypeScript
- Tailwind CSS

### Infrastructure
- Docker
- Docker Compose
- GitHub Actions
- CI/CD
- Monitoring and structured logging

---

## Project Structure

```text
unibroker/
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
├── documentation/
├── examples/
├── infrastructure/
├── integrations/
├── tests/
│
├── docker-compose.yml
├── package.json
├── .env.example
├── README.md
└── LICENSE
```

---

## Core Features

### 1. Unified Authentication

Each broker has its own authentication adapter.

Supported authentication capabilities will depend on the broker:

- Login URL generation.
- Authentication callbacks.
- Request-token exchange.
- API key authentication.
- Session generation.
- Token storage.
- Token expiration handling.
- Refresh where officially supported.
- Logout.
- Connection status.

Never assume all brokers use the same authentication mechanism.

### 2. Unified Order Management

Standardized order operations:

- Place order.
- Modify order.
- Cancel order.
- Get order book.
- Get trade book.
- Get order history.

Supported order types depend on broker capabilities:

- MARKET
- LIMIT
- SL
- SL-M

Supported product types depend on the individual broker.

### 3. Portfolio Management

- Holdings.
- Positions.
- Funds.
- Margins.
- Realized P&L.
- Unrealized P&L.
- Consolidated portfolio.
- Broker-wise portfolio.

### 4. Market Data

- Live quotes.
- Last traded price.
- OHLC.
- Historical candles.
- WebSocket streaming.
- Instrument management.

Market-data redistribution must comply with broker licensing and exchange requirements.

### 5. Multi-Account Management

Allow one user to connect multiple broker accounts.

```text
User
 |
 +-- Zerodha Account
 |
 +-- Groww Account
 |
 +-- Angel One Account
 |
 +-- Upstox Account
 |
 +-- Dhan Account
 |
 +-- Paytm Money Account
 |
 +-- FYERS Account
 |
 +-- Other Supported Accounts
```

Each account must maintain independent authentication, tokens, permissions and broker identifiers.

---

## Unified JavaScript SDK Example

```javascript
import { UniBroker } from '@unibroker/sdk';

const client = new UniBroker({
  baseUrl: 'https://api.example.com',
  apiKey: process.env.UNIBROKER_API_KEY
});

// Connect broker account
await client.accounts.connect({
  broker: 'zerodha',
  accountId: 'account_123'
});

// Get orders
const orders = await client.orders.getAll({
  broker: 'zerodha',
  accountId: 'account_123'
});

// Get positions
const positions = await client.positions.getAll({
  broker: 'zerodha',
  accountId: 'account_123'
});

// Get holdings
const holdings = await client.holdings.getAll({
  broker: 'zerodha',
  accountId: 'account_123'
});

// Get funds
const funds = await client.funds.get({
  broker: 'zerodha',
  accountId: 'account_123'
});
```

This is the intended SDK interface. It should be implemented and tested before being published.

## Unified Order Example

```javascript
await client.orders.place({
  broker: 'zerodha',
  accountId: 'account_123',
  exchange: 'NSE',
  symbol: 'RELIANCE',
  transactionType: 'BUY',
  quantity: 1,
  orderType: 'MARKET',
  product: 'CNC'
});
```

The adapter will translate normalized requests into the correct broker-specific API format.

Live order placement must require explicit authorization and must never be enabled by default in development.

---

## REST API Structure

### Authentication

```text
POST /api/v1/auth/:broker/connect
GET  /api/v1/auth/:broker/callback
GET  /api/v1/auth/:broker/status
POST /api/v1/auth/:broker/disconnect
```

### Accounts

```text
GET    /api/v1/accounts
GET    /api/v1/accounts/:id
POST   /api/v1/accounts
DELETE /api/v1/accounts/:id
```

### Orders

```text
GET    /api/v1/orders
POST   /api/v1/orders
PUT    /api/v1/orders/:id
DELETE /api/v1/orders/:id
GET    /api/v1/trades
```

### Portfolio

```text
GET /api/v1/positions
GET /api/v1/holdings
GET /api/v1/funds
GET /api/v1/margins
```

### Market Data

```text
GET /api/v1/quotes
GET /api/v1/historical
```

---

## Developer Dashboard

The dashboard should provide:

- Developer registration.
- API key generation.
- API usage statistics.
- Broker account connections.
- Authentication status.
- Order logs.
- API request logs.
- Error monitoring.
- Webhook configuration.
- SDK documentation.
- Broker integration status.
- Sandbox mode.

Never display broker API secrets or raw access tokens.

---

## Security

Security is a primary requirement.

Implement:

- HTTPS/TLS.
- Secure authentication.
- Encrypted token storage.
- API key hashing.
- Role-based authorization.
- Multi-tenant isolation.
- Rate limiting.
- Request validation.
- Secure callback handling.
- Audit trails.
- Secret redaction.
- Webhook signature verification.
- Idempotency.
- Database access controls.

Never store broker credentials in frontend applications or mobile SDKs.

---

## Testing

Create:

- Unit tests.
- Integration tests.
- Broker adapter tests.
- Authentication tests.
- API tests.
- SDK tests.
- WebSocket tests.
- Security tests.
- Multi-account isolation tests.

Use mocked broker responses for automated testing.

Never execute real trades in automated tests.

---

## Development Roadmap

### Phase 1 — Core Gateway
- Repository architecture.
- Database.
- Authentication.
- Broker interface.
- Capability registry.
- REST API.

### Phase 2 — Broker Integrations
Prioritize:

- Zerodha.
- Angel One.
- Dhan.
- FYERS.
- Upstox.

Then implement the remaining documented broker integrations based on API access and permissions.

### Phase 3 — Market Data
- Unified quotes.
- Historical data.
- WebSocket streaming.
- Instrument mapping.

### Phase 4 — Dashboard
- Developer portal.
- API keys.
- Account management.
- Usage statistics.
- Logs.

### Phase 5 — SDK Ecosystem
- JavaScript.
- Python.
- Java.
- Android.
- iOS.
- Flutter.
- React Native.
- Cordova.

### Phase 6 — Production Readiness
- Automated tests.
- Docker.
- CI/CD.
- Monitoring.
- Security audit.
- Deployment documentation.

---

## Broker Integration Status

Use the following statuses:

| Status | Meaning |
|---|---|
| DOCUMENTED | Official API documentation verified |
| DEVELOPMENT | Adapter implementation underway |
| TESTING | Integration tests underway |
| LIVE | Verified operational integration with required permissions |
| ACCESS_PENDING | Broker credentials or approval pending |
| DISABLED | Integration unavailable or disabled |

Do not mark an integration LIVE based only on the existence of documentation.

---

## Contributing

Contributions are welcome.

To add a broker:

1. Verify official API documentation.
2. Create an independent broker adapter.
3. Implement supported authentication.
4. Implement the common broker interface.
5. Register broker capabilities.
6. Add mocked tests.
7. Document API restrictions.
8. Submit a pull request.

Do not add unofficial endpoints or bypass broker access restrictions.

---

## Development Guidelines

- Use TypeScript wherever possible.
- Maintain independent broker adapters.
- Keep shared business logic inside core packages.
- Follow consistent naming conventions.
- Add tests for new features.
- Never commit secrets.
- Document unsupported capabilities.
- Maintain backward compatibility for published SDKs.

Maintain a `MASTER_PROGRESS.md` file to track development status.

---

## License

Choose and publish an appropriate open-source license after reviewing broker API terms, SDK redistribution requirements and commercial-use restrictions.

---

## Project Vision

**UniBroker — One Integration. Multiple Brokers. Every Major Platform.**

Our vision is to simplify Indian stockbroker API integration by creating a reliable, secure and extensible developer ecosystem.

Developers should be able to build trading applications, portfolio tools, analytics platforms and financial products using one unified broker gateway instead of maintaining multiple independent broker integrations.

**Build once. Integrate multiple brokers. Develop everywhere.**
