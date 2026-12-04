import type { ReactNode } from "react";
import { BUILD_NONCE } from "@/lib/csp-nonce";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingCards } from "@/components/PricingCards";
import { SimilarToolsSection } from "@/components/tools/SimilarTools";
import { isIndiaSite } from "@/lib/site-region";
import { INDIA_TOOL_COPY } from "@/lib/tools/india-tool-copy";
import {
  IndiaHeadingBand,
  IndiaDropboxCard,
  IndiaSecHead,
  IndiaStepCards,
  IndiaFaqCards,
  IndiaStickyBar,
} from "@/components/inner-india/IndiaInner";
import {
  Check, CheckCircle2,
  Zap, Shield, Lock,
} from "lucide-react";

export interface ToolFaq {
  q: string;
  a: string;
}

const TRUST_PILLS = [
  { icon: <Zap size={13} className="text-[#007A33]" />, label: "Free to use" },
  { icon: <Shield size={13} className="text-[#007A33]" />, label: "Scan free, QBO downloads on Pro" },
  { icon: <Lock size={13} className="text-[#007A33]" />, label: "Files never stored" },
];

const STEP_IMGS = [
  "/steps/step-upload.webp",
  "/steps/step-format.webp",
  "/steps/step-download.webp",
  "/steps/step-finish.webp",
];

/**
 * Shared layout for the free QuickBooks tools — same look & feel as the
 * homepage: dark-green hero with centered H1, overlapping card,
 * "How it works" section, FAQ accordion, dark final CTA. No animations.
 */
