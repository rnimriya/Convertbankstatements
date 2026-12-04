import localFont from "next/font/local";
import "../globals.css";
import { getAdminSession } from "@/lib/auth/admin";
import { getAllPosts } from "@/lib/blog/posts";
import { AdminShell } from "@/components/admin/AdminShell";

// Self-hosted Manrope — same setup as app/[locale]/layout.tsx (do not use
// next/font/google: its build-time download failed on Vercel 2026-11-02).
const manrope = localFont({
  src: "../fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "200 800",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
});

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Session is read here only to render the topbar user chip. The auth
  // guard itself stays in each admin page (redirect to /login), unchanged.
  const session = await getAdminSession();
  const blogCount = getAllPosts().length;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <AdminShell
          userName={session?.name ?? null}
          userEmail={session?.email ?? ""}
          blogCount={blogCount}
        >
          {children}
        </AdminShell>
      </body>
    </html>
  );
}
