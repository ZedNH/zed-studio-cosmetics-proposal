import React, { useState, useEffect, useRef } from 'react';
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
  Tag,
  UserCircle,
  Share2,
  CreditCard,
  Box,
  ShoppingBag,
  Shapes,
  ListChecks,
  Video,
  Store,
  Gift,
  Package,
  Phone,
  MessageCircle,
} from 'lucide-react';
import {
  UI_COPY,
  PILLARS,
  toBnDigits,
} from './data/proposalData';
import {
  THEME_PRESETS,
  loadInitialConfig,
  formatCurrency,
} from './utils/proposalConfig';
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
  'delivery-time': Clock,
  revisions: RefreshCw,
  'file-support': FolderCheck,
  'social-profile-cover': UserCircle,
  'social-post-designs': Share2,
  'stationery-suite': CreditCard,
  'hero-label-3d': Box,
  'shopping-bag-seal': ShoppingBag,
  'color-shade-architecture': Palette,
  'brand-pattern-system': Shapes,
  'packaging-inci-structure': ListChecks,
  // Promoted add-on fallbacks
  'packaging-3sku': Package,
  'renders-3d': Box,
  'pr-unboxing-kit': Gift,
  'motion-reel-pack': Video,
  'social-launch-templates': Share2,
  'ecommerce-storefront': Store,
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
  const [lang, setLang] = useState(initialCfg.defaultLang || 'en');
  const [activePillar, setActivePillar] = useState('all');
  const [activeDeliverableId, setActiveDeliverableId] = useState(null);
  const [hoveredPreview, setHoveredPreview] = useState(null); // { item, x, y, above }
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [clientName, setClientName] = useState(initialCfg.clientName || '');
  const [brandNote, setBrandNote] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hoverTimerRef = useRef(null);

  const copy = UI_COPY[lang];
  const theme = THEME_PRESETS[config.themeId] || THEME_PRESETS.botanical;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      setHoveredPreview(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
  const netBasePrice = Math.max(0, config.basePriceBDT - (config.discountBDT || 0));
  const grandTotal = netBasePrice + chosenAddonObjects.reduce((s, a) => s + a.priceBDT, 0);

  const num = (n) => (lang === 'bn' ? toBnDigits(n) : String(n));
  const fmt = (amt) => formatCurrency(amt, lang, config.currency);

  const handleCardMouseEnter = (item, e) => {
    // Only trigger floating hover window on fine-pointer desktop/laptop screens
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      const popupHalfW = 175;
      const cx = Math.min(
        Math.max(rect.left + rect.width / 2, popupHalfW + 12),
        window.innerWidth - popupHalfW - 12
      );
      const above = rect.top > 315;
      const y = above ? rect.top - 10 : rect.bottom + 10;
      setHoveredPreview({ item, x: cx, y, above });
    }, 90);
  };

  const handleCardMouseLeave = () => {
    clearTimeout(hoverTimerRef.current);
    setHoveredPreview(null);
  };

  const effectiveClientName = clientName.trim() || config.clientName.trim();
  const contactName = config.agencyContactName || 'Tushar';
  const contactPhoneDisplay = config.agencyWhatsApp || '+8801302100428';
  const contactPhoneDigits = contactPhoneDisplay.replace(/[^\d]/g, '') || '8801302100428';
  const quickWaUrl = `https://wa.me/${contactPhoneDigits}?text=${encodeURIComponent(
    `Hi ${contactName}, I am reviewing the ZED Studio ${config.projectTitle.en} Proposal${
      effectiveClientName ? ` for ${effectiveClientName}` : ''
    } (${fmt(grandTotal)}).`
  )}`;

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden bg-[#F4F2EC] text-[#1A2418] selection:bg-[#C8D8A8] selection:text-[#162015] ${
        lang === 'bn' ? 'lang-bn' : ''
      }`}
    >
      {/* =====================================================================
          CLEAN TOP NAVIGATION BAR (CO-BRANDING + EN/বাংলা + PDF + ADMIN)
      ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? 'backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-gradient-to-b from-black/75 to-transparent'
        }`}
        style={scrolled ? { backgroundColor: `${theme.heroBg}EB` } : undefined}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Left: ZED Studio × Client Logo Co-Branding */}
          <a href="#top" className="flex items-center gap-2.5 group min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>

            {config.clientLogo && (
              <>
                <span className="text-white/45 text-xs font-bold">×</span>
                <div className="w-9 h-9 rounded-xl bg-white p-1.5 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={config.clientLogo}
                    alt={effectiveClientName || 'Client Logo'}
                    className="w-full h-full object-contain"
                  />
                </div>
              </>
            )}

            <div className="truncate">
              <div className="font-bold text-sm sm:text-base tracking-wide text-white leading-none truncate">
                ZED Studio
              </div>
              <div className="text-[10px] text-white/65 mt-0.5 hidden sm:block truncate">
                {effectiveClientName || (lang === 'bn' ? 'ব্র্যান্ড প্রপোজাল' : 'Brand Proposal')}
              </div>
            </div>
          </a>

          {/* Center Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/80">
            <a href="#top" className="hover:text-white transition">
              {lang === 'bn' ? 'ওভারভিউ' : 'Overview'}
            </a>
            <a href="#scope" className="hover:text-white transition">
              {lang === 'bn' ? 'কাজের পরিধি' : 'Scope'}
            </a>
            {config.sections?.addons !== false && (
              <a href="#addons" className="hover:text-white transition">
                {lang === 'bn' ? 'অ্যাড-অন' : 'Add-ons'}
              </a>
            )}
            {config.sections?.visualStudio !== false && (
              <a href="#visual-studio" className="hover:text-white transition">
                {lang === 'bn' ? 'ভিজ্যুয়াল ল্যাব' : 'Visual Lab'}
              </a>
            )}
            <a href="#investment-bar" className="hover:text-white transition">
              {lang === 'bn' ? 'বাজেট' : 'Investment'}
            </a>
          </nav>

          {/* Right Controls: EN/বাংলা + Download PDF + Admin */}
          <div className="flex items-center gap-2 shrink-0">
            {config.sections?.langToggle !== false && (
              <div
                role="group"
                aria-label="Language Switcher"
                className="inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    lang === 'en' ? 'text-[#162015]' : 'text-white/75 hover:text-white'
                  }`}
                  style={lang === 'en' ? { backgroundColor: theme.sage } : undefined}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                    lang === 'bn' ? 'text-[#162015]' : 'text-white/75 hover:text-white'
                  }`}
                  style={lang === 'bn' ? { backgroundColor: theme.sage } : undefined}
                >
                  বাংলা
                </button>
              </div>
            )}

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

            {!isSharedLink && (
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                title="Open Admin Panel"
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
          HERO SECTION — SUNLIT BOTANICAL LUXURY (WITH CLIENT LOGO & DISCOUNT)
      ===================================================================== */}
      <section
        id="top"
        className="relative text-white pt-24 pb-24 sm:pt-32 sm:pb-32 overflow-hidden no-print"
        style={{ backgroundColor: theme.heroBg }}
      >
        <div
          className="absolute inset-0 bg-cover bg-right-bottom sm:bg-right opacity-95"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}images/botanical-hero.jpg)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${theme.heroBg} 0%, ${theme.heroBg}D8 45%, ${theme.heroBg}30 100%)`,
          }}
        />
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background: `linear-gradient(180deg, ${theme.heroBg}66 0%, transparent 45%, ${theme.heroBg}BB 100%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            {/* Clean Proposal Pill (Shows Client Logo + Name if added in Admin!) */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-medium text-white/90 mb-5">
              {config.clientLogo && (
                <img
                  src={config.clientLogo}
                  alt="Client Logo"
                  className="w-5 h-5 rounded-md bg-white p-0.5 object-contain"
                />
              )}
              <span>{lang === 'bn' ? 'প্রজেক্ট প্রপোজাল ও কোটেশন' : 'Project Proposal'}</span>
              {effectiveClientName && (
                <>
                  <span className="text-white/40">•</span>
                  <span className="font-bold" style={{ color: theme.sage }}>
                    {effectiveClientName}
                  </span>
                </>
              )}
              {config.clientTagline && (
                <span className="hidden sm:inline text-white/65 text-[11px]">
                  ({config.clientTagline})
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] text-white">
              {config.projectTitle[lang]}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-md">
              {config.subtitle[lang]}
            </p>

            {/* Discount Badge if active */}
            {config.discountBDT > 0 && (
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC800] text-[#141418] text-xs font-bold shadow-sm">
                <Tag className="w-3.5 h-3.5" />
                <span>
                  {config.discountLabel}: -{fmt(config.discountBDT)}
                </span>
              </div>
            )}

            {/* Budget & Delivery Strip */}
            <div className="mt-6 flex items-center gap-6 sm:gap-8">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0"
                  style={{ color: theme.sage }}
                >
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-white/65">
                    {lang === 'bn' ? 'প্রজেক্ট বাজেট' : 'Project Budget'}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg sm:text-xl font-bold font-mono-code text-white">
                      {fmt(netBasePrice)}
                    </span>
                    {config.discountBDT > 0 && (
                      <span className="text-xs font-mono-code text-white/50 line-through">
                        {fmt(config.basePriceBDT)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0"
                  style={{ color: theme.sage }}
                >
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

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#scope"
                className="px-6 py-3 rounded-full text-[#162015] font-bold text-sm inline-flex items-center gap-2 transition shadow-lg"
                style={{ backgroundColor: theme.sage }}
              >
                <span>{lang === 'bn' ? 'প্রজেক্ট ওভারভিউ' : 'Project Overview'}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              {config.sections?.addons !== false && (
                <a
                  href="#addons"
                  className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition backdrop-blur-md"
                >
                  <span>{lang === 'bn' ? 'অ্যাড-অন দেখুন' : 'View Add-ons'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          FLOATING OVERLAPPING "PROJECT FLOW" RIBBON CARD
      ===================================================================== */}
      {config.sections?.projectFlow !== false && (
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
              <div className="hidden sm:block absolute top-5 left-8 right-8 h-px bg-[#D5D1C5]" />
              <div className="grid grid-cols-5 gap-1 sm:gap-4 relative">
                {PROJECT_FLOW_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.en} className="flex flex-col items-center text-center min-w-0">
                      <div
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-sm ring-2 sm:ring-4 ring-[#EFECE4]"
                        style={{ backgroundColor: theme.primary, color: theme.sage }}
                      >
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
      )}

      {/* =====================================================================
          PROJECT SCOPE & DELIVERABLES — 4-COLUMN CARDS + HOVER POPUP WINDOW
      ===================================================================== */}
      <section id="scope" className="pt-14 pb-12 sm:pt-18 sm:pb-16 bg-[#F4F2EC] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2418] tracking-tight">
                {lang === 'bn'
                  ? 'প্রজেক্ট স্কোপ ও ডেলিভারেবলস'
                  : 'Project Scope & Deliverables'}
              </h2>
              <p className="text-xs sm:text-sm text-[#606A5E] mt-1 max-w-xl">
                {lang === 'bn'
                  ? 'যেকোনো আইটেমে মাউস রাখলে প্রিভিউ পপআপ দেখুন এবং ক্লিক করে বিস্তারিত পড়ুন।'
                  : 'Hover any item for an instant animated preview popup, or click to view the complete breakdown.'}
              </p>
            </div>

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
                      active ? 'text-white shadow-xs' : 'text-[#4F594C] hover:text-[#1A2418]'
                    }`}
                    style={active ? { backgroundColor: theme.primary } : undefined}
                  >
                    {p.label[lang].replace(/^\d+\s*·\s*/, '')} ({num(count)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Compact Pill Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredDeliverables.map((item) => {
              const Icon =
                DELIVERABLE_ICONS[item.id] ||
                DELIVERABLE_ICONS[item.visualId] ||
                Sparkles;
              const isPrintHighlight = item.id === 'printing-materials-guideline';

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  onMouseEnter={(e) => handleCardMouseEnter(item, e)}
                  onMouseLeave={handleCardMouseLeave}
                  onClick={() => {
                    setHoveredPreview(null);
                    setActiveDeliverableId(item.id);
                  }}
                  className="group text-left rounded-2xl px-4 py-3.5 border transition-all flex items-center justify-between gap-3 cursor-pointer shadow-2xs hover:shadow-md"
                  style={
                    isPrintHighlight
                      ? { backgroundColor: theme.softBg, borderColor: theme.softBorder }
                      : { backgroundColor: '#FFFFFF', borderColor: '#E5E2D9' }
                  }
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                      style={
                        isPrintHighlight
                          ? { backgroundColor: theme.primary, color: theme.sage }
                          : { backgroundColor: '#F3F5EE', color: theme.primary }
                      }
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[13px] sm:text-sm text-[#1A2418] leading-snug line-clamp-2">
                        {item.title[lang].split(' (')[0]}
                      </div>
                      {item.isBonus && (
                        <span
                          className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono-code font-bold uppercase tracking-wider"
                          style={{ backgroundColor: theme.softBg, color: theme.primary }}
                        >
                          {lang === 'bn' ? 'বোনাস' : 'Bonus'}
                        </span>
                      )}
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
              REVISIONS, SUPPORT & BOTANICAL INVESTMENT ROW
          =============================================================== */}
          <div className="mt-10 grid md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-7 rounded-2xl bg-white border border-[#E5E2D9] p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <RefreshCw className="w-5 h-5" style={{ color: theme.primary }} />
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
                      icon: BookOpen,
                      title:
                        lang === 'bn'
                          ? '২৫ পৃষ্ঠার ভিজ্যুয়াল ব্র্যান্ড বুক'
                          : '25-Page Visual Brand Book',
                      sub:
                        lang === 'bn'
                          ? 'প্রিন্ট ও ডিজিটাল মাস্টার গাইডলাইন'
                          : 'Print & digital brand identity bible',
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
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: theme.softBg, color: theme.primary }}
                        >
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

            {/* Right 5 Cols: Dark Botanical Investment Card */}
            <div
              className="md:col-span-5 relative rounded-2xl overflow-hidden text-white p-6 sm:p-7 flex flex-col justify-between shadow-xl"
              style={{ backgroundColor: theme.darkCard }}
            >
              <div
                className="absolute inset-0 bg-cover bg-right opacity-40 mix-blend-luminosity"
                style={{
                  backgroundImage: `url(${import.meta.env.BASE_URL}images/botanical-hero.jpg)`,
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg, ${theme.darkCard} 0%, ${theme.darkCard}CC 60%, transparent 100%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center gap-2 text-xs font-semibold"
                  style={{ color: theme.sage }}
                >
                  <Coins className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ইনভেস্টমেন্ট' : 'Investment'}</span>
                </div>
                <div className="text-xs text-white/70 mt-4">
                  {lang === 'bn' ? 'মোট প্রজেক্ট বাজেট' : 'Total Project Cost'}
                </div>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono-code text-white">
                    {fmt(grandTotal)}
                  </span>
                  {config.discountBDT > 0 && (
                    <span className="text-xs font-mono-code text-white/50 line-through">
                      {fmt(grandTotal + config.discountBDT)}
                    </span>
                  )}
                </div>
                <div className="text-[11px] mt-1" style={{ color: theme.sage }}>
                  {selectedAddons.length > 0
                    ? lang === 'bn'
                      ? `মূল প্যাকেজ + ${num(selectedAddons.length)}টি অ্যাড-অন`
                      : `Core Package + ${selectedAddons.length} Selected Add-on${selectedAddons.length > 1 ? 's' : ''}`
                    : lang === 'bn'
                    ? `মূল প্যাকেজ · ${num(config.deliveryWeeks)} সপ্তাহে ডেলিভারি`
                    : `Core Package · ${config.deliveryWeeks} Weeks Delivery`}
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#addons"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[#162015] font-bold text-sm transition shadow-md"
                  style={{ backgroundColor: theme.sage }}
                >
                  <span>{lang === 'bn' ? 'শুরু করুন' : 'Let’s Get Started'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition backdrop-blur-md"
                >
                  <MessageCircle className="w-4 h-4" style={{ color: theme.sage }} />
                  <span>{lang === 'bn' ? `হোয়াটসঅ্যাপ (${contactName})` : `WhatsApp ${contactName}`}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ADD-ON PACKAGES & CORE RIBBON & SUMMARY BAR
      ===================================================================== */}
      {config.sections?.addons !== false && (
        <ScopeBuilderSection
          lang={lang}
          config={config}
          theme={theme}
          selectedAddons={selectedAddons}
          setSelectedAddons={setSelectedAddons}
          clientName={clientName}
          setClientName={setClientName}
          brandNote={brandNote}
          setBrandNote={setBrandNote}
        />
      )}

      {/* =====================================================================
          INTERACTIVE BRAND EXPERIENCE STUDIO
      ===================================================================== */}
      {config.sections?.visualStudio !== false && (
        <ExperienceShowcaseSection lang={lang} copy={copy} />
      )}

      {/* =====================================================================
          CLEAN FOOTER WITH DIRECT CONTACT (ADMIN HIDDEN ON SHARED LINKS!)
      ===================================================================== */}
      <footer
        className="text-white/75 py-10 no-print"
        style={{ backgroundColor: theme.heroBg }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-bold text-sm text-white">ZED STUDIO</div>
              <div className="text-xs text-white/60">{copy.footerTagline}</div>
              <div className="text-[11px] text-white/50 mt-0.5">
                {lang === 'bn'
                  ? `যোগাযোগ: ${contactName} · ${contactPhoneDisplay}`
                  : `Direct Contact: ${contactName} · ${contactPhoneDisplay}`}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-[#162015] transition shadow-sm"
              style={{ backgroundColor: theme.sage }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? `হোয়াটসঅ্যাপ (${contactName})` : `WhatsApp (${contactName})`}</span>
            </a>
            <a
              href={`tel:${contactPhoneDisplay}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 text-white font-semibold transition"
            >
              <Phone className="w-3.5 h-3.5" style={{ color: theme.sage }} />
              <span>{contactPhoneDisplay}</span>
            </a>
            {!isSharedLink && (
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/8 hover:bg-white/15 text-white/75 hover:text-white transition cursor-pointer"
              >
                <Settings className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Contact Button (Always Accessible on Desktop & Phone) */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${contactName} on WhatsApp`}
        className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1F7A4C] hover:bg-[#18633D] text-white text-xs sm:text-sm font-bold shadow-[0_12px_32px_rgba(0,0,0,0.3)] border border-white/20 transition hover:scale-105 no-print"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span className="hidden sm:inline">
          {lang === 'bn' ? `হোয়াটসঅ্যাপ (${contactName})` : `WhatsApp ${contactName}`}
        </span>
      </a>

      {/* =====================================================================
          FLOATING MOUSE-HOVER PREVIEW POPUP WINDOW (DESKTOP HOVER!)
      ===================================================================== */}
      <AnimatePresence>
        {hoveredPreview && !activeDeliverable && (
          <motion.div
            key={hoveredPreview.item.id}
            initial={{ opacity: 0, scale: 0.94, y: hoveredPreview.above ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{
              left: hoveredPreview.x,
              top: hoveredPreview.y,
              transform: hoveredPreview.above
                ? 'translate(-50%, -100%)'
                : 'translate(-50%, 0%)',
            }}
            className="fixed z-[85] w-[340px] pointer-events-none rounded-2xl bg-white border border-[#D8D4C8] shadow-[0_24px_60px_rgba(16,24,16,0.28)] overflow-hidden no-print"
          >
            {/* Animated SVG or Real Mockup Preview */}
            <div className="relative h-36 bg-[#121218]">
              {hoveredPreview.item.previewImage ? (
                <img
                  src={`${import.meta.env.BASE_URL}${hoveredPreview.item.previewImage}`}
                  alt={hoveredPreview.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ItemVisual
                  id={hoveredPreview.item.visualId || hoveredPreview.item.id}
                  className="w-full h-full"
                />
              )}
              <span
                className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono-code font-bold shadow"
                style={{ backgroundColor: theme.heroBg, color: theme.sage }}
              >
                #{hoveredPreview.item.number[lang]} · {hoveredPreview.item.badge[lang]}
              </span>
            </div>

            {/* Hover Popup Body */}
            <div className="p-4 space-y-2.5">
              <div>
                <div className="font-bold text-sm text-[#1A2418] leading-snug">
                  {hoveredPreview.item.title[lang].split(' (')[0]}
                </div>
                <p className="text-[11.5px] text-[#556052] mt-1 leading-relaxed line-clamp-2">
                  {hoveredPreview.item.shortDesc[lang]}
                </p>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#ECE9E0]">
                {hoveredPreview.item.deliverables[lang].slice(0, 2).map((line) => (
                  <div key={line} className="flex items-start gap-1.5 text-[11px] text-[#283425]">
                    <Check
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: theme.primary }}
                    />
                    <span className="line-clamp-1">{line}</span>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex items-center justify-between text-[10px] font-mono-code text-[#6B7468]">
                <span>✓ {copy.includedTag}</span>
                <span className="font-semibold" style={{ color: theme.primary }}>
                  {lang === 'bn' ? 'বিস্তারিত দেখতে ক্লিক করুন →' : 'Click for full details →'}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          DELIVERABLE DETAIL MODAL (ON CLICK / MOBILE TAP)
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
              <div className="relative bg-[#121218] h-52 sm:h-60 shrink-0">
                {activeDeliverable.previewImage ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${activeDeliverable.previewImage}`}
                    alt={activeDeliverable.title[lang]}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ItemVisual
                    id={activeDeliverable.visualId || activeDeliverable.id}
                    className="w-full h-full"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveDeliverableId(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-mono-code font-bold border border-white/15"
                  style={{ backgroundColor: `${theme.heroBg}E0`, color: theme.sage }}
                >
                  #{activeDeliverable.number[lang]} · {activeDeliverable.badge[lang]}
                </span>
              </div>

              <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1A2418]">
                    {activeDeliverable.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556052] mt-2 leading-relaxed">
                    {activeDeliverable.detailDesc[lang]}
                  </p>
                </div>

                <div
                  className="p-3.5 rounded-xl border text-xs text-[#203018]"
                  style={{ backgroundColor: theme.softBg, borderColor: theme.softBorder }}
                >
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
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: theme.primary }}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 cursor-pointer"
                  style={{ color: theme.primary }}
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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 cursor-pointer"
                  style={{ color: theme.primary }}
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
          ADVANCED 5-TAB AGENCY ADMIN PANEL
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
