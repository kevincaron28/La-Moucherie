import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SPECIES_SLUGS } from "@/lib/angling";
import { INSECT_ARTICLES } from "@/lib/insect-articles";
import { GUIDES } from "@/lib/guides";
import { routing } from "@/i18n/routing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lamoucherie.ca").replace(/\/$/, "");
  const now = new Date();

  // Static marketing routes
  const staticPaths = [
    "",
    "/shop",
    "/shop/water",
    "/hatches",
    "/guides",
    "/about",
    "/contact",
    "/faq",
    "/shipping",
    "/privacy",
  ];
  const staticEntries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      staticEntries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" || path === "/shop" ? "daily" : "weekly",
        priority: path === "" ? 1.0 : 0.8,
      });
    }
  }

  // Active Products
  const products = await prisma.product.findMany({
    where: { active: true },
    select: { slug: true, updatedAt: true },
  });

  const productEntries: MetadataRoute.Sitemap = [];
  for (const p of products) {
    for (const locale of routing.locales) {
      productEntries.push({
        url: `${baseUrl}/${locale}/shop/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  }

  // Species landing pages
  const speciesEntries: MetadataRoute.Sitemap = [];
  for (const slug of Object.values(SPECIES_SLUGS)) {
    for (const locale of routing.locales) {
      speciesEntries.push({
        url: `${baseUrl}/${locale}/shop/species/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  // Per-insect entomology pages. High priority on purpose: these are the pages
  // most likely to be found cold in search, by someone who has never heard of
  // the shop.
  const insectEntries: MetadataRoute.Sitemap = [];
  for (const article of INSECT_ARTICLES) {
    for (const locale of routing.locales) {
      insectEntries.push({
        url: `${baseUrl}/${locale}/hatches/${article.hatchId}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  // Editorial guides
  const guideEntries: MetadataRoute.Sitemap = [];
  for (const g of GUIDES) {
    for (const locale of routing.locales) {
      guideEntries.push({
        url: `${baseUrl}/${locale}/guides/${g.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  // Named water pages are left out on purpose: they are noindex (a short
  // description and a product grid is thin content). Pages marked noindex
  // (reports, catches, finder, wholesale, ambassadors) are left out too.

  return [
    ...staticEntries,
    ...productEntries,
    ...speciesEntries,
    ...insectEntries,
    ...guideEntries,
  ];
}
