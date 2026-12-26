/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header, type PageId } from './components/Header';
import { HeroShowcaseSlider } from './components/HeroShowcaseSlider';
import { LeadershipSection } from './components/LeadershipSection';
import { AboutPage } from './components/AboutPage';
import { PortfolioSection } from './components/PortfolioSection';
import { CustomAppsPage } from './components/CustomAppsPage';
import { PrivacyPolicySection } from './components/PrivacyPolicySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ORGANIZATION } from './data/organization';
import { PAGE_SEO } from './data/seo';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'portfolio',
  'custom-apps',
  'privacy-policy',
  'contact',
];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

const HOME_DIRECTORY: { id: PageId; label: string; title: string; description: string }[] = [
  {
    id: 'about',
    label: 'About & Office',
    title: 'Organization & Workspace',
    description:
      'Registered entity details, representative info, and corporate office photographs.',
  },
  {
    id: 'portfolio',
    label: 'Upcoming Releases',
    title: '5 Apps Coming Soon',
    description:
      'Explore CVForge UK & EU, VatSnap Ledger, WildLens Guide, FlipPrice EU, and LabelCheck Pantry.',
  },
  {
    id: 'custom-apps',
    label: 'Custom Services',
    title: 'Build Any App With Us',
    description:
      'See our 7 previously built projects and how anyone can request a custom mobile application.',
  },
  {
    id: 'privacy-policy',
    label: 'Compliance',
    title: 'Privacy Policy & GDPR',
    description:
      'Google Play, AdMob, UK GDPR, and EU GDPR disclosures with clear user privacy rights.',
  },
];

const OFFICE_HIGHLIGHTS = [
  {
    src: '/assets/optimized/office-reception.webp',
    title: 'Reception & Lounge',
    alt: 'Corporate reception lounge with wood slats and navy sofa',
  },
  {
    src: '/assets/optimized/office-workstation.webp',
    title: 'Development Floor',
    alt: 'Bright software development office floor with white desks',
  },
  {
    src: '/assets/optimized/office-meeting.webp',
    title: 'Strategy & Review Room',
    alt: 'Glass corporate meeting room with oak table and navy chairs',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [contactTopic, setContactTopic] = useState<string>('General Inquiry');
  const [contactFocusToken, setContactFocusToken] = useState<number>(0);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_SEO[activePage];
    document.title = meta.title;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', meta.canonical);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);
  }, [activePage]);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (page === 'contact') {
      setContactTopic('General Inquiry');
      setContactFocusToken(0);
    }
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openContactForm = (topic = 'General Inquiry') => {
    setContactTopic(topic);
    setContactFocusToken((current) => current + 1);
    setActivePage('contact');
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Header activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            {/* Hero Section */}
            <section className="bg-white">
              <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 flex flex-col justify-start lg:pt-4">
                    <h1 className="text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-[#0B1F33]">
                      {ORGANIZATION.name}
                    </h1>

                    <p className="mt-4 text-lg sm:text-xl font-medium text-[#0F2D4A] leading-snug max-w-xl">
                      {ORGANIZATION.tagline}
                    </p>

                    <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334155] max-w-xl">
                      {ORGANIZATION.coreBusiness} Every application is designed with straightforward
                      utility, clear privacy documentation, and dependable platform compliance.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate('portfolio')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Explore Upcoming Apps
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openContactForm('Custom App Development')}
                        className="inline-flex items-center px-1 py-2 text-sm font-medium text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Build Your App With Us
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <HeroShowcaseSlider />
                  </div>
                </div>
              </div>

              {/* Institutional Summary Strip */}
              <div className="border-y border-[#DCE3EC] bg-[#F5F7FA]">
                <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE3EC]">
                  <div className="py-5 sm:pr-6">
                    <p className="text-xs text-[#58677A]">Legal Organization</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1F33]">
                      {ORGANIZATION.name}
                    </p>
                  </div>
                  <div className="py-5 sm:px-6">
                    <p className="text-xs text-[#58677A]">Representative / Member</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1F33]">
                      {ORGANIZATION.representative}
                    </p>
                  </div>
                  <div className="py-5 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-[#DCE3EC]">
                    <p className="text-xs text-[#58677A]">Target Markets</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1F33]">
                      UK, Europe &amp; Global
                    </p>
                  </div>
                  <div className="py-5 sm:pl-6 sm:border-t lg:border-t-0 border-[#DCE3EC]">
                    <p className="text-xs text-[#58677A]">Track Record</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1F33] tabular-nums">
                      100+ Projects Completed
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Page Directory */}
            <section className="bg-white py-14 sm:py-16">
              <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
                <div className="max-w-2xl">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F33]">
                    Explore Our Organization
                  </h2>
                  <p className="mt-2 text-sm text-[#58677A]">
                    Select a section below to open its dedicated page.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {HOME_DIRECTORY.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => navigate(card.id)}
                      className="group text-left bg-white border border-[#DCE3EC] hover:border-[#0F2D4A] rounded-md p-5 flex flex-col justify-between transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-[11px] font-medium text-[#58677A]">{card.label}</p>
                        <h3 className="mt-1.5 text-base font-semibold text-[#0B1F33] group-hover:text-[#0F2D4A]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                          {card.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D4A]">
                        Open page
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Leadership Team */}
            <LeadershipSection compact onViewAbout={() => navigate('about')} />

            {/* Office Snapshot Strip */}
            <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-14 sm:py-16">
              <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DCE3EC]">
                  <div>
                    <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide mb-1">
                      Office &amp; Workspace
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F33]">
                      Inside Our Studio Environment
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('about')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F2D4A] hover:underline underline-offset-4 cursor-pointer self-start sm:self-auto"
                  >
                    View all office photos
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {OFFICE_HIGHLIGHTS.map((office) => (
                    <button
                      key={office.src}
                      type="button"
                      onClick={() => navigate('about')}
                      className="text-left bg-white border border-[#DCE3EC] rounded-md overflow-hidden hover:border-[#0F2D4A]/60 transition-colors cursor-pointer"
                    >
                      <div className="aspect-[4/3] bg-[#E9EEF4] overflow-hidden">
                        <img
                          src={office.src}
                          alt={office.alt}
                          width={800}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="px-4 py-3 text-sm font-medium text-[#0B1F33]">
                        {office.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'portfolio' && <PortfolioSection onNavigate={navigate} />}
        {activePage === 'custom-apps' && (
          <CustomAppsPage onNavigate={navigate} onOpenContactForm={openContactForm} />
        )}
        {activePage === 'privacy-policy' && <PrivacyPolicySection />}
        {activePage === 'contact' && (
          <ContactSection initialTopic={contactTopic} focusFormToken={contactFocusToken} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
