# UniBroker Gateway — Local-First, Device-Side Architecture Specification

> **Architectural Paradigm:** Local-First, Zero-Trust, Device-Side Execution  
> **Privacy Guarantee:** Users' broker credentials, access tokens, trading data, positions, holdings, and order history are kept on the client device and NEVER sent to UniBroker servers.

---

## 1. Architectural Principles

1. **Zero-Server Credential Storage**: All broker access tokens, API keys, client secrets, TOTP keys, and login sessions reside exclusively in local encrypted storage on the user's device (Keychain, EncryptedSharedPreferences, WebCrypto AES-256-GCM).
2. **Direct-to-Broker Transport**: SDK client calls communicate directly with official broker API endpoints (`api.kite.trade`, `apiconnect.angelone.in`, `api.dhan.co`, `api.upstox.com`, etc.) without passing through a mandatory UniBroker backend.
3. **Local Domain Core**: Normalization, order validation, idempotency tracking, and portfolio aggregation execute in memory or local storage on the client device.
4. **Dual SDK Mode**: The SDK supports `mode: "local"` (default direct device-to-broker model) while retaining `mode: "gateway"` compatibility for optional server-to-server microservices.
5. **No Exposure of Client Secrets**: Public/mobile frontend applications use OAuth redirect flows, TOTP generation, or access token exchange without embedding fixed client secrets in client application bundles.

---

## 2. Component Topology

```text
+-----------------------------------------------------------------------+
|                         CLIENT DEVICE / SDK                           |
|                                                                       |
|  +--------------------+     +-------------------+   +--------------+  |
|  | Local App UI / Code | --> | UniBroker Local   |   | Encrypted    |  |
|  | (React / Kotlin /  |     | SDK Client        | <-> Local        |  |
|  |  Python / Swift)   |     | (@unibroker/sdk)  |   | Storage      |  |
|  +--------------------+     +-------------------+   +--------------+  |
|                                      |                                |
|                                      v                                |
|                        +---------------------------+                  |
|                        | Local Broker Adapter      |                  |
|                        | Engine & Idempotency      |                  |
|                        +---------------------------+                  |
+--------------------------------------|--------------------------------+
                                       | Direct HTTPS / WSS
                                       v
                     +-----------------------------------+
                     | OFFICIAL BROKER APIS              |
                     | - Zerodha (api.kite.trade)        |
                     | - Angel One (smartapi.angelone.in)|
                     | - Dhan (api.dhan.co)              |
                     | - FYERS (api-v2.fyers.in)         |
                     | - Upstox (api.upstox.com)         |
                     | - Other Broker Endpoints          |
                     +-----------------------------------+
```

---

## 3. Secure Local Session Storage Architecture

Platform-specific secure storage implementations for session persistence:

- **Web Browsers**: `WebCrypto API` + `IndexedDB` / `localStorage` encrypted with AES-256-GCM using device-derived passphrase.
- **Android**: `EncryptedSharedPreferences` backed by `Android KeyStore` hardware module.
- **iOS / macOS**: `Keychain Services` with hardware Secure Enclave protection.
- **Python / Node.js**: System Keyring (`keyring` library / OS secret service) or AES-256-GCM encrypted local vault files.
- **Flutter / React Native**: Platform secure storage wrappers (`flutter_secure_storage` / `react-native-keychain`).

---

## 4. 14 Broker Direct Compatibility Matrix

| Broker ID | Broker Name | Official API Endpoint | Direct Device Transport | Direct Auth Support | Notes / Restrictions |
|---|---|---|---|---|---|
| `zerodha` | Zerodha | `https://api.kite.trade` | Supported | Supported | Direct REST for mobile/native; Browser apps require redirect flow |
| `angel-one` | Angel One | `https://apiconnect.angelone.in` | Supported | Supported | Direct JWT + TOTP REST API |
| `dhan` | Dhan | `https://api.dhan.co` | Supported | Supported | Direct REST via Client ID & Access Token |
| `fyers` | FYERS | `https://api-v2.fyers.in` | Supported | Supported | Direct REST via App ID & Access Token |
| `upstox` | Upstox | `https://api.upstox.com/v2` | Supported | Supported | Direct REST via OAuth2 Access Token |
| `paytm-money`| Paytm Money | `https://developer.paytmmoney.com` | Supported | Supported | Direct REST via Session Token |
| `groww` | Groww | `https://groww.in/v1/api` | Supported | Supported | Direct REST via Access Token |
| `icici-direct`| ICICI Direct | `https://api.icicidirect.com/breezeapi` | Supported | Supported | Direct REST via AppKey & Session Token |
| `kotak-neo` | Kotak Neo | `https://gw-napi.kotakneo.com` | Supported | Supported | Direct REST via Consumer Key & Token |
| `five-paisa` | 5paisa | `https://openapi.5paisa.com` | Supported | Supported | Direct REST via App Source & User Key |
| `motilal-oswal`| Motilal Oswal| `https://moapi.motilaloswal.com` | Supported | Supported | Direct REST via Client Token |
| `pocketful` | Pocketful | `https://api.pocketful.in` | Supported | Supported | Direct REST via Token Auth |
| `sharekhan` | Sharekhan | `https://api.sharekhan.com` | Supported | Supported | Direct REST via Session Token |
| `iifl` | IIFL Markets| `https://developers.iiflcapital.com` | Supported | Supported | Direct REST via User Token |

---

## 5. Security & Isolation Constraints

1. **Browser CORS Handling**: Some broker API domains do not include `Access-Control-Allow-Origin: *` headers for direct web browser XHR requests. Mobile apps (Android/iOS) and desktop/Node/Python runtimes execute without CORS restrictions. For browser frontend applications, a lightweight local proxy or optional relay can be used without storing tokens on the server.
2. **Local Order Idempotency**: Order idempotency is maintained in local device memory/storage (`LocalIdempotencyManager`) to prevent accidental duplicate order submissions.
3. **No Central Key Logging**: UniBroker servers never log, inspect, transmit, or cache broker API secrets or user sessions.
