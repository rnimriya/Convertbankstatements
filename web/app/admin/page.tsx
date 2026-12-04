import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth/admin";
import { getAdminStats } from "@/lib/auth/users";
import { getAllPosts } from "@/lib/blog/posts";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admin - Dashboard" };

const GREEN = "#047857";
const GREEN_DARK = "#065f46";
const GREEN_MID = "#059669";
const GREEN_LIGHT = "#10b981";
const GREEN_PALE = "#a7d8c2";
const LINE = "#e7ede8";
const MUTED = "#6b7a71";
const CARD_SHADOW = "0 2px 14px rgba(6,60,40,.06)";

function fmt(n: number): string {
  return n.toLocaleString("en-IN");
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diff)) return "";
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

function dayLabel(dateKey: string): string {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "short",
    timeZone: "UTC",
  });
}

function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function StatCard({
  label,
  value,
  sub,
  inverted = false,
}: {
  label: string;
  value: string;
  sub: string;
  inverted?: boolean;
}) {
  return (
    <div
      className="rounded-[18px] border p-[18px]"
      style={{
        backgroundColor: inverted ? GREEN : "#fff",
        borderColor: inverted ? GREEN : LINE,
        color: inverted ? "#fff" : "#14201a",
        boxShadow: CARD_SHADOW,
      }}
    >
      <div className="mb-3.5 flex items-center justify-between">
        <span
          className="text-[12.5px] font-bold"
          style={{ color: inverted ? "#bfe8d4" : MUTED }}
        >
          {label}
        </span>
        <span
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border"
          style={
            inverted
              ? { backgroundColor: "rgba(255,255,255,.16)", borderColor: "rgba(255,255,255,.25)", color: "#fff" }
              : { backgroundColor: "#fff", borderColor: LINE, color: "#41544a" }
          }
        >
          <ArrowIcon />
        </span>
      </div>
      <div className="text-[30px] font-extrabold leading-none tracking-tight">{value}</div>
      <div
        className="mt-2.5 text-[12px] font-semibold"
        style={{ color: inverted ? "#cdeede" : MUTED }}
      >
        {sub}
      </div>
    </div>
  );
}

