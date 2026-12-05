import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Check,
  FileText,
  Sparkles,
  Globe,
} from 'lucide-react';
import {
  AGENCY_INFO,
  UI_COPY,
  PILLARS,
  CORE_DELIVERABLES,
  OPTIONAL_ADDONS,
  formatBDT,
  toBnDigits,
} from './data/proposalData';
import ExperienceShowcaseSection from './components/InteractiveSimulators';
import ScopeBuilderSection from './components/ScopeBuilderSection';
import ItemVisual from './components/ItemVisuals';

export default function App() {
  const [lang, setLang] = useState('en'); // 'en' | 'bn'
  const [activePillar, setActivePillar] = useState('all');
  const [expandedCards, setExpandedCards] = useState([
    'positioning-strategy',
    'responsive-logo-system',
  ]);
  const [expandAll, setExpandAll] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const copy = UI_COPY[lang];

  const filteredDeliverables =
    activePillar === 'all'
      ? CORE_DELIVERABLES
      : CORE_DELIVERABLES.filter((d) => d.pillar === activePillar);

  const toggleCard = (id) => {
    if (expandAll) setExpandAll(false);
    setExpandedCards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleExpandAll = () => {
    if (expandAll) {
      setExpandAll(false);
      setExpandedCards([]);
    } else {
      setExpandAll(true);
      setExpandedCards(CORE_DELIVERABLES.map((d) => d.id));
    }
  };

  const chosenAddonObjects = OPTIONAL_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const totalInvestmentBDT =
    AGENCY_INFO.basePriceBDT +
    chosenAddonObjects.reduce((sum, a) => sum + a.priceBDT, 0);

  return (
    <div
      className={`min-h-screen bg-[#09090C] text-[#F7F4EF] selection:bg-[#FFC800] selection:text-[#09090C] ${
        lang === 'bn' ? 'lang-bn' : ''
      }`}
    >
      {/* =====================================================================
          ULTRA-CLEAN MINIMALIST TOP BAR (LOGO + EN/বাংলা SWITCHER ONLY)
      ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/8 bg-[#09090C]/85 backdrop-blur-xl no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* ZED Studio Brand Mark */}
          <a href="#top" className="flex items-center gap-3 group min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FAF8F4] p-1.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="truncate">
              <div className="font-bold tracking-wider text-sm sm:text-base text-white leading-none">
                ZED STUDIO
              </div>
              <div className="text-[11px] text-white/50 mt-1 truncate">
                {copy.agencySub}
              </div>
            </div>
          </a>

          {/* Clean Bilingual Switcher (English / বাংলা) */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center p-1 rounded-full bg-white/[0.07] border border-white/12 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#FFC800] text-[#09090C] shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#FFC800] text-[#09090C] shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          HERO SECTION — CRYSTAL-CLEAR PROJECT PROPOSAL & OFFICIAL QUOTATION
      ===================================================================== */}
      <section
        id="top"
        className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden zed-grid-bg no-print"
      >
        {/* Subtle Warm Studio Glow */}
        <div className="pointer-events-none absolute -top-36 right-1/4 w-[480px] h-[480px] rounded-full bg-[#FFC800]/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-[#C98A7B]/10 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 7 Cols: Clear Proposal Identity & Official Quotation Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Clean Proposal Document Header Pill */}
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#FFC800]/14 border border-[#FFC800]/35 mb-5">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#FFC800] shrink-0" />
                  <span className="text-xs font-semibold text-[#FFC800] tracking-wide">
                    {copy.proposalBadge}
                  </span>
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs text-white/85 font-medium">
                  {copy.preparedBy}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[72px] font-medium leading-[1.06] tracking-tight text-white">
                {copy.heroTitleLine1}{' '}
                <span className="italic text-[#ECD093]">{copy.heroTitleAccent}</span>{' '}
                {copy.heroTitleLine2}
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-white/70 max-w-2xl leading-relaxed">
                {copy.heroSubtitle}
              </p>

              {/* Official Quotation Box — Immediately Understandable! */}
              <div className="mt-6 sm:mt-8 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/15 p-5 sm:p-7 backdrop-blur-md max-w-2xl shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <div className="text-xs font-mono-code uppercase tracking-wider text-[#FFC800]">
                      {copy.quotationCardLabel}
                    </div>
                    <div className="text-sm text-white/80 mt-1 font-medium">
                      {copy.quotationIncludes}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-3xl sm:text-4xl font-bold font-mono-code text-[#FFC800] whitespace-nowrap">
                      {formatBDT(40000, lang)}
                    </div>
                    <div className="text-[11px] text-white/55 mt-0.5">
                      {copy.quotationMeta}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href="#deliverables"
                    className="flex-1 py-3.5 px-5 rounded-xl bg-[#FFC800] hover:bg-[#ffd63f] text-[#09090C] font-bold text-sm inline-flex items-center justify-center gap-2 transition shadow-lg shadow-[#FFC800]/15"
                  >
                    <span>{copy.exploreScopeBtn}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                  <a
                    href="#pricing"
                    className="py-3.5 px-5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/15 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition"
                  >
                    <span>{copy.customizeBtn}</span>
                  </a>
                </div>
              </div>

              {/* 4 Key Deliverable Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 max-w-2xl">
                {copy.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.025]"
                  >
                    <div className="font-mono-code text-xl sm:text-2xl font-bold text-white">
                      {stat.num}
                    </div>
                    <div className="text-xs text-white/55 mt-0.5 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right 5 Cols: Cosmetics Brand Identity Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#151413]">
                <img
                  src={`${import.meta.env.BASE_URL}images/cosmetics-hero.jpg`}
                  alt="ZED Studio Cosmetics Brand Identity Mockup"
                  className="w-full h-[320px] sm:h-[460px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-transparent to-transparent opacity-85" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
                    {copy.forClient}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15">
                  <div className="text-[11px] font-mono-code text-[#FFC800] uppercase tracking-wider">
                    ZED STUDIO · BRAND LAUNCH DELIVERABLES
                  </div>
                  <div className="font-editorial text-xl sm:text-2xl text-white mt-0.5">
                    {lang === 'bn'
                      ? 'নামকরণ থেকে শেলফ-রেডি প্রিমিয়াম ব্র্যান্ডিং'
                      : 'Strategy, Naming, Logo System & Print Bible'}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 01 — 20 INCLUDED DELIVERABLES EXPLORER (EDITORIAL IVORY)
      ===================================================================== */}
      <section
        id="deliverables"
        className="py-20 sm:py-28 bg-[#F7F4EF] text-[#121216] zed-light-grid-bg no-print"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121216] text-[#FFC800] text-xs font-mono-code uppercase tracking-wider mb-3">
                {copy.scopeBadge}
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#111115] leading-[1.08]">
                {copy.scopeTitle}{' '}
                <span className="italic">{copy.scopeTitleItalic}</span>
              </h2>
              <p className="text-black/65 text-sm sm:text-lg mt-2.5 leading-relaxed">
                {copy.scopeDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleExpandAll}
              className="self-start lg:self-end px-4 py-2.5 rounded-xl border border-black/15 bg-white hover:bg-black hover:text-white text-xs font-mono-code uppercase tracking-wider font-semibold transition cursor-pointer shrink-0"
            >
              {expandAll ? copy.collapseAll : copy.expandAll}
            </button>
          </div>

          {/* Mobile-Friendly Horizontal Scrollable Pillar Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 sm:mb-9">
            {PILLARS.map((p) => {
              const active = activePillar === p.id;
              const count =
                p.id === 'all'
                  ? CORE_DELIVERABLES.length
                  : CORE_DELIVERABLES.filter((d) => d.pillar === p.id).length;

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePillar(p.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#111115] text-white shadow-md'
                      : 'bg-white text-black/70 border border-black/10 hover:border-black/30'
                  }`}
                >
                  <span>{p.label[lang]}</span>
                  <span
                    className={`text-[11px] font-mono-code px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#FFC800] text-black font-bold'
                        : 'bg-black/6 text-black/60'
                    }`}
                  >
                    {lang === 'bn' ? toBnDigits(count) : count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 20 Deliverable Cards Grid */}
          <motion.div layout className="grid md:grid-cols-2 gap-3.5 sm:gap-5">
            {filteredDeliverables.map((item) => {
              const isOpen = expandAll || expandedCards.includes(item.id);
              return (
                <motion.div
                  layout
                  key={item.id}
                  className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[#111115] shadow-xl ring-1 ring-[#111115]/10'
                      : 'border-black/10 hover:border-black/30 shadow-2xs'
                  }`}
                >
                  <div
                    onClick={() => toggleCard(item.id)}
                    className="group/visual cursor-pointer"
                  >
                    <ItemVisual id={item.id} className="h-36 sm:h-44 w-full" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    className="w-full text-left p-4 sm:p-6 flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl font-mono-code text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#111115] text-[#FFC800]'
                            : 'bg-[#F4F0E8] text-[#111115]'
                        }`}
                      >
                        {item.number[lang]}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] sm:text-[11px] font-mono-code px-2.5 py-0.5 rounded-full bg-[#F4F0E8] text-black/70 font-medium">
                            {item.badge[lang]}
                          </span>
                          <span className="text-[11px] font-mono-code text-emerald-700 font-semibold">
                            ✓ {copy.includedTag}
                          </span>
                        </div>
                        <h3 className="font-editorial text-xl sm:text-[26px] font-semibold text-[#111115] mt-1 leading-snug">
                          {item.title[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-black/65 mt-1 leading-relaxed">
                          {item.shortDesc[lang]}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 w-8 h-8 rounded-full border border-black/12 flex items-center justify-center shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 bg-[#111115] text-white' : 'text-black/60'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-2 border-t border-black/8 bg-[#FCFBF8] space-y-3.5">
                          <p className="text-xs sm:text-sm text-black/75 leading-relaxed pt-2">
                            {item.detailDesc[lang]}
                          </p>

                          <div className="p-3.5 rounded-xl bg-[#FFC800]/18 border border-[#FFC800]/40 text-xs text-[#141418]">
                            <strong className="font-semibold block mb-0.5">
                              {copy.whyCosmetics}
                            </strong>
                            {item.cosmeticsImpact[lang]}
                          </div>

                          <div>
                            <div className="text-[11px] font-mono-code uppercase tracking-wider text-black/50 mb-2">
                              {copy.whatYouGet}
                            </div>
                            <ul className="space-y-1.5">
                              {item.deliverables[lang].map((d) => (
                                <li
                                  key={d}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-black/85 font-medium"
                                >
                                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — EXPERIENCE WHAT YOU RECEIVE (UPGRADED BENTO + STUDIO)
      ===================================================================== */}
      <ExperienceShowcaseSection lang={lang} copy={copy} />

      {/* =====================================================================
          SECTION 03 — PACKAGES, ADD-ONS & OFFICIAL QUOTATION BUILDER
      ===================================================================== */}
      <ScopeBuilderSection
        lang={lang}
        selectedAddons={selectedAddons}
        setSelectedAddons={setSelectedAddons}
      />

      {/* =====================================================================
          CLEAN FOOTER
      ===================================================================== */}
      <footer className="bg-[#060608] border-t border-white/10 py-12 pb-24 lg:pb-12 text-white/65 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shrink-0">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider text-sm sm:text-base">
                ZED STUDIO
              </div>
              <div className="text-xs text-white/50">{copy.footerTagline}</div>
            </div>
          </div>

          <div className="text-xs text-white/45">{copy.footerNote}</div>
        </div>
      </footer>

      {/* =====================================================================
          PRINT-READY OFFICIAL QUOTATION SHEET (WHEN SAVING PDF / PRINTING)
      ===================================================================== */}
      <div className="hidden print-only p-10 text-black bg-white">
        <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={`${import.meta.env.BASE_URL}zed-logo.png`}
              alt="ZED Studio"
              className="w-14 h-14 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold tracking-wider">ZED STUDIO</h1>
              <p className="text-xs text-gray-600">
                Project Proposal & Official Quotation — Cosmetics Brand Launching
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase text-gray-500">Total Quotation</div>
            <div className="text-2xl font-bold">
              {formatBDT(totalInvestmentBDT, lang)}
            </div>
          </div>
        </div>

        <h2 className="text-lg font-bold mb-3">
          Core Cosmetics Brand Launching Package ({formatBDT(40000, lang)})
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs mb-6">
          {CORE_DELIVERABLES.map((d) => (
            <div key={d.id} className="border-b border-gray-200 py-1 flex justify-between">
              <span>
                <strong>{d.number[lang]}.</strong> {d.title[lang]}
              </span>
              <span>✓</span>
            </div>
          ))}
        </div>

        {chosenAddonObjects.length > 0 && (
          <>
            <h2 className="text-lg font-bold mb-2">Selected Optional Services</h2>
            <div className="space-y-1.5 text-xs mb-6">
              {chosenAddonObjects.map((a) => (
                <div key={a.id} className="flex justify-between border-b border-gray-200 py-1">
                  <span>+ {a.title[lang]}</span>
                  <span className="font-semibold">{formatBDT(a.priceBDT, lang)}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mt-6 pt-4 border-t border-black text-xs flex justify-between">
          <span>Delivery: 6 Weeks · 3 Revisions · 1-Year File Support</span>
          <span>Prepared by ZED Studio</span>
        </div>
      </div>
    </div>
  );
}
