export const ORGANIZATION = {
  name: 'RK INFRA & VENTURES',
  representative: 'Ramsharan Sindhu',
  domain: 'https://rkinfraventures.in',
  domainLabel: 'rkinfraventures.in',
  email: 'support@rkinfraventures.in',
  phone: '+91 9352185151',
  phoneHref: 'tel:+919352185151',
  whatsappHref: 'https://wa.me/919352185151',
  address: 'Tan Amai, Near Sekhana Hotel, Kotputli, Jaipur, Rajasthan - 303108, India',
  tagline: 'Building Practical Mobile Applications for Global Audiences',
  coreBusiness:
    'Mobile application development and software publishing for UK, European, and global audiences.',
  effectiveDate: 'December 23, 2026',
} as const;

export type AppCategory = 'All Apps' | 'Productivity' | 'Finance & Tax' | 'Reference & Retail';

export interface MobileAppItem {
  id: string;
  name: string;
  category: Exclude<AppCategory, 'All Apps'>;
  status: string;
  regionFocus: string;
  platform: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  privacyNote: string;
  monetization: string;
  iconKey: 'cv' | 'vat' | 'wild' | 'flip' | 'label';
}

export const PORTFOLIO_APPS: MobileAppItem[] = [
  {
    id: 'cvforge-uk-eu',
    name: 'CVForge UK & EU',
    category: 'Productivity',
    status: 'Coming Soon on Google Play',
    regionFocus: 'United Kingdom & Europe',
    platform: 'Android · Google Play',
    shortDescription:
      'Structured CV and cover letter builder formatted for UK and European hiring standards, with local document drafts.',
    overview:
      'CVForge UK & EU helps job seekers create clean, ATS-readable resumes tailored to British and European recruitment norms. Drafts are composed directly on the device for speed, clarity, and straightforward PDF export.',
    highlights: [
      'UK and Europass-compatible single- and two-page templates',
      'Section guidance aligned with European hiring conventions',
      'On-device draft saving and clean print-ready PDF export',
    ],
    privacyNote: 'CV contents remain stored locally on your device by default without mandatory cloud account creation.',
    monetization: 'Free to use with Google AdMob banner and optional non-intrusive ads; consent managed via Google UMP.',
    iconKey: 'cv',
  },
  {
    id: 'vatsnap-ledger',
    name: 'VatSnap Ledger',
    category: 'Finance & Tax',
    status: 'Coming Soon on Google Play',
    regionFocus: 'United Kingdom & Europe',
    platform: 'Android · Google Play',
    shortDescription:
      'Straightforward VAT receipt scanner and expense ledger built for freelancers, sole traders, and small businesses.',
    overview:
      'VatSnap Ledger streamlines quarterly bookkeeping by letting independent workers capture receipts, categorize deductible expenses, and summarize VAT rates across common UK and EU tax bands.',
    highlights: [
      'Camera-assisted receipt logging with multi-rate VAT calculations',
      'Monthly and quarterly category summaries for accountant handoff',
      'Structured CSV export for spreadsheets and bookkeeping software',
    ],
    privacyNote: 'Receipt images and ledger records are processed locally on-device unless you explicitly export or share a report.',
    monetization: 'Ad-supported via Google AdMob with transparent GDPR/UK GDPR consent controls.',
    iconKey: 'vat',
  },
  {
    id: 'wildlens-guide',
    name: 'WildLens Guide',
    category: 'Reference & Retail',
    status: 'Coming Soon on Google Play',
    regionFocus: 'Europe, UK & Global',
    platform: 'Android · Google Play',
    shortDescription:
      'Offline-ready field identification reference for European birds, plants, and woodland wildlife with simple checklists.',
    overview:
      'Designed for hikers, educators, and casual nature observers, WildLens Guide organizes key identification cues, habitat notes, and seasonal sighting lists for dependable use with limited mobile signal.',
    highlights: [
      'Compact visual field cards covering common UK and EU species',
      'Offline browsing designed for rural trails and parks',
      'Personal sighting log with date and habitat notes',
    ],
    privacyNote: 'No precise background location tracking is required. Sighting logs remain stored on your device.',
    monetization: 'Supported by Google AdMob advertising in compliance with Google Play Developer policies.',
    iconKey: 'wild',
  },
  {
    id: 'flipprice-eu',
    name: 'FlipPrice EU',
    category: 'Finance & Tax',
    status: 'Coming Soon on Google Play',
    regionFocus: 'European Union & UK',
    platform: 'Android · Google Play',
    shortDescription:
      'Practical resale margin and cross-border VAT price calculator for European buyers, collectors, and small sellers.',
    overview:
      'FlipPrice EU removes guesswork from cross-border purchasing and marketplace reselling by calculating net margin after shipping, marketplace fees, currency differences, and applicable EU/UK VAT.',
    highlights: [
      'Fast break-even and net profit breakdowns before listing items',
      'Side-by-side comparison across common marketplace fee tiers',
      'Quick currency and VAT-inclusive versus VAT-exclusive switching',
    ],
    privacyNote: 'Saved calculations are kept on the device; no bank credentials or marketplace passwords are requested.',
    monetization: 'Free mobile utility supported by Google AdMob ads with user privacy preference controls.',
    iconKey: 'flip',
  },
  {
    id: 'labelcheck-pantry',
    name: 'LabelCheck Pantry',
    category: 'Reference & Retail',
    status: 'Coming Soon on Google Play',
    regionFocus: 'United Kingdom & Europe',
    platform: 'Android · Google Play',
    shortDescription:
      'Grocery ingredient and allergen reader helping households inspect nutrition tables, additives, and dietary labels clearly.',
    overview:
      'LabelCheck Pantry turns dense supermarket packaging text into scannable summaries, highlighting major UK/EU allergens, E-number food additives, and key nutritional values at a glance.',
    highlights: [
      'Clear highlighting for the 14 major UK and EU allergens',
      'Plain-language explanations for common European food additives',
      'Saved pantry checks for faster repeat grocery trips',
    ],
    privacyNote: 'Dietary preferences remain private on your device. Camera access is used solely when scanning packaging.',
    monetization: 'Supported by Google AdMob advertising with explicit consent options in EEA and UK regions.',
    iconKey: 'label',
  },
];

