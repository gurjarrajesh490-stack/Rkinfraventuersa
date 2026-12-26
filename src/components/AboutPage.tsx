import { useEffect, useState } from 'react';
import { ArrowRight, X, Building2 } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { LeadershipSection } from './LeadershipSection';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { PageId } from './Header';

interface OfficePhoto {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

const OFFICE_PHOTOS: OfficePhoto[] = [
  {
    src: '/assets/optimized/office-reception.webp',
    title: 'Reception & Client Lounge',
    caption: 'Calm, welcoming space for project briefings and consultations.',
    alt: 'Minimalist corporate reception lounge with vertical wood slats and navy sofa',
  },
  {
    src: '/assets/optimized/office-workstation.webp',
    title: 'Development Floor',
    caption: 'Dedicated workstations for Android engineering, QA, and UI design.',
    alt: 'Bright software development office floor with white desks and daylight windows',
  },
  {
    src: '/assets/optimized/office-meeting.webp',
    title: 'Strategy & Review Room',
    caption: 'Planning product roadmaps, privacy audits, and client app milestones.',
    alt: 'Modern glass-walled corporate meeting room with oak table and navy chairs',
  },
  {
    src: '/assets/optimized/office-testing.webp',
    title: 'Device Testing Desk',
    caption: 'Hands-on testing across Android screen sizes before Google Play release.',
    alt: 'Daylight studio desk with laptop, Android smartphone, and deep navy notebook',
  },
];

const ORGANIZATION_RECORDS = [
  { label: 'Organization Name', value: ORGANIZATION.name, mono: false },
  { label: 'Representative / Member', value: ORGANIZATION.representative, mono: false },
  { label: 'Core Business', value: ORGANIZATION.coreBusiness, mono: false },
  { label: 'Website Domain', value: ORGANIZATION.domain, mono: true, isLink: true },
  {
    label: 'Official Contact Email',
    value: ORGANIZATION.email,
    mono: true,
    isEmail: true,
  },
  {
    label: 'Official Contact Number',
    value: ORGANIZATION.phone,
    mono: true,
    tabular: true,
    isPhone: true,
  },
  {
    label: 'Registered / Business Address',
    value: ORGANIZATION.address,
    mono: false,
    tabular: true,
  },
];

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<OfficePhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <div className="bg-white">
      <div className="bg-[#F5F7FA] border-b border-[#DCE3EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide">
            About Organization
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F33]">
            Mobile App Development &amp; Digital Publishing
          </h1>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#334155] max-w-2xl">
            Verified corporate profile, operating principles, and studio workspace gallery of{' '}
            {ORGANIZATION.name}.
          </p>
        </div>
      </div>

      {/* Overview & Record */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F33]">
              Building Practical Software for Everyday Needs
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#334155]">
              {ORGANIZATION.name} is an independent software publishing organization operated under
              representative <strong className="font-semibold text-[#0B1F33]">{ORGANIZATION.representative}</strong>,
              focused on developing practical, focused Android applications for everyday personal,
              financial, business, and field-reference tasks.
            </p>
            <p className="text-[15px] leading-[1.68] text-[#334155]">
              Operating from Kotputli, Jaipur, Rajasthan, India, our products are tailored for
              audiences across the United Kingdom, European Union, and international markets. We
              prioritize clean interfaces, local-first data handling, and clear compliance with
              Google Play Console, UK/EU GDPR, and Google AdMob standards.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('custom-apps')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors cursor-pointer"
              >
                Custom App Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center px-1 py-2 text-sm font-medium text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A] cursor-pointer"
              >
                Contact Office
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#DCE3EC] rounded-md overflow-hidden bg-white">
              <div className="px-6 py-4 bg-[#F5F7FA] border-b border-[#DCE3EC]">
                <h3 className="text-sm font-semibold text-[#0B1F33]">
                  Organization Record &amp; Principal Place of Business
                </h3>
              </div>
              <dl className="divide-y divide-[#EEF2F6]">
                {ORGANIZATION_RECORDS.map((row) => (
                  <div
                    key={row.label}
                    className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs font-semibold text-[#58677A] self-center">
                      {row.label}
                    </dt>
                    <dd
                      className={`sm:col-span-8 text-sm text-[#0B1F33] leading-relaxed ${
                        row.mono ? 'font-mono text-[13px]' : ''
                      } ${row.tabular ? 'tabular-nums' : ''}`}
                    >
                      {row.isLink ? (
                        <a
                          href={row.value}
                          className="text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A]"
                        >
                          {row.value}
                        </a>
                      ) : row.isEmail ? (
                        <a
                          href={`mailto:${row.value}`}
                          className="text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A]"
                        >
                          {row.value}
                        </a>
                      ) : row.isPhone ? (
                        <span className="inline-flex items-center gap-2">
                          <a
                            href={ORGANIZATION.phoneHref}
                            className="text-[#0F2D4A] underline underline-offset-4 decoration-[#B9C8D9] hover:decoration-[#0F2D4A]"
                          >
                            {row.value}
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
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <LeadershipSection />

      {/* Office & Workspace Gallery */}
      <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-14 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-8 border-b border-[#DCE3EC]">
            <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide mb-2">
              Office &amp; Studio
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F33]">
              Our Workspace Environment
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155]">
              A look at the calm, structured studio environment where our mobile applications are
              planned, designed, reviewed, and tested. Select any photograph to view it larger.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {OFFICE_PHOTOS.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group text-left bg-white border border-[#DCE3EC] rounded-md overflow-hidden hover:border-[#0F2D4A]/60 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[#EAEFF5] overflow-hidden">
                  {!failedImages[photo.src] ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.src]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F0F4F8]">
                      <Building2 className="w-8 h-8 text-[#0F2D4A]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-semibold text-[#0B1F33]">{photo.title}</p>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#0B1F33] group-hover:text-[#0F2D4A]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#58677A]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F33]/75"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-md overflow-hidden border border-[#DCE3EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DCE3EC] bg-[#F5F7FA]">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1F33]">{selectedPhoto.title}</h3>
                <p className="text-xs text-[#58677A]">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#DCE3EC] bg-white text-[#334155] hover:text-[#0B1F33] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[4/3] bg-[#EAEFF5]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                width={800}
                height={600}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
