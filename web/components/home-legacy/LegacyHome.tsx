import type { ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Check, X, Table2, FileText,
  BookOpen, FileSpreadsheet, Landmark, CircleCheck, UserRound, Lock,
  Plus, RefreshCw, ArrowLeftRight, ReceiptText, Layers, Calculator,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LegacyHero } from "./LegacyHero";
import BankLinks from "@/components/banks/BankLinks";
import { bankCountLabel } from "@/lib/config/bank-region";

export type LegacyTool = { href: string; label: string; desc: string; img: string; tag?: "free" | "pop" };
export type LegacyPlan = { name: string; price: string; suffix: string; per: string; features: string[]; btn: string; hot: boolean };
export type LegacyFaq = { q: string; a: string };

/**
 * LegacyBridge-pattern homepage for convertstatement.in (owner order
 * 2026-11-27: "is website ka design same meri website ke liye bna ke do").
 * Follows LegacyBridge's layout pattern / section structure with
 * ConvertStatement's own copy, icons and verified facts only — no
 * copied text, images, testimonials, stats or certifications.
 * Rendered only when isIndiaSite(); .online keeps the existing design.
 * Content (tools, ₹ pricing, FAQs) comes from the page's existing
 * India variants so there is a single source of truth.
 */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block bg-[#ecfdf5] text-[#065f46] text-[11px] font-extrabold uppercase tracking-[1.5px] px-3.5 py-1.5 rounded-full mb-3">
      {children}
    </span>
  );
}

