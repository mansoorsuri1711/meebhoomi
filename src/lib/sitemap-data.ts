import { defaultLocale, locales } from "@/i18n/config";
import { localeUrl } from "@/lib/i18n-format";
import { SITE_ORIGIN } from "./site";
import { BLOG_POSTS } from "./blog-posts";

export type SitemapPage = {
  path: string;
  lastMod: string;
  changeFreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: Array<{ loc: string; title: string; caption: string }>;
};

const today = () => new Date().toISOString().split("T")[0];

type BasePage = Omit<SitemapPage, "path"> & { path: string };

const BASE_PAGES: BasePage[] = [
  {
    path: "/",
    lastMod: today(),
    changeFreq: "daily",
    priority: 1.0,
    images: [
      {
        loc: `${SITE_ORIGIN}/meebhoomi-ap.webp`,
        title: "Meebhoomi AP Logo",
        caption: "Meebhoomi AP Andhra Pradesh land records guide",
      },
      {
        loc: `${SITE_ORIGIN}/mee-bhoomi-ap-official-home-page.webp`,
        title: "Official Meebhoomi Portal",
        caption: "Official Meebhoomi AP government portal homepage screenshot",
      },
      {
        loc: `${SITE_ORIGIN}/ROR1b-Report.webp`,
        title: "Meebhoomi 1B ROR Report",
        caption: "Sample Meebhoomi AP 1B Record of Rights report",
      },
      {
        loc: `${SITE_ORIGIN}/feature/og-image.webp`,
        title: "Meebhoomi OG Image",
        caption: "meebhoomi.org social sharing image",
      },
    ],
  },
  {
    path: "/meebhoomi-1b",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.95,
    images: [
      {
        loc: `${SITE_ORIGIN}/ROR1b-Report.webp`,
        title: "Meebhoomi AP 1B Guide",
        caption: "How to check Meebhoomi 1B ROR land ownership records",
      },
    ],
  },
  {
    path: "/meebhoomi-adangal",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.92,
    images: [
      {
        loc: `${SITE_ORIGIN}/mee-adangala-with-katha-number.webp`,
        title: "Meebhoomi Adangal Guide",
        caption: "How to check Meebhoomi AP Adangal with Khata number",
      },
    ],
  },
  {
    path: "/village-map",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.9,
    images: [
      {
        loc: `${SITE_ORIGIN}/Vilage-Map.webp`,
        title: "Meebhoomi Village Map / FMB",
        caption: "Meebhoomi AP village map and FMB guide",
      },
    ],
  },
  {
    path: "/webland-ap",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.88,
    images: [
      {
        loc: `${SITE_ORIGIN}/meebhoomi.ap_.gov_.in_.webp`,
        title: "Webland AP Guide",
        caption: "Webland AP revenue backend versus public Meebhoomi portal",
      },
    ],
  },
  {
    path: "/bhu-naksha-ap",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.88,
    images: [
      {
        loc: `${SITE_ORIGIN}/Vilage-Map.webp`,
        title: "Bhu Naksha AP Guide",
        caption: "Bhu Naksha AP cadastral map and FMB on Meebhoomi",
      },
    ],
  },
  {
    path: "/blog",
    lastMod: today(),
    changeFreq: "weekly",
    priority: 0.85,
  },
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    lastMod: post.updated,
    changeFreq: "monthly" as const,
    priority: 0.8,
    images: [
      {
        loc: `${SITE_ORIGIN}${post.image}`,
        title: post.title.en,
        caption: post.excerpt.en,
      },
    ],
  })),
  {
    path: "/about",
    lastMod: today(),
    changeFreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact",
    lastMod: today(),
    changeFreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/privacy-policy",
    lastMod: today(),
    changeFreq: "yearly",
    priority: 0.4,
  },
  {
    path: "/disclaimer",
    lastMod: today(),
    changeFreq: "yearly",
    priority: 0.4,
  },
];

/** English + Hindi URL set (Hindi prefixed with /hi). */
export const SITEMAP_PAGES: SitemapPage[] = locales.flatMap((locale) =>
  BASE_PAGES.map((page) => {
    const absolute = localeUrl(locale, page.path);
    const path = absolute.replace(SITE_ORIGIN, "") || "/";
    return {
      ...page,
      path,
      // Slightly lower priority for non-default locale mirrors
      priority:
        locale === defaultLocale
          ? page.priority
          : Math.max(0.3, Number((page.priority - 0.05).toFixed(2))),
    };
  })
);

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
