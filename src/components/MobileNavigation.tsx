'use client';

import { useState, useEffect, useTransition, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { useMobileMenu } from './MobileMenuProvider';
import LanguageSwitcher from './LanguageSwitcher';
import { APP, OFFICIAL_PORTAL_URL, SITE_NAME } from '@/lib/site';

type NavHref =
  | '/'
  | '/meebhoomi-1b'
  | '/meebhoomi-adangal'
  | '/village-map'
  | '/webland-ap'
  | '/bhu-naksha-ap'
  | '/blog'
  | '/about'
  | '/contact';

type NavItem = {
  href: NavHref;
  label: string;
  icon: React.ReactNode;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-slate-400" aria-hidden="true">
    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
  </svg>
);

function MenuButton({ onClick, isOpen }: { onClick: () => void; isOpen?: boolean }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center text-accent p-1"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );
}

export default function MobileNavigation() {
  const t = useTranslations('Nav');
  const tCommon = useTranslations('Common');
  const { isOpen, setIsOpen } = useMobileMenu();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [, startTransition] = useTransition();

  const navSections: NavSection[] = useMemo(
    () => [
      {
        title: t('main'),
        items: [
          {
            href: '/',
            label: t('home'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            ),
          },
          {
            href: '/meebhoomi-1b',
            label: t('oneB'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
            ),
          },
          {
            href: '/blog',
            label: t('blog'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 18V7.875c0-.621.504-1.125 1.125-1.125H9" />
              </svg>
            ),
          },
        ],
      },
      {
        title: t('guides'),
        items: [
          {
            href: '/meebhoomi-adangal',
            label: t('adangal'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0 3 3m-3-3-3 3" />
              </svg>
            ),
          },
          {
            href: '/village-map',
            label: t('villageMap'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
              </svg>
            ),
          },
          {
            href: '/webland-ap',
            label: t('webland'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            ),
          },
          {
            href: '/bhu-naksha-ap',
            label: t('bhuNaksha'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
              </svg>
            ),
          },
          {
            href: '/meebhoomi-1b',
            label: t('installGuide'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.493a2.54 2.54 0 0 0-1.835-1.835l-2.496-.496" />
              </svg>
            ),
          },
        ],
      },
      {
        title: t('info'),
        items: [
          {
            href: '/about',
            label: t('about'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
              </svg>
            ),
          },
          {
            href: '/contact',
            label: t('contact'),
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            ),
          },
        ],
      },
    ],
    [t]
  );

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, setIsOpen]);

  const toggleMenu = () => {
    startTransition(() => setIsOpen(!isOpen));
  };

  const closeMenu = () => {
    startTransition(() => setIsOpen(false));
  };

  if (!mounted) {
    return (
      <div className="md:hidden">
        <MenuButton onClick={() => {}} />
      </div>
    );
  }

  const menu = isOpen ? (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white md:hidden">
      <div className="flex justify-between items-center px-5 py-4 border-b border-slate-200">
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <Image
            src="/meebhoomi-ap.webp"
            alt={`${SITE_NAME} AP logo`}
            width={36}
            height={36}
            className="object-contain w-9 h-9 flex-shrink-0 rounded-lg"
            priority
          />
          <span className="font-display text-ink text-lg font-bold tracking-tight">
            <span className="text-accent">Mee</span>bhoomi
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            onClick={closeMenu}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-ink hover:bg-slate-200 transition-colors"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-y-auto">
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-sky" aria-hidden="true" />

        <nav className="px-5 py-2 pb-6">
          {navSections.map((section) => (
            <div key={section.title} className="mb-2">
              <p className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase px-1 pt-5 pb-2">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex items-center gap-4 px-1 py-3.5 transition-colors group ${
                          active ? 'text-accent' : 'text-ink hover:text-accent'
                        }`}
                      >
                        <span
                          className={`transition-colors flex-shrink-0 ${
                            active ? 'text-accent' : 'text-slate-500 group-hover:text-accent'
                          }`}
                        >
                          {item.icon}
                        </span>
                        <span className="flex-1 text-[15px] font-medium">{item.label}</span>
                        <ChevronRight />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="px-5 pt-4 pb-8 border-t border-slate-200 flex flex-col items-center">
        <a
          href={OFFICIAL_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          aria-label={t('openPortal')}
          className="inline-flex items-center justify-center px-8 py-4 text-ink font-semibold text-lg rounded-full border-2 border-accent bg-white hover:bg-accent/10 shadow-sm transition-all"
        >
          {t('openPortal')}
        </a>
        <p className="text-center text-slate-500 text-xs mt-3">
          {tCommon('free')} · {APP.os} · {APP.versionAlt}
        </p>
      </div>
    </div>
  ) : null;

  return (
    <div className="md:hidden">
      <MenuButton onClick={toggleMenu} isOpen={isOpen} />
      {menu ? createPortal(menu, document.body) : null}
    </div>
  );
}