export interface BuiltAppItem {
  id: string;
  name: string;
  category: string;
  summary: string;
}

export const BUILT_APPS: BuiltAppItem[] = [
  {
    id: 'edusphere-erp',
    name: 'EduSphere ERP',
    category: 'School Management',
    summary:
      'Multi-school ERP platform with role-based school owner dashboards, staff records, attendance, and administration workflows.',
  },
  {
    id: 'khatabill',
    name: 'KhataBill',
    category: 'GST Billing & Invoicing',
    summary:
      'Indian GST tax invoice billing application supporting multi-format bulk invoices, itemized taxes, and customer ledgers.',
  },
  {
    id: 'truck-hisab',
    name: 'Truck Hisab',
    category: 'Transport & Fleet',
    summary:
      'Commercial truck trip, freight, diesel expense, and Hinglish owner-driver-supplier ledger management.',
  },
  {
    id: 'little-bloom',
    name: 'Little Bloom',
    category: 'Play School Operations',
    summary:
      'Multi-branch play school management solution featuring digital cloud backup and daily record keeping.',
  },
  {
    id: 'gst-seekhlo',
    name: 'GST Seekhlo',
    category: 'Education & Tax Practice',
    summary:
      'Guided Indian GST simulation and hands-on filing practice environment for learners and accountants.',
  },
  {
    id: 'kantaprint-weighbridge',
    name: 'KantaPrint Weighbridge',
    category: 'Industrial & Printing',
    summary:
      'Multi-company weighbridge slip (Kanta Parchi) generator with gross/tare/net weight tracking and print formatting.',
  },
  {
    id: 'desifamily-budget',
    name: 'DesiFamily Budget',
    category: 'Personal Finance',
    summary:
      'Everyday household income, monthly budget, and family expense tracker built for clear spending visibility.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  secondaryRole?: string;
  photo: string;
  objectPositionClass: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'rajesh-kumar-gurjar',
    name: 'Rajesh Kumar Gurjar',
    role: 'CEO',
    photo: '/assets/aistudio/1798041357999_5377cd98.png',
    objectPositionClass: 'object-[50%_18%]',
    bio: 'Leads overall company vision, product direction, and client delivery across 100+ completed software and mobile app projects.',
  },
  {
    id: 'gaurav-singh-tanwar',
    name: 'Gaurav Singh Tanwar',
    role: 'Developer Head',
    photo: '/assets/aistudio/1798041071805_b6419515.png',
    objectPositionClass: 'object-[50%_20%]',
    bio: 'Heads mobile application engineering, system architecture, quality assurance, and store-ready Android deployment.',
  },
  {
    id: 'ramsharan-sindhu',
    name: 'Ramsharan Sindhu',
    role: 'Marketing Head / Owner',
    secondaryRole: 'Official Representative / Member',
    photo: '/assets/aistudio/1798039892640_53489d70.png',
    objectPositionClass: 'object-[68%_18%]',
    bio: 'Oversees growth strategy, global outreach for UK & European audiences, partnerships, and organization compliance coordination.',
  },
];

