import * as crypto from "crypto";

export type WebhookEventType =
  | "ORDER_UPDATE"
  | "TRADE_UPDATE"
  | "POSITION_UPDATE"
  | "AUTH_EXPIRED"
  | "ACCOUNT_CONNECTED"
  | "ACCOUNT_DISCONNECTED";

export interface WebhookEventPayload {
  eventId: string;
  eventType: WebhookEventType;
  timestamp: string;
  broker: string;
  accountId: string;
  data: Record<string, unknown>;
}

export class WebhookSigner {
  static generateSignature(payload: string, secret: string): string {
    return crypto.createHmac("sha256", secret).update(payload).digest("hex");
  }

  static verifySignature(payload: string, secret: string, signature: string): boolean {
    const expected = this.generateSignature(payload, secret);
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  }
}

export class EventDispatcher {
  private webhookSubscriptions: Map<string, Array<{ url: string; secret: string; events: WebhookEventType[] }>> = new Map();

  registerWebhook(
    userId: string,
    url: string,
    secret: string,
    events: WebhookEventType[]
  ): void {
    const list = this.webhookSubscriptions.get(userId) || [];
    list.push({ url, secret, events });
    this.webhookSubscriptions.set(userId, list);
  }

  async dispatchEvent(userId: string, event: WebhookEventPayload): Promise<Array<{ url: string; success: boolean; statusCode?: number }>> {
    const subscriptions = this.webhookSubscriptions.get(userId) || [];
    const payloadStr = JSON.stringify(event);
    const results: Array<{ url: string; success: boolean; statusCode?: number }> = [];

    for (const sub of subscriptions) {
      if (sub.events.includes(event.eventType) || sub.events.includes("ORDER_UPDATE")) {
        const signature = WebhookSigner.generateSignature(payloadStr, sub.secret);
        try {
          const res = await fetch(sub.url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-UniBroker-Signature": signature,
              "X-UniBroker-Event": event.eventType,
            },
            body: payloadStr,
          });
          results.push({ url: sub.url, success: res.ok, statusCode: res.status });
        } catch (err) {
          results.push({ url: sub.url, success: false, statusCode: 500 });
        }
      }
    }
    return results;
  }
}
