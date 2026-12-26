import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';

export type PageId =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'custom-apps'
  | 'privacy-policy'
  | 'contact';

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'custom-apps', label: 'Custom Apps' },
  { id: 'privacy-policy', label: 'Privacy Policy' },
];

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
      <div className="max-w-[1160px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 font-display text-[15px] sm:text-base font-bold tracking-tight text-[#0F2D4A] whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/optimized/logo-256.webp"
            alt="RK INFRA & VENTURES logo"
            width={40}
            height={40}
            decoding="async"
            fetchPriority="high"
            className="w-10 h-10 object-contain rounded-sm bg-white shrink-0"
          />
          <span>{ORGANIZATION.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0F2D4A] border-[#0F2D4A] font-semibold'
                    : 'border-transparent hover:text-[#0F2D4A] hover:border-[#B9C8D9]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
              activePage === 'contact'
                ? 'bg-[#081A2C] text-white ring-2 ring-[#0F2D4A]/25'
                : 'text-white bg-[#0F2D4A] hover:bg-[#163C61]'
            }`}
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DCE3EC] text-[#0F2D4A] hover:bg-[#F5F7FA] transition-colors duration-150 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-[#DCE3EC] px-5 py-4 shadow-sm"
        >
          <div className="flex flex-col divide-y divide-[#EEF2F6]">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 text-[15px] ${
                    isActive
                      ? 'font-semibold text-[#0F2D4A]'
                      : 'font-medium text-[#0B1F33] hover:text-[#0F2D4A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="mt-4 w-full inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md"
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
