import * as crypto from "crypto";
import { BrokerSession, BrokerCredentials } from "@unibroker/normalized-models";

const ALGORITHM = "aes-256-gcm";
const DEFAULT_KEY = "0123456789abcdef0123456789abcdef"; // 32 bytes

export class EncryptionManager {
  private key: Buffer;

  constructor(secretKeyHex?: string) {
    const rawKey = secretKeyHex || process.env.TOKEN_ENCRYPTION_KEY || DEFAULT_KEY;
    if (rawKey.length < 32) {
      this.key = crypto.createHash("sha256").update(rawKey).digest();
    } else {
      this.key = Buffer.from(rawKey.substring(0, 32), "utf-8");
    }
  }

  encrypt(text: string): string {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, this.key, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    const authTag = cipher.getAuthTag().toString("hex");
    return `${iv.toString("hex")}:${authTag}:${encrypted}`;
  }

  decrypt(encryptedText: string): string {
    const parts = encryptedText.split(":");
    if (parts.length !== 3) {
      throw new Error("Invalid encrypted token format");
    }
    const [ivHex, authTagHex, encryptedDataHex] = parts;
    const iv = Buffer.from(ivHex, "hex");
    const authTag = Buffer.from(authTagHex, "hex");
    const decipher = crypto.createDecipheriv(ALGORITHM, this.key, iv);
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encryptedDataHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  }
}

export class SessionManager {
  private sessions: Map<string, BrokerSession> = new Map();
  private encryptionManager: EncryptionManager;

  constructor(secretKeyHex?: string) {
    this.encryptionManager = new EncryptionManager(secretKeyHex);
  }

  createSession(
    brokerId: string,
    accountId: string,
    accessToken: string,
    expiresInSeconds: number = 86400,
    metadata?: Record<string, unknown>
  ): BrokerSession {
    const sessionId = `sess_${brokerId}_${accountId}_${Date.now()}`;
    const encryptedToken = this.encryptionManager.encrypt(accessToken);
    const session: BrokerSession = {
      sessionId,
      brokerId,
      accountId,
      accessToken: encryptedToken,
      expiresAt: new Date(Date.now() + expiresInSeconds * 1000),
      metadata,
    };
    this.sessions.set(sessionId, session);
    return session;
  }

  getDecryptedAccessToken(session: BrokerSession): string {
    return this.encryptionManager.decrypt(session.accessToken);
  }

  isSessionValid(session: BrokerSession): boolean {
    return new Date() < new Date(session.expiresAt);
  }

  removeSession(sessionId: string): boolean {
    return this.sessions.delete(sessionId);
  }
}

export function generateIdempotencyKey(
  accountId: string,
  symbol: string,
  transactionType: string,
  quantity: number
): string {
  const payload = `${accountId}:${symbol}:${transactionType}:${quantity}:${Math.floor(Date.now() / 5000)}`;
  return crypto.createHash("sha256").update(payload).digest("hex");
}

export * from "./local-store";
