# UniBroker SDK

### 🔒 Permanently Device-Local. One SDK. 14 Indian Stock Brokers.

UniBroker is a **permanently device-local** multi-broker SDK ecosystem. It enables developers to integrate with 14 Indian stockbrokers through a unified interface while ensuring that users' sensitive financial data and credentials **never leave their device**. 

**UniBroker has no cloud, no backend, and no hosted data storage — now or ever.**

---

## 🛡️ Zero-Trust Privacy Architecture

UniBroker is designed so that you (the developer) and your users have absolute control over data.

1.  **Hardware-Backed Secure Storage**: 
    - **Android**: Utilizes `EncryptedSharedPreferences` backed by the **Android Keystore**.
    - **iOS**: Utilizes **Keychain Services** with Secure Enclave protection.
    - **Web/TS**: Utilizes AES-256-GCM encryption with device-side passphrases.
2.  **Direct-to-Broker Transport**: Every API request is dispatched directly from the SDK on the user's device to official broker endpoints (e.g., `api.kite.trade`, `apiconnect.angelone.in`).
3.  **Local Business Logic**: Order validation, portfolio normalization, and P&L calculations execute entirely in-process on the client.
4.  **No UniBroker Infrastructure**: There are no UniBroker servers to "hack" or "leak" data because no data is ever sent to us.

---

## 📊 Supported Broker Targets (Direct Device Transport)

UniBroker provides a unified adapter layer for direct device-side communication.

| # | Broker | API Platform | Transport |
|---|---|---|---|
| 1 | **Zerodha** | Kite Connect v3 | Direct REST / WSS |
| 2 | **Angel One** | SmartAPI | Direct REST / WSS |
| 3 | **Dhan** | DhanHQ v1 | Direct REST / WSS |
| 4 | **FYERS** | API v3 | Direct REST / WSS |
| 5 | **Upstox** | Developer API v2 | Direct REST |
| 6 | **Paytm Money** | Open API | Direct REST |
| 7 | **Groww** | Trade API | Direct REST |
| 8 | **ICICI Direct** | Breeze API | Direct REST / WSS |
| 9 | **Kotak Neo** | Neo Trade API | Direct REST / WSS |
| 10 | **5paisa** | Xstream API | Direct REST / WSS |
| 11 | **Motilal Oswal** | OpenAPI | Direct REST |
| 12 | **Pocketful** | Pocketful API | Direct REST |
| 13 | **Sharekhan** | Trading API | Direct REST |
| 14 | **IIFL Markets** | Trading API | Direct REST |

---

## 📱 Multi-Platform SDK Support

| Platform | SDK Package | Status |
|---|---|---|
| **TypeScript / JS** | `@unibroker/sdk` | ✅ Production Ready |
| **Android (Kotlin)** | `com.unibroker:sdk` | ✅ Secure Storage Integrated |
| **iOS (Swift)** | `UniBrokerSDK` | ✅ Secure Storage Integrated |
| **Flutter** | `unibroker_flutter` | 🔄 In Progress |
| **React Native** | `@unibroker/react-native` | 🔄 In Progress |
| **Python** | `unibroker` | ✅ Core Implemented |
| **Java** | `com.unibroker:unibroker-sdk`| ✅ Core Implemented |

---

## 🚀 Usage Example (TypeScript)

```typescript
import { UniBroker } from '@unibroker/sdk';

// Initialize SDK locally. Sessions are encrypted on-device.
const client = new UniBroker({
  localPassphrase: 'user-set-encryption-pin' 
});

// Connect broker account locally (Authenticates directly with Broker API)
await client.accounts.connect('zerodha', {
  apiKey: 'your_kite_api_key',
  accessToken: 'user_session_token'
});

// Get holdings (Fetches directly from Zerodha APIs to your device)
const holdings = await client.holdings.getAll({ broker: 'zerodha' });

// Place Order (Sends directly to Zerodha from your device)
await client.orders.place({
  broker: 'zerodha',
  exchange: 'NSE',
  symbol: 'RELIANCE',
  transactionType: 'BUY',
  quantity: 1,
  orderType: 'MARKET',
  product: 'CNC'
});
```

---

## 🏗️ Architecture

```text
                  Your Application (Local)
                           |
             +-------------+-------------+
             |             |             |
       Web / Mobile SDKs   |   Native Runtimes
             |             |             |
             +-------------+-------------+
                           |
                  UniBroker Local Core
             (Execution purely on user device)
                           |
             +-------------+-------------+
             |             |             |
       Secure Local   Order Engine   Portfolio
         Storage      (Idempotency)  Aggregation
      (Keystore/Keychain)
             |             |             |
             +-------------+-------------+
                           |
                  Broker Adapter Layer
                           |
      +------+------+------+------+------+
      |      |      |      |      |      |
   Zerodha  Angel  Dhan   Upstox  FYERS  ...
      |      |      |      |      |      |
      +------+------+------+------+------+
                           |
                 DIRECT HTTPS / WSS
                           |
                  Official Broker APIs
```

---

## ⚠️ Important Security Notice

- **UniBroker is NOT a financial service provider.** It is an open-source library.
- **Never embed private broker application secrets** in client-side bundles. Use user-provided tokens or secure OAuth flows.
- Developers are responsible for complying with individual broker API terms and exchange regulations.

---

## 📜 License

UniBroker SDK is available under the **MIT License**.
