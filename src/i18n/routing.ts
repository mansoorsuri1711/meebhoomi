import { defineRouting } from "next-intl/routing";
import { locales, defaultLocale, pathnames } from "./config";

export const routing = defineRouting({
  locales,
  defaultLocale,
  /** English unprefixed; Hindi at /hi/... */
  localePrefix: "as-needed",
  pathnames,
});
