import type { ReactNode } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * Shared inner-page shell for convertstatement.in — "Option A
 * (homepage-matched)" picked by the owner 2026-11-27. Mirrors the
 * homepage design language (home-legacy/LegacyHome + LegacyHero):
 * dark #052e22 heading band, eyebrow pattern, Manrope extrabold
 * headings, white 12px-radius cards, mint #ecfdf5 tiles, green
 * #047857, max-w-7xl rhythm, details/summary FAQ cards, sticky
 * mobile bottom bar, zero animations. Rendered only when
 * isIndiaSite(); .online keeps the existing templates untouched.
 */

export function IndiaEyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`inline-block rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[1.5px] mb-3 ${light ? "bg-[#34d399]/10 text-[#6ee7b7]" : "bg-[#ecfdf5] text-[#065f46]"}`}>
      {children}
    </p>
  );
}

export function IndiaSecHead({
  eyebrow,
  title,
  body,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-[720px] mb-[30px] ${center ? "mx-auto text-center" : ""}`}>
      <IndiaEyebrow>{eyebrow}</IndiaEyebrow>
      <h2 className="font-display text-[32px] font-extrabold tracking-[-0.5px] leading-[1.15] text-[#1a1a1a]">{title}</h2>
      {body && <p className="text-[15px] text-[#6b7280] mt-2 leading-relaxed">{body}</p>}
    </div>
  );
}

export function IndiaIconTile({ children }: { children: ReactNode }) {
  return (
    <div className="w-11 h-11 rounded-xl bg-[#ecfdf5] text-[#047857] flex items-center justify-center mb-3.5">
      {children}
    </div>
  );
}

/**
 * Dark green heading band (homepage-hero style) for inner pages:
 * optional breadcrumb, eyebrow, H1, subtitle, and an optional slot
 * below (usually the dropbox card). Accent spans inside `title`
 * written with the old #2CA01C class are remapped to #34d399 on
 * dark via the .india-dark-band rule in globals.css.
 */
export function IndiaHeadingBand({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  children,
}: {
  /** Optional — Hero Sample 1 style (owner 2026-11-27) omits it. */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumb?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="india-dark-band relative overflow-hidden bg-[#052e22] text-white">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pt-10 pb-7 min-[561px]:pt-16 min-[561px]:pb-12 text-center">
        {breadcrumb && <div className="mb-6 text-left">{breadcrumb}</div>}
        {eyebrow && <IndiaEyebrow light>{eyebrow}</IndiaEyebrow>}
        <h1 className="font-display font-extrabold tracking-[-1px] leading-[1.1] text-[30px] min-[561px]:text-[36px] min-[901px]:text-[52px] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[#c8ddd2] text-[17px] leading-[1.6] max-w-[620px] mx-auto mt-4">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}

/** White card that holds the real dropbox inside the dark band.
    With `bare` (Hero Sample 1, owner 2026-11-27) there is no white
    card — the dropbox sits directly on the dark band. */
export function IndiaDropboxCard({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  if (bare) {
    return (
      <div className="mt-8 min-w-0 w-full max-w-[760px] mx-auto text-left">
        <div className="min-w-0 max-w-full overflow-x-auto">{children}</div>
      </div>
    );
  }
  return (
    <div className="mt-8 min-w-0 w-full max-w-[760px] mx-auto bg-white border border-[#e3e6de] rounded-[18px] p-5 sm:p-6 text-left shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
      <div className="min-w-0 max-w-full overflow-x-auto">{children}</div>
    </div>
  );
}

/** Trust line under the dropbox (same facts as the old templates). */
export function IndiaTrustRow() {
  return (
    <div className="flex flex-wrap justify-center gap-x-[26px] gap-y-3 mt-[22px] text-[13px] font-semibold text-[#c8ddd2]">
      <span className="flex items-center gap-[7px]"><Check size={15} strokeWidth={2.2} className="text-[#34d399]" /> Your file is never stored</span>
      <span className="flex items-center gap-[7px]"><Check size={15} strokeWidth={2.2} className="text-[#34d399]" /> Deleted at once after converting</span>
      <span className="flex items-center gap-[7px]"><Check size={15} strokeWidth={2.2} className="text-[#34d399]" /> First 8 pages free — no account needed</span>
    </div>
  );
}

/** Numbered step cards (homepage "1. Upload..." style). */
export function IndiaStepCards({ steps }: { steps: { title: string; body: string }[] }) {
  const cols = steps.length === 4 ? "min-[561px]:grid-cols-2 min-[901px]:grid-cols-4" : "min-[561px]:grid-cols-2 min-[901px]:grid-cols-3";
  return (
    <div className={`grid ${cols} gap-4`}>
      {steps.map((s, i) => (
        <div key={s.title} className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
          <IndiaIconTile>
            <span className="text-[18px] font-extrabold text-[#047857]">{i + 1}</span>
          </IndiaIconTile>
          <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">
            {s.title}
          </h3>
          <p className="text-sm text-[#6b7280] leading-[1.6]">{s.body}</p>
        </div>
      ))}
    </div>
  );
}

/** FAQ as details/summary cards (homepage grouped-FAQ style). */
export function IndiaFaqCards({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-[10px] text-left">
      {faqs.map((f) => (
        <details key={f.q} className="bg-white border border-[#e3e6de] rounded-[14px] px-5 py-4 shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
          <summary className="flex items-center justify-between gap-4 font-bold text-[15px] text-[#1a1a1a] cursor-pointer list-none">
            {f.q}
            <Plus size={16} strokeWidth={2.2} className="shrink-0 text-[#047857]" />
          </summary>
          <p className="text-sm text-[#6b7280] leading-relaxed mt-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Related-tools / related-converters cards (homepage tools-grid style). */
export function IndiaLinkCards({
  items,
}: {
  items: { href: string; label: string; desc: string; img?: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[561px]:grid-cols-2 min-[901px]:grid-cols-3">
      {items.map((r) => (
        <Link
          key={r.href}
          href={r.href}
          className="flex gap-[14px] rounded-[18px] border border-[#e3e6de] bg-white p-5 shadow-[0_4px_16px_rgba(16,26,16,0.04)] hover:border-[#a7f3d0]"
        >
          {r.img && (
            <img src={r.img} alt="" width={42} height={42} loading="lazy" className="h-[42px] w-[42px] shrink-0 rounded-xl bg-[#ecfdf5] object-contain" />
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-display text-[15px] font-extrabold text-[#1a1a1a]">{r.label}</span>
            <span className="mt-1 flex-1 text-[13px] leading-[1.55] text-[#6b7280]">{r.desc}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#047857]">
              Open tool <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Final dark CTA card (homepage style). */
export function IndiaFinalCta({
  title,
  body,
  href = "#converter",
  label = "Convert free",
  secondaryHref,
  secondaryLabel,
}: {
  title: ReactNode;
  body: string;
  href?: string;
  label?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="bg-[#101a10] text-white text-center rounded-[22px] px-8 py-12">
      <h2 className="font-display text-[30px] font-extrabold tracking-tight">{title}</h2>
      <p className="text-[#c7d2c7] text-[15px] max-w-[520px] mx-auto mt-3 leading-[1.6]">{body}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <a
          href={href}
          className="inline-flex items-center gap-2 rounded-full bg-[#047857] px-[22px] py-[11px] text-sm font-bold text-white whitespace-nowrap hover:bg-[#065f46]"
        >
          {label} <ArrowRight size={15} />
        </a>
        {secondaryHref && secondaryLabel && (
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-[22px] py-[11px] text-sm font-bold text-white whitespace-nowrap"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

/** Sticky mobile bottom bar + spacer (same as homepage). */
export function IndiaStickyBar() {
  return (
    <>
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-[#e3e6de] shadow-[0_-4px_16px_rgba(16,26,16,0.08)] grid grid-cols-3 text-center text-[13px] font-bold">
        <a href="/tools" className="py-3.5 text-[#1a1a1a]">Tools</a>
        <a href="/pricing" className="py-3.5 text-[#1a1a1a]">Pricing</a>
        <a href="/#upload" className="py-3.5 bg-[#047857] text-white">Convert Free</a>
      </div>
      <div className="h-14 md:hidden" />
    </>
  );
}
