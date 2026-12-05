import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { GUIDES, guideFor } from "@/lib/guides";
import { say } from "@/lib/insect-articles";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => GUIDES.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = guideFor(slug);
  if (!guide) return {};
  return {
    title: say(guide.title, locale),
    description: say(guide.metaDescription, locale),
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const guide = guideFor(slug);
  if (!guide) notFound();
  const t = await getTranslations("Guides");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: say(guide.title, locale),
    description: say(guide.metaDescription, locale),
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    publisher: { "@type": "Organization", name: "La Moucherie" },
  };
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/guides" className="text-sm font-medium text-forest/70 hover:text-rust">
        &larr; {t("back")}
      </Link>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-forest sm:text-4xl">
        {say(guide.title, locale)}
      </h1>
      <p className="mt-8 text-lg leading-relaxed text-ink/80">{say(guide.intro, locale)}</p>

      {guide.sections.map((s, i) => (
        <section key={i} className="mt-10">
          <h2 className="font-display text-xl font-semibold text-forest">
            {say(s.heading, locale)}
          </h2>
          {s.paragraphs.map((p, j) => (
            <p key={j} className="mt-4 leading-relaxed text-ink/80">
              {say(p, locale)}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-14 border-t border-forest/15 pt-8">
        <h2 className="font-display text-lg font-semibold text-forest">{t("more")}</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/75">
          {others.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="font-medium text-rust underline underline-offset-2 hover:text-rust-dark"
              >
                {say(g.title, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
