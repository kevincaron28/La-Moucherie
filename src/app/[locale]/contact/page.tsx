"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const CONTACT_EMAIL = "kevincaron28@gmail.com";

export default function ContactPage() {
  const t = useTranslations("Contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [reason, setReason] = useState<string | null>(null);

  const reasons = [
    { key: "product", label: t("reasonProduct"), starter: t("reasonProductStarter") },
    { key: "order", label: t("reasonOrder"), starter: t("reasonOrderStarter") },
    { key: "wholesale", label: t("reasonWholesale"), starter: t("reasonWholesaleStarter") },
    { key: "ambassador", label: t("reasonAmbassador"), starter: t("reasonAmbassadorStarter") },
    { key: "custom", label: t("reasonCustom"), starter: t("reasonCustomStarter") },
  ];

  function selectReason(key: string, starter: string) {
    setReason(key);
    setForm((f) => ({ ...f, message: f.message.trim() ? f.message : starter }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-forest">{t("title")}</h1>
      <p className="mt-3 text-ink/70">{t("subtitle")}</p>
      <p className="mt-2 text-sm text-ink/70">
        {t("emailDirect")}{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-forest underline underline-offset-2 hover:text-rust"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {reasons.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => selectReason(r.key, r.starter)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              reason === r.key
                ? "border-rust bg-rust text-cream"
                : "border-forest/20 text-forest hover:border-forest/50"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-forest">{t("name")}</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-forest/25 bg-parchment px-3 py-2 text-sm text-ink outline-none focus:border-halo"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-forest">{t("email")}</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-forest/25 bg-parchment px-3 py-2 text-sm text-ink outline-none focus:border-halo"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-forest">{t("message")}</label>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-forest/25 bg-parchment px-3 py-2 text-sm text-ink outline-none focus:border-halo"
          />
        </div>

        {status === "success" && (
          <p className="text-sm font-medium text-forest">{t("success")}</p>
        )}
        {status === "error" && <p className="text-sm text-rust">{t("error")}</p>}

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-rust px-8 py-3 text-sm font-semibold text-cream transition hover:bg-rust-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? t("sending") : t("send")}
        </button>
      </form>
    </div>
  );
}
