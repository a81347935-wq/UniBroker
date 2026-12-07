module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/unibroker/tests/**/*.test.ts"],
  moduleNameMapper: {
    "^@unibroker/normalized-models$": "<rootDir>/unibroker/packages/normalized-models/src",
    "^@unibroker/broker-interface$": "<rootDir>/unibroker/packages/broker-interface/src",
    "^@unibroker/capability-registry$": "<rootDir>/unibroker/packages/capability-registry/src",
    "^@unibroker/authentication$": "<rootDir>/unibroker/packages/authentication/src",
    "^@unibroker/order-manager$": "<rootDir>/unibroker/packages/order-manager/src",
    "^@unibroker/portfolio-manager$": "<rootDir>/unibroker/packages/portfolio-manager/src",
    "^@unibroker/adapter-zerodha$": "<rootDir>/unibroker/adapters/zerodha/src",
    "^@unibroker/adapter-common$": "<rootDir>/unibroker/adapters/common/src",
    "^@unibroker/sdk$": "<rootDir>/unibroker/packages/sdk-javascript/src"
  }
};
