import { defaultLocale, type Locale } from "@/i18n/config";
import { APP, SITE_ORIGIN } from "./site";

export const appVars = {
  version: APP.version,
  versionAlt: APP.versionAlt,
  fileSize: APP.fileSize,
  os: APP.os,
  price: APP.price,
} as const;

/** Strip next-intl rich tags like `<home>...</home>` for schema/meta plain text. */
export function stripRichTags(text: string): string {
  return text.replace(/<\/?[a-zA-Z][\w-]*>/g, "");
}

/** Replace `{version}`, `{fileSize}`, etc. in message strings from `t.raw()`. */
export function fillAppVars(text: string): string {
  return text
    .replaceAll("{version}", APP.version)
    .replaceAll("{versionAlt}", APP.versionAlt)
    .replaceAll("{fileSize}", APP.fileSize)
    .replaceAll("{os}", APP.os)
    .replaceAll("{price}", APP.price);
}

/** Absolute canonical URL for a locale + path. */
export function localeUrl(locale: string, path: string = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) {
    return p === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${p}`;
  }
  return p === "/" ? `${SITE_ORIGIN}/${locale}` : `${SITE_ORIGIN}/${locale}${p}`;
}

/** hreflang map for English + Hindi (India). */
export function hreflangLanguages(path: string = "/"): Record<string, string> {
  return {
    en: localeUrl("en", path),
    "en-IN": localeUrl("en", path),
    hi: localeUrl("hi", path),
    "hi-IN": localeUrl("hi", path),
    "x-default": localeUrl(defaultLocale, path),
  };
}

export function ogLocale(locale: string): string {
  return locale === "hi" ? "hi_IN" : "en_IN";
}

export function isHindi(locale: string): locale is "hi" {
  return locale === "hi";
}

export type { Locale };
