/**
 * Creem payment gateway client (international USD subscriptions).
 *
 * Creem is the Merchant of Record for the USD tiers (Basic/Pro/Business).
 * Razorpay stays for the INR AutoPay Khoj plans only.
 *
 * Env:
 *   CREEM_API_KEY            — Creem API key (test key while CREEM_TEST_MODE=1)
 *   CREEM_WEBHOOK_SECRET     — webhook signing secret
 *   CREEM_TEST_MODE          — "1" → test-api.creem.io, else api.creem.io
 *   CREEM_PRODUCT_<PLAN>     — product ids, e.g. CREEM_PRODUCT_BASIC_MONTHLY
 */
import crypto from "crypto";

export const CREEM_PLANS = [
  "basic",
  "basic_annual",
  "pro",
  "pro_annual",
  "business",
  "business_annual",
] as const;

export type CreemPlan = (typeof CREEM_PLANS)[number];

export const CREEM_PLAN_TIER: Record<CreemPlan, "BASIC" | "PRO" | "BUSINESS"> = {
  basic: "BASIC",
  basic_annual: "BASIC",
  pro: "PRO",
  pro_annual: "PRO",
  business: "BUSINESS",
  business_annual: "BUSINESS",
};

function apiBase(): string {
  return process.env.CREEM_TEST_MODE === "1"
    ? "https://test-api.creem.io/v1"
    : "https://api.creem.io/v1";
}

export function creemProductId(plan: CreemPlan): string | undefined {
  const envVar = `CREEM_PRODUCT_${plan.toUpperCase()}`;
  return process.env[envVar];
}

export interface CreemCheckoutResult {
  id: string;
  checkoutUrl: string;
}

/** Create a hosted Creem checkout session for a subscription product. */
export async function createCreemCheckout(args: {
  productId: string;
  successUrl: string;
  email?: string;
  metadata: Record<string, string>;
}): Promise<CreemCheckoutResult> {
  const apiKey = process.env.CREEM_API_KEY;
  if (!apiKey) throw new Error("CREEM_API_KEY is not set");

  const res = await fetch(`${apiBase()}/checkouts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      product_id: args.productId,
      success_url: args.successUrl,
      ...(args.email ? { customer: { email: args.email } } : {}),
      metadata: args.metadata,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Creem checkout creation failed (${res.status}): ${text.slice(0, 300)}`);
  }

  const data = (await res.json()) as { id?: string; checkout_url?: string };
  if (!data.checkout_url) throw new Error("Creem checkout response missing checkout_url");
  return { id: data.id ?? "", checkoutUrl: data.checkout_url };
}

/** Verify a Creem webhook signature (HMAC-SHA256 of the raw body, hex). */
export function verifyCreemSignature(rawBody: string, signature: string | null): boolean {
  const secret = process.env.CREEM_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