export default async function AdminDashboardPage() {
  if (!(await getAdminSession())) {
    redirect("/login");
  }

  const [stats, posts] = await Promise.all([getAdminStats(), Promise.resolve(getAllPosts())]);

  const publishedCount = posts.filter((p) => p.published).length;
  const draftCount = posts.length - publishedCount;

  const dash = "—";
  const paidPct =
    stats && stats.totalUsers > 0 ? Math.round((stats.paidUsers / stats.totalUsers) * 100) : 0;

  // Bar chart (last 7 days of conversion logs)
  const byDay = stats?.conversionsByDay ?? [];
  const maxDay = Math.max(1, ...byDay.map((d) => d.count));
  const avgDay = byDay.length ? Math.round((stats?.conversions7d ?? 0) / byDay.length) : 0;
  const peak = byDay.reduce(
    (best, d) => (d.count > best.count ? d : best),
    { date: "", count: 0 }
  );
  const barColors = [GREEN_PALE, GREEN_LIGHT, GREEN_MID, GREEN, GREEN_DARK, GREEN_LIGHT, GREEN_PALE];

  // Plan mix donut (conic gradient from real tier counts)
  const tierRows = stats
    ? [
        { label: "Free", count: stats.byTier.FREE, color: "#d8e6de" },
        { label: "Basic", count: stats.byTier.BASIC, color: GREEN_LIGHT },
        { label: "Pro", count: stats.byTier.PRO, color: GREEN },
        { label: "Business", count: stats.byTier.BUSINESS, color: GREEN_DARK },
      ]
    : [];
  let donutBg = "#e6efe9";
  if (stats && stats.totalUsers > 0) {
    let acc = 0;
    const stops: string[] = [];
    for (const t of tierRows) {
      const pct = (t.count / stats.totalUsers) * 100;
      stops.push(`${t.color} ${acc}% ${acc + pct}%`);
      acc += pct;
    }
    donutBg = `conic-gradient(${stops.join(", ")})`;
  }

  const cardStyle = {
    backgroundColor: "#fff",
    borderColor: LINE,
    boxShadow: CARD_SHADOW,
  } as const;

  return (
    <>
      {/* Title row */}
      <div className="mb-5 flex flex-wrap items-end gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">Dashboard</h1>
          <p className="mt-1 text-[13px]" style={{ color: MUTED }}>
            Overview of users, conversions and blog content.
          </p>
        </div>
        <div className="ml-auto flex gap-2.5">
          <Link
            href="/admin/blog"
            className="inline-flex h-10 items-center gap-2 rounded-full border bg-white px-[18px] text-[13px] font-bold text-[#14201a]"
            style={{ borderColor: LINE }}
          >
            View Blog Posts
          </Link>
          <Link
            href="/admin/blog/new"
            className="inline-flex h-10 items-center gap-2 rounded-full px-[18px] text-[13px] font-bold text-white"
            style={{ backgroundColor: GREEN }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Blog Post
          </Link>
        </div>
      </div>

      {/* Stat cards — real aggregates; "—" when the user store can't be read */}
      <section className="mb-4 grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value={stats ? fmt(stats.totalUsers) : dash}
          sub={stats ? `+${fmt(stats.newSignups7d)} new in last 7 days` : "user store unavailable"}
          inverted
        />
        <StatCard
          label="Paid Users"
          value={stats ? fmt(stats.paidUsers) : dash}
          sub={stats ? `${paidPct}% of all users` : "user store unavailable"}
        />
        <StatCard
          label="Pages Used"
          value={stats ? fmt(stats.totalPagesUsed) : dash}
          sub="current billing period"
        />
        <StatCard
          label="Blog Posts"
          value={fmt(posts.length)}
          sub={`${fmt(publishedCount)} published · ${fmt(draftCount)} drafts`}
        />
      </section>

      {/* Chart + needs attention */}
      <section className="mb-4 grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-[18px] border p-5" style={cardStyle}>
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <div>
              <h3 className="text-[15px] font-extrabold">Conversions — Last 7 Days</h3>
              <div className="text-[11.5px] font-semibold" style={{ color: MUTED }}>
                Completed statement conversions per day
              </div>
            </div>
            <div className="ml-auto flex gap-4 text-[11.5px] font-bold" style={{ color: MUTED }}>
              <span className="inline-flex items-center gap-1.5">
                <i className="inline-block h-[9px] w-[9px] rounded-[3px]" style={{ backgroundColor: GREEN }} />
                Conversions
              </span>
            </div>
          </div>

          {stats ? (
            <>
              <div className="flex h-[170px] items-end gap-2 pt-2 md:gap-3.5">
                {byDay.map((d, i) => (
                  <div key={d.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className="w-full max-w-[44px] rounded-t-[10px] rounded-b-[6px]"
                      style={{
                        height: `${Math.max(3, (d.count / maxDay) * 100)}%`,
                        backgroundColor: barColors[i % barColors.length],
                      }}
                      title={`${dayLabel(d.date)}: ${d.count}`}
                    />
                    <span className="text-[11px] font-bold" style={{ color: MUTED }}>
                      {dayLabel(d.date)}
                    </span>
                  </div>
                ))}
              </div>
              <div
                className="mt-3.5 flex flex-wrap gap-7 border-t border-dashed pt-3.5"
                style={{ borderColor: LINE }}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: MUTED }}>
                    Average / day
                  </div>
                  <div className="mt-0.5 text-[17px] font-extrabold">{fmt(avgDay)}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: MUTED }}>
                    Peak day
                  </div>
                  <div className="mt-0.5 text-[17px] font-extrabold">
                    {fmt(peak.count)}
                    {peak.date && (
                      <span className="text-[12px] font-bold" style={{ color: MUTED }}>
                        {" "}({dayLabel(peak.date)})
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: MUTED }}>
                    Total (7 days)
                  </div>
                  <div className="mt-0.5 text-[17px] font-extrabold">{fmt(stats.conversions7d)}</div>
                </div>
              </div>
              {stats.conversions7d === 0 && (
                <p className="mt-3 text-[12px] font-semibold" style={{ color: MUTED }}>
                  No conversions logged in the last 7 days.
                </p>
              )}
            </>
          ) : (
            <p className="py-10 text-center text-[13px] font-semibold" style={{ color: MUTED }}>
              Conversion data unavailable right now.
            </p>
          )}
        </div>

        <div className="rounded-[18px] border p-5" style={cardStyle}>
          <div
            className="mb-3 flex h-[42px] w-[42px] items-center justify-center rounded-[13px]"
            style={{ backgroundColor: "#d9f2e6", color: GREEN }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <h3 className="mb-1.5 text-[15px] font-extrabold">Needs Attention</h3>
          <p className="mb-3.5 text-[12.5px] leading-relaxed" style={{ color: MUTED }}>
            Items waiting for a look in the admin area.
          </p>
          <ul className="mb-4">
            <li className="flex items-center gap-2 border-b border-dashed py-[7px] text-[12.5px] font-semibold" style={{ borderColor: LINE }}>
              Blog drafts to publish
              <span className="ml-auto font-extrabold" style={{ color: GREEN }}>{fmt(draftCount)}</span>
            </li>
            <li className="flex items-center gap-2 border-b border-dashed py-[7px] text-[12.5px] font-semibold" style={{ borderColor: LINE }}>
              Unverified user emails
              <span className="ml-auto font-extrabold" style={{ color: GREEN }}>
                {stats ? fmt(stats.unverifiedUsers) : dash}
              </span>
            </li>
            <li className="flex items-center gap-2 py-[7px] text-[12.5px] font-semibold">
              Free users at page limit
              <span className="ml-auto font-extrabold" style={{ color: GREEN }}>
                {stats ? fmt(stats.freeAtLimit) : dash}
              </span>
            </li>
          </ul>
          <Link
            href="/admin/blog"
            className="inline-flex h-10 w-full items-center justify-center rounded-full text-[13px] font-bold text-white"
            style={{ backgroundColor: GREEN }}
          >
            Manage Blog Posts
          </Link>
        </div>
      </section>

      {/* Recent conversions + plan mix */}
      <section className="mb-4 grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-[18px] border p-5" style={cardStyle}>
          <div className="mb-4 flex items-center gap-2.5">
            <div>
              <h3 className="text-[15px] font-extrabold">Recent Conversions</h3>
              <div className="text-[11.5px] font-semibold" style={{ color: MUTED }}>
                Latest completed conversions across all users
              </div>
            </div>
          </div>

          {stats && stats.recentConversions.length > 0 ? (
            stats.recentConversions.map((log) => {
              const bank = log.bankName?.trim() || "Bank statement";
              const initials = bank
                .split(/\s+/)
                .slice(0, 2)
                .map((s) => s[0]?.toUpperCase() ?? "")
                .join("");
              const formats = (log.exportFormats ?? []).join(", ").toUpperCase();
              return (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[#f0f4f1] py-3 last:border-b-0 last:pb-0.5"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] text-[12px] font-extrabold text-white"
                    style={{ backgroundColor: GREEN }}
                  >
                    {initials || "BS"}
                  </div>
                  <div className="min-w-0 flex-1 basis-[calc(100%-96px)] sm:basis-auto">
                    <div className="truncate text-[13.5px] font-bold">
                      {bank}
                      {formats ? ` → ${formats}` : ""}
                    </div>
                    <div className="mt-px text-[11.5px]" style={{ color: MUTED }}>
                      {log.userEmail} · {log.pageCount} pages
                    </div>
                  </div>
                  <div className="order-3 w-full pl-[52px] text-left sm:order-none sm:w-auto sm:pl-0 sm:text-right">
                    <div className="text-[11px]" style={{ color: MUTED }}>
                      {timeAgo(log.createdAt)}
                    </div>
                  </div>
                  <span
                    className="ml-auto whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-extrabold sm:ml-0"
                    style={{ backgroundColor: "#d9f2e6", color: GREEN_DARK }}
                  >
                    Completed
                  </span>
                </div>
              );
            })
          ) : (
            <p className="py-8 text-center text-[13px] font-semibold" style={{ color: MUTED }}>
              {stats ? "No conversions logged yet." : "Conversion data unavailable right now."}
            </p>
          )}
        </div>

        <div className="rounded-[18px] border p-5" style={cardStyle}>
          <div className="mb-4">
            <h3 className="text-[15px] font-extrabold">Plan Mix</h3>
            <div className="text-[11.5px] font-semibold" style={{ color: MUTED }}>
              Users by subscription plan
            </div>
          </div>
          {stats ? (
            <div className="flex flex-col items-center py-1">
              <div
                className="relative h-[150px] w-[150px] rounded-full"
                style={{ background: donutBg }}
              >
                <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white">
                  <div className="text-[26px] font-extrabold leading-none">{paidPct}%</div>
                  <div className="mt-[3px] text-[10.5px] font-bold" style={{ color: MUTED }}>
                    PAID USERS
                  </div>
                </div>
              </div>
              <ul className="mt-4 w-full">
                {tierRows.map((t) => (
                  <li key={t.label} className="flex items-center gap-2 py-1.5 text-[12.5px] font-semibold">
                    <i className="inline-block h-[9px] w-[9px] rounded-[3px]" style={{ backgroundColor: t.color }} />
                    {t.label}
                    <span className="ml-auto font-extrabold">{fmt(t.count)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="py-10 text-center text-[13px] font-semibold" style={{ color: MUTED }}>
              Plan data unavailable right now.
            </p>
          )}
        </div>
      </section>

      {/* Bottom 3-up */}
      <section className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-[18px] border p-5" style={cardStyle}>
          <h3 className="mb-4 text-[15px] font-extrabold">Quick Counts</h3>
          {[
            { label: "Blog Posts", sub: "All articles", value: fmt(posts.length), bg: "#d9f2e6", fg: GREEN_DARK },
            { label: "Published", sub: "Live on the site", value: fmt(publishedCount), bg: "#fef0c7", fg: "#92600a" },
            { label: "Drafts", sub: "Not published yet", value: fmt(draftCount), bg: "#fde3ea", fg: "#a61c45" },
            {
              label: "New Signups",
              sub: "Last 7 days",
              value: stats ? fmt(stats.newSignups7d) : dash,
              bg: "#e2ecfd",
              fg: "#2b5cb8",
            },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 border-b border-[#f0f4f1] py-[11px] last:border-b-0 last:pb-0.5">
              <div
                className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: row.bg, color: row.fg }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold">{row.label}</div>
                <div className="text-[11.5px]" style={{ color: MUTED }}>{row.sub}</div>
              </div>
              <div className="text-[14px] font-extrabold">{row.value}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col rounded-[18px] p-5 text-white" style={{ backgroundColor: "#0a2117" }}>
          <span className="mb-3.5 self-start rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-extrabold tracking-[1px] text-[#9fe8c4]">
            GROWTH TIP
          </span>
          <h3 className="mb-2 text-[18px] font-extrabold leading-snug">Blog se free traffic badhao</h3>
          <p className="mb-4 text-[12.5px] leading-relaxed text-[#b9d6c7]">
            Har hafte 2 naye bank-statement guides publish karo — Google se organic users aate hain, bina ad kharch ke.
          </p>
          <Link
            href="/admin/blog/new"
            className="mt-auto inline-flex h-10 items-center self-start rounded-full px-[18px] text-[13px] font-bold text-[#04231a]"
            style={{ backgroundColor: GREEN_LIGHT }}
          >
            Write New Post
          </Link>
        </div>

        <div className="flex flex-col rounded-[18px] p-5 text-white" style={{ backgroundColor: "#0a2117" }}>
          <div className="text-[11px] font-extrabold uppercase tracking-[1.2px] text-[#8fd8b4]">
            Today&apos;s Conversions
          </div>
          <div className="mb-1 mt-2.5 text-[42px] font-extrabold leading-none tracking-tight">
            {stats ? fmt(stats.conversionsToday) : dash}
          </div>
          <div className="text-[12.5px] leading-relaxed text-[#b9d6c7]">
            {stats
              ? `${fmt(stats.conversions7d)} in the last 7 days · ${fmt(stats.conversionsTotal)} in retained logs`
              : "Conversion data unavailable right now."}
          </div>
          <div className="mt-auto pt-4">
            <div className="flex justify-between text-[11px] font-bold text-[#8fd8b4]">
              <span>Today</span>
              <span>7-day average: {stats ? fmt(avgDay) : dash}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${stats && avgDay > 0 ? Math.min(100, Math.round((stats.conversionsToday / avgDay) * 100)) : 0}%`,
                  background: `linear-gradient(90deg, ${GREEN_LIGHT}, #34d399)`,
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