export async function ToolPageLayout({
  eyebrow,
  title,
  subtitle,
  tool,
  content,
  faqs,
  howToName,
  howToSteps,
  currentPath,
  privacyLine,
  fullyFree,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tool: ReactNode;
  content: ReactNode;
  faqs: ToolFaq[];
  howToName: string;
  howToSteps: { title: string; body: string }[];
  currentPath: string;
  privacyLine: string;
  fullyFree?: boolean;
}) {
  const nonce = BUILD_NONCE;
  // .in: simple-English copy for the 15 IN-visible tools (owner order
  // 2026-11-27). Same facts, easier words. .online uses the props as-is.
  const inCopy = isIndiaSite() ? INDIA_TOOL_COPY[currentPath] : undefined;
  const effSubtitle = inCopy?.subtitle ?? subtitle;
  const effFaqs = inCopy?.faqs ?? faqs;
  const effSteps = inCopy?.howToSteps ?? howToSteps;
  const pills = fullyFree
    ? TRUST_PILLS.map((p) =>
        p.label.startsWith("Scan free")
          ? { ...p, label: "Downloads free — no account needed" }
          : p
      )
    : TRUST_PILLS;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: effFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howToName,
    step: effSteps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  };

  const stepGrid =
    howToSteps.length === 4
      ? "grid md:grid-cols-2 lg:grid-cols-4"
      : "grid md:grid-cols-3";

  /* convertstatement.in — Option A (homepage-matched) shell, owner pick
     2026-11-27. Same tool, content, schema; design only. */
  if (isIndiaSite()) {
    return (
      <div className="agri-sans">
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <Navbar />
        <main className="overflow-x-hidden bg-[#f8f9f5]">

          {/* Hero Sample 1 (owner 2026-11-27): no eyebrow above the H1,
              dropbox directly on the dark band (no white card). */}
          <IndiaHeadingBand title={title} subtitle={effSubtitle}>
            <IndiaDropboxCard bare>
              <div className="min-w-0 max-w-full">
                {tool}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <Check size={15} strokeWidth={2.2} className="shrink-0 text-[#34d399]" />
                  <p className="text-[12.5px] text-white/60">
                    <span className="font-semibold text-white/80">Safe and private</span>
                    {" "}— {privacyLine}
                  </p>
                </div>
              </div>
            </IndiaDropboxCard>
          </IndiaHeadingBand>

          <div className="w-full max-w-7xl mx-auto px-6 mt-6">
            <div className="pt-6 border-t border-[#e3e6de]">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {pills.map(({ label }) => (
                  <div key={label} className="flex items-center gap-2 text-[12.5px] text-[#6b7280]">
                    <Check size={15} strokeWidth={2.2} className="shrink-0 text-[#047857]" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section id="how-it-works" className="py-8 min-[561px]:py-11 border-y border-[#e3e6de] scroll-mt-24 mt-10">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead center eyebrow="How it works" title={howToName} />
              <IndiaStepCards steps={effSteps} />
            </div>
          </section>

          <section className="py-8 min-[561px]:py-11">
            <div className="max-w-7xl mx-auto px-6">
              {content}
            </div>
          </section>

          <SimilarToolsSection currentPath={currentPath} />

          <section id="pricing" className="py-8 min-[561px]:py-11 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead
                center
                eyebrow="Pricing"
                title="Simple pricing"
                body="Start free. Pay only when you need more pages."
              />
              <PricingCards />
            </div>
          </section>

          <section id="faq" className="py-8 min-[561px]:py-11 border-y border-[#e3e6de] scroll-mt-24">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead center eyebrow="FAQ" title="Common questions" />
              <div className="max-w-[820px] mx-auto">
                <IndiaFaqCards faqs={effFaqs} />
              </div>
            </div>
          </section>

          <IndiaStickyBar />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="agri-sans">
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <Navbar />
      <main className="overflow-x-hidden">

        {/* ─── HERO — homepage twin ─────────────────────────────── */}
        <section className="w-full relative overflow-hidden" style={{ background: "linear-gradient(180deg, #E9F5E4 0%, #F4FAF1 60%, #FFFFFF 100%)" }}>
          <div className="absolute left-1/2 -translate-x-1/2 -top-[420px] w-[1100px] h-[800px] pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(44,160,28,0.18), transparent 72%)" }} />

          {/* Elegant Graph Paper Grid with a top-down radial mask fade */}

          {/* Content container — same width as /blog (max-w-6xl) */}
          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-[124px] pb-24">

            {/* ── Headline block — centered ── */}
            <div className="text-center mb-6 max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D8E8D2] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A33] mb-4 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2CA01C] shrink-0" />
                {eyebrow}
              </span>
              <h1
                className="font-display font-bold text-[#0B1F16] tracking-tight leading-[1.08] mb-4"
                style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.4rem)" }}
              >
                {title.split(/(QBO)/g).map((part, i) =>
                  part === "QBO" ? <span key={i} className="text-[#2CA01C]">QBO</span> : part
                )}
              </h1>
              <p className="text-[0.95rem] text-zinc-600 max-w-2xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>
        </section>
        <div className="relative z-20 w-full max-w-6xl mx-auto px-6 -mt-20">
          <div className="w-full">
              {tool}

              {/* Security note */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <CheckCircle2 size={14} className="shrink-0 text-[#007A33]" />
                <p className="text-[12.5px] text-zinc-500">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">Bank-grade security</span>
                  {" "}— {privacyLine}
                </p>
              </div>
            </div>

          </div>
        <div className="w-full max-w-6xl mx-auto px-6 mt-6">
          <div className="pt-6 border-t border-zinc-200">
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {pills.map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-[12.5px] text-zinc-500">
                    <span className="text-zinc-400">{icon}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
          </div>
        </div>

        {/* ─── HOW IT WORKS ─────────────────────────────────────── */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F2DF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A33] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2CA01C] shrink-0" />
                How it works
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-text mb-3">{howToName}</h2>
            </div>

            <div className={`${stepGrid} divide-y md:divide-y-0 md:divide-x divide-[#E3EDE0] border border-[#E3EDE0] rounded-[24px] overflow-hidden`}>
              {howToSteps.map((s, i) => {
                const stepImg = STEP_IMGS[i % STEP_IMGS.length];
                return (
                  <div
                    key={i}
                    className="relative flex flex-col p-8 bg-white"
                  >
                    <div className="absolute top-6 right-6 text-4xl font-black select-none text-[#E9F5E4]">
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    <img src={stepImg} alt="" className="relative w-[76px] h-[76px] object-contain bg-white rounded-lg mb-5" />
                    <h3 className="relative text-[0.95rem] font-bold text-zinc-900 dark:text-zinc-100 mb-2">{s.title}</h3>
                    <p className="relative text-sm text-brand-muted leading-relaxed">{s.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── TOOL CONTENT — same words, homepage section rhythm ─ */}
        <section className="py-24 bg-[#F7FAF5] border-t border-[#E3EDE0]">
          <div className="max-w-6xl mx-auto px-6">
            {content}
          </div>
        </section>

        {/* ─── SIMILAR TOOLS ────────────────────────────────────── */}
        <SimilarToolsSection currentPath={currentPath} />

        {/* ─── PRICING — homepage pattern ─────────────────────────── */}
        <section id="pricing" className="py-24 bg-[#EFF7ED] border-t border-[#E3EDE0]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F2DF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A33] mb-3"><span className="w-1.5 h-1.5 rounded-full bg-[#2CA01C] shrink-0" />Pricing</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-text mb-3">Simple, transparent pricing</h2>
              <p className="text-brand-muted text-sm">Start free. Only pay when you need more.</p>
            </div>
            <PricingCards />
          </div>
        </section>

        {/* ─── FAQ ──────────────────────────────────────────────── */}
        <section id="faq" className="py-24 bg-white border-t border-[#E3EDE0]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F2DF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#007A33] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2CA01C] shrink-0" />
                FAQ
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-text">Frequently asked questions</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-[24px] border border-[#E3EDE0] bg-[#F7FAF5] p-6">
                  <h3 className="text-[15px] font-bold text-[#0B1F16] leading-snug">{f.q}</h3>
                  <p className="text-sm text-[#5B665C] leading-relaxed mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
