'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { localeNames, type Locale } from '@/i18n/config';

function UkFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="5" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}

function IndiaFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="60" height="40" fill="#fff" />
      <rect width="60" height="13.33" y="0" fill="#FF9933" />
      <rect width="60" height="13.33" y="26.67" fill="#138808" />
      <circle cx="30" cy="20" r="5.2" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="30" cy="20" r="1.1" fill="#000080" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const x2 = 30 + Math.cos(a) * 5;
        const y2 = 20 + Math.sin(a) * 5;
        return (
          <line
            key={i}
            x1="30"
            y1="20"
            x2={x2}
            y2={y2}
            stroke="#000080"
            strokeWidth="0.6"
          />
        );
      })}
    </svg>
  );
}

const FLAGS: Record<Locale, React.FC<{ className?: string }>> = {
  en: UkFlag,
  hi: IndiaFlag,
};

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: Locale) => {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  };

  return (
    <div
      className="inline-flex items-center rounded-full border border-slate-200 bg-secondary p-0.5"
      role="group"
      aria-label="Language"
    >
      {(['en', 'hi'] as const).map((code) => {
        const active = locale === code;
        const Flag = FLAGS[code];
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            aria-pressed={active}
            aria-label={localeNames[code].native}
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold transition-colors sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-sm ${
              active
                ? 'bg-accent text-white shadow-sm'
                : 'text-slate-600 hover:text-ink'
            }`}
          >
            <Flag
              className={`h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 sm:h-4 sm:w-[22px] ${
                active ? 'ring-white/40' : 'ring-slate-300/80'
              }`}
            />
            <span className="sm:hidden">{localeNames[code].short}</span>
            <span className="hidden sm:inline">
              {code === 'hi' ? localeNames.hi.native : localeNames.en.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
