import Image from "next/image";
import Script from "next/script";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import RelatedGuides from "@/components/RelatedGuides";
import { Link } from "@/i18n/navigation";
import { requireLocale } from "@/i18n/locale";
import { fillAppVars, hreflangLanguages, localeUrl } from "@/lib/i18n-format";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import {
  HERO_IMAGE,
  OFFICIAL_PORTAL_URL,
  SITE_NAME,
  SITE_ORIGIN,
  WEBLAND_LOGIN_URL,
} from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const PATH = "/webland-ap" as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const url = localeUrl(locale, PATH);

  return {
    title: t("weblandTitle"),
    description: t("weblandDescription"),
    alternates: {
      canonical: url,
      languages: hreflangLanguages(PATH),
    },
    openGraph: {
      title: t("weblandTitle"),
      description: t("weblandDescription"),
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: HERO_IMAGE, width: 512, height: 512, alt: t("weblandTitle") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("weblandTitle"),
      description: t("weblandDescription"),
      images: [HERO_IMAGE],
    },
  };
}

export default async function WeblandPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Webland");
  const tn = await getTranslations("Nav");
  const tc = await getTranslations("Common");
  const pageUrl = localeUrl(locale, PATH);

  const req = (t.raw("req") as string[]).map(fillAppVars);
  const steps = (t.raw("steps") as string[]).map(fillAppVars);
  const services = (t.raw("services") as string[]).map(fillAppVars);
  const tips = (t.raw("tips") as string[]).map(fillAppVars);
  const problems = (
    t.raw("problems") as Array<{ title: string; text: string }>
  ).map((p) => ({
    title: fillAppVars(p.title),
    text: fillAppVars(p.text),
  }));
  const faqs = (t.raw("faqs") as Array<{ q: string; a: string }>).map((f) => ({
    q: fillAppVars(f.q),
    a: fillAppVars(f.a),
  }));

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t("h1"),
        description: t("intro"),
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/meebhoomi.ap_.gov_.in_.webp`,
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "HowTo",
        name: t("stepsTitle"),
        description: t("intro"),
        totalTime: "PT15M",
        step: steps.map((text, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: text.split(".")[0],
          text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const card =
    "bg-white rounded-2xl p-8 mb-10 border border-slate-200 shadow-sm";
  const h2 = "text-2xl md:text-3xl font-bold text-accent mb-6";

  return (
    <>
      <Script
        id="webland-page-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <article className="min-h-screen bg-primary py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { label: tc("breadcrumbsHome"), href: "/" },
              { label: tn("webland") },
            ]}
          />

          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4">{t("h1")}</h1>
            <p className="text-lg text-muted max-w-2xl mx-auto">{t("intro")}</p>
          </header>

          <div className="flex justify-center mb-10">
            <Image
              src="/meebhoomi.ap_.gov_.in_.webp"
              alt={t("h1")}
              title={t("h1")}
              width={480}
              height={300}
              className="object-contain rounded-xl h-auto w-auto max-w-full"
              priority
            />
          </div>

          <section className={card}>
            <h2 className={h2}>{t("whyTitle")}</h2>
            <p className="text-muted leading-relaxed">{t("whyP")}</p>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("loginTitle")}</h2>
            <p className="text-muted leading-relaxed mb-4">{t("loginP")}</p>
            <p>
              <a
                href={WEBLAND_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline break-all"
              >
                {WEBLAND_LOGIN_URL}
              </a>
            </p>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("whoTitle")}</h2>
            <p className="text-muted leading-relaxed">{t("whoP")}</p>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("reqTitle")}</h2>
            <ul className="space-y-3 text-muted list-disc pl-6">
              {req.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("stepsTitle")}</h2>
            <ol className="space-y-5 text-muted list-decimal list-inside leading-relaxed">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("servicesTitle")}</h2>
            <ul className="space-y-3 text-muted list-disc pl-6">
              {services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("tipsTitle")}</h2>
            <ul className="space-y-3 text-muted list-disc pl-6">
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <h2 className={`${h2} !mb-4`}>{t("problemsTitle")}</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              {problems.map((p) => (
                <p key={p.title}>
                  <strong className="text-ink">{p.title}:</strong> {p.text}
                </p>
              ))}
            </div>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("portalTitle")}</h2>
            <p className="text-muted leading-relaxed mb-4">{t("portalP")}</p>
            <a
              href={OFFICIAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {t("portalLink")}
            </a>
          </section>

          <section className={card}>
            <h2 className={h2}>{t("faqTitle")}</h2>
            <div className="space-y-5">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-semibold text-ink mb-1">{f.q}</h3>
                  <p className="text-muted leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary rounded-2xl p-8 mb-10 text-center border border-accent/30">
            <h2 className="text-2xl font-bold text-accent mb-4">{t("ctaTitle")}</h2>
            <p className="text-muted mb-6 max-w-xl mx-auto">{t("ctaText")}</p>
            <div className="flex flex-col items-center gap-4">
              <DownloadButton label={t("ctaLogin")} href={WEBLAND_LOGIN_URL} />
              <Link href="/meebhoomi-1b" className="text-accent hover:underline font-semibold">
                {t("ctaGuide")}
              </Link>
            </div>
          </section>

          <RelatedGuides
            className="mb-4"
            links={["/meebhoomi-1b", "/meebhoomi-adangal", "/village-map", "/bhu-naksha-ap", "/"]}
          />
        </div>
      </article>
    </>
  );
}
