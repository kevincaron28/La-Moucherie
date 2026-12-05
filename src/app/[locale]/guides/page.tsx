import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { GUIDES } from "@/lib/guides";
import { say } from "@/lib/insect-articles";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Guides" });
  return { title: t("title"), description: t("metaDescription") };
}

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Guides");

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-rust">
        {t("kicker")}
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-forest sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-ink/80">{t("intro")}</p>

      <ul className="mt-10 space-y-6">
        {GUIDES.map((g) => (
          <li key={g.slug} className="rounded-2xl border border-forest/15 bg-cream/40 p-6">
            <h2 className="font-display text-xl font-semibold text-forest">
              <Link href={`/guides/${g.slug}`} className="hover:text-rust">
                {say(g.title, locale)}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-ink/75">{say(g.metaDescription, locale)}</p>
            <Link
              href={`/guides/${g.slug}`}
              className="mt-4 inline-block text-sm font-medium text-rust underline underline-offset-2 hover:text-rust-dark"
            >
              {t("read")}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-ink/70">
        <Link href="/hatches" className="font-medium text-rust underline underline-offset-2 hover:text-rust-dark">
          {t("related")}
        </Link>
      </p>
    </div>
  );
}