function SecHead({ eyebrow, title, body, center = false }: { eyebrow: string; title: ReactNode; body?: string; center?: boolean }) {
  return (
    <div className={`max-w-[720px] mb-[30px] ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-[32px] font-extrabold tracking-[-0.5px] leading-[1.15] text-[#1a1a1a]">{title}</h2>
      {body && <p className="text-[15px] text-[#6b7280] mt-2 leading-relaxed">{body}</p>}
    </div>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="w-11 h-11 rounded-xl bg-[#ecfdf5] flex items-center justify-center mb-3.5">
      {children}
    </div>
  );
}

/* Tasko pastel icon tiles (mock): soft pastel bg + matching line icon */
const PASTELS = [
  { bg: "#ecfdf5", fg: "#047857" },
  { bg: "#eff6ff", fg: "#2563eb" },
  { bg: "#fff7ed", fg: "#ea580c" },
  { bg: "#fdf2f8", fg: "#db2777" },
  { bg: "#f5f3ff", fg: "#7c3aed" },
];

function toolIcon(href: string, label: string, color: string) {
  const s = `${href} ${label}`.toLowerCase();
  const p = { size: 20, strokeWidth: 1.8, style: { color } } as const;
  if (s.includes("excel") || s.includes("xlsx")) return <FileSpreadsheet {...p} />;
  if (s.includes("csv")) return <Table2 {...p} />;
  if (s.includes("receipt")) return <ReceiptText {...p} />;
  if (s.includes("bulk")) return <Layers {...p} />;
  if (s.includes("ofx") || s.includes("qfx") || s.includes("qbo") || s.includes("iif")) return <ArrowLeftRight {...p} />;
  if (s.includes("convert")) return <RefreshCw {...p} />;
  return <FileText {...p} />;
}

function factsFor() {
  return [
    { l: "Free to start", n: "8 pages", t: "Convert free — no card, no account" },
    { l: "Indian banks", n: `${bankCountLabel()}+`, t: "SBI, HDFC, ICICI, Axis, Kotak & more" },
    { l: "Output formats", n: "Excel · CSV", t: "Ready for Tally and your CA" },
    { l: "Your files", n: "Never stored", t: "Deleted right after conversion" },
  ];
}

const USE_CASES = [
  { icon: <Table2 size={20} strokeWidth={1.8} style={{ color: "#047857" }} />, title: "PDF to Excel", body: "Statement PDF to a clean Excel file — one row for every transaction.", href: "/bank-statement-to-excel" },
  { icon: <FileText size={20} strokeWidth={1.8} style={{ color: "#2563eb" }} />, title: "PDF to CSV", body: "Simple text rows that open in any spreadsheet or import tool.", href: "/bank-statement-to-csv" },
  { icon: <BookOpen size={20} strokeWidth={1.8} style={{ color: "#ea580c" }} />, title: "PDF to Tally", body: "OFX file that Tally accepts for bank statement import.", href: "#upload" },
  { icon: <FileText size={20} strokeWidth={1.8} style={{ color: "#db2777" }} />, title: "PDF to Sheets", body: "Send your statement rows straight into Google Sheets.", href: "#upload" },
];

const WHO = [
  { title: "Chartered accountants", body: "Client statements changed to Excel and balance-checked, ready for your work." },
  { title: "Bookkeepers", body: "Monthly statements into Excel or Tally. No typing line by line." },
  { title: "Small businesses", body: "Your own statements, ready for GST filing, audits and loan papers." },
  { title: "Tax filing", body: "One full year of transactions in clean rows, ready for ITR filing." },
  { title: "Loan & visa applications", body: "Your statement history in a spreadsheet you can sort and share." },
  { title: "Audits & matching", body: "Bank rows next to your books. Balance already checked." },
];

const COMPARE: { crit: string; us: string; them: string }[] = [
  { crit: "Time", us: "About 15 seconds for one conversion", them: "Hours for a long statement" },
  { crit: "Balance check", us: "Checked every time, before you download", them: "You find mistakes at month end" },
  { crit: "Formats", us: "Excel, CSV, Tally, OFX, Google Sheets from one upload", them: "One format. Typed once, fixed by hand" },
  { crit: "Password PDFs", us: "Accepted just as your bank sends them", them: "Open, read and copy every line yourself" },
  { crit: "Cost to start", us: "First 8 pages free, no account needed", them: "Your team's time, every month" },
];

export type LegacyPost = { href: string; title: string; cat: string; meta: string };

export function LegacyHome({ tools, pricePlans, faqs, posts = [] }: { tools: LegacyTool[]; pricePlans: LegacyPlan[]; faqs: LegacyFaq[]; posts?: LegacyPost[] }) {

  return (
    <main className="overflow-x-hidden agri-sans bg-[#f8f9f5]">
      <LegacyHero />

      {/* ─── FACTS STRIP → Tasko stat cards (first inverted green) ── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 min-[561px]:grid-cols-2 min-[901px]:grid-cols-4 gap-4">
          {factsFor().map((f, i) => (
            <div
              key={f.l}
              className={`rounded-[18px] border p-5 shadow-[0_4px_16px_rgba(16,26,16,.04)] ${
                i === 0 ? "bg-[#047857] border-[#047857] text-white" : "bg-white border-[#e3e6de]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`text-[13px] font-semibold ${i === 0 ? "text-[#d1fae5]" : "text-[#6b7280]"}`}>{f.l}</span>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-white ${i === 0 ? "bg-white/20" : "bg-[#047857]"}`}>
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </div>
              <div className="text-[30px] font-extrabold tracking-tight mt-2.5">{f.n}</div>
              <div className={`text-xs mt-1.5 ${i === 0 ? "text-[#d1fae5]" : "text-[#6b7280]"}`}>{f.t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PROBLEM REFRAME ─────────────────────────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead
            center
            eyebrow="The real problem"
            title={<>Your bank statement is not the problem.<br />Typing it into Excel is.</>}
            body="Your bank sends statements as PDFs every month. Tally and Excel cannot read a PDF — so someone has to type every line by hand."
          />
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-[18px] border border-[#e3e6de] bg-white p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#dc2626] mb-3">Typing by hand</p>
              <h3 className="text-[28px] font-extrabold tracking-tight text-[#1a1a1a] mb-2.5">Hours of typing</h3>
              <p className="text-[#374151]">Result: typing mistakes, wrong totals, and staff wasting time on typing work.</p>
              <ul className="mt-[18px] grid gap-2.5 text-[15px] text-[#374151]">
                {["Every transaction typed line by line", "One wrong number breaks the balance", "Month end means extra hours and rework"].map((t) => (
                  <li key={t} className="flex gap-2.5 items-start"><X size={17} strokeWidth={2.6} className="text-[#dc2626] shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[18px] border border-[#e3e6de] bg-white p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <p className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#047857] mb-3">With ConvertStatement</p>
              <h3 className="text-[28px] font-extrabold tracking-tight text-[#1a1a1a] mb-2.5">Seconds to download</h3>
              <p className="text-[#374151]">Result: clean rows in Excel, CSV or Tally. We check the balance before you download.</p>
              <ul className="mt-[18px] grid gap-2.5 text-[15px] text-[#374151]">
                {["Upload the PDF, get the table", "Balance check on every conversion", "You check the rows, then download"].map((t) => (
                  <li key={t} className="flex gap-2.5 items-start"><Check size={17} strokeWidth={2.6} className="text-[#047857] shrink-0 mt-0.5" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────── */}
      <section id="how-it-works" className="py-8 min-[561px]:py-11 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="How it works" title="Start with one statement" body="One statement is enough to see the result on your own data. Your first 8 pages are free." />
          <div className="grid min-[561px]:grid-cols-2 min-[901px]:grid-cols-3 gap-4">
            {[
              { n: "Upload your statement PDF", body: "Drop the PDF in the box above. PDFs with a password also work — just type the password when asked. PDF only, up to 50 MB." },
              { n: "Check the preview", body: "See the transactions we found — date, description, amount and balance. We check the balance on every conversion, before you download." },
              { n: "Download in your format", body: "Excel, CSV, Tally, OFX or Google Sheets — one row for every transaction, ready for your books." },
            ].map((s, i) => (
              <div key={s.n} className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
                <div className="w-11 h-11 rounded-xl bg-[#ecfdf5] text-[#047857] flex items-center justify-center font-extrabold text-[18px] mb-3.5">{i + 1}</div>
                <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">{s.n}</h3>
                <p className="text-sm text-[#6b7280] leading-[1.6]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MANTRA ──────────────────────────────────── */}
      <section className="bg-[#101a10] text-white text-center px-6 py-11">
        <p className="text-xl sm:text-[26px] font-extrabold tracking-tight">One statement. One conversion. <span className="text-[#6ee7b7]">You check it before you download.</span></p>
      </section>

      {/* ─── USE CASES ───────────────────────────────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Converters" title="One statement, every format your books need" body={`${tools.length} tools in all — ${tools.filter((t) => t.tag === "free").length} of them free. These are the ones Indian businesses use most.`} />
          <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[901px]:grid-cols-4 gap-4">
            {USE_CASES.map((u, i) => (
              <div key={u.title} className="bg-white border border-[#e3e6de] rounded-[18px] p-5 flex flex-col shadow-[0_4px_16px_rgba(16,26,16,.04)]">
                <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-3.5" style={{ background: PASTELS[i % PASTELS.length].bg }}>{u.icon}</div>
                <h3 className="text-[15px] font-extrabold tracking-tight text-[#1a1a1a] mb-1">{u.title}</h3>
                <p className="text-[13px] text-[#6b7280] leading-[1.55] flex-1">{u.body}</p>
                <a href={u.href} className="inline-flex items-center gap-1 mt-3.5 text-sm font-bold text-[#047857]">Try free <ArrowRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BENTO BENEFITS ──────────────────────────── */}
      <section id="features" className="py-8 min-[561px]:py-11 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Why ConvertStatement" title="Made for the full job, not just reading the PDF" body="Reading the PDF is the easy part. Checking the numbers and giving you a file your books accept — that is the real job." />
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <IconTile><CircleCheck size={24} className="text-[#047857]" /></IconTile>
              <h3 className="text-[22px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Balance check on every conversion</h3>
              <p className="text-[15px] text-[#6b7280] leading-relaxed">We check the running balance against your statement before you download. If a number does not match, you see it at once — not at month end.</p>
              <div className="mt-5 border border-[#e3e6de] rounded-[18px] px-4 py-3.5 bg-[#f8f9f5] text-[13px]">
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Opening balance</span><b className="text-[#1a1a1a]">27,450</b></div>
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Credits − Debits</span><b className="text-[#1a1a1a]">+61,181</b></div>
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Closing balance</span><b className="text-[#1a1a1a] inline-flex items-center gap-1">88,631 <Check size={13} strokeWidth={3} className="text-[#047857]" /> matches</b></div>
              </div>
            </div>
            <div className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <IconTile><Landmark size={24} className="text-[#047857]" /></IconTile>
              <h3 className="text-[22px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Made for Indian bank statements</h3>
              <p className="text-[15px] text-[#6b7280] leading-relaxed">Statement formats of the banks Indian businesses use — government, private and co-operative banks.</p>
              <div className="flex flex-wrap gap-[7px] mt-[18px]">
                {["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak", "PNB", "Bank of Baroda", "Canara Bank"].map((b) => (
                  <span key={b} className="text-[12.5px] font-bold border border-[#e3e6de] rounded-full px-3 py-[5px] text-[#374151] bg-white">{b}</span>
                ))}
              </div>
            </div>
            <div className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <IconTile><UserRound size={24} className="text-[#047857]" /></IconTile>
              <h3 className="text-[22px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">No account needed to start</h3>
              <p className="text-[15px] text-[#6b7280] leading-relaxed">Your first 8 pages are free. No signup. Convert one real statement, check the result, then decide.</p>
              <div className="mt-5 border border-[#e3e6de] rounded-[18px] px-4 py-3.5 bg-[#f8f9f5] text-[13px]">
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Free pages to start</span><b className="text-[#1a1a1a]">8 pages</b></div>
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Account required</span><b className="text-[#1a1a1a]">No</b></div>
              </div>
            </div>
            <div className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
              <IconTile><Lock size={24} className="text-[#047857]" /></IconTile>
              <h3 className="text-[22px] font-extrabold tracking-tight text-[#1a1a1a] mb-2">Password PDFs work fine</h3>
              <p className="text-[15px] text-[#6b7280] leading-relaxed">Most Indian bank statements have a password. That is fine — just type the password when you upload. We never save it.</p>
              <div className="mt-5 border border-[#e3e6de] rounded-[18px] px-4 py-3.5 bg-[#f8f9f5] text-[13px]">
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Password-protected PDF</span><b className="text-[#1a1a1a]">Accepted</b></div>
                <div className="flex justify-between py-[3px] text-[#6b7280]"><span>Max file size</span><b className="text-[#1a1a1a]">50 MB</b></div>
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* ─── WHY CHOOSE US (RK-style checklist) ──────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Why choose us" title="Why Businesses Across India Choose ConvertStatement" />
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3 text-[15px] text-[#374151] max-w-4xl">
            {["Balance checked every time — no wrong totals","Price in rupees, written clearly — no hidden charges","Made for Indian bank statements — SBI, HDFC, ICICI, Axis and 60 banks in all","Password PDFs accepted, exactly as your bank sends them","Files are deleted at once after converting — never stored","One upload gives Excel, CSV, Tally, OFX and Google Sheets"].map((t) => (
              <li key={t} className="flex gap-2.5 items-start"><Check size={17} strokeWidth={2.8} className="text-[#047857] shrink-0 mt-0.5" />{t}</li>
            ))}
          </ul>
          <a href="#upload" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#047857] px-[22px] py-[11px] text-sm font-bold text-white mt-7 hover:bg-[#065f46]">Convert free <ArrowRight size={15} /></a>
        </div>
      </section>

      {/* ─── POSITIONING ─────────────────────────────── */}
      <section className="py-8 min-[561px]:py-11 bg-[#047857] text-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl sm:text-[42px] font-extrabold tracking-tight leading-[1.15]">Keep your bank. Remove the typing.</h2>
          <p className="text-lg text-[#d1fae5] max-w-[640px] mx-auto mt-4 leading-relaxed">ConvertStatement does one job well: statement PDF in, clean file out. No settings to learn.</p>
          <div className="flex justify-center gap-3 flex-wrap mt-[26px]">
            {["No software to install", "No account for the first 8 pages", "No retyping"].map((t) => (
              <span key={t} className="border border-white/35 rounded-full px-[18px] py-[9px] font-bold text-[14.5px]">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO IT'S FOR ────────────────────────────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Who it's for" title="Where ConvertStatement fits" body="Anyone who gets bank statements as PDFs and needs them in Excel, Tally or Google Sheets." />
          <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[901px]:grid-cols-3 gap-4">
            {WHO.map((w) => (
              <div key={w.title} className="bg-white border border-[#e3e6de] rounded-[18px] p-6 shadow-[0_4px_16px_rgba(16,26,16,.04)]">
                <h3 className="text-[17px] font-extrabold tracking-tight text-[#1a1a1a] mb-1.5">{w.title}</h3>
                <p className="text-sm text-[#6b7280] leading-[1.6]">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPARISON ──────────────────────────────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Compare" title="ConvertStatement vs typing it yourself" body="Judge it on your own statement — the first 8 pages are free." />
          <div className="bg-white border border-[#e3e6de] rounded-[18px] overflow-x-auto shadow-[0_4px_16px_rgba(16,26,16,.04)]">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr>
                  <th className="p-[18px] text-left text-[15px]"></th>
                  <th className="p-[18px] text-left text-[15px] bg-[#047857] text-white font-bold">ConvertStatement</th>
                  <th className="p-[18px] text-left text-[15px] bg-[#f8f9f5] text-[#374151] font-bold">Typing by hand</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.crit}>
                    <td className="px-5 py-4 border-t border-[#e3e6de] text-[15px] font-extrabold text-[#1a1a1a] whitespace-nowrap align-top">{r.crit}</td>
                    <td className="px-5 py-4 border-t border-[#e3e6de] text-[15px] text-[#374151] align-top"><span className="flex gap-2.5 items-start"><Check size={17} strokeWidth={2.6} className="text-[#047857] shrink-0 mt-0.5" />{r.us}</span></td>
                    <td className="px-5 py-4 border-t border-[#e3e6de] text-[15px] text-[#374151] align-top"><span className="flex gap-2.5 items-start"><X size={17} strokeWidth={2.6} className="text-[#dc2626] shrink-0 mt-0.5" />{r.them}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── ALL TOOLS ────────────────────────────── */}
      <section id="tools" className="py-8 min-[561px]:py-11 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="All tools" title={<>All {tools.length} tools. <span className="text-[#047857]">{tools.filter((t) => t.tag === "free").length} free.</span></>} body={`Pick any tool — ${tools.filter((t) => t.tag === "free").length} are completely free, no account needed.`} />
          <div className="grid grid-cols-1 gap-4 min-[561px]:grid-cols-2 min-[901px]:grid-cols-3">
            {tools.map((t, i) => (
              <Link key={t.href} href={t.href} className="flex gap-[14px] rounded-[18px] border border-[#e3e6de] bg-white p-5 shadow-[0_4px_16px_rgba(16,26,16,.04)] hover:border-[#a7f3d0]">
                <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl" style={{ background: PASTELS[i % PASTELS.length].bg }}>
                  {toolIcon(t.href, t.label, PASTELS[i % PASTELS.length].fg)}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-display text-[15px] font-extrabold text-[#1a1a1a]">{t.label}</span>
                  <span className="mt-1 flex-1 text-[13px] leading-[1.55] text-[#6b7280]">{t.desc}</span>
                  <span className="mt-3 flex items-center justify-between">
                    {t.tag === "free" ? (
                      <span className="inline-block rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#047857]">100% Free</span>
                    ) : t.tag === "pop" ? (
                      <span className="inline-block rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#92400e]">Most popular</span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#047857]">Open tool <ArrowRight className="h-3.5 w-3.5" /></span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─────────────────────────────────── */}
      <section id="pricing" className="py-8 min-[561px]:py-11 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="Pricing" title="Three packages. Prices in rupees." body="Start free with 8 pages. Take a plan only when you need more pages." />
          <div className="grid min-[561px]:grid-cols-2 min-[901px]:grid-cols-3 gap-4 items-stretch">
            {pricePlans.map((p) => (
              <div key={p.name} className={`relative rounded-[20px] p-[26px] flex flex-col shadow-[0_4px_16px_rgba(16,26,16,.04)] ${p.hot ? "bg-[#047857] border border-[#047857] text-white" : "bg-white border border-[#e3e6de]"}`}>
                {p.hot && <span className="absolute -top-3 right-[22px] bg-[#f59e0b] text-white text-[11px] font-extrabold uppercase tracking-[0.08em] px-3 py-1 rounded-full whitespace-nowrap">Most popular</span>}
                <p className={`text-[16px] font-extrabold ${p.hot ? "text-white" : "text-[#1a1a1a]"}`}>{p.name}</p>
                <p className={`text-[34px] font-extrabold tracking-tight leading-none mt-3 mb-0.5 ${p.hot ? "text-white" : "text-[#1a1a1a]"}`}>
                  {p.price}{p.suffix && <small className={`text-[13px] font-semibold ${p.hot ? "text-[#d1fae5]" : "text-[#6b7280]"}`}>{p.suffix}</small>}
                </p>
                <p className={`text-[13px] ${p.hot ? "text-[#d1fae5]" : "text-[#6b7280]"}`}>{p.per}</p>
                <ul className="mt-[18px] mb-[22px]">
                  {p.features.map((feat) => (
                    <li key={feat} className={`flex gap-[9px] items-start text-sm py-[6px] ${p.hot ? "text-white" : "text-[#374151]"}`}><Check size={16} strokeWidth={2.4} className={`shrink-0 mt-[2px] ${p.hot ? "text-[#a7f3d0]" : "text-[#047857]"}`} />{feat}</li>
                  ))}
                </ul>
                <a href="/pricing" className={`inline-flex items-center justify-center rounded-full px-[22px] py-[11px] text-sm font-bold whitespace-nowrap mt-auto w-full ${p.hot ? "bg-white text-[#047857] hover:bg-[#ecfdf5]" : "bg-[#047857] text-white hover:bg-[#065f46]"}`}>{p.btn}</a>
              </div>
            ))}
          </div>
          <p className="text-center mt-7 text-base text-[#374151]">Not sure yet? <b className="text-[#047857]">Your first 8 pages are free</b> — no account, no card.</p>
        </div>
      </section>

      {/* ─── BLOG (mock section; real posts) ─────────── */}
      {posts.length > 0 && (
        <section className="py-8 min-[561px]:py-11">
          <div className="max-w-7xl mx-auto px-6">
            <SecHead center eyebrow="Blog" title="Guides that help" body="Easy guides for bank statements, Tally and tax work." />
            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[901px]:grid-cols-3 gap-4">
              {posts.map((post, i) => (
                <Link key={post.href} href={post.href} className="bg-white border border-[#e3e6de] rounded-[18px] overflow-hidden shadow-[0_4px_16px_rgba(16,26,16,.04)]">
                  <div className="h-[150px] bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] flex items-center justify-center text-[#047857]">
                    {i % 3 === 1 ? <Calculator size={34} strokeWidth={1.6} /> : i % 3 === 2 ? <Lock size={34} strokeWidth={1.6} /> : <BookOpen size={34} strokeWidth={1.6} />}
                  </div>
                  <div className="p-[18px]">
                    <span className="inline-block bg-[#ecfdf5] text-[#065f46] text-[11px] font-extrabold px-2.5 py-[3px] rounded-full mb-2.5">{post.cat}</span>
                    <h3 className="text-base font-extrabold leading-[1.4] text-[#1a1a1a]">{post.title}</h3>
                    <div className="text-xs text-[#9aa39a] mt-2.5">{post.meta}</div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-[26px]">
              <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e3e6de] px-[22px] py-[11px] text-sm font-bold text-[#1a1a1a] whitespace-nowrap hover:border-[#047857] hover:text-[#047857]">Read all guides <ArrowRight size={14} strokeWidth={2.2} /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ─── FAQ (mock: single column, max-w 820) ────── */}
      <section id="faq" className="py-8 min-[561px]:py-11 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <SecHead center eyebrow="FAQ" title="Common questions" />
          <div className="max-w-[820px] mx-auto flex flex-col gap-[10px]">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-[#e3e6de] rounded-[14px] px-5 py-4">
                <summary className="flex items-center justify-between gap-3 font-bold text-[15px] text-[#1a1a1a] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={16} strokeWidth={2.2} className="shrink-0 text-[#047857]" />
                </summary>
                <p className="text-sm text-[#6b7280] leading-relaxed mt-2">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-[22px] bg-[#101a10] px-7 py-7 sm:px-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-white font-display font-bold text-lg">Still have questions?</p>
              <p className="text-[#c7d2c7] text-sm mt-0.5">Send us a message and we&apos;ll help you out.</p>
            </div>
            <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-[22px] py-[11px] text-sm font-bold text-[#101a10] whitespace-nowrap hover:bg-[#ecfdf5]">Contact us <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>

      {/* ─── BANKS — INTERNAL LINKS ──────────────────── */}
      <section className="py-8 min-[561px]:py-11">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Eyebrow>Supported banks</Eyebrow>
          <div className="mt-2">
            <BankLinks />
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ───────────────────────────────── */}
      <section className="pb-8 min-[561px]:pb-11">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#101a10] text-white text-center rounded-[22px] px-8 py-12">
            <h2 className="font-display text-[30px] font-extrabold tracking-tight">Try it on your own statement</h2>
            <p className="text-[#c7d2c7] text-[15px] max-w-[520px] mx-auto mt-3 leading-[1.6]">Upload one real bank statement and judge the result yourself. First 8 pages free, no account needed.</p>
            <a href="#upload" className="inline-flex items-center gap-2 rounded-full bg-[#047857] px-[22px] py-[11px] text-sm font-bold text-white whitespace-nowrap mt-6 hover:bg-[#065f46]">Convert free <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>
      {/* ─── STICKY MOBILE BAR (RK pattern) ──────────── */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-[#e3e6de] shadow-[0_-4px_16px_rgba(0,0,0,0.12)] grid grid-cols-3 text-center text-[13px] font-bold">
        <a href="#tools" className="py-3.5 text-[#1a1a1a]">Tools</a>
        <a href="#pricing" className="py-3.5 text-[#1a1a1a]">Pricing</a>
        <a href="#upload" className="py-3.5 bg-[#047857] text-white">Convert Free</a>
      </div>
      <div className="h-14 md:hidden" />
    </main>
  );
}
