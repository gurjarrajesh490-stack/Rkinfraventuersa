import { ArrowRight } from 'lucide-react';
import { BUILT_APPS, ORGANIZATION } from '../data/organization';
import type { PageId } from './Header';

const CUSTOM_APP_STEPS = [
  {
    number: '01',
    title: 'Share Any App Idea',
    description:
      'Whether you are an individual creator, shop owner, freelancer, or growing business, send us your idea in plain language — no technical background needed.',
  },
  {
    number: '02',
    title: 'Design & Development',
    description:
      'We build clean, fast, mobile-friendly Android applications including e-commerce stores, school ERPs, GST billing apps, transport ledgers, and custom utilities.',
  },
  {
    number: '03',
    title: 'Launch & Compliance Ready',
    description:
      'Every project is prepared with clear privacy documentation, Google Play policy alignment, and optional AdMob integration for smooth publishing.',
  },
];

const APP_CATEGORIES = [
  'E-Commerce & Online Stores',
  'School & Play School ERP',
  'GST Billing & Tax Invoices',
  'Transport & Fleet Accounting',
  'Weighbridge & Thermal Printing',
  'Personal Finance & Utility Apps',
];

interface CustomAppsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenContactForm?: (topic?: string) => void;
}

export function CustomAppsPage({ onNavigate, onOpenContactForm }: CustomAppsPageProps) {
  return (
    <div className="bg-white">
      <div className="bg-[#F5F7FA] border-b border-[#DCE3EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide">
              Custom Development Services
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F33]">
              Have an App Idea? Anyone Can Build With Us
            </h1>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Beyond our upcoming Google Play releases, {ORGANIZATION.name} develops custom Android
              applications for individuals, creators, startups, and businesses — turning practical
              ideas into reliable, store-ready software.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenContactForm
                ? onOpenContactForm('Custom App Development')
                : onNavigate('contact')
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F2D4A] hover:bg-[#163C61] rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            Discuss Your App Idea
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* How we work */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F33]">
          How It Works
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOM_APP_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-[#F5F7FA] border border-[#DCE3EC] rounded-md p-6 flex flex-col"
            >
              <span className="font-mono text-xs font-medium text-[#0F2D4A] tabular-nums">
                {step.number}.
              </span>
              <h3 className="mt-2.5 text-base font-semibold tracking-tight text-[#0B1F33]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Supported domains */}
        <div className="mt-12 pt-10 border-t border-[#DCE3EC]">
          <h2 className="text-lg font-semibold tracking-tight text-[#0B1F33]">
            Types of Applications We Build
          </h2>
          <p className="mt-1.5 text-sm text-[#58677A]">
            Whether you need a fresh customer-facing product or an internal business workflow app:
          </p>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {APP_CATEGORIES.map((category) => (
              <div
                key={category}
                className="border border-[#DCE3EC] bg-white rounded-md px-4 py-3 text-sm font-medium text-[#0B1F33]"
              >
                {category}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built apps showcase */}
      <section className="bg-[#F5F7FA] border-t border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#DCE3EC]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0F2D4A] tracking-wide mb-1.5">
                Proven Track Record
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F33]">
                Previously Built Applications &amp; Working Concepts
              </h2>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Practical mobile and web software engineered across school ERP, GST invoicing, fleet
                logistics, weighbridge slip printing, and household budgeting.
              </p>
            </div>
            <div className="border border-[#DCE3EC] bg-white rounded-md px-5 py-3 shrink-0 self-start md:self-auto">
              <p className="font-mono text-2xl font-bold text-[#0F2D4A] tabular-nums leading-none">
                100+
              </p>
              <p className="mt-1 text-xs font-medium text-[#58677A]">
                Projects Completed
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUILT_APPS.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#DCE3EC] rounded-md p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-medium text-[#58677A]">{item.category}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#0B1F33]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
