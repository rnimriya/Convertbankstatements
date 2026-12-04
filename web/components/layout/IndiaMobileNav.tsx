"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Home,
  LayoutGrid,
  ListChecks,
  Mail,
  Menu,
  Newspaper,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import type { QuickBooksMenuGroup } from "./NavQuickBooksMenu";
import { NavSessionIsland } from "./NavSessionIsland";

/* convertstatement.in mobile navigation — GetMeHelp pattern (owner order
   2026-11-27: "navigation helpme in jaisa bana do"): round hamburger in the
   logo bar, left slide-in drawer with icon links, expandable Tools
   accordion, auth + green CTA pill at the bottom. IN-only; .online keeps
   the existing MobileMenu. */
export function IndiaMobileNav({
  groups,
  labels,
  dark = false,
}: {
  groups: QuickBooksMenuGroup[];
  dark?: boolean;
  labels: {
    menu: string;
    close: string;
    signIn: string;
    howItWorks: string;
    features: string;
    pricing: string;
    blog: string;
    faq: string;
    contact: string;
    allTools: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const pathname = usePathname();

  // Close whenever the route changes (link taps navigate).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  const close = () => setOpen(false);
  // Close when any link/button inside the auth area is tapped.
  const authClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) close();
  };

  const linkCls =
    "flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-semibold text-[#1a1a1a] hover:bg-[#ecfdf5] hover:text-[#047857]";
  const iconCls = "shrink-0 text-[#047857]";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={labels.menu}
        aria-expanded={open}
        className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border lg:hidden ${
          dark ? "border-white/30 text-white" : "border-[#e3e6de] text-[#1a1a1a]"
        }`}
      >
        <Menu size={20} strokeWidth={2} />
      </button>

      <div className={`fixed inset-0 z-[80] lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        {/* Backdrop */}
        <div
          onClick={close}
          className={`absolute inset-0 bg-black/50 ${open ? "opacity-100" : "opacity-0"}`}
        />
        {/* Panel — zero-animation theme: instant show/hide, no slide transition */}
        <aside
          className={`absolute inset-y-0 left-0 flex w-[84vw] max-w-[320px] flex-col bg-white shadow-[24px_0_44px_rgba(16,26,16,.18)] ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-label={labels.menu}
        >
          <div className="flex items-center justify-between border-b border-[#e3e6de] px-4 py-3">
            <Link href="/" onClick={close} className="flex items-center gap-2.5 shrink-0">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#047857" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
                <circle cx="12" cy="12" r="9.2" />
                <path d="M8.2 9.6h6.4l-1.9-1.9" />
                <path d="M15.8 14.4H9.4l1.9 1.9" />
              </svg>
              <span className="font-display font-extrabold text-[#1a1a1a] text-[16px] tracking-tight">
                ConvertStatement
              </span>
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#e3e6de] text-[#1a1a1a]"
            >
              <X size={19} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-3">
            <Link href="/" onClick={close} className={linkCls}>
              <Home size={19} className={iconCls} />
              Home
            </Link>

            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              className={`${linkCls} w-full text-left`}
            >
              <LayoutGrid size={19} className={iconCls} />
              Tools
              <ChevronDown
                size={17}
                className={`ml-auto shrink-0 text-[#9aa39a] ${toolsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {toolsOpen && (
              <div className="mb-1 ml-4 border-l border-[#e3e6de] pl-2">
                <Link
                  href="/tools"
                  onClick={close}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-bold text-[#047857]"
                >
                  {labels.allTools}
                </Link>
                {groups.map((group) => (
                  <div key={group.label}>
                    <p className="px-2.5 pt-3 pb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9aa39a]">
                      {group.label}
                    </p>
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[#374151] hover:bg-[#ecfdf5] hover:text-[#047857]"
                      >
                        <ChevronRight size={14} strokeWidth={2.2} aria-hidden className="shrink-0 text-[#047857]" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}

            <Link href="/#how-it-works" onClick={close} className={linkCls}>
              <ListChecks size={19} className={iconCls} />
              {labels.howItWorks}
            </Link>
            <Link href="/#features" onClick={close} className={linkCls}>
              <Sparkles size={19} className={iconCls} />
              {labels.features}
            </Link>
            <Link href="/pricing" onClick={close} className={linkCls}>
              <Tag size={19} className={iconCls} />
              {labels.pricing}
            </Link>
            <Link href="/blog" onClick={close} className={linkCls}>
              <Newspaper size={19} className={iconCls} />
              {labels.blog}
            </Link>
            <Link href="/#faq" onClick={close} className={linkCls}>
              <CircleHelp size={19} className={iconCls} />
              {labels.faq}
            </Link>
            <Link href="/contact" onClick={close} className={linkCls}>
              <Mail size={19} className={iconCls} />
              {labels.contact}
            </Link>
          </nav>

          <div className="border-t border-[#e3e6de] px-4 py-4">
            <div
              onClick={authClick}
              className="india-nav-auth flex items-center gap-2 [&>a]:flex-1 [&>a]:text-center [&>div]:flex-1"
            >
              <NavSessionIsland signInLabel={labels.signIn} signUpLabel="Sign Up" />
            </div>
            <Link
              href="/#upload"
              onClick={close}
              className="mt-3 flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#047857] px-[22px] py-[11px] text-sm font-bold text-white hover:bg-[#065f46]"
            >
              <span>Convert a statement</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
