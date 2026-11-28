/** Central artwork map — Meebhoomi AP portal screenshots */
export const ASSETS = {
  logo: "/meebhoomi-ap.webp",
  apkIcon: "/meebhoomi-ap.webp",
  /** Homepage / hero */
  hero: "/meebhoomi-ap.webp",
  king: "/mee-bhoomi-ap-official-home-page.webp",
  infinityArt: "/meebhoomi-home-page.webp",
  vanilla: "/ROR1b-Report.webp",
  infinity: "/mee-adangala-with-katha-number.webp",
  gems: "/ROR1b-Report.webp",
  chest: "/mee-adangala-with-katha-number.webp",
  tournaments: "/Vilage-Map.webp",
  emote: "/adhaar-linking-status-check.webp",
  wizard: "/meebhoomi.ap_.gov_.in_.webp",
  og: "/feature/og-image.webp",
  ogSquare: "/feature/og-image-square.webp",
  twitter: "/feature/twitter-card.webp",
} as const;

/** Fixed 4-up benefits strip — portrait / icon only (no cramped horizontal reports) */
export const HIGHLIGHT_ICONS = [
  { src: "/meebhoomi-ap-icon.webp", mobile: false, icon: true },
  { src: ASSETS.tournaments, mobile: true, icon: false },
  { src: ASSETS.chest, mobile: true, icon: false },
  { src: ASSETS.emote, mobile: true, icon: false },
] as const;

/** Wide report screenshots — show full-width, never in tiny grids */
export const LANDSCAPE_SHOTS = [
  {
    src: "/ROR1b-Report.webp",
    alt: "Full Meebhoomi AP 1B / ROR report sample",
    caption: "1B / ROR report (full width)",
  },
  {
    src: "/mee-bhoomi-ap-official-home-page.webp",
    alt: "Official Meebhoomi AP government portal homepage",
    caption: "Official Meebhoomi portal home",
  },
] as const;
