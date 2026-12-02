/**
 * POST /api/creem/create-checkout
 * Creates a Creem hosted checkout session for a USD subscription plan.
 * Returns { url } — the client redirects the browser to Creem to pay.
 * Tier activation happens in the Creem webhook, never here.
 */
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import { checkCsrfOrigin } from "@/lib/csrf";
import { CREEM_PLANS, creemProductId, createCreemCheckout } from "@/lib/creem";
import { z } from "zod";

const schema = z.object({
  plan: z.enum(CREEM_PLANS),
});

export async function POST(req: NextRequest) {
  const csrf = checkCsrfOrigin(req);
  if (csrf) return csrf;

  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { plan } = parsed.data;

  const productId = creemProductId(plan);
  if (!productId) {
    const envVar = `CREEM_PRODUCT_${plan.toUpperCase()}`;
    console.error(`[creem/create-checkout] Missing product id for "${plan}". Set ${envVar}.`);
    return NextResponse.json(
      { error: "This plan isn't available yet. Please pick another plan or contact support." },
      { status: 503 }
    );
  }

  try {
    const siteUrl = process.env.NEXTAUTH_URL ?? "https://www.convertstatement.online";
    const { checkoutUrl } = await createCreemCheckout({
      productId,
      successUrl: `${siteUrl}/dashboard?checkout=success`,
      email: session.email,
      metadata: { userId: session.sub, plan },
    });
    return NextResponse.json({ url: checkoutUrl });
  } catch (err) {
    console.error("[creem/create-checkout]", err);
    return NextResponse.json({ error: "Payment could not be started. Please try again." }, { status: 502 });
  }
}
