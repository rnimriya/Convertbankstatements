import type { Metadata } from "next";
import { isIndiaSite } from "@/lib/site-region";
import { notFound } from "next/navigation";
import { getTopBanksForSEO, getBankBySlug } from "@/lib/seo/banks";
import { getTopBankBySlug, TOP_20_SLUGS } from "@/lib/seo/banks-top20";
import { BankLanding } from "@/components/banks/BankLanding";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, FileText, Lock, Zap, Upload, Settings2, Download, ChevronDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BUILD_NONCE } from "@/lib/csp-nonce";
import { SamplePreview } from "@/components/banks/SamplePreview";
import {
  IndiaHeadingBand,
  IndiaSecHead,
  IndiaStepCards,
  IndiaFaqCards,
  IndiaFinalCta,
  IndiaStickyBar,
  IndiaIconTile,
} from "@/components/inner-india/IndiaInner";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.convertstatement.online";

// The [locale] segment is handled by next-intl middleware (localePrefix: as-needed),
// so this page must render dynamically like the blog/guide pages — a
// generateStaticParams without the locale segment 500s in production.

// Pre-render the top 50 banks plus the curated top-20 US bank landings.
export async function generateStaticParams() {
  const slugs = new Set(getTopBanksForSEO(50).map((b) => b.slug));
  for (const slug of TOP_20_SLUGS) {
    if (getBankBySlug(slug)) slugs.add(slug);
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const bankName = getBankBySlug(slug);

  if (!bankName) {
    return { title: "Bank Not Found" };
  }

  const title = `Convert ${bankName} Bank Statements to Excel & CSV | ConvertStatement`;
  const description = isIndiaSite()
    ? `Convert your ${bankName} PDF bank statement to Excel, CSV, OFX for Tally or Google Sheets. Free for your first 8 pages — no manual typing, no credit card required.`
    : `Convert your ${bankName} PDF bank statement to Excel, CSV, OFX, QBO or Google Sheets. Free for your first 8 pages — no manual typing, no credit card required.`;
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/banks/${slug}` },
    openGraph: { title, description, url: `${BASE}/banks/${slug}` },
  };
}

export default async function BankSeoPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const bankName = getBankBySlug(slug);

  if (!bankName) {
    notFound();
  }

  // Top-20 US banks get the rebuilt light-V3 landing (working converter,
  // download steps, curated FAQs). Every other supported bank keeps the
  // legacy rendering below.
  const topBank = getTopBankBySlug(slug);
  if (topBank) {
    return <BankLanding bank={topBank} bankName={bankName} />;
  }

  const nonce = BUILD_NONCE;

  const steps = [
    {
      icon: <Upload size={22} className="text-[#007A33]" />,
      title: `Upload your ${bankName} PDF`,
      body: isIndiaSite() ? `Drop your ${bankName} statement in the box, or click the box to choose the file. Password PDFs also work — just type the password when asked.` : `Drag & drop your ${bankName} statement — password-protected files work too. Just enter the PDF password at upload.`,
    },
    {
      icon: <Settings2 size={22} className="text-[#007A33]" />,
      title: "Choose your format",
      body: isIndiaSite() ? "Pick Excel, CSV, OFX for Tally, or send it straight to Google Sheets." : "Pick Excel, CSV, OFX/QBO for QuickBooks, Xero & Tally, or push straight to Google Sheets.",
    },
    {
      icon: <Download size={22} className="text-[#007A33]" />,
      title: "Download in seconds",
      body: isIndiaSite() ? "Your file is ready in under 15 seconds — clean columns, right dates, every transaction included." : "Your file is ready in under 15 seconds — clean columns, correct dates, every transaction captured.",
    },
  ];

  const faqs = [
    {
      q: isIndiaSite() ? `Can I convert a ${bankName} statement that has a password?` : `Can I convert a password-protected ${bankName} statement?`,
      a: isIndiaSite() ? `Yes. Upload your ${bankName} PDF and type the password when asked. We never save your password, and the file is deleted at once after converting.` : `Yes. Upload your ${bankName} PDF and enter the document password when prompted. We never store your password, and the file is deleted immediately after conversion.`,
    },
    {
      q: `Which formats can I export my ${bankName} statement to?`,
      a: isIndiaSite() ? `Excel (.xlsx), CSV, OFX for Tally, and direct export to Google Sheets. Every format is made for its target — dates, amounts and references stay clean.` : `Excel (.xlsx), CSV, OFX/QBO for QuickBooks, Xero and Tally, plus direct export to Google Sheets. Every format is optimized for its target — dates, amounts and references stay clean.`,
    },
    {
      q: isIndiaSite() ? `How do I import my ${bankName} statement into Tally?` : `How do I import my ${bankName} statement into Tally or QuickBooks?`,
      a: isIndiaSite() ? `Convert your ${bankName} PDF to OFX on Convert Statement. Then import the file through Tally's bank statement import. The whole job takes about two minutes.` : `Convert your ${bankName} PDF to OFX or QBO on Convert Statement, then import the file through your accounting software's bank-feed import. The whole round-trip takes about two minutes.`,
    },
    {
      q: `Is my ${bankName} statement data stored on your servers?`,
      a: isIndiaSite() ? `No. Your file is converted in memory and deleted at once. We do not store it anywhere.` : `No. Files are processed in memory and deleted immediately after conversion. Nothing is written to disk or kept in a database, and we follow GDPR and CCPA data-protection standards.`,
    },
    {
      q: `How much does it cost to convert ${bankName} statements?`,
      a: isIndiaSite() ? `Your first 8 pages are free — no card needed. After that, plans start at ₹499/month for 25 pages.` : `Your first 8 pages are free — no credit card required. After that, pick a monthly plan starting at $5 for 25 pages.`,
    },
  ];

  const relatedBanks = getTopBanksForSEO(50)
    .filter((b) => b.slug !== slug)
    .slice(0, 6);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": `ConvertStatement for ${bankName}`,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "WebBrowser",
    "url": `${BASE}/banks/${slug}`,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": `Convert ${bankName} bank statements to Excel, CSV, or OFX instantly.`
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": `How to convert ${bankName} bank statements to Excel`,
    "description": `Convert your ${bankName} PDF bank statement to Excel, CSV or OFX in three quick steps.`,
    "totalTime": "PT1M",
    "step": steps.map((s, i) => ({
      "@type": "HowToStep",
      "position": i + 1,
      "name": s.title,
      "text": s.body,
    })),
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  /* convertstatement.in — Option A (homepage-matched) shell, owner pick
     2026-11-27. Same content, schema and CTA; design only. */
  if (isIndiaSite()) {
    return (
      <div className="agri-sans min-h-screen bg-[#f8f9f5] flex flex-col text-[#1a1a1a] antialiased">
        <Navbar />

        <main className="flex-1">
          <IndiaHeadingBand
            title={<>Convert <span className="text-[#34d399]">{bankName}</span> Statements to Excel</>}
            subtitle={`Upload your ${bankName} PDF bank statement and convert it to CSV, Excel, OFX for Tally, or Google Sheets. No typing by hand.`}
            breadcrumb={
              <nav aria-label="Breadcrumb" className="text-[13px] text-[#a7f3d0] font-medium">
                <Link href="/" className="hover:text-white">Home</Link>
                <span className="mx-1.5">/</span>
                <Link href="/tools" className="hover:text-white">Tools</Link>
                <span className="mx-1.5">/</span>
                <span className="text-white">{bankName}</span>
              </nav>
            }
          >
            <div className="mt-8">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#1a1a1a] px-[22px] py-[11px] rounded-full text-sm font-bold"
              >
                Start Converting Free <Zap size={16} className="text-[#047857]" />
              </Link>
              <p className="mt-4 text-sm text-[#a7f3d0]">8 pages free · No card needed</p>
            </div>
          </IndiaHeadingBand>

          <section className="py-8 min-[561px]:py-11 border-b border-[#e3e6de]">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead
                center
                eyebrow="How it works"
                title={`How to convert ${bankName} statements in 3 steps`}
                body="From PDF to spreadsheet in under a minute."
              />
              <IndiaStepCards steps={steps.map((s) => ({ title: s.title, body: s.body }))} />
            </div>
          </section>

          <SamplePreview bankName={bankName} />

          <section className="py-8 min-[561px]:py-11 border-y border-[#e3e6de]">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead
                eyebrow="Why ConvertStatement"
                title={`Why use ConvertStatement for ${bankName}?`}
              />
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white border border-[#e3e6de] rounded-[18px] p-8 shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
                  <IndiaIconTile><Zap size={24} className="text-[#047857]" /></IndiaIconTile>
                  <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Very fast</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">Convert long {bankName} PDFs into clean Excel files in under 15 seconds.</p>
                </div>
                <div className="bg-white border border-[#e3e6de] rounded-[18px] p-8 shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
                  <IndiaIconTile><Lock size={24} className="text-[#047857]" /></IndiaIconTile>
                  <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Fully private</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">We never store your {bankName} data. Files are converted in memory and deleted at once.</p>
                </div>
                <div className="bg-white border border-[#e3e6de] rounded-[18px] p-8 shadow-[0_4px_16px_rgba(16,26,16,0.04)]">
                  <IndiaIconTile><FileText size={24} className="text-[#047857]" /></IndiaIconTile>
                  <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Many formats</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">Export to Excel, CSV, Google Sheets, or OFX for easy import into Tally.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-8 min-[561px]:py-11">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead center eyebrow="FAQ" title={`${bankName} conversion FAQs`} />
              <div className="max-w-4xl mx-auto">
                <IndiaFaqCards faqs={faqs} />
              </div>
            </div>
          </section>

          <section className="py-8 min-[561px]:py-11 border-y border-[#e3e6de]">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaSecHead center eyebrow="More banks" title="Convert statements from other banks" />
              <div className="flex flex-wrap justify-center gap-3">
                {relatedBanks.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/banks/${b.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e3e6de] text-sm font-medium text-[#1a1a1a] hover:border-[#a7f3d0]"
                  >
                    <CheckCircle2 size={15} className="text-[#047857]" />
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="py-8 min-[561px]:py-11">
            <div className="max-w-7xl mx-auto px-6">
              <IndiaFinalCta
                title={`Stop typing ${bankName} transactions by hand`}
                body="Convert your first 8 pages free — no card needed."
                href="/signup"
                label="Convert free — 8 pages"
              />
            </div>
          </section>

          <IndiaStickyBar />
        </main>

        <Footer />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }} />
      </div>
    );
  }

  return (
    <div className="agri-sans min-h-screen bg-white flex flex-col text-zinc-900 antialiased">
      <Navbar dark />

      <main className="flex-1">
        {/* Hero */}
        <div className="relative bg-[#0B1F16] overflow-hidden px-6 lg:px-8"><div className="absolute left-1/2 -translate-x-1/2 -top-[420px] w-[1100px] h-[800px] pointer-events-none" style={{ background: "radial-gradient(closest-side, rgba(100,203,72,0.38), rgba(19,84,28,0.28) 55%, transparent 75%)" }} /><div className="relative pt-[124px] pb-16 max-w-6xl mx-auto">
          <div className="text-center max-w-4xl mx-auto relative z-10">
            <p className="agri-mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#B9D6B2] mb-4"><span className="w-1.5 h-1.5 rounded-full bg-[#2CA01C] shrink-0" />Bank converter</p>
            <h1 className="text-[1.8rem] sm:text-5xl font-extrabold text-white tracking-tight mb-8">
              Convert <span className="agri-serif text-[#2CA01C]">{bankName}</span> Statements to Excel
            </h1>
            <p className="text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-10">
              Upload your {bankName} PDF bank statements and instantly convert them to CSV, Excel, OFX for Tally, or Google Sheets. Zero manual data entry required.
            </p>

            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#0B1F16] px-8 py-4 rounded-full text-sm font-bold shadow-xl"
            >
              Start Converting Free <Zap size={16} className="text-[#2CA01C]" />
            </Link>
            <p className="mt-4 text-sm text-zinc-400">8 pages free · No credit card required</p>
          </div>
        </div>
        </div>

        {/* How it works */}
        <div className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold">How to convert {bankName} statements in 3 steps</h2>
              <p className="text-zinc-600 mt-3">From PDF to spreadsheet in under a minute.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <div key={i} className="bg-[#F2F4EC] p-8 rounded-[24px] border border-[#CBE3C4]">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-[#CBE3C4] flex items-center justify-center">
                      {s.icon}
                    </div>
                    <span className="text-sm font-bold text-zinc-600">Step {i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sample conversion preview */}
        <SamplePreview bankName={bankName} />

        {/* Benefits */}
        <div className="py-24 bg-[#E3F2DF] border-y border-[#CBE3C4]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">Why use ConvertStatement for {bankName}?</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[24px] border border-[#CBE3C4]">
                <div className="w-12 h-12 bg-[#007A33]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="text-[#007A33]" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                <p className="text-zinc-600">Convert multi-page {bankName} PDFs into structured spreadsheets in under 15 seconds.</p>
              </div>

              <div className="bg-white p-8 rounded-[24px] border border-[#CBE3C4]">
                <div className="w-12 h-12 bg-[#007A33]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Lock className="text-[#007A33]" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">100% Private</h3>
                <p className="text-zinc-600">We never store your {bankName} financial data. Files are processed entirely in memory.</p>
              </div>

              <div className="bg-white p-8 rounded-[24px] border border-[#CBE3C4]">
                <div className="w-12 h-12 bg-[#007A33]/10 rounded-2xl flex items-center justify-center mb-6">
                  <FileText className="text-[#007A33]" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">Multiple Formats</h3>
                <p className="text-zinc-600">{isIndiaSite() ? "Export to Excel, CSV, Google Sheets, or OFX for seamless import into Tally." : "Export to Excel, CSV, Google Sheets, or OFX for seamless import into QuickBooks, Xero and Tally."}</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">{bankName} conversion FAQs</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details key={i} className="bg-[#F2F4EC] border border-[#CBE3C4] rounded-[24px] px-6 py-5">
                  <summary className="flex items-center justify-between cursor-pointer font-semibold list-none">
                    {f.q}
                    <ChevronDown size={18} className="text-zinc-500 shrink-0 ml-4" />
                  </summary>
                  <p className="mt-3 text-zinc-600 text-sm leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Related banks — internal linking */}
        <div className="py-20 bg-[#F2F4EC] border-t border-[#CBE3C4]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold">Convert statements from other banks</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {relatedBanks.map((b) => (
                <Link
                  key={b.slug}
                  href={`/banks/${b.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#CBE3C4] text-sm font-medium hover:border-[#007A33]"
                >
                  <CheckCircle2 size={15} className="text-[#007A33]" />
                  {b.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="py-24 bg-white">
          <div className="text-center max-w-2xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-4">Stop typing {bankName} transactions manually</h2>
            <p className="text-zinc-600 mb-8">Convert your first 8 pages free — no credit card required.</p>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#0B1F16] px-8 py-4 rounded-full text-sm font-bold shadow-xl"
            >
              Convert free — 8 pages <Zap size={16} className="text-[#2CA01C]" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }} />
    </div>
  );
}
