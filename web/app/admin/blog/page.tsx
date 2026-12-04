import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth/admin";
import { getAllPosts } from "@/lib/blog/posts";
import { AdminDeleteButton } from "@/components/blog/AdminDeleteButton";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admin - Blog Posts" };

const GREEN = "#047857";
const GREEN_DARK = "#065f46";
const LINE = "#e7ede8";
const MUTED = "#6b7a71";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  if (!(await getAdminSession())) {
    redirect("/login");
  }

  const { q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  const allPosts = getAllPosts();
  const posts = query
    ? allPosts.filter(
        (p) => p.title.toLowerCase().includes(query) || p.slug.toLowerCase().includes(query)
      )
    : allPosts;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">Blog Posts</h1>
          <p className="mt-1 text-[13px]" style={{ color: MUTED }}>
            {query
              ? `${posts.length} of ${allPosts.length} posts match “${q}”`
              : `${allPosts.length} total posts`}
          </p>
        </div>
        <div className="ml-auto flex gap-2.5">
          {query && (
            <Link
              href="/admin/blog"
              className="inline-flex h-10 items-center rounded-full border bg-white px-[18px] text-[13px] font-bold text-[#14201a]"
              style={{ borderColor: LINE }}
            >
              Clear search
            </Link>
          )}
          <Link
            href="/admin/blog/new"
            className="inline-flex h-10 items-center gap-2 rounded-full px-[18px] text-[13px] font-bold text-white"
            style={{ backgroundColor: GREEN }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Post
          </Link>
        </div>
      </div>

      <div
        className="overflow-hidden rounded-[18px] border bg-white"
        style={{ borderColor: LINE, boxShadow: "0 2px 14px rgba(6,60,40,.06)" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-[#fbfcfa]" style={{ borderColor: LINE }}>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide" style={{ color: MUTED }}>Title</th>
                <th className="hidden px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide sm:table-cell" style={{ color: MUTED }}>Author</th>
                <th className="hidden px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide md:table-cell" style={{ color: MUTED }}>Date</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide" style={{ color: MUTED }}>Status</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide" style={{ color: MUTED }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-[#f0f4f1] last:border-b-0">
                  <td className="px-4 py-3">
                    <div>
                      <p className="line-clamp-1 font-semibold text-[#14201a]">{post.title}</p>
                      <p className="mt-0.5 text-xs" style={{ color: MUTED }}>{post.slug}</p>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell" style={{ color: MUTED }}>{post.author}</td>
                  <td className="hidden px-4 py-3 md:table-cell" style={{ color: MUTED }}>
                    {new Date(post.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                      style={
                        post.published
                          ? { backgroundColor: "#d9f2e6", color: GREEN_DARK }
                          : { backgroundColor: "#eef1ee", color: MUTED }
                      }
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="text-xs font-bold hover:underline"
                        style={{ color: GREEN }}
                      >
                        View
                      </Link>
                      {!post.id.startsWith("seed-") && (
                        <AdminDeleteButton postId={post.slug} />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[13px] font-semibold" style={{ color: MUTED }}>
                    No posts found{query ? ` for “${q}”` : ""}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
