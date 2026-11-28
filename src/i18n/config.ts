export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<
  Locale,
  { label: string; native: string; short: string }
> = {
  en: { label: "English", native: "English", short: "EN" },
  hi: { label: "Hindi", native: "हिन्दी", short: "HI" },
};

export const pathnames = {
  "/": "/",
  "/meebhoomi-1b": "/meebhoomi-1b",
  "/meebhoomi-adangal": "/meebhoomi-adangal",
  "/village-map": "/village-map",
  "/webland-ap": "/webland-ap",
  "/bhu-naksha-ap": "/bhu-naksha-ap",
  "/blog": "/blog",
  "/blog/how-to-check-land-details-in-ap": "/blog/how-to-check-land-details-in-ap",
  "/blog/meebhoomi-ap-login-portal-guide": "/blog/meebhoomi-ap-login-portal-guide",
  "/blog/meebhoomi-aadhaar-linking-epassbook": "/blog/meebhoomi-aadhaar-linking-epassbook",
  "/blog/meebhoomi-rofr-land-dispute": "/blog/meebhoomi-rofr-land-dispute",
  "/about": "/about",
  "/contact": "/contact",
  "/privacy-policy": "/privacy-policy",
  "/disclaimer": "/disclaimer",
} as const;
