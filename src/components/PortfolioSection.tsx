import { useEffect, useState } from 'react';
import {
  FileText,
  ReceiptText,
  Binoculars,
  Scale,
  ScanBarcode,
  ArrowUpRight,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_APPS,
  type AppCategory,
  type MobileAppItem,
} from '../data/organization';
import type { PageId } from './Header';

const CATEGORIES: AppCategory[] = [
  'All Apps',
  'Productivity',
  'Finance & Tax',
  'Reference & Retail',
];

function AppIcon({ iconKey }: { iconKey: MobileAppItem['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-[#0F2D4A]';
  switch (iconKey) {
    case 'cv':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'vat':
      return <ReceiptText className={iconClass} aria-hidden="true" />;
    case 'wild':
      return <Binoculars className={iconClass} aria-hidden="true" />;
    case 'flip':
      return <Scale className={iconClass} aria-hidden="true" />;
    case 'label':
      return <ScanBarcode className={iconClass} aria-hidden="true" />;
  }
}

interface PortfolioSectionProps {
  onNavigate?: (page: PageId) => void;
}

export function PortfolioSection({ onNavigate }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<AppCategory>('All Apps');
  const [activeApp, setActiveApp] = useState<MobileAppItem | null>(null);

  const filteredApps =
    selectedCategory === 'All Apps'
      ? PORTFOLIO_APPS
      : PORTFOLIO_APPS.filter((app) => app.category === selectedCategory);

  useEffect(() => {
    if (!activeApp) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveApp(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeApp]);

  return (
    <div className="bg-white">
      <div className="bg-[#F5F7FA] border-b border-[#DCE3EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide">
            Application Portfolio
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F33]">
            Upcoming Mobile Applications
          </h1>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#334155] max-w-2xl">
            Our upcoming slate of Android utility and reference applications is built for clarity,
            dependable offline handling, and transparent privacy practices for UK, European, and
            global users.
          </p>
        </div>
      </div>

      <section id="portfolio" className="bg-white py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EC]">
            <p className="text-sm text-[#58677A] tabular-nums">
              Showing <strong className="font-semibold text-[#0B1F33]">{filteredApps.length}</strong>{' '}
              upcoming Google Play releases
            </p>

          <div
            role="tablist"
            aria-label="Filter applications by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DCE3EC] rounded-md self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2D4A] text-white'
                      : 'text-[#334155] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app, index) => {
            const isFeaturedSpan = selectedCategory === 'All Apps' && index === 0;
            return (
              <article
                key={app.id}
                className={`bg-white border border-[#DCE3EC] rounded-md p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#0F2D4A]/50 ${
                  isFeaturedSpan ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-md bg-[#F0F4F8] border border-[#DCE3EC] flex items-center justify-center shrink-0">
                      <AppIcon iconKey={app.iconKey} />
                    </div>
                    <span className="inline-block border border-[#B9C8D9] bg-[#F0F4F8] text-[#0F2D4A] text-[11px] font-semibold px-2.5 py-1 rounded-sm whitespace-nowrap shrink-0">
                      {app.status}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs text-[#58677A]">
                      {app.category}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      {app.regionFocus}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#0B1F33]">
                      {app.name}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155]">
                      {app.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EEF2F6] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#58677A]">{app.platform}</span>
                  <button
                    type="button"
                    onClick={() => setActiveApp(app)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0F2D4A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View specifications
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#58677A]">
          All five applications are currently in pre-release preparation for publication on Google Play
          under the RK INFRA &amp; VENTURES organization developer account.
        </p>
      </div>
      </section>

      {activeApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F33]/55"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-detail-title"
          onClick={() => setActiveApp(null)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#DCE3EC] rounded-md shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DCE3EC] bg-[#F5F7FA]">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-white border border-[#DCE3EC] flex items-center justify-center shrink-0">
                  <AppIcon iconKey={activeApp.iconKey} />
                </div>
                <div>
                  <h3
                    id="app-detail-title"
                    className="text-lg font-bold tracking-tight text-[#0B1F33]"
                  >
                    {activeApp.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#58677A]">
                    {activeApp.category}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {activeApp.platform}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {activeApp.status}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                aria-label="Close application specifications"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#DCE3EC] bg-white text-[#334155] hover:text-[#0B1F33] hover:bg-[#F0F4F8] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-5 max-h-[75vh] overflow-y-auto">
              <div>
                <h4 className="text-xs font-semibold text-[#0F2D4A] mb-1.5">Overview</h4>
                <p className="text-[15px] leading-relaxed text-[#334155]">{activeApp.overview}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#0F2D4A] mb-2">Planned Capabilities</h4>
                <ul className="space-y-2 text-sm text-[#334155]">
                  {activeApp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#0F2D4A] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EEF2F6]">
                <div>
                  <h4 className="text-xs font-semibold text-[#0B1F33] mb-1">Privacy Approach</h4>
                  <p className="text-xs leading-relaxed text-[#58677A]">
                    {activeApp.privacyNote}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#0B1F33] mb-1">Monetization</h4>
                  <p className="text-xs leading-relaxed text-[#58677A]">
                    {activeApp.monetization}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F5F7FA] border-t border-[#DCE3EC] flex items-center justify-between gap-4">
              <a
                href="#privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveApp(null);
                  onNavigate?.('privacy-policy');
                }}
                className="text-xs font-medium text-[#0F2D4A] hover:underline underline-offset-4"
              >
                Read full Privacy Policy
              </a>
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
