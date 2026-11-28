import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type GuideHref =
  | "/"
  | "/meebhoomi-1b"
  | "/meebhoomi-adangal"
  | "/village-map"
  | "/webland-ap"
  | "/bhu-naksha-ap"
  | "/blog";

const GUIDE_NAV_KEY: Record<Exclude<GuideHref, "/">, string> = {
  "/meebhoomi-1b": "oneB",
  "/meebhoomi-adangal": "adangal",
  "/village-map": "villageMap",
  "/webland-ap": "webland",
  "/bhu-naksha-ap": "bhuNaksha",
  "/blog": "blog",
};

export default async function RelatedGuides({
  links,
  className = "",
}: {
  links: GuideHref[];
  className?: string;
}) {
  const tn = await getTranslations("Nav");
  const tc = await getTranslations("Common");

  if (!links.length) return null;

  return (
    <section
      className={`bg-secondary rounded-2xl p-6 md:p-8 border border-slate-200 ${className}`}
      aria-label={tc("relatedGuidesTitle")}
    >
      <h2 className="text-xl md:text-2xl font-bold text-accent mb-4">
        {tc("relatedGuidesTitle")}
      </h2>
      <ul className="flex flex-wrap gap-2.5">
        {links.map((href) => {
          const label = href === "/" ? tn("home") : tn(GUIDE_NAV_KEY[href] as "oneB");
          return (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex items-center rounded-full border-2 border-accent/40 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-accent/10 transition-colors"
              >
                {label} →
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
