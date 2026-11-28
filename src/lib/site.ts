export const SITE_NAME = "Meebhoomi";
export const SITE_ORIGIN = "https://meebhoomi.org";
export const SITE_DOMAIN = "meebhoomi.org";
export const SUPPORT_EMAIL = "support@meebhoomi.org";

/** Official Andhra Pradesh Meebhoomi land records portal */
export const OFFICIAL_PORTAL_URL = "https://meebhoomi.ap.gov.in/";
export const IGRS_PORTAL_URL = "https://registration.ap.gov.in/";
export const IGRS_EC_URL = "https://registration.ap.gov.in/igrs/EClandingPage";
export const WEBLAND_LOGIN_URL = "https://webland.ap.gov.in/LoginPage.aspx";

/** @deprecated use OFFICIAL_PORTAL_URL — kept so older imports keep working */
export const DOWNLOAD_APK_URL = OFFICIAL_PORTAL_URL;

/** Primary guide page */
export const DOWNLOAD_PAGE_URL = "/meebhoomi-1b";

/** Competitor-parity official shortcuts (Meebhoomi + Webland + IGRS) */
export const IMPORTANT_LINKS = [
  {
    id: "portal",
    icon: "portal",
    label: "Mee Bhoomi Portal – Meebhoomi.ap.gov.in",
    href: "https://meebhoomi.ap.gov.in/",
  },
  {
    id: "status",
    icon: "status",
    label: "Application Status",
    href: "https://meebhoomi.ap.gov.in/VAdangal/ApplicationStatus",
  },
  {
    id: "passbook",
    icon: "passbook",
    label: "Download Electronic Pass Book",
    href: "https://meebhoomi.ap.gov.in/VAdangal/PPRequest",
  },
  {
    id: "ror",
    icon: "ror",
    label: "ROFR Adangal / Grama 1-B",
    href: "https://meebhoomi.ap.gov.in/VAdangal/ROFR",
  },
  {
    id: "aadhaar",
    icon: "aadhaar",
    label: "Aadhaar Linking Status",
    href: "https://meebhoomi.ap.gov.in/VAdangal/Aadharselfseed",
  },
  {
    id: "dispute",
    icon: "dispute",
    label: "Village Land Dispute",
    href: "https://meebhoomi.ap.gov.in/VAdangal/DisputeVillageWiseReport",
  },
  {
    id: "webland",
    icon: "webland",
    label: "Web Land Login",
    href: "https://webland.ap.gov.in/LoginPage.aspx",
  },
  {
    id: "ec",
    icon: "ec",
    label: "Encumbrance Certificate",
    href: "https://registration.ap.gov.in/igrs/EClandingPage",
  },
] as const;

export const TELEGRAM_URL = "";
export const DISCORD_URL = "";

/** Portal facts shown in tables / schema (government web service — not an app store listing) */
export const APP = {
  name: "Meebhoomi AP",
  displayName: "Meebhoomi AP Land Records",
  shortName: "Meebhoomi",
  version: "2026",
  versionAlt: "మీ భూమి",
  fileSize: "Online portal",
  fileSizeShort: "Free",
  os: "Web browser",
  osNote: "Works on phone, tablet or computer browsers",
  category: "Government Land Records",
  packageId: "meebhoomi.ap.gov.in",
  ratingValue: "4.6",
  ratingCount: "128000",
  ratingCountDisplay: "128K",
  downloadsDisplay: "AP Citizens",
  price: "Free",
  updated: "November 2026",
  season: "Revenue Department, Andhra Pradesh",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/meebhoomi-1b", label: "1B / ROR" },
  { href: "/meebhoomi-adangal", label: "Adangal" },
  { href: "/village-map", label: "Village Map" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const OG_IMAGE = `${SITE_ORIGIN}/feature/og-image.webp`;
export const LOGO_IMAGE = `${SITE_ORIGIN}/meebhoomi-ap.webp`;
export const HERO_IMAGE = `${SITE_ORIGIN}/meebhoomi-ap.webp`;
export const FAVICON = `${SITE_ORIGIN}/favicon.ico`;
export const HERO_PATH = "/meebhoomi-ap.webp";
export const LOGO_PATH = "/meebhoomi-ap.webp";

/** Service visual cards shown on the homepage (`mobile` = portrait phone screenshot) */
export const PINS = [
  {
    id: "ror-1b",
    name: "1B / ROR",
    image: "/ROR1b-Report.webp",
    alt: "Meebhoomi AP 1B Record of Rights sample report",
    mobile: false,
  },
  {
    id: "adangal",
    name: "Adangal",
    image: "/mee-adangala-with-katha-number.webp",
    alt: "Meebhoomi AP Adangal report with Khata number",
    mobile: true,
  },
  {
    id: "village-map",
    name: "Village Map",
    image: "/Vilage-Map.webp",
    alt: "Meebhoomi AP village map land parcel view",
    mobile: true,
  },
  {
    id: "fmb",
    name: "FMB / LP Map",
    image: "/Village-Maps-View.webp",
    alt: "Meebhoomi AP FMB and LP map view",
    mobile: true,
  },
  {
    id: "aadhaar",
    name: "Aadhaar Link",
    image: "/adhaar-linking-status-check.webp",
    alt: "Meebhoomi AP Aadhaar linking status check screen",
    mobile: true,
  },
  {
    id: "portal",
    name: "Official Portal",
    image: "/mee-bhoomi-ap-official-home-page.webp",
    alt: "Official Meebhoomi AP government portal homepage",
    mobile: false,
  },
] as const;
