"use client";

/**
 * Admin shell — Tasko-pattern layout (white sidebar, green pill nav,
 * pill search topbar) in ConvertStatement green #047857. Zero animations.
 * Sidebar links point only at pages that actually exist.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const GREEN = "#047857";

function Icon({ d, size = 17 }: { d: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      {d}
    </svg>
  );
}

const ICONS = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  blog: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  user: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </>
  ),
  doc: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15h6M9 11h2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
};

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
  badge?: number;
  match: (path: string) => boolean;
}

export function AdminShell({
  userName,
  userEmail,
  blogCount,
  children,
}: {
  userName: string | null;
  userEmail: string;
  blogCount: number;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";

  const menuItems: NavItem[] = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: ICONS.dashboard,
      match: (p) => p === "/admin",
    },
    {
      href: "/admin/blog",
      label: "Blog Posts",
      icon: ICONS.blog,
      badge: blogCount,
      match: (p) => p === "/admin/blog",
    },
    {
      href: "/admin/blog/new",
      label: "New Blog Post",
      icon: ICONS.plus,
      match: (p) => p === "/admin/blog/new",
    },
  ];

  const generalItems: NavItem[] = [
    {
      href: "/dashboard",
      label: "User Dashboard",
      icon: ICONS.user,
      match: () => false,
    },
    {
      href: "/",
      label: "View Site",
      icon: ICONS.globe,
      match: () => false,
    },
  ];

  const displayName = userName?.trim() || "Admin";
  const initials = (userName?.trim() || userEmail || "A")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]!.toUpperCase())
    .join("");

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      /* still leave the admin area */
    }
    window.location.href = "/login";
  }

  const navItemClass = (active: boolean) =>
    `mb-0.5 flex h-10 items-center gap-2.5 rounded-full px-3 text-[13.5px] font-semibold ${
      active ? "text-white" : "text-[#3d4f45] hover:bg-[#f2f7f3]"
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9f5] text-[#14201a] md:flex-row">
      {/* ── Sidebar ── */}
      <aside className="flex w-full shrink-0 flex-col border-b border-[#e7ede8] bg-white px-4 py-4 md:sticky md:top-0 md:h-screen md:w-[250px] md:border-b-0 md:border-r md:py-5">
        <div className="flex items-center gap-2.5 px-2 pb-4">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-white"
            style={{ backgroundColor: GREEN }}
          >
            <Icon d={ICONS.doc} size={19} />
          </div>
          <div>
            <div className="text-[15.5px] font-extrabold leading-tight tracking-tight">
              ConvertStatement
            </div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.6px] text-[#6b7a71]">
              Admin Panel
            </div>
          </div>
        </div>

        <nav className="flex flex-wrap gap-1 md:block">
          <div className="w-full px-3 pb-2 pt-3 text-[10.5px] font-extrabold uppercase tracking-[1.4px] text-[#9db3a8]">
            Menu
          </div>
          {menuItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={navItemClass(active)}
                style={active ? { backgroundColor: GREEN } : undefined}
              >
                <Icon d={item.icon} />
                {item.label}
                {item.badge !== undefined && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      active ? "bg-white/20 text-white" : "bg-[#eef7f1]"
                    }`}
                    style={active ? undefined : { color: GREEN }}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="w-full px-3 pb-2 pt-3 text-[10.5px] font-extrabold uppercase tracking-[1.4px] text-[#9db3a8]">
            General
          </div>
          {generalItems.map((item) => (
            <Link key={item.href} href={item.href} className={navItemClass(false)}>
              <Icon d={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto border-t border-[#e7ede8] pt-3 max-md:mt-3 max-md:border-t-0 max-md:pt-1">
          <button type="button" onClick={handleLogout} className={`${navItemClass(false)} w-full text-left`}>
            <Icon d={ICONS.logout} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="min-w-0 flex-1 px-4 py-4 md:px-6 md:py-[22px] md:pb-8">
        <div className="mb-5 flex flex-wrap items-center gap-4">
          <form
            action="/admin/blog"
            method="get"
            className="order-2 flex h-[42px] flex-[1_1_100%] items-center gap-2 rounded-full border border-[#e7ede8] bg-white py-0 pl-4 pr-2 text-[#6b7a71] md:order-1 md:flex-[0_1_420px]"
          >
            <Icon d={ICONS.search} size={16} />
            <input
              type="text"
              name="q"
              placeholder="Search blog posts…"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#14201a] outline-none placeholder:text-[#9db3a8]"
            />
            <span className="hidden whitespace-nowrap rounded-[7px] border border-[#e7ede8] border-b-2 bg-[#fbfcfa] px-1.5 py-0.5 text-[11px] font-bold text-[#6b7a71] sm:inline-block">
              ⌘ F
            </span>
          </form>

          <div className="order-1 ml-auto flex items-center gap-2.5 md:order-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#059669] to-[#065f46] text-[13px] font-extrabold text-white">
              {initials || "A"}
            </div>
            <div className="hidden sm:block">
              <div className="text-[13.5px] font-bold leading-tight">{displayName}</div>
              <div className="text-[11.5px] text-[#6b7a71]">{userEmail}</div>
            </div>
          </div>
        </div>

        {children}
      </main>
    </div>
  );
}
