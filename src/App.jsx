import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Check,
  Printer,
  Settings,
  X,
  Target,
  Network,
  Users,
  Gem,
  Layers,
  BookOpen,
  TrendingUp,
  Quote,
  Globe,
  Grid,
  Calendar,
  Image,
  Scan,
  FileText,
  Type,
  Headphones,
  Clock,
  RefreshCw,
  FolderCheck,
  Sparkles,
  Rocket,
  Palette,
  PenTool,
  Coins,
} from 'lucide-react';
import {
  UI_COPY,
  PILLARS,
  formatBDT,
  toBnDigits,
} from './data/proposalData';
import { loadInitialConfig } from './utils/proposalConfig';
import ExperienceShowcaseSection from './components/InteractiveSimulators';
import ScopeBuilderSection from './components/ScopeBuilderSection';
import ItemVisual from './components/ItemVisuals';
import PrintQuotation from './components/PrintQuotation';
import AdminPanel from './components/AdminPanel';

const DELIVERABLE_ICONS = {
  'positioning-strategy': Target,
  'mind-mapping': Network,
  'audience-persona': Users,
  'brand-personality': Gem,
  'strategy-sessions': Calendar,
  'name-options': Layers,
  'name-meaning-story': BookOpen,
  'future-prospects': TrendingUp,
  'tagline-ideas': Quote,
  'domain-availability': Globe,
  'visual-moodboard': Image,
  'responsive-logo-system': Grid,
  'logo-placement-experiment': Scan,
  'typography-system': Type,
  'visual-brand-guideline': FileText,
  'printing-materials-guideline': Printer,
  'dedicated-support-manager': Headphones,
  'delivery-time': Clock,
  revisions: RefreshCw,
  'file-support': FolderCheck,
};

const PROJECT_FLOW_STEPS = [
  { icon: Target, en: 'Strategy', bn: 'স্ট্র্যাটেজি' },
  { icon: PenTool, en: 'Brand Identity', bn: 'ব্র্যান্ড আইডেন্টিটি' },
  { icon: Palette, en: 'Visual System', bn: 'ভিজ্যুয়াল সিস্টেম' },
  { icon: Layers, en: 'Guideline', bn: 'গাইডলাইন' },
  { icon: Rocket, en: 'Launch Ready', bn: 'লঞ্চ রেডি' },
];

