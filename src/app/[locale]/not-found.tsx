import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE_NAME } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const t = await getTranslations({ locale: "en", namespace: "Meta" });
    const tn = await getTranslations({ locale: "en", namespace: "NotFound" });
    return {
      title: t("notFoundTitle"),
      description: tn("text"),
      robots: { index: false, follow: true },
    };
  } catch {
    return {
      title: `Page Not Found – ${SITE_NAME}`,
      robots: { index: false, follow: true },
    };
  }
}

export default async function NotFound() {
  try {
    const t = await getTranslations({ locale: "en", namespace: "NotFound" });
    const tn = await getTranslations({ locale: "en", namespace: "Nav" });

    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-accent">{t("title")}</h1>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-ink">{t("heading")}</h2>
        <p className="text-lg mb-8 text-muted max-w-lg mx-auto">{t("text")}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="bg-accent hover:brightness-95 text-white font-bold py-3 px-8 rounded-full inline-flex items-center transition-all shadow-lg hover:shadow-xl"
          >
            {t("home")}
          </Link>
          <Link href="/meebhoomi-1b" className="text-accent hover:underline font-semibold">
            {tn("oneB")}
          </Link>
          <Link href="/blog" className="text-accent hover:underline font-semibold">
            {tn("blog")}
          </Link>
        </div>
      </div>
    );
  } catch {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-accent">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-ink">Page Not Found</h2>
        <p className="text-lg mb-8 text-muted max-w-lg mx-auto">
          The page you are looking for may have moved. Return to the Meebhoomi AP guide home.
        </p>
        <Link
          href="/"
          className="bg-accent hover:brightness-95 text-white font-bold py-3 px-8 rounded-full inline-flex items-center transition-all shadow-lg hover:shadow-xl"
        >
          Back to Home
        </Link>
      </div>
    );
  }
}
