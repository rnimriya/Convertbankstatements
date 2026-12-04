"use client";

import { useState, useEffect, useCallback } from "react";
import { Check } from "lucide-react";
import { UploadCard } from "@/components/upload/UploadCard";
import { bankCountLabel } from "@/lib/config/bank-region";
import type { BillingContext } from "@/types/billing";

const GUEST_BILLING: BillingContext = {
  tier: "FREE",
  pagesUsedThisPeriod: 0,
  monthlyPageLimit: 8,
  razorpayCustomerId: null,
};

/**
 * Hero for convertstatement.in — "Hero Sample 1" picked by the owner
 * 2026-11-27: dark #052e22 band, NO eyebrow above the heading, H1
 * "Bank Statement Converter" (mint accent), and the dropbox directly
 * on the dark background — no white card wrapper div around it.
 * Rendered only when isIndiaSite().
 */
export function LegacyHero() {
  const [billing, setBilling] = useState<BillingContext>(GUEST_BILLING);
  const [hasSheetsAccess] = useState(false);
  const [userEmail] = useState<string | undefined>();

  const fetchBilling = useCallback(async () => {
    try {
      const res = await fetch("/api/billing-context", { credentials: "include" });
      if (!res.ok) return; // not logged in — keep guest defaults
      const data: BillingContext = await res.json();
      setBilling(data);
    } catch { /* non-fatal */ }
  }, []);

  useEffect(() => { fetchBilling(); }, [fetchBilling]);

  return (
    <section className="relative overflow-hidden bg-[#052e22] text-white">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pt-10 pb-7 min-[561px]:pt-16 min-[561px]:pb-12 text-center">
        <h1 className="font-display font-extrabold tracking-[-1px] leading-[1.1] text-[30px] min-[561px]:text-[36px] min-[901px]:text-[52px]">
          Bank Statement <span className="text-[#34d399]">Converter</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[620px] text-[17px] font-medium leading-[1.6] text-[#c8ddd2]">
          Upload your bank statement PDF. Get a clean Excel or CSV file — ready for Tally, your accounting software or your CA.
        </p>

        {/* The dropbox — real working converter, directly on the dark band */}
        <div id="upload" className="scroll-mt-24 mx-auto mt-8 w-full max-w-[760px] text-left min-w-0 overflow-x-auto">
          <UploadCard billing={billing} onBillingUpdate={fetchBilling} userEmail={userEmail} hasSheetsAccess={hasSheetsAccess} fullWidth={true} dark />
        </div>

        <div className="mt-[22px] flex flex-wrap justify-center gap-x-[26px] gap-y-3">
          {[
            "First 8 pages free",
            "No signup needed",
            `SBI, HDFC, ICICI, Axis, Kotak and ${bankCountLabel()} Indian banks`,
          ].map((t) => (
            <span key={t} className="flex items-center gap-[7px] text-[13px] font-semibold text-[#c8ddd2]">
              <Check size={15} strokeWidth={2.2} className="shrink-0 text-[#34d399]" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
