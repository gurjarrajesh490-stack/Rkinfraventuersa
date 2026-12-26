import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShoppingBag,
  Search,
  Home,
  User,
  GraduationCap,
  Users,
  IndianRupee,
  ClipboardCheck,
  ReceiptText,
  Printer,
  Share2,
  BookOpen,
  Package,
  Truck,
  Fuel,
  Wallet,
  Scale,
  Wifi,
  Signal,
  BatteryFull,
  Star,
  Globe,
  BarChart3,
  FileCheck2,
  Download,
} from 'lucide-react';

const PRODUCT_BAG_IMG = '/assets/optimized/app-prod-bag.webp';
const PRODUCT_ORGANIZER_IMG = '/assets/optimized/app-prod-organizer.webp';
const TRUCK_BANNER_IMG = '/assets/optimized/app-truck-banner.webp';

interface ShowcaseSlide {
  id: string;
  platform: 'Mobile App' | 'Web App';
  title: string;
  subtitle: string;
  category: string;
  backdropClass: string;
  renderScreen: () => ReactNode;
}

function PhoneMockup({
  screenBg = 'bg-[#F8FAFC]',
  statusBarClass = 'bg-[#0F2D4A] text-white',
  children,
  bottomNav,
}: {
  screenBg?: string;
  statusBarClass?: string;
  children: ReactNode;
  bottomNav?: { icon: ReactNode; label: string; active?: boolean }[];
}) {
  return (
    <div className="relative w-[196px] sm:w-[206px] h-[392px] rounded-[28px] p-[6px] bg-gradient-to-b from-[#1E2E42] to-[#091420] shadow-[0_22px_42px_-16px_rgba(11,31,51,0.45)] ring-1 ring-white/15 shrink-0 select-none">
      {/* Side hardware buttons */}
      <span className="absolute -right-[2px] top-[76px] w-[2px] h-9 bg-[#2C3F56] rounded-r-sm" aria-hidden="true" />
      <span className="absolute -left-[2px] top-[62px] w-[2px] h-6 bg-[#2C3F56] rounded-l-sm" aria-hidden="true" />
      <span className="absolute -left-[2px] top-[96px] w-[2px] h-9 bg-[#2C3F56] rounded-l-sm" aria-hidden="true" />

      <div className={`w-full h-full rounded-[22px] overflow-hidden flex flex-col ${screenBg}`}>
        {/* Status bar with camera punch-hole */}
        <div className={`relative px-3.5 pt-1.5 pb-1 flex items-center justify-between text-[8.5px] font-medium ${statusBarClass}`}>
          <span className="font-mono tabular-nums">9:41</span>
          <span
            className="absolute left-1/2 -translate-x-1/2 top-1.5 w-2 h-2 rounded-full bg-[#09131E]"
            aria-hidden="true"
          />
          <div className="flex items-center gap-0.5 opacity-90">
            <Signal className="w-2.5 h-2.5" aria-hidden="true" />
            <Wifi className="w-2.5 h-2.5" aria-hidden="true" />
            <BatteryFull className="w-2.5 h-2.5" aria-hidden="true" />
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">{children}</div>

        {bottomNav && (
          <div className="bg-white border-t border-[#E2E8F0] px-1.5 py-1.5 grid grid-cols-4 gap-0.5 shrink-0">
            {bottomNav.map((item) => (
              <div
                key={item.label}
                className={`flex flex-col items-center justify-center gap-0.5 text-[7.5px] font-medium ${
                  item.active ? 'text-[#0F2D4A]' : 'text-[#8494A7]'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BrowserMockup({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-[446px] h-[288px] sm:h-[304px] rounded-lg border border-[#B9C8D9] bg-white shadow-[0_20px_42px_-18px_rgba(11,31,51,0.35)] overflow-hidden flex flex-col select-none">
      {/* Browser chrome */}
      <div className="h-8 px-3 bg-[#EDF1F6] border-b border-[#D5DFE9] flex items-center gap-2.5 shrink-0">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="flex-1 min-w-0 bg-white border border-[#D5DFE9] rounded-sm px-2 py-0.5 flex items-center gap-1.5 text-[9px] text-[#58677A] font-mono">
          <Globe className="w-2.5 h-2.5 text-[#0F2D4A] shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <div className="flex-1 flex min-h-0 overflow-hidden bg-[#F8FAFC] text-[#0B1F33]">
        {children}
      </div>
    </div>
  );
}

const SLIDES: ShowcaseSlide[] = [
  // 1. Mobile E-Commerce
  {
    id: 'ecommerce-mobile',
    platform: 'Mobile App',
    title: 'E-Commerce Store App',
    subtitle: 'Product catalogue, cart checkout & order tracking',
    category: 'Mobile · Retail & Shopping',
    backdropClass: 'bg-gradient-to-br from-[#F0F4F8] via-[#FFFFFF] to-[#E2E9F2]',
    renderScreen: () => (
      <PhoneMockup
        statusBarClass="bg-[#0F2D4A] text-white"
        bottomNav={[
          { icon: <Home className="w-3 h-3" aria-hidden="true" />, label: 'Shop', active: true },
          { icon: <Search className="w-3 h-3" aria-hidden="true" />, label: 'Search' },
          { icon: <ShoppingBag className="w-3 h-3" aria-hidden="true" />, label: 'Cart' },
          { icon: <User className="w-3 h-3" aria-hidden="true" />, label: 'Account' },
        ]}
      >
        <div className="bg-[#0F2D4A] text-white px-3 pb-2.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-tight">StoreFront</span>
            <span className="text-[8px] bg-white/15 px-1.5 py-0.5 rounded-sm font-medium">GBP</span>
          </div>
          <div className="mt-1.5 bg-white text-[#64748B] rounded-sm px-2 py-1 flex items-center gap-1 text-[8.5px]">
            <Search className="w-2.5 h-2.5 text-[#0F2D4A]" aria-hidden="true" />
            <span className="truncate">Search bags, desk gear...</span>
          </div>
        </div>

        <div className="p-2 flex-1 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#0B1F33]">
            <span>Featured</span>
            <span className="text-[#0F2D4A]">All</span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <div className="bg-white border border-[#E2E8F0] rounded-md overflow-hidden flex items-center gap-2 p-1.5">
              <img
                src={PRODUCT_BAG_IMG}
                alt="Canvas weekender bag"
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-sm object-cover shrink-0 bg-[#E9EEF4]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-semibold truncate">Canvas Weekender</p>
                <p className="text-[8px] text-[#58677A] flex items-center gap-0.5 mt-0.5">
                  <Star className="w-2 h-2 fill-amber-400 text-amber-400" aria-hidden="true" />
                  4.9 · In stock
                </p>
                <p className="font-mono text-[10px] font-bold text-[#0F2D4A] mt-0.5 tabular-nums">£48.50</p>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-md overflow-hidden flex items-center gap-2 p-1.5">
              <img
                src={PRODUCT_ORGANIZER_IMG}
                alt="Slate desk organizer tray"
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-sm object-cover shrink-0 bg-[#F1F3F5]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-semibold truncate">Desk Organizer</p>
                <p className="text-[8px] text-[#58677A] flex items-center gap-0.5 mt-0.5">
                  <Star className="w-2 h-2 fill-amber-400 text-amber-400" aria-hidden="true" />
                  4.8 · Free ship
                </p>
                <p className="font-mono text-[10px] font-bold text-[#0F2D4A] mt-0.5 tabular-nums">£24.00</p>
              </div>
            </div>
          </div>

          <div className="mt-auto bg-white border border-[#DCE3EC] rounded-md p-2 space-y-1.5">
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-[#58677A]">Bag (2 items)</span>
              <span className="font-mono font-bold text-[#0B1F33] tabular-nums">£72.50</span>
            </div>
            <div className="w-full py-1.5 rounded-sm bg-[#0F2D4A] text-white text-center text-[9px] font-semibold">
              Checkout Now
            </div>
          </div>
        </div>
      </PhoneMockup>
    ),
  },

  // 2. Mobile EduSphere ERP
  {
    id: 'school-erp-mobile',
    platform: 'Mobile App',
    title: 'EduSphere ERP · School App',
    subtitle: 'Attendance, fee records, staff & branch updates',
    category: 'Mobile · Education ERP',
    backdropClass: 'bg-gradient-to-br from-[#ECEFF9] via-[#F7F8FC] to-[#DCE3F5]',
    renderScreen: () => (
      <PhoneMockup
        screenBg="bg-[#F5F7FB]"
        statusBarClass="bg-[#1E2B7B] text-white"
        bottomNav={[
          { icon: <Home className="w-3 h-3" aria-hidden="true" />, label: 'Home', active: true },
          { icon: <ClipboardCheck className="w-3 h-3" aria-hidden="true" />, label: 'Classes' },
          { icon: <IndianRupee className="w-3 h-3" aria-hidden="true" />, label: 'Fees' },
          { icon: <Users className="w-3 h-3" aria-hidden="true" />, label: 'Staff' },
        ]}
      >
        <div className="bg-gradient-to-br from-[#1E2B7B] to-[#2C3E9E] text-white px-3 pt-1.5 pb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4 text-[#1E2B7B]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold truncate">EduSphere ERP</p>
              <p className="text-[8.5px] text-indigo-100 truncate">Main Campus</p>
            </div>
          </div>
        </div>

        <div className="px-2 -mt-3.5 flex-1 flex flex-col gap-2">
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-2 grid grid-cols-2 gap-1.5">
            <div>
              <p className="text-[7.5px] text-[#58677A]">Attendance</p>
              <p className="mt-0.5 text-[14px] font-bold font-mono text-[#1E2B7B] tabular-nums leading-none">94.2%</p>
            </div>
            <div className="pl-1.5 border-l border-[#EEF2F6]">
              <p className="text-[7.5px] text-[#58677A]">Students</p>
              <p className="mt-0.5 text-[14px] font-bold font-mono text-[#0B1F33] tabular-nums leading-none">648</p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden divide-y divide-[#EEF2F6]">
            <div className="px-2.5 py-1.5 bg-[#F8FAFC] text-[8px] font-semibold text-[#58677A]">
              Today&apos;s Status
            </div>
            {[
              { name: 'Class 8-A Roll Call', status: 'Done', cls: 'text-emerald-700 bg-emerald-50' },
              { name: 'Term Fees', status: '₹1.8L Due', cls: 'text-amber-700 bg-amber-50' },
              { name: 'Notices', status: '3 Sent', cls: 'text-[#1E2B7B] bg-indigo-50' },
              { name: 'Bus Routes', status: 'Active', cls: 'text-emerald-700 bg-emerald-50' },
            ].map((item) => (
              <div key={item.name} className="px-2.5 py-2 flex items-center justify-between gap-1 text-[8.5px]">
                <span className="font-medium truncate">{item.name}</span>
                <span className={`px-1 py-0.5 rounded-sm font-mono text-[7.5px] font-semibold shrink-0 tabular-nums ${item.cls}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </PhoneMockup>
    ),
  },

  // 3. Web App — GST Seekhlo Portal
  {
    id: 'gst-seekhlo-web',
    platform: 'Web App',
    title: 'GST Seekhlo · Web Portal',
    subtitle: 'Browser-based GST return simulation & practice suite',
    category: 'Web App · Tax & Simulation',
    backdropClass: 'bg-gradient-to-br from-[#EAF0F7] via-[#F6F9FC] to-[#D8E3EF]',
    renderScreen: () => (
      <BrowserMockup url="gstseekhlo.rkinfraventures.in/returns">
        <aside className="w-24 bg-[#0F2D4A] text-slate-200 p-2.5 flex flex-col gap-2 shrink-0">
          <p className="text-[9.5px] font-bold text-white pb-1.5 border-b border-white/15">
            GST Seekhlo
          </p>
          {['Dashboard', 'GSTR-1', 'GSTR-3B', 'Invoices', 'Practice'].map((nav, i) => (
            <span
              key={nav}
              className={`text-[8.5px] px-2 py-1 rounded-sm ${
                i === 1 ? 'bg-white/15 text-white font-semibold' : 'text-slate-300'
              }`}
            >
              {nav}
            </span>
          ))}
        </aside>

        <div className="flex-1 p-3 flex flex-col gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-[#0B1F33]">GSTR-1 Practice Return</p>
              <p className="text-[8.5px] text-[#58677A]">Financial Year 2026–27 · Safe Sandbox</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#0F2D4A] text-white text-[8px] font-semibold shrink-0">
              <FileCheck2 className="w-2.5 h-2.5" aria-hidden="true" />
              Validate
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">B2B Invoices</p>
              <p className="font-mono text-xs font-bold text-[#0B1F33] tabular-nums mt-0.5">24</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Taxable Value</p>
              <p className="font-mono text-xs font-bold text-[#0B1F33] tabular-nums mt-0.5">₹4.8L</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Total Tax</p>
              <p className="font-mono text-xs font-bold text-[#0F2D4A] tabular-nums mt-0.5">₹86.4K</p>
            </div>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-sm overflow-hidden flex-1">
            <div className="grid grid-cols-12 px-2.5 py-1.5 bg-[#F0F4F8] text-[8px] font-semibold text-[#58677A]">
              <span className="col-span-4">Return Table</span>
              <span className="col-span-4 text-right">Taxable</span>
              <span className="col-span-4 text-right">Status</span>
            </div>
            <div className="divide-y divide-[#EEF2F6] text-[8.5px]">
              {[
                { name: '4A · B2B Regular', amt: '₹3,20,000', status: 'Ready' },
                { name: '7 · B2C Others', amt: '₹1,15,000', status: 'Ready' },
                { name: '12 · HSN Summary', amt: '₹4,35,000', status: 'Verified' },
              ].map((row) => (
                <div key={row.name} className="grid grid-cols-12 px-2.5 py-2 items-center">
                  <span className="col-span-5 font-medium truncate">{row.name}</span>
                  <span className="col-span-4 text-right font-mono tabular-nums">{row.amt}</span>
                  <span className="col-span-3 text-right font-semibold text-emerald-700">{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },

  // 4. Mobile KhataBill GST Invoice
  {
    id: 'gst-invoice-mobile',
    platform: 'Mobile App',
    title: 'KhataBill · GST Invoice App',
    subtitle: 'Tax invoice billing, CGST/SGST calculation & PDF print',
    category: 'Mobile · Billing & GST',
    backdropClass: 'bg-gradient-to-br from-[#F0F4F8] via-[#FFFFFF] to-[#DDE5EF]',
    renderScreen: () => (
      <PhoneMockup
        screenBg="bg-[#F4F6F9]"
        statusBarClass="bg-[#0F2D4A] text-white"
        bottomNav={[
          { icon: <ReceiptText className="w-3 h-3" aria-hidden="true" />, label: 'Bills', active: true },
          { icon: <Users className="w-3 h-3" aria-hidden="true" />, label: 'Parties' },
          { icon: <Package className="w-3 h-3" aria-hidden="true" />, label: 'Stock' },
          { icon: <BookOpen className="w-3 h-3" aria-hidden="true" />, label: 'GST' },
        ]}
      >
        <div className="bg-[#0F2D4A] text-white px-3 pt-1.5 pb-2.5 flex items-center justify-between">
          <div>
            <p className="text-[10.5px] font-bold leading-tight">KhataBill GST</p>
            <p className="text-[8px] text-slate-200">Tax Invoice</p>
          </div>
          <span className="font-mono text-[8px] bg-white/15 px-1.5 py-0.5 rounded-sm">18%</span>
        </div>

        <div className="p-2 flex-1 flex flex-col gap-2">
          <div className="bg-white rounded-md border border-[#DCE3EC] p-2.5 space-y-2">
            <div className="pb-1.5 border-b border-dashed border-[#CBD5E1]">
              <p className="text-[7.5px] font-semibold text-[#58677A]">INVOICE NO.</p>
              <p className="text-[10px] font-bold font-mono tabular-nums">#INV-2026-204</p>
            </div>

            <div className="space-y-1 text-[8.5px]">
              <div className="flex justify-between">
                <span>Hardware (x4)</span>
                <span className="font-mono tabular-nums">₹8,500</span>
              </div>
              <div className="flex justify-between">
                <span>Service Charge</span>
                <span className="font-mono tabular-nums">₹3,500</span>
              </div>
              <div className="pt-1 border-t border-[#EEF2F6] flex justify-between text-[#58677A]">
                <span>CGST 9% + SGST 9%</span>
                <span className="font-mono tabular-nums">₹2,160</span>
              </div>
            </div>

            <div className="pt-1.5 border-t border-[#0F2D4A]/20 flex items-center justify-between bg-[#F0F4F8] -mx-2.5 -mb-2.5 px-2.5 py-2 rounded-b-md">
              <span className="text-[9px] font-semibold">Total</span>
              <span className="font-mono text-[11px] font-bold text-[#0F2D4A] tabular-nums">₹14,160</span>
            </div>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-1.5">
            <div className="py-1.5 rounded-sm border border-[#CBD5E1] bg-white text-[#0F2D4A] flex items-center justify-center gap-1 text-[8.5px] font-semibold">
              <Printer className="w-2.5 h-2.5" aria-hidden="true" />
              Print
            </div>
            <div className="py-1.5 rounded-sm bg-[#0F2D4A] text-white flex items-center justify-center gap-1 text-[8.5px] font-semibold">
              <Share2 className="w-2.5 h-2.5" aria-hidden="true" />
              PDF
            </div>
          </div>
        </div>
      </PhoneMockup>
    ),
  },

  // 5. Mobile Truck Hisab
  {
    id: 'truck-hisab-mobile',
    platform: 'Mobile App',
    title: 'Truck Hisab · Fleet Ledger',
    subtitle: 'Trip freight, diesel advance & supplier accounts',
    category: 'Mobile · Transport & Fleet',
    backdropClass: 'bg-gradient-to-br from-[#E6ECF2] via-[#F2F5F9] to-[#D4DDE8]',
    renderScreen: () => (
      <PhoneMockup
        screenBg="bg-[#0F1B29]"
        statusBarClass="bg-[#0B1520] text-white"
        bottomNav={[
          { icon: <Truck className="w-3 h-3" aria-hidden="true" />, label: 'Trips', active: true },
          { icon: <Fuel className="w-3 h-3" aria-hidden="true" />, label: 'Diesel' },
          { icon: <Users className="w-3 h-3" aria-hidden="true" />, label: 'Drivers' },
          { icon: <Wallet className="w-3 h-3" aria-hidden="true" />, label: 'Hisab' },
        ]}
      >
        <div className="relative h-[112px] shrink-0 overflow-hidden">
          <img
            src={TRUCK_BANNER_IMG}
            alt="Commercial freight truck driving on highway at sunset"
            width={400}
            height={224}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B29] via-[#0F1B29]/35 to-transparent" />
          <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between">
            <span className="text-[9.5px] font-bold text-white">Truck Hisab</span>
            <span className="font-mono text-[7.5px] bg-amber-400 text-[#0B1520] font-bold px-1 py-0.5 rounded-sm tabular-nums">
              RJ-14
            </span>
          </div>
          <div className="absolute bottom-2 left-2.5 right-2.5">
            <p className="text-[9.5px] font-bold text-white leading-tight">Jaipur → Delhi</p>
            <p className="text-[8px] text-amber-200">Active Trip Ledger</p>
          </div>
        </div>

        <div className="p-2 flex-1 flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-1">
            {[
              { label: 'Owner', cls: 'bg-[#1D3552] border-amber-400/60 text-amber-300' },
              { label: 'Driver', cls: 'bg-[#17283D] border-slate-700 text-sky-300' },
              { label: 'Party', cls: 'bg-[#17283D] border-slate-700 text-emerald-300' },
            ].map((role) => (
              <div key={role.label} className={`rounded-sm border py-1.5 text-center text-[8px] font-semibold ${role.cls}`}>
                {role.label}
              </div>
            ))}
          </div>

          <div className="bg-[#162536] border border-slate-700/80 rounded-md divide-y divide-slate-700/60 text-[8.5px]">
            <div className="px-2.5 py-2 flex justify-between text-slate-200">
              <span>Freight</span>
              <span className="font-mono font-semibold text-white tabular-nums">₹42,500</span>
            </div>
            <div className="px-2.5 py-2 flex justify-between text-slate-300">
              <span>Diesel/Toll</span>
              <span className="font-mono text-amber-300 tabular-nums">−₹11,200</span>
            </div>
            <div className="px-2.5 py-2 flex justify-between text-slate-300">
              <span>Advance</span>
              <span className="font-mono text-amber-300 tabular-nums">−₹5,000</span>
            </div>
            <div className="px-2.5 py-2 flex justify-between bg-[#1D324A] rounded-b-md">
              <span className="font-semibold text-white">Net</span>
              <span className="font-mono font-bold text-emerald-300 tabular-nums">₹26,300</span>
            </div>
          </div>
        </div>
      </PhoneMockup>
    ),
  },

  // 6. Web App — Multi-Branch ERP Dashboard
  {
    id: 'erp-dashboard-web',
    platform: 'Web App',
    title: 'EduSphere ERP · Web Admin',
    subtitle: 'Multi-branch analytics, fees overview & staff reports',
    category: 'Web App · School & Business ERP',
    backdropClass: 'bg-gradient-to-br from-[#ECEFF9] via-[#F8FAFC] to-[#DCE4F5]',
    renderScreen: () => (
      <BrowserMockup url="erp.rkinfraventures.in/analytics">
        <aside className="w-24 bg-[#1E2B7B] text-indigo-100 p-2.5 flex flex-col gap-2 shrink-0">
          <p className="text-[9.5px] font-bold text-white pb-1.5 border-b border-white/15">
            EduSphere
          </p>
          {['Overview', 'Branches', 'Attendance', 'Fee Dues', 'Reports'].map((nav, i) => (
            <span
              key={nav}
              className={`text-[8.5px] px-2 py-1 rounded-sm ${
                i === 0 ? 'bg-white/20 text-white font-semibold' : 'text-indigo-100/80'
              }`}
            >
              {nav}
            </span>
          ))}
        </aside>

        <div className="flex-1 p-3 flex flex-col gap-2.5 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-[#0B1F33]">Multi-Branch Summary</p>
              <p className="text-[8.5px] text-[#58677A]">3 Active Campuses · Term II</p>
            </div>
            <BarChart3 className="w-4 h-4 text-[#1E2B7B]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Students</p>
              <p className="font-mono text-xs font-bold tabular-nums mt-0.5">1,420</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Attendance</p>
              <p className="font-mono text-xs font-bold text-[#1E2B7B] tabular-nums mt-0.5">94.8%</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Collected</p>
              <p className="font-mono text-xs font-bold text-emerald-700 tabular-nums mt-0.5">₹18.4L</p>
            </div>
          </div>

          {/* Clean bar chart */}
          <div className="flex-1 bg-white border border-[#DCE3EC] rounded-sm p-2.5 flex flex-col justify-between">
            <p className="text-[8.5px] font-semibold text-[#334155]">Monthly Fee Collection Trend</p>
            <div className="flex items-end justify-between gap-2 h-20 pt-2">
              {[
                { m: 'Jul', h: '52%' },
                { m: 'Aug', h: '76%' },
                { m: 'Sep', h: '64%' },
                { m: 'Oct', h: '88%' },
                { m: 'Nov', h: '72%' },
                { m: 'Dec', h: '94%' },
              ].map((bar) => (
                <div key={bar.m} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <div
                    className="w-full max-w-[26px] rounded-t-sm bg-[#1E2B7B]/85"
                    style={{ height: bar.h }}
                  />
                  <span className="text-[7.5px] font-mono text-[#58677A]">{bar.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },

  // 7. Mobile KantaPrint & GharKhata
  {
    id: 'weighbridge-budget-mobile',
    platform: 'Mobile App',
    title: 'KantaPrint & GharKhata',
    subtitle: 'Weighbridge printing & household expense tracking',
    category: 'Mobile · Utility & Finance',
    backdropClass: 'bg-gradient-to-br from-[#EDF1F5] via-[#F7F9FB] to-[#DCE4EE]',
    renderScreen: () => (
      <PhoneMockup
        screenBg="bg-[#111827]"
        statusBarClass="bg-[#0B1220] text-white"
        bottomNav={[
          { icon: <Scale className="w-3 h-3" aria-hidden="true" />, label: 'Scale', active: true },
          { icon: <Printer className="w-3 h-3" aria-hidden="true" />, label: 'Print' },
          { icon: <Wallet className="w-3 h-3" aria-hidden="true" />, label: 'Budget' },
          { icon: <BookOpen className="w-3 h-3" aria-hidden="true" />, label: 'Logs' },
        ]}
      >
        <div className="p-2 flex-1 flex flex-col gap-2">
          <div className="rounded-lg overflow-hidden border border-slate-700 bg-[#1A2230]">
            <div className="bg-amber-400 text-[#0B1220] px-2.5 py-1.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[9px] font-bold">
                <Scale className="w-3 h-3" aria-hidden="true" />
                KantaPrint
              </span>
              <span className="font-mono text-[8px] font-bold tabular-nums">#WP-118</span>
            </div>
            <div className="px-2 py-2.5 text-center border-b border-slate-700/80">
              <p className="text-[7.5px] text-slate-400">NET WEIGHT</p>
              <p className="font-mono text-[20px] font-bold text-amber-300 leading-none mt-1 tabular-nums">
                24,850 <span className="text-[10px] text-slate-300">kg</span>
              </p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-slate-700/80 text-center py-1.5 text-[8px]">
              <div>
                <p className="text-slate-400">Gross</p>
                <p className="font-mono font-semibold text-white tabular-nums">34,200</p>
              </div>
              <div>
                <p className="text-slate-400">Tare</p>
                <p className="font-mono font-semibold text-white tabular-nums">9,350</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-gradient-to-br from-[#0F5132] to-[#0B3E27] border border-emerald-700/60 p-2.5 text-white mt-auto">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold">
                <Wallet className="w-3 h-3 text-emerald-200" aria-hidden="true" />
                GharKhata
              </span>
              <span className="text-[7.5px] text-emerald-200">Dec 2026</span>
            </div>
            <p className="mt-1.5 text-[7.5px] text-emerald-200">Remaining</p>
            <p className="font-mono text-[16px] font-bold leading-tight tabular-nums">₹18,450</p>
            <div className="mt-1.5 h-1 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-3/5 bg-emerald-300" />
            </div>
          </div>
        </div>
      </PhoneMockup>
    ),
  },

  // 8. Web App — E-Commerce & Invoice Admin Portal
  {
    id: 'commerce-admin-web',
    platform: 'Web App',
    title: 'Commerce & Invoice Web Admin',
    subtitle: 'Online orders, customer invoices & CSV report exports',
    category: 'Web App · E-Commerce & Billing',
    backdropClass: 'bg-gradient-to-br from-[#F0F4F8] via-[#FFFFFF] to-[#DFE7F0]',
    renderScreen: () => (
      <BrowserMockup url="admin.rkinfraventures.in/orders">
        <div className="flex-1 p-3 flex flex-col gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DCE3EC]">
            <div>
              <p className="text-[11px] font-bold text-[#0B1F33]">Orders &amp; Billing Console</p>
              <p className="text-[8.5px] text-[#58677A]">UK &amp; EU Store Operations</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border border-[#B9C8D9] bg-white text-[#0F2D4A] text-[8px] font-semibold shrink-0">
              <Download className="w-2.5 h-2.5" aria-hidden="true" />
              Export CSV
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Today&apos;s Orders</p>
              <p className="font-mono text-xs font-bold tabular-nums mt-0.5">38</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Revenue</p>
              <p className="font-mono text-xs font-bold text-[#0F2D4A] tabular-nums mt-0.5">£2,840</p>
            </div>
            <div className="bg-white border border-[#DCE3EC] rounded-sm p-2">
              <p className="text-[7.5px] text-[#58677A]">Fulfilled</p>
              <p className="font-mono text-xs font-bold text-emerald-700 tabular-nums mt-0.5">96%</p>
            </div>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-sm overflow-hidden flex-1">
            <div className="grid grid-cols-12 px-2.5 py-1.5 bg-[#F0F4F8] text-[8px] font-semibold text-[#58677A]">
              <span className="col-span-3">Order</span>
              <span className="col-span-4">Customer</span>
              <span className="col-span-3 text-right">Amount</span>
              <span className="col-span-2 text-right">State</span>
            </div>
            <div className="divide-y divide-[#EEF2F6] text-[8.5px]">
              {[
                { id: '#UK-904', name: 'Oliver Grant', amt: '£72.50', state: 'Paid' },
                { id: '#EU-903', name: 'Clara Weber', amt: '€124.00', state: 'Shipped' },
                { id: '#UK-902', name: 'Hannah Patel', amt: '£48.50', state: 'Paid' },
                { id: '#EU-901', name: 'Lucas Martin', amt: '€89.00', state: 'Done' },
              ].map((row) => (
                <div key={row.id} className="grid grid-cols-12 px-2.5 py-2 items-center">
                  <span className="col-span-3 font-mono font-semibold text-[#0F2D4A] tabular-nums">{row.id}</span>
                  <span className="col-span-4 truncate">{row.name}</span>
                  <span className="col-span-3 text-right font-mono tabular-nums">{row.amt}</span>
                  <span className="col-span-2 text-right font-semibold text-emerald-700">{row.state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BrowserMockup>
    ),
  },
];

export function HeroShowcaseSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (nextIndex: number) => {
    const wrapped = (nextIndex + SLIDES.length) % SLIDES.length;
    setActiveIndex(wrapped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: wrapped * trackRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (isPaused || mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % SLIDES.length;
        if (trackRef.current) {
          trackRef.current.scrollTo({
            left: next * trackRef.current.clientWidth,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleManualScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const nearest = Math.round(el.scrollLeft / el.clientWidth);
    if (nearest !== activeIndex && nearest >= 0 && nearest < SLIDES.length) {
      setActiveIndex(nearest);
    }
  };

  const currentSlide = SLIDES[activeIndex];

  return (
    <div
      className="w-full rounded-lg overflow-hidden border border-[#DCE3EC] bg-white flex flex-col shadow-[0_12px_32px_-20px_rgba(15,45,74,0.22)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Mobile and web application UI design showcase"
    >
      <div
        ref={trackRef}
        onScroll={handleManualScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-[438px] sm:h-[452px]"
      >
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`relative w-full h-full shrink-0 snap-center flex items-center justify-center px-3 sm:px-5 py-4 overflow-hidden ${slide.backdropClass}`}
            aria-hidden={index !== activeIndex}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] [background-size:28px_28px]"
              aria-hidden="true"
            />
            <div className="relative z-10 w-full flex items-center justify-center">
              {slide.renderScreen()}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-[#DCE3EC] bg-[#F5F7FA] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#58677A] truncate">{currentSlide.category}</p>
          <p className="text-xs font-semibold text-[#0B1F33] truncate">{currentSlide.title}</p>
          <p className="text-[11px] text-[#58677A] truncate">{currentSlide.subtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono text-[11px] text-[#58677A] tabular-nums mr-1">
            0{activeIndex + 1}/0{SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label="Previous showcase slide"
            className="w-8 h-8 inline-flex items-center justify-center rounded-sm border border-[#DCE3EC] bg-white text-[#0F2D4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label="Next showcase slide"
            className="w-8 h-8 inline-flex items-center justify-center rounded-sm border border-[#DCE3EC] bg-white text-[#0F2D4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-sm border border-[#DCE3EC] bg-white text-[#0F2D4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div
        className="grid grid-cols-8 border-t border-[#DCE3EC] bg-white"
        role="tablist"
        aria-label="Select showcase slide"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              onClick={() => scrollToSlide(index)}
              className={`h-1.5 transition-colors duration-150 cursor-pointer ${
                isActive ? 'bg-[#0F2D4A]' : 'bg-[#DCE3EC] hover:bg-[#B9C8D9]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
