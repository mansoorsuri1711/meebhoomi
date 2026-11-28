'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { pathnames } from '@/i18n/config';
import { OFFICIAL_PORTAL_URL } from '@/lib/site';

type InternalHref = keyof typeof pathnames;

function isInternalHref(href: string): href is InternalHref {
  return href.startsWith('/') && !href.startsWith('//') && href in pathnames;
}

/** Official portal CTA — text only, no download icon. */
export default function DownloadButton({
  className = '',
  label,
  href = OFFICIAL_PORTAL_URL,
}: {
  className?: string;
  label?: string;
  href?: string;
}) {
  const t = useTranslations('Nav');
  const text = label ?? t('openPortal');
  const classNames = `inline-flex items-center justify-center px-8 py-4 text-ink font-semibold text-lg rounded-full border-2 border-accent bg-white hover:bg-accent/10 shadow-sm transition-all ${className}`;

  if (isInternalHref(href)) {
    return (
      <Link href={href} aria-label={text} className={classNames}>
        {text}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text}
      className={classNames}
    >
      {text}
    </a>
  );
}
