import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { IGRS_PORTAL_URL, OFFICIAL_PORTAL_URL, SUPPORT_EMAIL, WEBLAND_LOGIN_URL } from '@/lib/site';

export default async function Footer() {
  const t = await getTranslations('Footer');
  const tn = await getTranslations('Nav');

  return (
    <footer className="bg-secondary text-ink pt-8 pb-2 px-4 md:px-8 border-t border-slate-200 relative z-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="font-display text-xl font-bold text-ink mb-4">
              <span className="text-accent">Mee</span>bhoomi
            </h2>
            <p className="text-sm text-muted mb-4">{t('aboutText')}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">{t('quickLinks')}</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-accent transition-colors">
                  {tn('home')}
                </Link>
              </li>
              <li>
                <Link href="/meebhoomi-1b" className="text-muted hover:text-accent transition-colors">
                  {tn('oneB')}
                </Link>
              </li>
              <li>
                <Link href="/meebhoomi-adangal" className="text-muted hover:text-accent transition-colors">
                  {tn('adangal')}
                </Link>
              </li>
              <li>
                <Link href="/village-map" className="text-muted hover:text-accent transition-colors">
                  {tn('villageMap')}
                </Link>
              </li>
              <li>
                <Link href="/webland-ap" className="text-muted hover:text-accent transition-colors">
                  {tn('webland')}
                </Link>
              </li>
              <li>
                <Link href="/bhu-naksha-ap" className="text-muted hover:text-accent transition-colors">
                  {tn('bhuNaksha')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted hover:text-accent transition-colors">
                  {tn('blog')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-accent transition-colors">
                  {tn('about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-accent transition-colors">
                  {tn('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">{t('resources')}</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/meebhoomi-1b" className="text-muted hover:text-accent transition-colors">
                  {tn('installGuide')}
                </Link>
              </li>
              <li>
                <Link href="/blog/meebhoomi-ap-login-portal-guide" className="text-muted hover:text-accent transition-colors">
                  Login guide
                </Link>
              </li>
              <li>
                <Link href="/blog/how-to-check-land-details-in-ap" className="text-muted hover:text-accent transition-colors">
                  Check land details
                </Link>
              </li>
              <li>
                <a href="#land-value-calculator" className="text-muted hover:text-accent transition-colors">
                  Land value calculator
                </a>
              </li>
              <li>
                <a href={WEBLAND_LOGIN_URL} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors">
                  Webland login
                </a>
              </li>
              <li>
                <a href={IGRS_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors">
                  AP IGRS / EC
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-muted hover:text-accent transition-colors">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted hover:text-accent transition-colors">
                  {t('disclaimer')}
                </Link>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-muted hover:text-accent transition-colors">
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">{t('officialPortal') || t('downloadApp')}</h2>
            <p className="text-sm text-muted mb-4">{t('downloadAppText')}</p>
            <a
              href={OFFICIAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95"
            >
              {tn('openPortal')}
            </a>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-8 pt-4 pb-2 text-center text-xs text-slate-500">
          {t('copyright')}
        </div>
      </div>
    </footer>
  );
}