export default function App() {
  const [{ config: initialCfg, isSharedLink }] = useState(() => loadInitialConfig());
  const [config, setConfig] = useState(initialCfg);
  const [lang, setLang] = useState('en'); // 'en' | 'bn'
  const [activePillar, setActivePillar] = useState('all');
  const [activeDeliverableId, setActiveDeliverableId] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [clientName, setClientName] = useState(initialCfg.clientName || '');
  const [brandNote, setBrandNote] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const copy = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Support opening admin via #admin or Ctrl+Shift+A
  useEffect(() => {
    if (window.location.hash === '#admin') setAdminOpen(true);
    const onKey = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const enabledDeliverables = config.deliverables.filter((d) => d.enabled);
  const filteredDeliverables =
    activePillar === 'all'
      ? enabledDeliverables
      : enabledDeliverables.filter((d) => d.pillar === activePillar);

  const activeDeliverableIdx = enabledDeliverables.findIndex(
    (d) => d.id === activeDeliverableId
  );
  const activeDeliverable =
    activeDeliverableIdx >= 0 ? enabledDeliverables[activeDeliverableIdx] : null;

  const chosenAddonObjects = config.addons
    .filter((a) => a.enabled)
    .filter((a) => selectedAddons.includes(a.id));
  const grandTotalBDT =
    config.basePriceBDT + chosenAddonObjects.reduce((s, a) => s + a.priceBDT, 0);

  const num = (n) => (lang === 'bn' ? toBnDigits(n) : String(n));

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden bg-[#F4F2EC] text-[#1A2418] selection:bg-[#C8D8A8] selection:text-[#162015] ${
        lang === 'bn' ? 'lang-bn' : ''
      }`}
    >
      {/* =====================================================================
          CLEAN TOP NAVIGATION BAR (MATCHES REFERENCE IMAGE)
      ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-[#162015]/92 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-gradient-to-b from-[#111910]/85 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Left: ZED Studio Logo */}
          <a href="#top" className="flex items-center gap-2.5 group min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="truncate">
              <div className="font-bold text-sm sm:text-base tracking-wide text-white leading-none">
                ZED Studio
              </div>
              <div className="text-[10px] text-white/60 mt-0.5 hidden sm:block">
                {lang === 'bn' ? 'ব্র্যান্ড প্রপোজাল' : 'Brand Proposal'}
              </div>
            </div>
          </a>

          {/* Center Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/80">
            <a href="#top" className="hover:text-[#D5E1BD] transition">
              {lang === 'bn' ? 'ওভারভিউ' : 'Overview'}
            </a>
            <a href="#scope" className="hover:text-[#D5E1BD] transition">
              {lang === 'bn' ? 'কাজের পরিধি' : 'Scope'}
            </a>
            <a href="#visual-studio" className="hover:text-[#D5E1BD] transition">
              {lang === 'bn' ? 'ভিজ্যুয়াল ল্যাব' : 'Visual Lab'}
            </a>
            <a href="#addons" className="hover:text-[#D5E1BD] transition">
              {lang === 'bn' ? 'অ্যাড-অন' : 'Add-ons'}
            </a>
            <a href="#investment-bar" className="hover:text-[#D5E1BD] transition">
              {lang === 'bn' ? 'বাজেট' : 'Investment'}
            </a>
          </nav>

          {/* Right Controls: EN/বাংলা + Download PDF + Admin */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Bilingual Switcher */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  lang === 'en' ? 'bg-[#D5E1BD] text-[#162015]' : 'text-white/75 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  lang === 'bn' ? 'bg-[#D5E1BD] text-[#162015]' : 'text-white/75 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>

            {/* Download PDF Crisp White Pill (matches reference top-right!) */}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white hover:bg-[#EAF0DE] text-[#162015] text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">
                {lang === 'bn' ? 'ডাউনলোড পিডিএফ' : 'Download PDF'}
              </span>
            </button>

            {/* Admin Panel Trigger (Hidden automatically on shared client links unless opened via footer) */}
            {!isSharedLink && (
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                title="Open Admin Panel to edit packages for clients"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* =====================================================================
          HERO SECTION — SUNLIT BOTANICAL FOREST LUXURY (MATCHES REFERENCE!)
      ===================================================================== */}
      <section
        id="top"
        className="relative bg-[#162015] text-white pt-24 pb-24 sm:pt-32 sm:pb-32 overflow-hidden no-print"
      >
        {/* Full-bleed Sunlit Botanical Skincare Photo */}
        <div
          className="absolute inset-0 bg-cover bg-right-bottom sm:bg-right opacity-95"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}images/botanical-hero.jpg)`,
          }}
        />
        {/* Smooth readability vignette on mobile + left half */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#131C12] via-[#162015]/88 sm:via-[#162015]/68 to-[#162015]/25 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131C12]/70 via-transparent to-[#131C12]/40 sm:hidden" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            {/* Clean Proposal Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-medium text-[#E5EED4] mb-5">
              <span>{lang === 'bn' ? 'প্রজেক্ট প্রপোজাল ও কোটেশন' : 'Project Proposal'}</span>
              {(clientName.trim() || config.clientName.trim()) && (
                <>
                  <span className="text-white/40">•</span>
                  <span className="text-[#D5E1BD] font-semibold">
                    {clientName.trim() || config.clientName.trim()}
                  </span>
                </>
              )}
            </div>

            {/* Clean Modern Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] text-white">
              {config.projectTitle[lang]}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-md">
              {config.subtitle[lang]}
            </p>

            {/* Budget & Delivery Strip with Vertical Divider (exact reference layout!) */}
            <div className="mt-7 flex items-center gap-6 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#D5E1BD] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-white/65">
                    {lang === 'bn' ? 'প্রজেক্ট বাজেট' : 'Project Budget'}
                  </div>
                  <div className="text-lg sm:text-xl font-bold font-mono-code text-white">
                    {formatBDT(config.basePriceBDT, lang)}
                  </div>
                </div>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#D5E1BD] shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-white/65">
                    {lang === 'bn' ? 'ডেলিভারি সময়' : 'Delivery Time'}
                  </div>
                  <div className="text-lg sm:text-xl font-bold font-mono-code text-white">
                    {num(config.deliveryWeeks)} {lang === 'bn' ? 'সপ্তাহ' : 'Weeks'}
                  </div>
                </div>
              </div>
            </div>

            {/* Soft Sage Pill CTA (matches reference!) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#scope"
                className="px-6 py-3 rounded-full bg-[#D5E1BD] hover:bg-[#C6D6A8] text-[#162015] font-bold text-sm inline-flex items-center gap-2 transition shadow-lg"
              >
                <span>{lang === 'bn' ? 'প্রজেক্ট ওভারভিউ' : 'Project Overview'}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#addons"
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition backdrop-blur-md"
              >
                <span>{lang === 'bn' ? 'অ্যাড-অন দেখুন' : 'View Add-ons'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          FLOATING OVERLAPPING "PROJECT FLOW" RIBBON CARD (MATCHES IMAGE 1!)
      ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 relative z-20 no-print">
        <div className="rounded-2xl bg-[#EFECE4]/95 backdrop-blur-md border border-[#E2DED3] shadow-lg px-5 py-5 sm:px-8 sm:py-6 grid lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-3">
            <h2 className="font-bold text-base sm:text-lg text-[#1A2418]">
              {lang === 'bn' ? 'প্রজেক্ট ফ্লো' : 'Project Flow'}
            </h2>
            <p className="text-xs text-[#606A5E] mt-0.5 leading-relaxed">
              {lang === 'bn'
                ? 'স্ট্র্যাটেজি থেকে পূর্ণাঙ্গ ব্র্যান্ড সিস্টেম।'
                : 'From strategy to a complete brand system.'}
            </p>
          </div>

          <div className="lg:col-span-9 relative">
            {/* Connecting horizontal line on desktop */}
            <div className="hidden sm:block absolute top-5 left-8 right-8 h-px bg-[#D5D1C5]" />
            <div className="grid grid-cols-5 gap-1 sm:gap-4 relative">
              {PROJECT_FLOW_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.en} className="flex flex-col items-center text-center min-w-0">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#3E4F2C] text-[#E6EED5] flex items-center justify-center shadow-sm ring-2 sm:ring-4 ring-[#EFECE4]">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[9.5px] sm:text-xs font-semibold text-[#232F20] mt-1.5 sm:mt-2 leading-tight">
                      {step[lang]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PROJECT SCOPE & DELIVERABLES — 4-COLUMN COMPACT INTERACTIVE CARDS
      ===================================================================== */}
      <section id="scope" className="pt-14 pb-12 sm:pt-18 sm:pb-16 bg-[#F4F2EC] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2418] tracking-tight">
                {lang === 'bn'
                  ? 'প্রজেক্ট স্কোপ ও ডেলিভারেবলস'
                  : 'Project Scope & Deliverables'}
              </h2>
              <p className="text-xs sm:text-sm text-[#606A5E] mt-1 max-w-xl">
                {lang === 'bn'
                  ? 'যেকোনো আইটেমে ক্লিক করে অ্যানিমেটেড প্রিভিউ এবং বিস্তারিত ডেলিভারেবল দেখুন।'
                  : 'Click any deliverable card below to view its animated visual preview and complete breakdown.'}
              </p>
            </div>

            {/* Clean Rounded Filter Pills (Olive Active) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full w-full lg:w-auto bg-white/75 p-1 rounded-full border border-[#E4E1D8] self-start lg:self-end">
              {PILLARS.map((p) => {
                const active = activePillar === p.id;
                const count =
                  p.id === 'all'
                    ? enabledDeliverables.length
                    : enabledDeliverables.filter((d) => d.pillar === p.id).length;

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePillar(p.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#3E502A] text-white shadow-xs'
                        : 'text-[#4F594C] hover:text-[#1A2418]'
                    }`}
                  >
                    {p.label[lang].replace(/^\d+\s*·\s*/, '')} ({num(count)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Compact Pill Cards Grid (Matches Image 1!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredDeliverables.map((item) => {
              const Icon = DELIVERABLE_ICONS[item.id] || Sparkles;
              const isPrintHighlight = item.id === 'printing-materials-guideline';

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveDeliverableId(item.id)}
                  className={`group text-left rounded-2xl px-4 py-3.5 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isPrintHighlight
                      ? 'bg-[#E9EFE0] border-[#D0DFB9] hover:border-[#3E502A] shadow-xs'
                      : 'bg-white border-[#E5E2D9] hover:border-[#3E502A]/50 shadow-2xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isPrintHighlight
                          ? 'bg-[#3E502A] text-[#E6EED5]'
                          : 'bg-[#F3F5EE] text-[#3E502A] group-hover:bg-[#3E502A] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[13px] sm:text-sm text-[#1A2418] leading-snug line-clamp-2">
                        {item.title[lang].split(' (')[0]}
                      </div>
                    </div>
                  </div>

                  <span className="w-6 h-6 rounded-full bg-[#F5F3EE] group-hover:bg-[#3E502A] text-[#556052] group-hover:text-white flex items-center justify-center shrink-0 transition">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* ===============================================================
              REVISIONS, SUPPORT & BOTANICAL INVESTMENT ROW (MATCHES BOTTOM OF IMAGE 1)
          =============================================================== */}
          <div className="mt-10 grid md:grid-cols-12 gap-5 items-stretch">
            {/* Left 7 Cols: Revisions, Sessions & Support Summary Card */}
            <div className="md:col-span-7 rounded-2xl bg-white border border-[#E5E2D9] p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <RefreshCw className="w-5 h-5 text-[#3E502A]" />
                  <h3 className="text-lg font-bold text-[#1A2418]">
                    {lang === 'bn' ? 'রিভিশন ও সাপোর্ট সুবিধা' : 'Revisions & Support'}
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      icon: RefreshCw,
                      title:
                        lang === 'bn'
                          ? `${num(config.revisionRounds)}টি রিভিশন রাউন্ড`
                          : `${config.revisionRounds} Rounds of Revision`,
                      sub:
                        lang === 'bn'
                          ? 'আপনার পূর্ণ সন্তুষ্টি পর্যন্ত পরিমার্জন'
                          : 'Structured refinement cycles',
                    },
                    {
                      icon: Headphones,
                      title:
                        lang === 'bn'
                          ? 'ডেডিকেটেড সাপোর্ট ম্যানেজার'
                          : 'Dedicated Support Manager',
                      sub:
                        lang === 'bn'
                          ? 'একজন নির্দিষ্ট প্রজেক্ট সমন্বয়ক'
                          : 'Single point of contact throughout',
                    },
                    {
                      icon: FolderCheck,
                      title:
                        lang === 'bn'
                          ? `ফাইল সাপোর্ট – ${num(config.fileSupportYears)} বছর`
                          : `File Support – ${config.fileSupportYears} Year${config.fileSupportYears > 1 ? 's' : ''}`,
                      sub:
                        lang === 'bn'
                          ? 'ক্লাউড ব্যাকআপ ও প্রিন্ট ফরম্যাট সহায়তা'
                          : 'Cloud archive & printer format help',
                    },
                    {
                      icon: Calendar,
                      title:
                        lang === 'bn'
                          ? `${num(config.strategySessions)}টি স্ট্র্যাটেজি সেশন · ${num(config.deliveryWeeks)} সপ্তাহ`
                          : `${config.strategySessions} Strategy Sessions · ${config.deliveryWeeks} Weeks`,
                      sub:
                        lang === 'bn'
                          ? 'ধাপে ধাপে লাইভ কনসাল্টেশন'
                          : 'Milestone check-ins from start to finish',
                    },
                  ].map((row) => {
                    const Icon = row.icon;
                    return (
                      <div
                        key={row.title}
                        className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F7F3] border border-[#ECE9E0]"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#E9EFE0] text-[#3E502A] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-[#1A2418] leading-snug">
                            {row.title}
                          </div>
                          <div className="text-xs text-[#667063] mt-0.5">{row.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Dark Botanical Investment Card (Matches Image 1 Bottom-Right!) */}
            <div className="md:col-span-5 relative rounded-2xl overflow-hidden bg-[#192618] text-white p-6 sm:p-7 flex flex-col justify-between shadow-xl">
              {/* Subtle Botanical Leaf Backdrop */}
              <div
                className="absolute inset-0 bg-cover bg-right opacity-40 mix-blend-luminosity"
                style={{
                  backgroundImage: `url(${import.meta.env.BASE_URL}images/botanical-hero.jpg)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#192618] via-[#192618]/85 to-[#2B4021]/45" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D5E1BD]">
                  <Coins className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ইনভেস্টমেন্ট' : 'Investment'}</span>
                </div>
                <div className="text-xs text-white/70 mt-4">
                  {lang === 'bn' ? 'মোট প্রজেক্ট বাজেট' : 'Total Project Cost'}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono-code text-white mt-1">
                  {formatBDT(grandTotalBDT, lang)}
                </div>
                <div className="text-[11px] text-[#C8D8A8] mt-1">
                  {selectedAddons.length > 0
                    ? lang === 'bn'
                      ? `মূল প্যাকেজ + ${num(selectedAddons.length)}টি অ্যাড-অন`
                      : `Core Package + ${selectedAddons.length} Selected Add-on${selectedAddons.length > 1 ? 's' : ''}`
                    : lang === 'bn'
                    ? `মূল প্যাকেজ · ${num(config.deliveryWeeks)} সপ্তাহে ডেলিভারি`
                    : `Core Package · ${config.deliveryWeeks} Weeks Delivery`}
                </div>
              </div>

              <div className="relative z-10 mt-6">
                <a
                  href="#addons"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D5E1BD] hover:bg-[#C6D6A8] text-[#162015] font-bold text-sm transition shadow-md"
                >
                  <span>{lang === 'bn' ? 'শুরু করুন' : 'Let’s Get Started'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ADD-ON PACKAGES & CORE RIBBON & SUMMARY BAR (MATCHES IMAGE 2!)
      ===================================================================== */}
      <ScopeBuilderSection
        lang={lang}
        config={config}
        selectedAddons={selectedAddons}
        setSelectedAddons={setSelectedAddons}
        clientName={clientName}
        setClientName={setClientName}
        brandNote={brandNote}
        setBrandNote={setBrandNote}
      />

      {/* =====================================================================
          INTERACTIVE BRAND EXPERIENCE STUDIO (BOTTLE LOGO LAB & 20P BOOK)
      ===================================================================== */}
      <ExperienceShowcaseSection lang={lang} copy={copy} />

      {/* =====================================================================
          CLEAN FOOTER WITH DISCRETE AGENCY ADMIN TRIGGER
      ===================================================================== */}
      <footer className="bg-[#162015] text-white/70 py-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-bold text-sm text-white">ZED STUDIO</div>
              <div className="text-xs text-white/55">{copy.footerTagline}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-white/45">{copy.footerNote}</span>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 text-white/75 hover:text-white transition cursor-pointer"
            >
              <Settings className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          DELIVERABLE DETAIL MODAL (SHOWS ANIMATED VISUAL + FULL BREAKDOWN)
      ===================================================================== */}
      <AnimatePresence>
        {activeDeliverable && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDeliverableId(null)}
              className="absolute inset-0 bg-[#101810]/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              className="relative w-full max-w-xl rounded-3xl bg-white border border-[#E2DFD6] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Animated SVG Preview Banner */}
              <div className="relative bg-[#121218] h-48 sm:h-52 shrink-0">
                <ItemVisual id={activeDeliverable.id} className="w-full h-full" />
                <button
                  type="button"
                  onClick={() => setActiveDeliverableId(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#192418]/85 text-[#D5E1BD] text-[11px] font-mono-code font-bold border border-white/15">
                  #{activeDeliverable.number[lang]} · {activeDeliverable.badge[lang]}
                </span>
              </div>

              {/* Detail Content */}
              <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1A2418]">
                    {activeDeliverable.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556052] mt-2 leading-relaxed">
                    {activeDeliverable.detailDesc[lang]}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#EDF2E3] border border-[#D1DFB8] text-xs text-[#203018]">
                  <strong className="font-bold block mb-0.5">{copy.whyCosmetics}</strong>
                  {activeDeliverable.cosmeticsImpact[lang]}
                </div>

                <div>
                  <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#6A7467] mb-2">
                    {copy.whatYouGet}
                  </div>
                  <ul className="space-y-1.5">
                    {activeDeliverable.deliverables[lang].map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#243021] font-medium"
                      >
                        <Check className="w-4 h-4 text-[#3E502A] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prev / Next Navigation Footer */}
              <div className="px-5 sm:px-7 py-3.5 bg-[#F7F5F0] border-t border-[#E6E3DA] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      activeDeliverableIdx === 0
                        ? enabledDeliverables.length - 1
                        : activeDeliverableIdx - 1;
                    setActiveDeliverableId(enabledDeliverables[prev].id);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E502A] hover:text-[#1A2418] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'পূর্ববর্তী' : 'Previous'}</span>
                </button>
                <span className="text-[11px] font-mono-code text-[#667063]">
                  {num(activeDeliverableIdx + 1)} / {num(enabledDeliverables.length)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next =
                      activeDeliverableIdx === enabledDeliverables.length - 1
                        ? 0
                        : activeDeliverableIdx + 1;
                    setActiveDeliverableId(enabledDeliverables[next].id);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E502A] hover:text-[#1A2418] cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'পরবর্তী' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          AGENCY ADMIN PANEL (EDIT PACKAGES PER CLIENT)
      ===================================================================== */}
      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        config={config}
        setConfig={setConfig}
      />

      {/* =====================================================================
          1-PAGE PRINT QUOTATION PDF
      ===================================================================== */}
      <PrintQuotation
        lang={lang}
        config={config}
        selectedAddons={selectedAddons}
        clientName={clientName}
        brandNote={brandNote}
      />
    </div>
  );
}
