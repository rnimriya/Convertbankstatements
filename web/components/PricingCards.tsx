"use client";

import { useState } from"react";
import Link from"next/link";
import { Check, X } from"lucide-react";
import { isIndiaSite } from "@/lib/site-region";

const MONTHLY_PLANS = [
  {
    name:"Free",
    price:"$0",
    period:"",
    annualPrice: null,
    annualPeriod: null,
    tagline:"Try it out — no card needed",
    highlight: false,
    badge: null,
    features: ["8 pages free, forever","CSV & Excel export","Global banks support","No credit card required","All 34 free QuickBooks tools included"],
    notIncluded: ["OFX / QFX export","Google Sheets"],
    cta:"Start free",
    href:"/signup",
    annualHref:"/signup",
  },
  {
    name:"Basic",
    price:"$5",
    period:"/ mo",
    annualPrice:"$48",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"$4/mo",
    tagline:"For light, occasional use",
    highlight: false,
    badge: null,
    features: ["25 pages / month","CSV & Excel export","Global banks support","All 34 free QuickBooks tools included","Email support"],
    notIncluded: ["Google Sheets","OFX / QFX export"],
    cta:"Start Basic",
    href:"/signup?plan=basic",
    annualHref:"/signup?plan=basic_annual",
  },
  {
    name:"Pro",
    price:"$20",
    period:"/ mo",
    annualPrice:"$192",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"$16/mo",
    tagline:"Perfect for CAs & individuals",
    highlight: true,
    badge:"Most popular",
    features: ["500 pages / month","All export formats","Google Sheets export","Priority processing","Smart Auto-Categorization (Beta)","Pre-Export Analytics (Beta)","All 34 free QuickBooks tools included","Email support"],
    notIncluded: ["API access","Team seats"],
    cta:"Start Pro",
    href:"/signup?plan=pro",
    annualHref:"/signup?plan=pro_annual",
  },
  {
    name:"Business",
    price:"$75",
    period:"/ month",
    annualPrice:"$720",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"$60/mo",
    tagline:"For CA firms & fintech teams",
    highlight: false,
    badge: null,
    features: ["2,000 pages / month","All export formats","OCR for Scanned PDFs","Direct Accounting Push (Coming Soon)","Smart Auto-Categorization (Beta)","Pre-Export Analytics (Beta)","Secure Client Portal (Beta)","API access","5 team seats","All 34 free QuickBooks tools included","Dedicated support"],
    notIncluded: [],
    cta:"Start Business",
    href:"/signup?plan=business",
    annualHref:"/signup?plan=business_annual",
  },
];

// India (.in): same 3 paid tiers at owner-set round ₹ prices (2026-11-27).
// Annual = monthly × 12 × 0.8 (the same 20%-off rule as the USD plans).
// Feature lists are the USD tiers' lists unchanged, except bank coverage.
const IN_PLANS = [
  {
    name:"Basic",
    price:"₹499",
    period:"/ mo",
    annualPrice:"₹4,790",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"₹399/mo",
    tagline:"For small, occasional work",
    highlight: false,
    badge: null,
    features: ["25 pages / month","CSV & Excel export","Indian banks supported","All free converter tools included","Email support"],
    notIncluded: ["Google Sheets","OFX / QFX export"],
    cta:"Start Basic",
    href:"/signup?plan=basic",
    annualHref:"/signup?plan=basic_annual",
  },
  {
    name:"Pro",
    price:"₹1,999",
    period:"/ mo",
    annualPrice:"₹19,190",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"₹1,599/mo",
    tagline:"Best for CAs and small teams",
    highlight: true,
    badge:"Most popular",
    features: ["500 pages / month","All export formats","Google Sheets export","Faster converting","Auto category suggestions (Beta)","Summary report before download (Beta)","All free converter tools included","Email support"],
    notIncluded: ["API access","Team seats"],
    cta:"Start Pro",
    href:"/signup?plan=pro",
    annualHref:"/signup?plan=pro_annual",
  },
  {
    name:"Business",
    price:"₹6,999",
    period:"/ month",
    annualPrice:"₹67,190",
    annualPeriod:"/ year",
    annualMonthlyEquiv:"₹5,599/mo",
    tagline:"For CA firms and big teams",
    highlight: false,
    badge: null,
    features: ["2,000 pages / month","All export formats","Scanned PDF reading (OCR)","Send to accounting software (Coming Soon)","Auto category suggestions (Beta)","Summary report before download (Beta)","Client upload page (Beta)","API access","5 team seats","All free converter tools included","Priority support"],
    notIncluded: [],
    cta:"Start Business",
    href:"/signup?plan=business",
    annualHref:"/signup?plan=business_annual",
  },
];

