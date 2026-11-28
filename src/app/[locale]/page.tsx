import Image from "next/image";
import Script from "next/script";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import DownloadButton from "@/components/DownloadButton";
import ImportantLinks from "@/components/ImportantLinks";
import LandValueCalculator from "@/components/LandValueCalculator";
import PhoneFrame from "@/components/PhoneFrame";
import { Link } from "@/i18n/navigation";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import { requireLocale } from "@/i18n/locale";
import { fillAppVars, hreflangLanguages, localeUrl, stripRichTags } from "@/lib/i18n-format";
import {
  APP,
    HERO_IMAGE,
  LOGO_IMAGE,
  OG_IMAGE,
  PINS,
  SITE_NAME,
  SITE_ORIGIN,
  SUPPORT_EMAIL,
} from "@/lib/site";
import { ASSETS, HIGHLIGHT_ICONS, LANDSCAPE_SHOTS } from "@/lib/assets";
import { BLOG_POSTS, blogCopy } from "@/lib/blog-posts";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const url = localeUrl(locale, "/");

  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
    alternates: {
      canonical: url,
      languages: hreflangLanguages("/"),
    },
    openGraph: {
      title: t("homeTitle"),
      description: t("homeDescription"),
      url,
      siteName: SITE_NAME,
      locale,
      type: "website",
      images: [
        { url: HERO_IMAGE, width: 512, height: 512, alt: SITE_NAME },
        { url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [HERO_IMAGE, OG_IMAGE],
    },
  };
}

