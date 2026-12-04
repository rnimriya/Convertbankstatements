"use client";

import React, { useState } from"react";
import { useTranslations } from"next-intl";
import { Mail, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from"lucide-react";
import { isIndiaSite } from "@/lib/site-region";

export function ContactForm() {
  const t = useTranslations("contact");
  const IN = isIndiaSite();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      setError(t("errorMessage"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method:"POST",
        headers: {"Content-Type":"application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t("errorMessage"));
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t("errorMessage");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-10 md:grid-cols-3">
      {/* Contact Info Sidebar */}
      <div className="md:col-span-1 space-y-6">
        <div className={IN ? "rounded-[18px] border border-[#e3e6de] bg-white p-6 shadow-[0_4px_16px_rgba(16,26,16,0.04)]" : "rounded-[28px] border border-[#E3EDE0] bg-[#EFF7ED] p-6 shadow-sm"}>
          <h2 className={IN ? "text-lg font-bold text-[#1a1a1a] flex items-center gap-2" : "text-lg font-bold text-zinc-800  flex items-center gap-2"}>
            <Mail className={IN ? "h-5 w-5 text-[#047857]" : "h-5 w-5 text-[#007A33]"} />
            {t("emailUs")}
          </h2>
          <a
            href="mailto:support@convertstatement.online"
            className={IN ? "mt-2 block text-sm font-semibold text-[#047857] hover:underline" : "mt-2 block text-sm font-semibold text-[#007A33] hover:underline"}
          >
            support@convertstatement.online
          </a>
        </div>

        <div className={IN ? "rounded-[18px] border border-[#e3e6de] bg-white p-6 shadow-[0_4px_16px_rgba(16,26,16,0.04)]" : "rounded-[28px] border border-[#E3EDE0] bg-[#EFF7ED] p-6 shadow-sm"}>
          <h2 className={IN ? "text-lg font-bold text-[#1a1a1a] flex items-center gap-2" : "text-lg font-bold text-zinc-800  flex items-center gap-2"}>
            <Clock className={IN ? "h-5 w-5 text-[#047857]" : "h-5 w-5 text-[#007A33]"} />
            {t("supportHours")}
          </h2>
          <p className={IN ? "mt-2 text-sm text-[#6b7280] font-medium" : "mt-2 text-sm text-zinc-600  font-medium"}>
            {t("hours")}
          </p>
        </div>
      </div>

      {/* Main Contact Form Panel */}
      <div className="md:col-span-2">
        <div className={IN ? "rounded-[18px] border border-[#e3e6de] bg-white p-8 shadow-[0_4px_16px_rgba(16,26,16,0.04)]" : "rounded-[28px] border border-[#E3EDE0] bg-white p-8 shadow-sm"}>
          {success ? (
            <div className="py-8 text-center space-y-4">
              <div className={IN ? "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ecfdf5]" : "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E3F2DF]"}>
                <CheckCircle2 className={IN ? "h-8 w-8 text-[#047857]" : "h-8 w-8 text-[#007A33]"} />
              </div>
              <h3 className="text-xl font-bold text-zinc-800 ">
                {t("success")}
              </h3>
              <p className="mx-auto max-w-sm text-sm text-zinc-500 ">
                {t("successMessage")}
              </p>
              <button
                onClick={() => setSuccess(false)}
                className={IN ? "mt-4 rounded-full border border-[#e3e6de] bg-white px-6 py-2.5 text-xs font-semibold text-[#1a1a1a]" : "mt-4 rounded-[14px] border border-[#E3EDE0] bg-zinc-50 px-6 py-2.5 text-xs font-semibold text-zinc-600  hover:bg-zinc-100"}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="flex items-center gap-2 rounded-[20px] bg-red-50 border border-red-200 p-4 text-sm text-red-600">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-500" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className={IN ? "text-sm font-semibold text-[#1a1a1a]" : "text-sm font-semibold text-zinc-700 "}>
                    {t("name")}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    className={IN ? "w-full rounded-xl border border-[#e3e6de] bg-white px-4 py-3 text-sm text-[#1a1a1a] placeholder-[#9aa39a] focus:border-[#047857] focus:outline-none" : "w-full rounded-[14px] border border-[#E3EDE0] bg-white/50 px-4 py-3 text-sm text-zinc-800  placeholder-slate-400 focus:border-[#007A33] focus:outline-none"}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className={IN ? "text-sm font-semibold text-[#1a1a1a]" : "text-sm font-semibold text-zinc-700 "}>
                    {t("email")}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("emailPlaceholder")}
                    className={IN ? "w-full rounded-xl border border-[#e3e6de] bg-white px-4 py-3 text-sm text-[#1a1a1a] placeholder-[#9aa39a] focus:border-[#047857] focus:outline-none" : "w-full rounded-[14px] border border-[#E3EDE0] bg-white/50 px-4 py-3 text-sm text-zinc-800  placeholder-slate-400 focus:border-[#007A33] focus:outline-none"}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className={IN ? "text-sm font-semibold text-[#1a1a1a]" : "text-sm font-semibold text-zinc-700 "}>
                  {t("subject")}
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t("subjectPlaceholder")}
                  className={IN ? "w-full rounded-xl border border-[#e3e6de] bg-white px-4 py-3 text-sm text-[#1a1a1a] placeholder-[#9aa39a] focus:border-[#047857] focus:outline-none" : "w-full rounded-[14px] border border-[#E3EDE0] bg-white/50 px-4 py-3 text-sm text-zinc-800  placeholder-slate-400 focus:border-[#007A33] focus:outline-none"}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className={IN ? "text-sm font-semibold text-[#1a1a1a]" : "text-sm font-semibold text-zinc-700 "}>
                  {t("message")}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("messagePlaceholder")}
                  className={IN ? "w-full rounded-xl border border-[#e3e6de] bg-white px-4 py-3 text-sm text-[#1a1a1a] placeholder-[#9aa39a] focus:border-[#047857] focus:outline-none resize-none" : "w-full rounded-[14px] border border-[#E3EDE0] bg-white/50 px-4 py-3 text-sm text-zinc-800  placeholder-slate-400 focus:border-[#007A33] focus:outline-none resize-none"}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={IN ? "flex w-full items-center justify-center gap-2 rounded-full bg-[#047857] px-6 py-3.5 font-bold text-white disabled:opacity-50" : "flex w-full items-center justify-center gap-2 rounded-[20px] bg-[#2CA01C] px-6 py-3.5 font-bold text-[#0B1F16] shadow-glow  disabled:opacity-50"}
              >
                {loading ? (
                  <>
                    <Loader2 className={IN ? "h-4 w-4 text-white" : "h-4 w-4 animate-spin text-pine-500"} />
                    <span>{t("submitting")}</span>
                  </>
                ) : (
                  <>
                    <Send className={IN ? "h-4 w-4 text-white" : "h-4 w-4 text-pine-500"} />
                    <span>{t("submit")}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
