/**
 * POST /api/webhooks/creem
 * Creem webhook receiver. Verifies the HMAC-SHA256 signature, then:
 *   checkout.completed / subscription.paid / subscription.active → upgradeTier
 *   subscription.canceled / subscription.expired                 → downgrade to FREE
 * Metadata { userId, plan } is set at checkout creation and echoed back here.
 */
import { NextRequest, NextResponse } from "next/server";
import { TIER_CONFIG } from "@/lib/config/tiers";
import { CREEM_PLAN_TIER, CreemPlan, verifyCreemSignature } from "@/lib/creem";
import { findById, markWebhookProcessed, upgradeTier } from "@/lib/auth/users";

interface CreemEvent {
  id?: string;
  eventType?: string;
  object?: Record<string, unknown>;
}

function readMetadata(obj: Record<string, unknown> | undefined): Record<string, string> {
  if (!obj) return {};
  const direct = obj.metadata as Record<string, string> | undefined;
  if (direct && (direct.userId || direct.plan)) return direct;
  const checkout = obj.checkout as Record<string, unknown> | undefined;
  const fromCheckout = checkout?.metadata as Record<string, string> | undefined;
  if (fromCheckout) return fromCheckout;
  const subscription = obj.subscription as Record<string, unknown> | undefined;
  const fromSub = subscription?.metadata as Record<string, string> | undefined;
  return fromSub ?? {};
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("creem-signature");

  if (!verifyCreemSignature(rawBody, signature)) {
    console.error("[creem-webhook] Invalid signature");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: CreemEvent;
  try {
    event = JSON.parse(rawBody) as CreemEvent;
  } catch {
    console.error("[creem-webhook] Malformed JSON body");
    return NextResponse.json({ received: true, error: "malformed_payload" });
  }

  const eventType = event.eventType ?? "";
  const metadata = readMetadata(event.object);
  const userId = metadata.userId ?? "";
  const plan = (metadata.plan ?? "") as CreemPlan;

  // Deduplicate retries of the same event.
  if (event.id && !(await markWebhookProcessed(`creem:${event.id}`))) {
    return NextResponse.json({ received: true, skipped: "duplicate" });
  }

  const ACTIVATE = new Set(["checkout.completed", "subscription.paid", "subscription.active"]);
  const DEACTIVATE = new Set(["subscription.canceled", "subscription.expired"]);

  if (ACTIVATE.has(eventType)) {
    if (!userId || !(plan in CREEM_PLAN_TIER)) {
      console.error(`[creem-webhook] ${eventType} missing userId/plan`);
      return NextResponse.json({ received: true, skipped: "missing_fields" });
    }
    const user = await findById(userId);
    if (!user) {
      console.error(`[creem-webhook] User not found: ${userId}`);
      return NextResponse.json({ received: true, error: "user_not_found" });
    }
    const tier = CREEM_PLAN_TIER[plan];
    const cycle = plan.endsWith("_annual") ? "annual" : "monthly";
    await upgradeTier(userId, tier, TIER_CONFIG[tier].pagesPerMonth, cycle);
  } else if (DEACTIVATE.has(eventType)) {
    if (!userId) {
      console.error(`[creem-webhook] ${eventType} missing userId`);
      return NextResponse.json({ received: true, skipped: "missing_fields" });
    }
    await upgradeTier(userId, "FREE", TIER_CONFIG.FREE.pagesPerMonth, "monthly");
  }

  return NextResponse.json({ received: true });
}
