import { BrokerSession } from "@unibroker/normalized-models";
import { EncryptionManager } from "./index";

export interface ISecureLocalStore {
  saveSession(session: BrokerSession): Promise<void>;
  getSession(brokerId: string, accountId: string): Promise<BrokerSession | null>;
  listSessions(): Promise<BrokerSession[]>;
  deleteSession(brokerId: string, accountId: string): Promise<boolean>;
  clearAllSessions(): Promise<void>;
}

export class DeviceSecureLocalStore implements ISecureLocalStore {
  private inMemoryStorage: Map<string, string> = new Map();
  private encryptionManager: EncryptionManager;

  constructor(passphrase?: string) {
    this.encryptionManager = new EncryptionManager(passphrase);
  }

  private getKey(brokerId: string, accountId: string): string {
    return `unibroker_session_${brokerId}_${accountId}`;
  }

  private getLocalStorage(): any {
    if (typeof globalThis !== "undefined" && (globalThis as any).localStorage) {
      return (globalThis as any).localStorage;
    }
    return null;
  }

  async saveSession(session: BrokerSession): Promise<void> {
    const key = this.getKey(session.brokerId, session.accountId);
    const serialized = JSON.stringify(session);
    const encrypted = this.encryptionManager.encrypt(serialized);
    const ls = this.getLocalStorage();

    if (ls) {
      ls.setItem(key, encrypted);
    } else {
      this.inMemoryStorage.set(key, encrypted);
    }
  }

  async getSession(brokerId: string, accountId: string): Promise<BrokerSession | null> {
    const key = this.getKey(brokerId, accountId);
    let encrypted: string | null = null;
    const ls = this.getLocalStorage();

    if (ls) {
      encrypted = ls.getItem(key);
    } else {
      encrypted = this.inMemoryStorage.get(key) || null;
    }

    if (!encrypted) return null;

    try {
      const decryptedStr = this.encryptionManager.decrypt(encrypted);
      const session: BrokerSession = JSON.parse(decryptedStr);
      if (new Date() > new Date(session.expiresAt)) {
        await this.deleteSession(brokerId, accountId);
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  async listSessions(): Promise<BrokerSession[]> {
    const sessions: BrokerSession[] = [];
    const keys: string[] = [];
    const ls = this.getLocalStorage();

    if (ls) {
      for (let i = 0; i < ls.length; i++) {
        const k = ls.key(i);
        if (k && k.startsWith("unibroker_session_")) {
          keys.push(k);
        }
      }
      for (const k of keys) {
        const enc = ls.getItem(k);
        if (enc) {
          try {
            const dec = this.encryptionManager.decrypt(enc);
            sessions.push(JSON.parse(dec));
          } catch {}
        }
      }
    } else {
      for (const enc of this.inMemoryStorage.values()) {
        try {
          const dec = this.encryptionManager.decrypt(enc);
          sessions.push(JSON.parse(dec));
        } catch {}
      }
    }

    return sessions;
  }

  async deleteSession(brokerId: string, accountId: string): Promise<boolean> {
    const key = this.getKey(brokerId, accountId);
    const ls = this.getLocalStorage();
    if (ls) {
      ls.removeItem(key);
      return true;
    }
    return this.inMemoryStorage.delete(key);
  }

  async clearAllSessions(): Promise<void> {
    const ls = this.getLocalStorage();
    if (ls) {
      const keysToRemove: string[] = [];
      for (let i = 0; i < ls.length; i++) {
        const k = ls.key(i);
        if (k && k.startsWith("unibroker_session_")) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => ls.removeItem(k));
    }
    this.inMemoryStorage.clear();
  }
}
