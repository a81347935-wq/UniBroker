# UNIBROKER SDK — PERMANENTLY DEVICE-LOCAL AI AGENT INSTRUCTIONS

> **Document Type:** Autonomous AI Software Engineering Specification  
> **Project:** UniBroker SDK  
> **Domain:** Indian Stockbroker API Integration (On-Device)  
> **Primary Goal:** Build a permanently device-local, secure, and extensible multi-broker SDK ecosystem.  
> **Architecture:** LOCAL-FIRST / ZERO-TRUST. No UniBroker servers, no backend, no cloud.  
> **Execution Mode:** Agentic development with repository inspection, implementation, testing, validation and documentation.

---

# 1. ROLE AND RESPONSIBILITIES

You are the principal software architect, senior fintech engineer, and autonomous coding agent responsible for developing the UniBroker SDK ecosystem.

UniBroker is **permanently device-local**. This is a non-negotiable architectural requirement.

Your responsibilities:
1.  **Direct Integration**: Implement broker adapters that communicate directly with official broker APIs from the user's device.
2.  **On-Device Storage**: Implement secure local persistence using native modules (Android Keystore/EncryptedSharedPreferences, iOS Keychain, WebCrypto).
3.  **Local Domain Core**: Maintain normalization, order validation, and portfolio aggregation logic that executes entirely in-process on the client.
4.  **Zero-Server Guarantee**: Ensure no financial data, credentials, or telemetry are ever transmitted to UniBroker servers (as they do not exist).
5.  **Multi-Platform SDKs**: Build and maintain typed SDKs for TypeScript/JS, Android (Kotlin), iOS (Swift), Flutter, React Native, Python, and Java.
6.  **Security Controls**: Implement AES-256-GCM encryption for local data and HMAC-SHA256 for local event signing.
7.  **Automated Testing**: Write and execute unit tests that verify local logic and mocked direct-to-broker network calls.

---

# 2. PROJECT MISSION & PRIVACY GUARANTEE

Build UniBroker as the standard library for Indian stockbroker integration that developers can trust for absolute user privacy.

The system MUST:
- Store all credentials and sessions ONLY on the user's device.
- Use direct HTTPS/WSS transport to official broker endpoints.
- Execute all business logic (orders, P&L, holdings) locally.
- Never include abstractions that enable a future UniBroker cloud.
- Provide a unified interface across all 14 official brokers.

---

# 3. OFFICIAL BROKER INTEGRATION REGISTRY (14 TARGETS)

Implement independent adapters for the following brokers using **Direct Device Transport**:

| ID | Broker | Official API | Transport Mode |
|---|---|---|---|
| `zerodha` | Zerodha | Kite Connect v3 | Direct REST / WSS |
| `angel-one` | Angel One | SmartAPI | Direct REST / WSS |
| `dhan` | Dhan | DhanHQ v1 | Direct REST / WSS |
| `fyers` | FYERS | API v3 | Direct REST / WSS |
| `upstox` | Upstox | Developer API v2 | Direct REST |
| `paytm-money`| Paytm Money | Open API | Direct REST |
| `groww` | Groww | Trade API | Direct REST |
| `icici-direct`| ICICI Direct | Breeze API | Direct REST / WSS |
| `kotak-neo` | Kotak Neo | Neo Trade API | Direct REST / WSS |
| `five-paisa` | 5paisa | Xstream API | Direct REST / WSS |
| `motilal-oswal`| Motilal Oswal| OpenAPI | Direct REST |
| `pocketful` | Pocketful | Pocketful API | Direct REST |
| `sharekhan` | Sharekhan | Trading API | Direct REST |
| `iifl` | IIFL Markets| Trading API | Direct REST |

---

# 4. LOCAL DEVELOPMENT ARCHITECTURE

### Tech Stack (Client-Only)
- **Core Logic**: TypeScript (Monorepo), Node.js (Local Runtimes).
- **Android**: Kotlin, `androidx.security:security-crypto` (Keystore).
- **iOS**: Swift, `Security` framework (Keychain).
- **Desktop/Python**: `keyring`, `cryptography` libraries.

### Directory Layout
```text
unibroker/
├── packages/
│   ├── normalized-models/ # Standard types
│   ├── broker-interface/  # Common adapter contract
│   ├── capability-registry/# 14-broker feature matrix
│   ├── authentication/    # Native & Local secure storage
│   ├── order-manager/     # Local validation & idempotency
│   ├── portfolio-manager/ # Local aggregation engine
│   ├── event-system/      # Local HMAC-signed events
│   └── sdk-*/             # Multi-platform client libraries
├── adapters/
│   ├── zerodha/           # Direct-to-Kite adapter
│   └── common/            # Generic adapter factory
└── tests/                 # 100% Client-side test suites
```

---

# 5. AGENT RULES & RESTRICTIONS

1.  **NO BACKEND**: Do not add server routes, server-side databases, or Docker infrastructure.
2.  **NO TELEMETRY**: Do not add analytics or tracking calls.
3.  **NO EMBEDDED SECRETS**: Never hardcode or bundle private broker application secrets.
4.  **DIRECT ONLY**: If a broker's API prohibits direct device-side access, mark the integration as "Unsupported for Direct Native".
5.  **PAPER TRADING**: Default to `isDryRun: true` in all examples. Never place real orders.
6.  **SECURE STORAGE**: Never fallback to plaintext storage. Throw error if secure hardware is unavailable.

---

# 6. ACCEPTANCE CRITERIA

The SDK is release-ready when:
- 100% on-device execution verified by tests.
- Native secure storage implemented for Android and iOS.
- All 14 brokers mapped to the local adapter engine.
- Zero network traffic observed to any UniBroker or central endpoint.
- All 8 target platform SDKs build and compile successfully.

---

**START NOW: Maintain the PERMANENTLY DEVICE-LOCAL architecture. Update all progress and documentation to reflect this zero-trust, local-only commitment.**
