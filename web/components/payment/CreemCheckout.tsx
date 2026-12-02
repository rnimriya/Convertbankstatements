"use client";

import { useState } from "react";
import { Loader2, DollarSign } from "lucide-react";

interface Props {
  plan: "basic" | "basic_annual" | "pro" | "business" | "pro_annual" | "business_annual";
  label: string;
  amountUSD: number;
  userEmail?: string;
  fileName?: string;
  pageCount?: number;
  onSuccess: (plan: string) => void;
  onError?: (msg: string) => void;
  className?: string;
}

/**
 * Creem hosted checkout button (USD tiers).
 * Creates a checkout session server-side, then redirects to Creem to pay.
 * The plan activates via the Creem webhook after payment.
 */
export function CreemCheckout({ plan, label, onError, className }: Props) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/creem/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Payment could not be started.");
      window.location.href = data.url;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Payment failed.";
      onError?.(msg);
      setLoading(false);
    }
  };

  return (
    <button onClick={handleClick} disabled={loading} className={className}>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin text-pine-500 dark:text-pine-400" />
      ) : (
        <DollarSign className="h-4 w-4 text-rose-500 dark:text-rose-400" />
      )}
      {loading ? "Opening payment…" : label}
    </button>
  );
}
