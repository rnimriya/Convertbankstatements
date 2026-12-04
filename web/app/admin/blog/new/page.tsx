import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth/admin";
import { NewPostForm } from "@/components/blog/NewPostForm";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admin - New Blog Post" };

const GREEN = "#047857";
const LINE = "#e7ede8";
const MUTED = "#6b7a71";

export default async function NewBlogPostPage() {
  if (!(await getAdminSession())) {
    redirect("/login");
  }
  return (
    <>
      <div className="mb-5">
        <Link
          href="/admin/blog"
          className="text-[13px] font-bold hover:underline"
          style={{ color: GREEN }}
        >
          ← Back to posts
        </Link>
        <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight">
          New Blog Post
        </h1>
        <p className="mt-1 text-[13px]" style={{ color: MUTED }}>
          Fill the details below and publish when ready.
        </p>
      </div>

      <div
        className="max-w-3xl rounded-[18px] border bg-white p-5 md:p-6"
        style={{ borderColor: LINE, boxShadow: "0 2px 14px rgba(6,60,40,.06)" }}
      >
        <NewPostForm />
      </div>
    </>
  );
}
