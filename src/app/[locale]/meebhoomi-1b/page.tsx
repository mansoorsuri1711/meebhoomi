import Image from "next/image";
import Script from "next/script";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import RelatedGuides from "@/components/RelatedGuides";
import { Link } from "@/i18n/navigation";
import { requireLocale } from "@/i18n/locale";
import { appVars, fillAppVars, hreflangLanguages, localeUrl } from "@/lib/i18n-format";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import {
  APP,
  HERO_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const url = localeUrl(locale, "/meebhoomi-1b");

  return {
    title: t("downloadTitle"),
    description: t("downloadDescription"),
    alternates: {
      canonical: url,
      languages: hreflangLanguages("/meebhoomi-1b"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    openGraph: {
      title: t("downloadTitle"),
      description: t("downloadDescription"),
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: HERO_IMAGE, width: 512, height: 512, alt: t("downloadTitle") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("downloadTitle"),
      description: t("downloadDescription"),
      images: [HERO_IMAGE],
    },
  };
}

export default async function Meebhoomi1BPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Download");
  const tn = await getTranslations("Nav");
  const tc = await getTranslations("Common");
  const th = await getTranslations("Home");
  const pageUrl = localeUrl(locale, "/meebhoomi-1b");

  const installSteps = (t.raw("installSteps") as string[]).map(fillAppVars);
  const iosSteps = t.raw("iosSteps") as string[];

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t("h1"),
        description: t("intro", appVars),
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: HERO_IMAGE,
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "HowTo",
        name: t("installTitle"),
        description: t("installTitle"),
        totalTime: "PT10M",
        estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "0" },
        step: installSteps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: text.split(".")[0],
          text,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="download-page-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <article className="min-h-screen bg-primary py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { label: tc("breadcrumbsHome"), href: "/" },
              { label: tn("oneB") },
            ]}
          />

          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">{t("h1")}</h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">{t("intro", appVars)}</p>
          </header>

          <div
            className="flex flex-col sm:flex-row sm:items-center justify-center gap-3 bg-secondary rounded-2xl px-5 py-4 border border-slate-200 mb-10"
            aria-label={`Rated ${APP.ratingValue} out of 5 from ${APP.ratingCountDisplay} ratings`}
          >
            <div className="flex items-center gap-2 justify-center">
              <span className="text-accent text-xl" aria-hidden="true">
                ★★★★☆
              </span>
              <span className="text-ink text-2xl font-bold">{APP.ratingValue}</span>
            </div>
            <div className="text-muted text-center sm:text-left text-sm sm:text-base">
              <span className="text-ink font-semibold">{APP.ratingCountDisplay}</span>{" "}
              {tc("ratings")}
              <span className="mx-2 text-slate-400">·</span>
              {tc("portalBadge")}
            </div>
          </div>

          <div className="mb-10 -mx-2 sm:mx-0 overflow-x-auto">
            <Image
              src="/ROR1b-Report.webp"
              alt="Meebhoomi AP 1B Record of Rights sample report"
              title={t("h1")}
              width={1200}
              height={700}
              className="object-contain drop-shadow-xl w-full min-w-[640px] sm:min-w-0 h-auto rounded-2xl border border-slate-200 bg-white"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          <section
            id="portal-cta"
            className="bg-secondary rounded-2xl p-8 mb-10 text-center border border-sky/40"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-accent mb-4">{t("ctaTitle")}</h2>
            <p className="text-muted mb-6 max-w-xl mx-auto">{t("ctaText")}</p>
            <DownloadButton label={tn("openPortal")} />
            <p className="text-slate-500 text-sm mt-4">
              {APP.packageId} · {APP.os} · {tc("free")}
            </p>
          </section>

          <section className="bg-white rounded-2xl p-8 mb-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-accent mb-6">{t("infoTitle")}</h2>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <tbody className="divide-y divide-slate-200 text-ink">
                  {[
                    [th("table.appName"), APP.displayName],
                    [th("table.package"), APP.packageId],
                    [th("table.category"), APP.category],
                    [th("table.version"), `${APP.version} (${APP.versionAlt})`],
                    [th("table.size"), APP.fileSize],
                    [th("table.os"), `${APP.os} — ${APP.osNote}`],
                    [th("table.price"), tc("free")],
                    [
                      th("table.rating"),
                      `${APP.ratingValue} / 5 · ${APP.ratingCountDisplay} ${tc("ratings")} · ${tc("portalBadge")}`,
                    ],
                  ].map(([label, value], i) => (
                    <tr key={label} className={i % 2 === 0 ? "bg-secondary/50" : "bg-white"}>
                      <td className="py-3 px-5 font-medium">{label}</td>
                      <td className="py-3 px-5">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 mb-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-accent mb-6">{t("installTitle")}</h2>
            <ol className="space-y-5 text-muted list-decimal list-inside leading-relaxed">
              {installSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-slate-500 text-sm mt-6">
              <Link href="/village-map" className="text-accent hover:underline">
                {tn("villageMap")}
              </Link>
            </p>
          </section>

          <section id="related-adangal" className="bg-white rounded-2xl p-8 mb-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-accent mb-6">{t("iosTitle")}</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>{t("iosIntro")}</p>
              <ul className="list-disc pl-6 space-y-2">
                {iosSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p>
                <Link href="/village-map" className="text-accent hover:underline">
                  {tn("villageMap")}
                </Link>
              </p>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 mb-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-accent mb-4">{t("afterTitle")}</h2>
            <p className="text-muted leading-relaxed">{t("afterP")}</p>
          </section>

          <section className="bg-white rounded-2xl p-8 mb-10 text-center border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-accent mb-4">{t("againTitle")}</h2>
            <DownloadButton label={tn("openPortal")} />
          </section>

          <RelatedGuides
            className="mb-4"
            links={["/meebhoomi-adangal", "/village-map", "/webland-ap", "/bhu-naksha-ap", "/"]}
          />
        </div>
      </article>
    </>
  );
}