export default async function Home({ params }: PageProps) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);

  const t = await getTranslations("Home");
  const tc = await getTranslations("Common");
  const tn = await getTranslations("Nav");
  const tb = await getTranslations("Blog");
  const pageUrl = localeUrl(locale, "/");

  type Faq = { q: string; a: string };
  type Feature = { title: string; text: string };
  type Trouble = { title: string; text: string };

  const faqs = (t.raw("faqs") as Faq[]).map((f) => ({
    q: fillAppVars(f.q),
    a: fillAppVars(f.a),
  }));
  const features = (t.raw("features") as Feature[]).map((f) => ({
    title: fillAppVars(f.title),
    text: fillAppVars(f.text),
  }));
  const tips = (t.raw("tips") as string[]).map(fillAppVars);
  const pros = (t.raw("pros") as string[]).map(fillAppVars);
  const cons = (t.raw("cons") as string[]).map(fillAppVars);
  const installSteps = (t.raw("installSteps") as string[]).map(fillAppVars);
  const reqAndroid = (t.raw("reqAndroid") as string[]).map(fillAppVars);
  const reqIos = t.raw("reqIos") as string[];
  const reqWin = t.raw("reqWin") as string[];
  const trouble = (t.raw("trouble") as Trouble[]).map((item) => ({
    title: fillAppVars(item.title),
    text: fillAppVars(item.text),
  }));
  const gameModes = (t.raw("gameModes") as { title: string; text: string }[] | undefined) ?? [];
  const landDetails = (t.raw("landDetails") as string[]) ?? [];
  const applicationDetails = (t.raw("applicationDetails") as string[]) ?? [];
  type HowtoSection = { id: string; title: string; steps: string[]; href: string };
  const howtoSections = ((t.raw("howtoSections") as HowtoSection[]) ?? []).map((section) => ({
    ...section,
    title: fillAppVars(section.title),
    steps: section.steps.map(fillAppVars),
  }));
  const latestPosts = BLOG_POSTS.slice(0, 4);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: pageUrl,
        name: SITE_NAME,
        description: stripRichTags(t("intro")),
        inLanguage: locale,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: t("h1"),
        description: fillAppVars(t("subtitle")),
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": `${SITE_ORIGIN}/#service` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "#what-is-meebhoomi",
            "#services",
            "#features",
            "#how-to-check-records",
            "#faq",
          ],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: HERO_IMAGE,
          width: 512,
          height: 512,
          name: SITE_NAME,
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: SITE_NAME,
        url: SITE_ORIGIN,
        logo: {
          "@type": "ImageObject",
          url: LOGO_IMAGE,
          width: 512,
          height: 512,
          ...imageObjectLicensing,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: SUPPORT_EMAIL,
          contactType: "Customer Support",
        },
      },
      {
        "@type": "GovernmentService",
        "@id": `${SITE_ORIGIN}/#service`,
        name: APP.name,
        alternateName: [APP.displayName, "మీ భూమి", "Mee Bhoomi"],
        serviceType: "Land records viewing",
        description: stripRichTags(t("whatP1")),
        provider: {
          "@type": "GovernmentOrganization",
          name: "Government of Andhra Pradesh — Revenue Department",
        },
        areaServed: { "@type": "State", name: "Andhra Pradesh" },
        url: "https://meebhoomi.ap.gov.in/",
        isRelatedTo: { "@id": `${SITE_ORIGIN}/#website` },
      },
      {
        "@type": "HowTo",
        name: t("installTitle"),
        description: t("installTitle"),
        totalTime: "PT10M",
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: "INR",
          value: "0",
        },
        step: installSteps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: text.split(".")[0],
          text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto" style={{ minHeight: "400px" }}>
        <div className="md:flex md:items-start md:justify-between md:space-x-12 lg:space-x-20">
          <div className="md:w-1/2 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="text-ink">{t("h1")}</span>
              </h1>
              <p className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent leading-snug tracking-tight">
                <span className="inline-block whitespace-nowrap">{APP.versionAlt}</span>
                <span className="mx-1.5 text-accent/70" aria-hidden="true">
                  ·
                </span>
                <span className="inline-block whitespace-nowrap">{t("heroMetaLand")}</span>
                <span className="mx-1.5 text-accent/70" aria-hidden="true">
                  ·
                </span>
                <span className="inline-block whitespace-nowrap">{tc("free")}</span>
              </p>
            </div>

            <p className="text-lg text-muted leading-relaxed">
              {t.rich("intro", {
                home: (chunks) => (
                  <Link href="/" className="text-accent font-semibold hover:underline">
                    {chunks}
                  </Link>
                ),
                site: (chunks) => (
                  <Link href="/" className="text-accent font-semibold hover:underline">
                    {chunks}
                  </Link>
                ),
              })}
            </p>

            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-2 bg-secondary rounded-2xl px-5 py-4 border border-slate-200"
              aria-label={`Rated ${APP.ratingValue} out of 5 from ${APP.ratingCountDisplay} ratings`}
            >
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-accent text-xl tracking-tight" aria-hidden="true">
                  ★★★★☆
                </span>
                <span className="text-ink text-2xl font-bold">{APP.ratingValue}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-muted text-sm sm:text-base leading-snug">
                <span className="whitespace-nowrap">
                  <span className="text-ink font-semibold">{APP.ratingCountDisplay}</span>{" "}
                  {tc("ratings")}
                </span>
                {tc("portalBadge")
                  .split("·")
                  .map((part) => part.trim())
                  .filter(Boolean)
                  .map((part) => (
                    <span key={part} className="inline-flex items-center gap-2 whitespace-nowrap">
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span>{part}</span>
                    </span>
                  ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 my-6">
              <a
                href="#important-links"
                className="inline-flex items-center rounded-full border-2 border-accent bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-accent/10 transition-colors"
              >
                {t("importantLinksTitle")}
              </a>
              <a
                href="#land-value-calculator"
                className="inline-flex items-center rounded-full border-2 border-sky bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-sky/10 transition-colors"
              >
                Land value calculator
              </a>
            </div>

            <div className="flex flex-row gap-4 justify-center mt-8 mb-4" style={{ minHeight: "120px" }}>
              <div className="bg-secondary p-6 rounded-2xl text-center flex-1 max-w-[180px] border border-slate-200 shadow-sm" style={{ minHeight: "120px" }}>
                <svg className="w-6 h-6 mb-3 text-accent mx-auto" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <div className="text-ink text-2xl font-bold mb-1">{APP.downloadsDisplay}</div>
                <div className="text-slate-500 text-sm">{tc("downloads")}</div>
              </div>
              <div className="bg-secondary p-6 rounded-2xl text-center flex-1 max-w-[180px] border border-slate-200 shadow-sm" style={{ minHeight: "120px" }}>
                <svg className="w-6 h-6 mb-3 text-accent mx-auto" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <div className="text-ink text-2xl font-bold mb-1">{APP.ratingValue}</div>
                <div className="text-slate-500 text-sm">{tc("ratings")}</div>
              </div>
              <div className="bg-secondary p-6 rounded-2xl text-center flex-1 max-w-[180px] border border-slate-200 shadow-sm" style={{ minHeight: "120px" }}>
                <svg className="w-6 h-6 mb-3 text-accent mx-auto" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                </svg>
                <div className="text-ink text-2xl font-bold mb-1">{tc("free")}</div>
                <div className="text-slate-500 text-sm">{tc("appSize")}</div>
              </div>
            </div>

            <p className="text-slate-500 text-sm text-center italic">{t("portalNote")}</p>
          </div>

          <figure className="mt-8 md:mt-0 md:w-1/2 flex justify-center md:justify-end">
            <Image
              src="/meebhoomi-ap-icon.webp"
              alt="Meebhoomi AP icon — Andhra Pradesh land records guide"
              title={t("h1")}
              width={512}
              height={512}
              className="object-contain drop-shadow-2xl w-[220px] h-[220px] md:w-[300px] md:h-[300px]"
              priority
              fetchPriority="high"
              quality={90}
              sizes="(max-width: 768px) 220px, 300px"
            />
          </figure>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <ImportantLinks title={t("importantLinksTitle")} />
      </section>

      <section className="py-4 px-4 md:px-8 max-w-7xl mx-auto mb-8">
        <LandValueCalculator
          title={t("calculatorTitle")}
          subtitle={t("calculatorSubtitle")}
          disclaimer={t("calculatorDisclaimer")}
        />
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="portal-details">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">{t("tableTitle")}</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <tbody className="divide-y divide-slate-200">
                {[
                  [t("table.appName"), APP.displayName],
                  [t("table.package"), APP.packageId],
                  [t("table.category"), APP.category],
                  [t("table.version"), `${APP.version} (${APP.versionAlt})`],
                  [t("table.size"), APP.fileSize],
                  [t("table.os"), `${APP.os} — ${APP.osNote}`],
                  [t("table.price"), tc("free")],
                  [
                    t("table.rating"),
                    `${APP.ratingValue} / 5 (${APP.ratingCountDisplay} ${tc("ratings")}) · ${tc("portalBadge")}`,
                  ],
                  [t("table.update"), APP.updated],
                  [t("table.season"), APP.season],
                ].map(([label, value], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-secondary/50" : "bg-white"}>
                    <td className="py-4 px-6 font-medium text-ink">{label}</td>
                    <td className="py-4 px-6 text-ink">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="what-is-meebhoomi" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
            <Image
              src={ASSETS.apkIcon}
              alt={t("whatTitle")}
              width={160}
              height={160}
              className="object-contain w-32 h-32 md:w-40 md:h-40 flex-shrink-0"
            />
            <h2 className="text-3xl font-bold text-accent">{t("whatTitle")}</h2>
          </div>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              {t.rich("whatP1", {
                home: (chunks) => (
                  <Link href="/" className="text-accent font-semibold hover:underline">
                    {chunks}
                  </Link>
                ),
                oneb: (chunks) => (
                  <Link href="/meebhoomi-1b" className="text-accent font-semibold hover:underline">
                    {chunks}
                  </Link>
                ),
                adangal: (chunks) => (
                  <Link
                    href="/meebhoomi-adangal"
                    className="text-accent font-semibold hover:underline"
                  >
                    {chunks}
                  </Link>
                ),
                maps: (chunks) => (
                  <Link href="/village-map" className="text-accent font-semibold hover:underline">
                    {chunks}
                  </Link>
                ),
              })}
            </p>
            <p>{t("whatP2")}</p>
            <p>{t("whatP3")}</p>
          </div>
        </div>
      </section>

      <section id="why-meebhoomi" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("whyTitle")}</h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>{t("whyP1")}</p>
            <h3 className="text-xl font-semibold text-ink">{t("privateServerAdv1Title")}</h3>
            <p>{t("privateServerAdv1")}</p>
            <h3 className="text-xl font-semibold text-ink">{t("privateServerAdv2Title")}</h3>
            <p>{t("privateServerAdv2")}</p>
            <h3 className="text-xl font-semibold text-ink">{t("privateServerAdv3Title")}</h3>
            <p>{t("privateServerAdv3")}</p>
            <p className="text-accent border-l-4 border-accent pl-4">{t("officialNote")}</p>
          </div>
        </div>
      </section>

      <section id="services" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent text-center">{t("servicesTitle")}</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-secondary rounded-2xl p-6 md:p-8 border border-accent/40 text-center">
              <div className="mb-5 flex justify-center">
                <Image
                  src="/meebhoomi-ap-icon.webp"
                  alt={t("service1BTitle")}
                  width={280}
                  height={280}
                  className="object-contain w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56"
                />
              </div>
              <h3 className="text-xl font-semibold text-ink mb-3">{t("service1BTitle")}</h3>
              <p className="text-muted leading-relaxed text-left">{t("service1BP")}</p>
              <Link
                href="/meebhoomi-1b"
                className="inline-flex mt-5 px-5 py-2.5 rounded-full border-2 border-accent text-ink font-semibold hover:bg-accent/10 transition-all"
              >
                {tn("oneB")} →
              </Link>
            </div>
            <div className="bg-secondary rounded-2xl p-6 md:p-8 border border-sky/40 text-center">
              <div className="mb-5 flex justify-center rounded-xl bg-white/70 p-3 sm:p-4">
                <Image
                  src={ASSETS.infinity}
                  alt={t("serviceAdangalTitle")}
                  width={480}
                  height={360}
                  className="object-contain w-full max-w-sm h-44 sm:h-52 md:h-56 rounded-lg"
                />
              </div>
              <h3 className="text-xl font-semibold text-ink mb-3">{t("serviceAdangalTitle")}</h3>
              <p className="text-muted leading-relaxed text-left">{t("serviceAdangalP")}</p>
              <Link
                href="/meebhoomi-adangal"
                className="inline-flex mt-5 px-5 py-2.5 rounded-full border-2 border-sky text-ink font-semibold hover:bg-sky/10 transition-all"
              >
                {tn("adangal")} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="more-services" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-xl p-6 md:p-10 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-4 text-accent text-center">{t("moreServicesTitle")}</h2>
          <p className="text-muted text-center max-w-3xl mx-auto mb-10 leading-relaxed">{t("pinsIntro")}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 items-end">
            {PINS.filter((pin) => pin.mobile).map((pin) => (
              <div key={pin.id} className="text-center">
                <PhoneFrame src={pin.image} alt={pin.alt} size="md" className="mb-4" />
                <h3 className="text-ink font-semibold text-sm md:text-base">{pin.name}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center px-6 py-3 rounded-full border-2 border-accent text-ink font-semibold hover:bg-accent/10 transition-all"
            >
              {t("pinsCta")} →
            </Link>
          </div>
        </div>
      </section>

      <section id="report-screenshots" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-xl p-6 md:p-10 bg-white border border-slate-200 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-accent text-center mb-3">
            {t("reportsTitle")}
          </h2>
          <p className="text-muted text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            {t("reportsIntro")}
          </p>
          <div className="space-y-8">
            {LANDSCAPE_SHOTS.map((shot) => (
              <figure key={shot.src} className="w-full">
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-secondary p-2 md:p-4 shadow-sm">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1200}
                    height={700}
                    className="w-full h-auto min-w-[640px] md:min-w-0 object-contain rounded-xl"
                    sizes="(max-width: 768px) 100vw, 1120px"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm font-medium text-ink">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-xl p-6 md:p-10 bg-secondary border border-slate-200">
          <h2 className="text-3xl font-bold mb-10 text-accent text-center">
            {t("highlightsTitle")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 items-end">
            {(t.raw("highlights") as { title: string; text: string }[]).map((item, i) => {
              const icon = HIGHLIGHT_ICONS[i];
              return (
                <div key={item.title} className="text-center px-2">
                  {icon.mobile ? (
                    <PhoneFrame src={icon.src} alt={item.title} size="lg" className="mb-5" />
                  ) : (
                    <div className="mb-5 mx-auto flex h-[168px] w-[168px] items-center justify-center">
                      <Image
                        src={icon.src}
                        alt={item.title}
                        width={168}
                        height={168}
                        className="object-contain w-[140px] h-[140px] drop-shadow-md"
                        sizes="140px"
                      />
                    </div>
                  )}
                  <h3 className="text-ink font-bold uppercase tracking-wide text-sm md:text-base mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
          {features.length > 0 && (
            <ul className="mt-10 space-y-3 text-muted border-t border-slate-200 pt-8">
              {features.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong className="text-ink">{f.title}:</strong> {f.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {gameModes.length > 0 && (
        <section id="game-modes" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <h2 className="text-3xl font-bold mb-8 text-accent">{t("gameModesTitle")}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameModes.map((mode) => (
                <div key={mode.title} className="bg-secondary rounded-xl p-5 border border-slate-200">
                  <h3 className="text-lg font-semibold text-ink mb-2">{mode.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{mode.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="what-you-need" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("needTitle")}</h2>
          <div className="grid md:grid-cols-3 gap-8 text-muted leading-relaxed">
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("needWebTitle")}</h3>
              <ul className="list-disc pl-5 space-y-2">
                {reqAndroid.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("needDocsTitle")}</h3>
              <ul className="list-disc pl-5 space-y-2">
                {reqIos.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("needTipsTitle")}</h3>
              <ul className="list-disc pl-5 space-y-2">
                {reqWin.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="records-catalog" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("recordsCatalogTitle")}</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("landDetailsTitle")}</h3>
              <ol className="list-decimal pl-5 space-y-2 text-muted">
                {landDetails.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("applicationDetailsTitle")}</h3>
              <ol className="list-decimal pl-5 space-y-2 text-muted">
                {applicationDetails.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-secondary p-5">
              <h3 className="text-lg font-semibold text-ink mb-2">{t("aadhaarBlockTitle")}</h3>
              <p className="text-muted text-sm leading-relaxed mb-3">{t("aadhaarBlockP")}</p>
              <Link href="/blog/meebhoomi-aadhaar-linking-epassbook" className="text-accent font-semibold text-sm hover:underline">
                Aadhaar guide →
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-secondary p-5">
              <h3 className="text-lg font-semibold text-ink mb-2">{t("disputeBlockTitle")}</h3>
              <p className="text-muted text-sm leading-relaxed mb-3">{t("disputeBlockP")}</p>
              <Link href="/blog/meebhoomi-rofr-land-dispute" className="text-accent font-semibold text-sm hover:underline">
                Dispute / ROFR guide →
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-secondary p-5">
              <h3 className="text-lg font-semibold text-ink mb-2">{t("epassbookBlockTitle")}</h3>
              <p className="text-muted text-sm leading-relaxed mb-3">{t("epassbookBlockP")}</p>
              <Link href="/blog/meebhoomi-aadhaar-linking-epassbook" className="text-accent font-semibold text-sm hover:underline">
                E-Passbook guide →
              </Link>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/webland-ap" className="inline-flex rounded-full border-2 border-accent px-5 py-2.5 text-sm font-semibold text-ink hover:bg-accent/10">
              Webland AP →
            </Link>
            <Link href="/bhu-naksha-ap" className="inline-flex rounded-full border-2 border-sky px-5 py-2.5 text-sm font-semibold text-ink hover:bg-sky/10">
              Bhu Naksha AP →
            </Link>
          </div>
        </div>
      </section>

      <section id="how-to-check-records" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
            <Image
              src={ASSETS.wizard}
              alt={t("howToTitle")}
              width={200}
              height={160}
              className="object-contain w-[160px] h-auto flex-shrink-0 mx-auto md:mx-0 rounded-xl border border-slate-200"
            />
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4 text-accent">{t("howToTitle")}</h2>
              <p className="text-muted mb-6 leading-relaxed">{t("installIntro")}</p>
              <ol className="space-y-3 text-muted list-decimal list-inside">
                {installSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-8 border-t border-slate-200 pt-8">
            {howtoSections.map((section) => (
              <div key={section.id} id={`howto-${section.id}`}>
                <h3 className="text-xl md:text-2xl font-bold text-ink mb-4">{section.title}</h3>
                <ol className="space-y-3 text-muted list-decimal list-inside mb-4">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <Link
                  href={section.href as "/meebhoomi-1b"}
                  className="inline-flex text-accent font-semibold hover:underline"
                >
                  Full guide →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <DownloadButton label={tn("openPortal")} />
          </div>
        </div>
      </section>

      <section id="create-account-login" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("accountTitle")}</h2>
          <p className="text-muted leading-relaxed">{t("accountP")}</p>
        </div>
      </section>

      <section id="tips" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("tipsTitle")}</h2>
          <ul className="list-disc pl-6 space-y-3 text-muted">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pros-cons" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">
            {t("prosTitle")} &amp; {t("consTitle")}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("prosTitle")}</h3>
              <ul className="space-y-2 text-muted list-disc pl-6">
                {pros.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink mb-4">{t("consTitle")}</h3>
              <ul className="space-y-2 text-muted list-disc pl-6">
                {cons.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-6 items-center mb-6">
            <Image
              src={ASSETS.emote}
              alt={t("safetyTitle")}
              width={96}
              height={96}
              className="object-contain w-20 h-20"
            />
            <h2 className="text-3xl font-bold text-accent">{t("safetyTitle")}</h2>
          </div>
          <p className="text-muted leading-relaxed">{t("safetyP")}</p>
          <p className="text-muted mt-4">
            <Link href="/disclaimer" className="text-accent hover:underline">
              Disclaimer
            </Link>
            {" · "}
            <Link href="/privacy-policy" className="text-accent hover:underline">
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/blog/how-to-check-land-details-in-ap" className="text-accent hover:underline">
              {tb("readMore")}
            </Link>
          </p>
        </div>
      </section>

      <section id="troubleshooting" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("troubleTitle")}</h2>
          <div className="space-y-4 text-muted">
            {trouble.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold text-ink mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="blog-preview" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-accent">{t("blogPreviewTitle")}</h2>
            <Link href="/blog" className="text-accent font-semibold hover:underline">
              {tb("readMore")} →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}` as "/blog/how-to-check-land-details-in-ap"}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:border-accent/40 transition-colors"
              >
                <h3 className="text-lg font-semibold text-ink mb-2">
                  {blogCopy(post.title, locale)}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {blogCopy(post.excerpt, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("supportTitle")}</h2>
          <p className="text-muted leading-relaxed">
            {t("supportP1")}{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent hover:underline">
              {SUPPORT_EMAIL}
            </a>
            {" · "}
            <Link href="/contact" className="text-accent hover:underline">
              Contact
            </Link>
          </p>
        </div>
      </section>

      <section id="faq" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-accent">{t("faqTitle")}</h2>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group bg-secondary rounded-xl border border-slate-200 open:border-accent/40"
              >
                <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-ink flex justify-between items-center gap-4">
                  <span>{item.q}</span>
                  <span className="text-accent group-open:rotate-45 transition-transform text-2xl leading-none">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-muted leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="closing-cta" className="py-12 px-4 md:px-8 max-w-7xl mx-auto mb-8">
        <div className="bg-secondary rounded-xl p-8 text-center border border-accent/30">
          <div className="flex justify-center gap-3 mb-6 flex-wrap">
            <Image
              src="/meebhoomi-ap-icon.webp"
              alt="Meebhoomi AP"
              width={64}
              height={64}
              className="object-contain w-14 h-14"
            />
            {PINS.filter((pin) => pin.mobile).slice(0, 3).map((pin) => (
              <Image
                key={pin.id}
                src={pin.image}
                alt={pin.alt}
                width={64}
                height={64}
                className="object-contain w-14 h-14 rounded-lg"
              />
            ))}
          </div>
          <h2 className="text-3xl font-bold mb-4 text-accent">{t("ctaTitle")}</h2>
          <p className="text-muted max-w-2xl mx-auto mb-8 leading-relaxed">{t("ctaText")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <DownloadButton
              className="min-h-[3.75rem] min-w-[17rem] justify-center"
              label={tn("openPortal")}
            />
            <Link
              href="/village-map"
              className="inline-flex items-center justify-center min-h-[3.75rem] min-w-[17rem] px-8 py-4 text-lg rounded-full border-2 border-sky bg-white text-ink font-semibold hover:bg-sky/10 shadow-sm transition-all"
            >
              {tn("villageMap")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
