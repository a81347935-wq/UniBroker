import { EncryptionManager, SessionManager } from "../packages/authentication/src";

describe("Authentication & Token Encryption Tests", () => {
  const secretKey = "0123456789abcdef0123456789abcdef";
  const encryptionManager = new EncryptionManager(secretKey);

  it("should encrypt and decrypt broker access token correctly using AES-256-GCM", () => {
    const rawToken = "kite_access_token_secret_12345";
    const encrypted = encryptionManager.encrypt(rawToken);
    expect(encrypted).not.toBe(rawToken);

    const decrypted = encryptionManager.decrypt(encrypted);
    expect(decrypted).toBe(rawToken);
  });

  it("should create and validate encrypted broker session", () => {
    const sessionManager = new SessionManager(secretKey);
    const session = sessionManager.createSession("zerodha", "ACC_123", "token_abc_xyz", 3600);

    expect(session.sessionId).toContain("sess_zerodha_ACC_123");
    expect(sessionManager.isSessionValid(session)).toBe(true);

    const decrypted = sessionManager.getDecryptedAccessToken(session);
    expect(decrypted).toBe("token_abc_xyz");
  });
});
