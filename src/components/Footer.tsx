import { ORGANIZATION } from '../data/organization';
import type { PageId } from './Header';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Organization' },
  { id: 'portfolio', label: 'Apps Portfolio' },
  { id: 'custom-apps', label: 'Custom Apps' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'contact', label: 'Contact & Compliance' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1F33] text-slate-300 border-t border-[#163C61]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 bg-white rounded-md p-2 pr-4">
              <img
                src="/assets/optimized/logo-256.webp"
                alt="RK INFRA & VENTURES official logo"
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="w-14 h-14 object-contain shrink-0"
              />
              <div>
                <p className="font-display text-sm font-bold tracking-tight text-[#0B1F33]">
                  {ORGANIZATION.name}
                </p>
                <p className="text-[11px] font-medium text-[#1F4E7A]">Apps &amp; Tech</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-md">
              {ORGANIZATION.coreBusiness}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300">
              <a
                href={ORGANIZATION.domain}
                className="font-mono text-xs text-slate-200 underline underline-offset-4 decoration-slate-500 hover:text-white"
              >
                {ORGANIZATION.domainLabel}
              </a>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${ORGANIZATION.email}`}
                className="text-slate-200 underline underline-offset-4 decoration-slate-500 hover:text-white break-all"
              >
                {ORGANIZATION.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">Pages</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              Registered Business Address
            </h3>
            <address className="mt-3 not-italic text-sm text-slate-300 leading-relaxed">
              {ORGANIZATION.name}
              <br />
              Attn: {ORGANIZATION.representative}
              <br />
              <span className="inline-flex items-center gap-2 my-0.5">
                <a
                  href={ORGANIZATION.phoneHref}
                  className="text-slate-200 underline underline-offset-4 decoration-slate-500 hover:text-white tabular-nums"
                >
                  {ORGANIZATION.phone}
                </a>
                <a
                  href={ORGANIZATION.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                  className="inline-flex items-center justify-center rounded-full hover:opacity-90 transition-opacity shrink-0"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </span>
              <br />
              {ORGANIZATION.address}
            </address>
          </div>
        </div>

        <div className="pt-6 space-y-2.5">
          <p className="text-xs leading-relaxed text-slate-400">
            {ORGANIZATION.name} · Official registered business details matching GST REG-01 and
            D-U-N-S records.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 text-xs text-slate-400">
            <p>&copy; 2026 {ORGANIZATION.name}. All rights reserved.</p>
            <div className="sm:text-right space-y-1">
              <p>Representative / Member: {ORGANIZATION.representative}</p>
              <p className="inline-flex items-center gap-2 sm:justify-end">
                <a
                  href={ORGANIZATION.phoneHref}
                  className="text-slate-200 underline underline-offset-4 decoration-slate-500 hover:text-white tabular-nums"
                >
                  {ORGANIZATION.phone}
                </a>
                <a
                  href={ORGANIZATION.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                  className="inline-flex items-center justify-center rounded-full hover:opacity-90 transition-opacity shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
