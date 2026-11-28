import type { ReactNode } from "react";
import { IMPORTANT_LINKS } from "@/lib/site";

const ICONS: Record<string, ReactNode> = {
  portal: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" strokeLinecap="round" />
    </svg>
  ),
  status: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" strokeLinecap="round" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 14l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  passbook: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ror: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" strokeLinejoin="round" />
      <path d="M14 3v5h5M9 13h6M9 17h6" strokeLinecap="round" />
    </svg>
  ),
  aadhaar: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M10 13a5 5 0 007.07 0l1.41-1.41a5 5 0 00-7.07-7.07L10 6" strokeLinecap="round" />
      <path d="M14 11a5 5 0 00-7.07 0L5.5 12.43a5 5 0 007.07 7.07L14 18" strokeLinecap="round" />
    </svg>
  ),
  dispute: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 4l6 6M4 20l6-6M10 4l-6 6M20 20l-6-6M9 15l6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  webland: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M15 3h4a2 2 0 012 2v4M10 14L21 3M9 5H5a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ec: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M8 7h8M8 11h8M8 15h5" strokeLinecap="round" />
      <rect x="4" y="3" width="16" height="18" rx="2" />
    </svg>
  ),
};

export default function ImportantLinks({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <section id="important-links" className={className}>
      <h2 className="text-2xl md:text-3xl font-bold text-accent text-center mb-8">{title}</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {IMPORTANT_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-5 text-center shadow-sm transition-all hover:border-accent/50 hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-accent">{ICONS[link.icon] ?? ICONS.portal}</span>
              <span className="text-xs sm:text-sm font-semibold text-ink leading-snug">{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
