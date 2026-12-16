# UniBroker SDK Installation Guide

UniBroker SDK provides a local-first interface for Indian stockbroker integration.

## Installation by Platform

### TypeScript / JavaScript
```bash
npm install @unibroker/sdk
```

### Python
```bash
pip install unibroker
```

### Android (build.gradle.kts)
```kotlin
dependencies {
    implementation("com.unibroker:sdk:1.0.0")
}
```

### iOS (Swift Package Manager)
Add `UniBrokerSDK` to your project dependencies via the repository URL.

### Usage
- Initialize the `UniBroker` client using the platform-specific library.
- Configure local secure storage settings (e.g., local passphrase).
- Use `client.accounts.connect()` for broker auth.
- Use `client.orders.place()` for order management.

For broker-specific authentication and configuration requirements, consult official documentation referenced in `README.md`.
