# UniBroker SDK Changelog

## [1.0.0] - 2026-12-16

### Initial Release (v1.0.0)
- **Local-First, Device-Local Architecture**: SDK operates purely on the client side with direct-to-broker transport.
- **Privacy-First**: No UniBroker cloud, backend, telemetry, or server-side dependencies.
- **Secure Storage**: Native hardware-backed session encryption (Android Keystore, iOS Keychain).
- **Core Features**:
    - Unified normalized order/portfolio management.
    - Idempotency deduplication.
    - AES-256-GCM token storage.
- **Supported Brokers**: Zerodha, Angel One, Dhan, FYERS, Upstox, Paytm Money, Groww, ICICI Direct, Kotak Neo, 5paisa, Motilal Oswal, Pocketful, Sharekhan, IIFL.
- **SDK Support**: JavaScript, TypeScript, Android (Kotlin), Java, iOS (Swift), Python, Flutter, React Native, Cordova.
