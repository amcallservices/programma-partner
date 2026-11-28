import type { Metadata } from "next";
import { getSite } from "@/lib/sites";
import { SITE_URL } from "@/lib/siteUrl";

/** Anteprima social dei link dei partner: logo, nome e slogan del sito sponsorizzato. `base` è "go" o "r". */
export function goMetadata(params: { code: string; site: string }, base: "go" | "r"): Metadata {
  const site = getSite(params.site);
  if (!site) return { robots: { index: false, follow: false } };
  const title = `${site.name}: ${site.headline}`;
  const description = site.pitch;
  const image = `${SITE_URL}/og/${site.key}.png`;
  const url = `${SITE_URL}/${base}/${encodeURIComponent(params.code)}/${site.key}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: { title, description, url, type: "website", siteName: site.name, images: [{ url: image, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