export function PricingCards({ toggleDark = false }: { toggleDark?: boolean }) {
  const [annual, setAnnual] = useState(false);
  const IN = isIndiaSite();
  const PLANS = IN ? IN_PLANS : MONTHLY_PLANS;

  return (
    <>
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className={`text-sm font-medium transition-colors ${!annual ? (toggleDark ? "text-white" : "text-zinc-900") : "text-zinc-400"}`}>
          Monthly
        </span>
        <button
          onClick={() => setAnnual(a => !a)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${annual ? (IN ? "bg-[#047857]" : "bg-pine-400") : (IN ? "bg-[#e3e6de]" : "bg-brand-border")}`}
          role="switch"
          aria-checked={annual}
        >
          <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white dark:bg-zinc-900 rounded-full transition-transform duration-200 ${annual ?"translate-x-5" :"translate-x-0"}`} />
        </button>
        <span className={`text-sm font-medium transition-colors ${annual ? (toggleDark ? "text-white" : "text-zinc-900") : "text-zinc-400"}`}>
          Annual
        </span>
        {annual && (
          <span className={IN ? "bg-[#ecfdf5] text-[#065f46] text-xs font-bold px-2.5 py-1 rounded-full" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-bold px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700"}>
            Save 20%
          </span>
        )}
      </div>

      {/* Cards */}
      <div className={`grid gap-4 ${IN ? "min-[561px]:grid-cols-2 min-[901px]:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"} items-stretch ${IN ? "" : "max-w-6xl mx-auto"}`}>
        {PLANS.map((plan) => {
          const showAnnual = annual && plan.annualPrice !== null;
          const displayPrice = showAnnual ? plan.annualPrice! : plan.price;
          const displayPeriod = showAnnual ? plan.annualPeriod! : plan.period;
          const href = showAnnual ? plan.annualHref : plan.href;

          if (plan.highlight) {
            /* ── PRO — featured card ── */
            return (
              <div key={plan.name} className="relative h-full">
                {/* Badge */}
                <div className={IN ? "absolute -top-3 right-[22px] z-10" : "absolute -top-3.5 left-1/2 -translate-x-1/2 z-10"}>
                  <span className={IN ? "inline-block bg-[#f59e0b] rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white whitespace-nowrap" : "inline-block bg-honey-400 rounded-full px-5 py-1.5 text-xs font-black text-[#0B3D2E] border border-transparent whitespace-nowrap"}>
                    {plan.badge}
                  </span>
                </div>

                <div
                  className={IN ? "relative flex flex-col h-full rounded-[20px] p-[26px] overflow-hidden bg-[#047857] border border-[#047857] text-white shadow-[0_4px_16px_rgba(16,26,16,0.04)]" : "relative flex flex-col h-full rounded-[20px] p-7 overflow-hidden bg-white border-2 border-pine-400"}
                >
                  <p className={IN ? "font-extrabold text-white text-[16px] mb-0.5" : "font-black text-zinc-900 text-lg mb-0.5"}>{plan.name}</p>
                  <p className={IN ? "text-[#d1fae5] text-[13px]" : "text-brand-muted text-xs mb-5"}>{plan.tagline}</p>

                  {/* Price */}
                  <div className={IN ? "mt-3 mb-0.5" : "mb-1"}>
                    <div className="flex items-end gap-1.5">
                      <span className={IN ? "text-[34px] font-extrabold text-white tracking-tight" : "text-5xl font-black text-zinc-900 tracking-tight"}>{displayPrice}</span>
                      {displayPeriod && <span className={IN ? "text-[#d1fae5] text-[13px] mb-1" : "text-brand-muted text-base mb-1"}>{displayPeriod}</span>}
                    </div>
                    {showAnnual &&"annualMonthlyEquiv" in plan && plan.annualMonthlyEquiv && (
                      <p className={IN ? "text-[#d1fae5] text-xs mt-1" : "text-brand-muted text-xs mt-1"}>{plan.annualMonthlyEquiv} equivalent</p>
                    )}
                    {!showAnnual && plan.annualPrice && (
                      <p className={IN ? "text-[#d1fae5] text-xs mt-1" : "text-brand-muted text-xs mt-1"}>or {plan.annualPrice}/yr — save 20%</p>
                    )}
                  </div>

                  {/* Divider */}
                  {!IN && <div className="h-px bg-brand-border my-5" />}

                  {/* Features */}
                  <ul className={IN ? "flex-1 mt-[18px] mb-[22px]" : "space-y-3 flex-1 mb-8"}>
                    {plan.features.map(f => (
                      <li key={f} className={IN ? "flex items-center gap-[9px] py-[6px] text-sm text-white" : "flex items-center gap-3 text-sm text-zinc-600"}>
                        {IN ? (
                          <Check size={16} strokeWidth={2.4} className="text-[#a7f3d0] shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-brand-border flex items-center justify-center shrink-0">
                            <Check size={11} className="text-pine-500 dark:text-pine-400" />
                          </div>
                        )}
                        {f}
                      </li>
                    ))}
                    {plan.notIncluded.map(f => (
                      <li key={f} className={IN ? "flex items-center gap-[9px] py-[6px] text-sm text-white/60 line-through" : "flex items-center gap-3 text-sm text-zinc-400 line-through"}>
                        {IN ? (
                          <X size={16} strokeWidth={2.4} className="text-white/60 shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-brand-border flex items-center justify-center shrink-0">
                            <span className="text-[9px] text-zinc-400">✕</span>
                          </div>
                        )}
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={href}
                    className={IN ? "flex items-center justify-center gap-2 rounded-full px-[22px] py-[11px] text-sm font-bold text-[#047857] bg-white border-0" : "flex items-center justify-center gap-2 rounded-[10px] py-3.5 text-sm font-bold text-[#0B3D2E] bg-pine-400 hover:bg-pine-300 transition-colors border-0"}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            );
          }

          /* ── Non-featured cards ── */
          return (
            <div
              key={plan.name}
              className={IN ? "relative flex flex-col h-full rounded-[20px] border border-[#e3e6de] bg-white p-[26px] shadow-[0_4px_16px_rgba(16,26,16,0.04)]" : "relative flex flex-col h-full rounded-[20px] border border-brand-border bg-brand-bg p-7 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white dark:bg-zinc-900 px-4 py-1 text-xs font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap border border-zinc-200 dark:border-zinc-700">
                  {plan.badge}
                </div>
              )}

              <p className={IN ? "font-extrabold text-[#1a1a1a] text-[16px] mb-0.5" : "font-black text-zinc-900 dark:text-white text-lg mb-0.5"}>{plan.name}</p>
              <p className={IN ? "text-[#6b7280] text-[13px]" : "text-brand-muted text-xs mb-5"}>{plan.tagline}</p>

              <div className={IN ? "mt-3 mb-0.5" : "mb-1"}>
                <div className="flex items-end gap-1.5">
                  <span className={IN ? "text-[34px] font-extrabold text-[#1a1a1a] tracking-tight" : "text-4xl font-black text-zinc-900 dark:text-white tracking-tight"}>{displayPrice}</span>
                  {displayPeriod && <span className={IN ? "text-[#6b7280] text-[13px] mb-1" : "text-brand-muted text-sm mb-1"}>{displayPeriod}</span>}
                </div>
                {showAnnual &&"annualMonthlyEquiv" in plan && (plan as typeof plan & { annualMonthlyEquiv: string }).annualMonthlyEquiv && (
                  <p className="text-brand-muted text-xs mt-1">{(plan as typeof plan & { annualMonthlyEquiv: string }).annualMonthlyEquiv} equivalent</p>
                )}
                {!showAnnual && plan.annualPrice && (
                  <p className="text-brand-muted text-xs mt-1">or {plan.annualPrice}/yr — save 20%</p>
                )}
                {/* Reserve the sub-line height (e.g. Free has no annual price) so all dividers align */}
                {!plan.annualPrice && <p className="text-xs mt-1 invisible" aria-hidden="true">.</p>}
              </div>

              {!IN && <div className="h-px bg-brand-border my-5" />}

              <ul className={IN ? "flex-1 mt-[18px] mb-[22px]" : "space-y-3 flex-1 mb-8"}>
                {plan.features.map(f => (
                  <li key={f} className={IN ? "flex items-center gap-[9px] py-[6px] text-sm text-[#1a1a1a]" : "flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300"}>
                    {IN ? (
                      <Check size={16} strokeWidth={2.4} className="text-[#047857] shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border border-brand-border flex items-center justify-center shrink-0">
                        <Check size={11} className="text-pine-500 dark:text-pine-400" />
                      </div>
                    )}
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map(f => (
                  <li key={f} className={IN ? "flex items-center gap-[9px] py-[6px] text-sm text-[#9aa39a] line-through" : "flex items-center gap-3 text-sm text-zinc-400 dark:text-zinc-600 line-through"}>
                    {IN ? (
                      <X size={16} strokeWidth={2.4} className="text-[#9aa39a] shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border border-brand-border flex items-center justify-center shrink-0">
                        <span className="text-[9px] text-zinc-400">✕</span>
                      </div>
                    )}
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className={IN ? "flex items-center justify-center gap-2 rounded-full px-[22px] py-[11px] text-sm font-bold bg-[#047857] text-white border-0" : "flex items-center justify-center gap-2 rounded-[10px] py-3.5 text-sm font-bold transition-all shadow-sm bg-pine-800 text-white hover:bg-pine-700 border-0 shadow-none"}
              >
                {plan.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
