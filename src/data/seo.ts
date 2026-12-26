import type { PageId } from '../components/Header';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonical: string;
}

const SITE_URL = 'https://rkinfraventures.in';

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: 'RK Infra & Ventures — Mobile App Development & Publishing',
    description:
      'Official website of RK Infra & Ventures. Practical mobile app development and software publishing for UK, European, and global audiences.',
    canonical: `${SITE_URL}/`,
  },
  about: {
    title: 'About RK Infra & Ventures — Organization & Leadership',
    description:
      'Verified corporate profile, leadership team, studio workspace, and registered office details of RK Infra & Ventures in Kotputli, Jaipur, India.',
    canonical: `${SITE_URL}/#about`,
  },
  portfolio: {
    title: 'Apps Portfolio — Upcoming Google Play Releases | RK Infra & Ventures',
    description:
      'Explore upcoming Android apps from RK Infra & Ventures including CVForge UK & EU, VatSnap Ledger, WildLens Guide, FlipPrice EU, and LabelCheck Pantry.',
    canonical: `${SITE_URL}/#portfolio`,
  },
  'custom-apps': {
    title: 'Custom App Development Services | RK Infra & Ventures',
    description:
      'Request custom mobile apps, web development, e-commerce, and business software backed by 100+ completed projects at RK Infra & Ventures.',
    canonical: `${SITE_URL}/#custom-apps`,
  },
  'privacy-policy': {
    title: 'Privacy Policy & GDPR Disclosures | RK Infra & Ventures',
    description:
      'Google Play, AdMob, UK GDPR, and EU GDPR privacy disclosures explaining data handling and user privacy rights for RK Infra & Ventures.',
    canonical: `${SITE_URL}/#privacy-policy`,
  },
  contact: {
    title: 'Contact RK Infra & Ventures — Support & Business Inquiries',
    description:
      'Reach RK Infra & Ventures directly via email (support@rkinfraventures.in), phone (+91 9352185151), WhatsApp, or the official inquiry form.',
    canonical: `${SITE_URL}/#contact`,
  },
};
