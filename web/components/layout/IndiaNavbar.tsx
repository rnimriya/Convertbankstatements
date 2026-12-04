import { getTranslations } from "next-intl/server";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { QuickBooksMenuGroup } from "./NavQuickBooksMenu";
import { NavSessionIsland } from "./NavSessionIsland";
import { IndiaMobileNav } from "./IndiaMobileNav";

/* convertstatement.in navigation — FINAL (owner picked Option 2,
   2026-11-27 22:19 IST): clean single white bar — logo left, links
   centre with a FULL-WIDTH Tools mega menu (owner order 2026-11-27
   22:33 IST: "mega menu same full page banao or width 100% rakho"),
   auth + green CTA right, mobile left slide-in drawer. No top strip.
   IN-only — .online keeps the existing pill Navbar untouched. Green
   is #047857. Tools data arrives QB-filtered from Navbar.tsx, so no
   QuickBooks links appear. */

type T = Awaited<ReturnType<typeof getTranslations<"nav">>>;

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      {/* Tasko line-icon mark (mock): circle with swap arrows, stroke only */}
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
        <circle cx="12" cy="12" r="9.2" />
        <path d="M8.2 9.6h6.4l-1.9-1.9" />
        <path d="M15.8 14.4H9.4l1.9 1.9" />
      </svg>
      <span className="hidden sm:block font-display font-extrabold text-[18px] tracking-tight text-[#1a1a1a]">
        ConvertStatement
      </span>
    </Link>
  );
}

function ConvertPill({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/#upload"
      className={`items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#047857] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#065f46] ${className}`}
    >
      <span>Convert a statement</span>
    </Link>
  );
}

/* Tools dropdown panel content: tool group columns only (owner order
   2026-11-27: "last wala section hta ke dikaho" — the right-hand CTA
   column was removed; groups spread across the full-width panel). */
function ToolsPanel({ groups }: { groups: QuickBooksMenuGroup[] }) {
  return (
    <span
      className="grid"
      style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(0,1fr))` }}
    >
      {groups.map((group, gi) => (
        <span
          key={group.label}
          className={`block px-6 py-7 ${gi < groups.length - 1 ? "border-r border-[#e3e6de]" : ""}`}
        >
          <span className="mb-4 flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[1.4px] text-[#047857]">
            {group.label}
            <span className="h-px flex-1 bg-[#D1FAE5]" />
          </span>
          <span className={group.items.length > 7 ? "grid grid-cols-2 gap-x-3" : "block"}>
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 rounded-lg px-1.5 py-2 text-[14.5px] font-medium text-[#374151] hover:bg-[#ecfdf5] hover:text-[#047857]"
              >
                <ChevronRight size={14} strokeWidth={2.2} aria-hidden className="shrink-0 text-[#047857]" />
                {item.label}
              </Link>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function mobileLabels(t: T) {
  return {
    menu: t("menu"),
    close: t("close"),
    signIn: t("signIn"),
    howItWorks: t("howItWorks"),
    features: t("features"),
    pricing: t("pricing"),
    blog: t("blog"),
    faq: t("faq"),
    contact: t("contact"),
    allTools: t("allTools"),
  };
}

export async function IndiaNavbar({ groups }: { groups: QuickBooksMenuGroup[] }) {
  const t = await getTranslations("nav");
  const linkCls = "whitespace-nowrap py-2 text-[14px] font-semibold text-[#374151] hover:text-[#047857]";

  return (
    <header className="sticky top-0 z-50 border-b border-[#e3e6de] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-[14px]">
        <Logo />

        <nav className="hidden items-center gap-[26px] lg:flex">
          <Link href="/#how-it-works" className={linkCls}>
            {t("howItWorks")}
          </Link>
          <span className="group">
            <Link href="/tools" className={`inline-flex items-center gap-1 ${linkCls}`}>
              Tools
              <ChevronDown size={14} strokeWidth={2.4} className="text-[#047857]" />
            </Link>
            {/* Full-width mega menu (owner order 2026-11-27: "mega menu
                same full page banao or width 100% rakho") — panel spans
                100% of the viewport (absolute inset-x-0 against the
                sticky header), content stays in the max-w-7xl grid. */}
            <span className="absolute inset-x-0 top-full z-50 hidden w-full group-hover:block group-focus-within:block">
              <span className="block border-b border-[#e3e6de] bg-white shadow-[0_24px_60px_rgba(16,26,16,.10)]">
                <span className="mx-auto block max-w-7xl px-6">
                  <ToolsPanel groups={groups} />
                </span>
              </span>
            </span>
          </span>
          <Link href="/#features" className={linkCls}>
            {t("features")}
          </Link>
          <Link href="/pricing" className={linkCls}>
            {t("pricing")}
          </Link>
          <Link href="/blog" className={linkCls}>
            {t("blog")}
          </Link>
          <Link href="/#faq" className={linkCls}>
            {t("faq")}
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <span className="india-nav-auth hidden sm:block">
            <NavSessionIsland signInLabel={t("signIn")} signUpLabel="Sign Up" />
          </span>
          <ConvertPill className="hidden xl:flex" />
          <IndiaMobileNav groups={groups} labels={mobileLabels(t)} />
        </div>
      </div>
    </header>
  );
}