export interface PrivacyClause {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export const PRIVACY_CLAUSES: PrivacyClause[] = [
  {
    id: 'controller',
    number: '01',
    title: 'Scope & Data Controller',
    paragraphs: [
      `This Privacy Policy explains how ${ORGANIZATION.name} ("we", "us", or "our") handles information when you visit ${ORGANIZATION.domainLabel} or use mobile applications published by us on Google Play.`,
      `For the purposes of the UK General Data Protection Regulation (UK GDPR), the EU General Data Protection Regulation (EU GDPR), and applicable global data protection laws, the data controller is ${ORGANIZATION.name}, represented by ${ORGANIZATION.representative}, located at ${ORGANIZATION.address}.`,
    ],
  },
  {
    id: 'collection',
    number: '02',
    title: 'Information We Collect & Local-First Processing',
    paragraphs: [
      'We follow a strict data minimization principle. Our applications are designed to perform core tasks directly on your device wherever possible without requiring mandatory account registration.',
      'Depending on the specific application you use, limited technical information may be processed automatically to keep our software reliable and secure:',
    ],
    bullets: [
      'Device & Diagnostic Data: Operating system version, device model, app version, crash logs, and performance diagnostics supplied through Google Play Services or standard Android telemetry.',
      'User-Generated App Data: Drafts, receipts, checklists, calculations, or preferences that you create inside our apps are stored locally on your device unless you explicitly choose to export or share them.',
      'Optional Permissions: Features such as camera access (for receipt or label scanning) or local storage export are requested only when needed and can be revoked at any time in Android system settings.',
      'Direct Correspondence: When you email support@rkinfraventures.in, we process your email address and message strictly to respond to your inquiry.',
    ],
  },
  {
    id: 'admob',
    number: '03',
    title: 'Advertising & Google AdMob',
    paragraphs: [
      'To keep our practical mobile utilities accessible at no upfront cost, selected applications display advertisements served through Google AdMob (a service provided by Google LLC / Google Ireland Limited).',
      'Google AdMob may collect and process certain identifiers—including your Android Advertising ID (AAID), approximate IP-derived region, device information, and ad interaction signals—to deliver, measure, and prevent fraud in advertising.',
      'For users located in the European Economic Area (EEA), the United Kingdom, and Switzerland, our apps integrate Google’s User Messaging Platform (UMP) consent framework so you can review, grant, customize, or decline personalized advertising before ad personalization occurs. If you decline personalized ads, non-personalized or limited ads may still be served.',
    ],
    links: [
      {
        label: 'Google Privacy Policy',
        href: 'https://policies.google.com/privacy',
      },
      {
        label: 'How Google Uses Data in Advertising',
        href: 'https://policies.google.com/technologies/ads',
      },
    ],
  },
  {
    id: 'security',
    number: '04',
    title: 'Data Security, Retention & Third-Party Disclosure',
    paragraphs: [
      'We do not sell, rent, or trade your personal information to third-party data brokers. Any network communication between our website or applications and trusted infrastructure providers (such as Google Play Services or Google AdMob) is protected using industry-standard TLS encryption in transit.',
      'Information submitted to us via support email is retained only for as long as necessary to resolve your request, maintain accurate compliance records, or satisfy legal obligations. Diagnostic and advertising data handled by Google services are governed by Google’s published retention controls.',
    ],
  },
  {
    id: 'gdpr-rights',
    number: '05',
    title: 'Legal Basis & Your Rights (UK GDPR & EU GDPR)',
    paragraphs: [
      'Where GDPR applies, we rely on the following lawful bases: your explicit consent (for personalized advertising cookies or identifiers), contractual necessity (to deliver core app functionality you request), legitimate interests (for app security, fraud prevention, and crash diagnostics), and compliance with legal obligations.',
      'Subject to applicable law, you have the right to:',
    ],
    bullets: [
      'Access a copy of the personal data we hold about you.',
      'Request rectification of inaccurate or incomplete personal information.',
      'Request erasure ("right to be forgotten") of personal data where no overriding legal basis requires retention.',
      'Restrict or object to certain types of processing, including personalized advertising.',
      'Request data portability in a structured, commonly used format where applicable.',
      'Withdraw consent at any time via in-app privacy settings or Android device settings (resetting or deleting your Advertising ID).',
      'Lodge a complaint with your local data protection authority (for example, the Information Commissioner’s Office (ICO) in the UK or your national EU supervisory authority).',
    ],
  },
  {
    id: 'children',
    number: '06',
    title: 'Children’s Privacy',
    paragraphs: [
      'Our website and mobile applications are intended for general adult and professional audiences. They are not directed toward children under the age of 13 (or the higher minimum age of digital consent applicable in your jurisdiction, such as 16 in certain EU member states).',
      'We do not knowingly collect personal information from children. If you believe a child has submitted personal data to us via email or any app feature, please contact us immediately so we can promptly delete it.',
    ],
  },
  {
    id: 'contact-updates',
    number: '07',
    title: 'Policy Updates & Privacy Contact',
    paragraphs: [
      'We may update this Privacy Policy periodically as new applications launch on Google Play or as regulatory guidance evolves. Any material changes will be reflected on this page with an updated Effective Date.',
      `To exercise your privacy rights or request clarification regarding any app published by ${ORGANIZATION.name}, contact our privacy desk at ${ORGANIZATION.email} or write to ${ORGANIZATION.address}. We aim to respond to verified privacy requests within 30 calendar days.`,
    ],
  },
];
