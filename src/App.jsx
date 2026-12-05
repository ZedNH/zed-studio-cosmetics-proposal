import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Calendar,
  Shield,
  Layers,
  Award,
  FileText,
  Compass,
  PenTool,
  BookOpen,
  Headphones,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  AGENCY_INFO,
  PILLARS,
  CORE_DELIVERABLES,
  OPTIONAL_ADDONS,
  TIMELINE_WEEKS,
} from './data/proposalData';
import {
  ResponsiveLogoLab,
  BrandGuidelineFlipper,
} from './components/InteractiveSimulators';
import ScopeBuilderSection from './components/ScopeBuilderSection';

export default function App() {
  const [activePillar, setActivePillar] = useState('all');
  const [expandedCards, setExpandedCards] = useState(['positioning-strategy', 'responsive-logo-system']);
  const [expandAll, setExpandAll] = useState(false);
  const [activeWeekIdx, setActiveWeekIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState([]);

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
    <div className="min-h-screen bg-[#0A0A0D] text-[#F7F4EF] selection:bg-[#FFC800] selection:text-[#0A0A0D]">
      {/* =====================================================================
          FLOATING GLASS NAVIGATION BAR
      ===================================================================== */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#0A0A0D]/85 backdrop-blur-xl no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* ZED Studio Brand Identity */}
          <a href="#top" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-xl bg-[#FAF8F4] p-1.5 shadow-md shadow-black/40 group-hover:scale-105 transition-transform flex items-center justify-center">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-wider text-base sm:text-lg text-white">
                  ZED STUDIO
                </span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#FFC800]" />
                <span className="hidden sm:inline-block text-[11px] font-mono-code text-white/50 uppercase">
                  Proposal Deck
                </span>
              </div>
              <div className="text-xs text-white/55 hidden md:block">
                Cosmetics Brand Launching · Executive Quotation
              </div>
            </div>
          </a>

          {/* Navigation Anchors */}
          <nav className="hidden xl:flex items-center gap-6 text-sm text-white/70 whitespace-nowrap">
            <a href="#deliverables" className="hover:text-[#FFC800] transition">
              20 Deliverables
            </a>
            <a href="#visual-studio" className="hover:text-[#FFC800] transition">
              Visual Simulators
            </a>
            <a href="#roadmap" className="hover:text-[#FFC800] transition">
              6-Week Roadmap
            </a>
            <a href="#pricing" className="hover:text-[#FFC800] transition">
              Options & Investment
            </a>
          </nav>

          {/* Live Estimate Pill + CTA */}
          <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45">
                Selected Investment
              </span>
              <span className="text-sm font-mono-code font-bold text-[#FFC800]">
                {totalInvestmentBDT.toLocaleString('en-IN')} BDT
              </span>
            </div>
            <a
              href="#pricing"
              className="px-4 py-2.5 rounded-xl bg-[#FFC800] hover:bg-[#ffd53d] text-[#0A0A0D] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition shadow-lg shadow-[#FFC800]/15 whitespace-nowrap"
            >
              <span>Customize Scope</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* =====================================================================
          HERO SECTION — EDITORIAL LUXURY × ZED STUDIO PRECISION
      ===================================================================== */}
      <section
        id="top"
        className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden zed-grid-bg no-print"
      >
        {/* Subtle Ambient Glows */}
        <div className="pointer-events-none absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#FFC800]/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-10 w-[420px] h-[420px] rounded-full bg-[#C98A7B]/10 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left 7 Columns: Editorial Headline & Executive Framing */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/12 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FFC800] animate-pulse" />
                <span className="text-xs font-mono-code uppercase tracking-widest text-[#FFC800]">
                  OFFICIAL QUOTATION · {AGENCY_INFO.proposalCode}
                </span>
              </div>

              <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[78px] font-medium leading-[1.02] tracking-tight text-white">
                Cosmetics Brand{' '}
                <span className="italic text-[#E8C99B]">Launching</span>{' '}
                Architecture.
              </h1>

              <p className="mt-6 text-base sm:text-xl text-white/70 max-w-2xl leading-relaxed">
                Crafted by <strong className="text-white">ZED Studio</strong>—a complete 6-week strategic, verbal, visual, and tactile print identity engineered to transform your cosmetics vision into a shelf-dominating luxury beauty brand.
              </p>

              {/* Core Quotation Highlight Strip */}
              <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border border-white/12 backdrop-blur-md max-w-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono-code uppercase tracking-widest text-white/50">
                    Core Foundation Package (20 Deliverables)
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3 mt-1">
                    <span className="text-3xl sm:text-4xl font-bold font-mono-code text-[#FFC800] whitespace-nowrap">
                      40,000 BDT
                    </span>
                    <span className="text-xs font-mono-code text-white/55 whitespace-nowrap">
                      6 Weeks · 3 Revisions · 1-Year Care
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href="#deliverables"
                    className="px-5 py-3 rounded-xl bg-white text-[#0A0A0D] font-semibold text-sm hover:bg-[#FFC800] transition inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Explore All 20 Items</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Executive Pillar Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 max-w-2xl">
                {[
                  { num: '05', label: 'Brand Name Concepts + Story' },
                  { num: '04', label: 'Responsive Logo Variations' },
                  { num: '20p', label: 'Visual + Print Brand Bible' },
                  { num: '1 Yr', label: 'Dedicated Cloud File Care' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.02]"
                  >
                    <div className="font-mono-code text-2xl font-bold text-white">
                      {stat.num}
                    </div>
                    <div className="text-xs text-white/55 mt-1 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right 5 Columns: Luxury Cosmetics Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#161514]">
                <img
                  src={`${import.meta.env.BASE_URL}images/cosmetics-hero.jpg`}
                  alt="ZED Studio Luxury Cosmetics Brand Identity Mockup"
                  className="w-full h-[440px] sm:h-[510px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-transparent to-transparent opacity-85" />

                {/* Top Floating ZED Studio Stamp */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono-code text-white/90">
                    ZED STUDIO · BEAUTY IDENTITY LAB
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-[#FFC800] text-[#0A0A0D] text-[11px] font-mono-code font-bold">
                    6-WEEK LAUNCH
                  </span>
                </div>

                {/* Bottom Overlay Card inside Hero Image */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/15">
                  <div className="text-xs font-mono-code text-[#FFC800] uppercase tracking-wider">
                    What Your Brand Achieves
                  </div>
                  <div className="font-editorial text-2xl text-white mt-0.5">
                    From Blank Formula to Shelf-Ready Prestige
                  </div>
                  <p className="text-xs text-white/70 mt-1">
                    Cohesive naming, bottle-tested responsive marks, Pantone color architecture, and tactile foil & paper specifications.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 01 — INTERACTIVE 20-DELIVERABLE DEEP-DIVE (LIGHT EDITORIAL IVORY)
      ===================================================================== */}
      <section
        id="deliverables"
        className="py-24 sm:py-32 bg-[#F7F4EF] text-[#121216] zed-light-grid-bg no-print"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121216] text-[#FFC800] text-xs font-mono-code uppercase tracking-widest mb-4">
                Complete Core Scope · 40,000 BDT
              </div>
              <h2 className="font-editorial text-4xl sm:text-6xl text-[#111115] leading-[1.06]">
                Every Deliverable Explained in <span className="italic">Transparent Detail.</span>
              </h2>
              <p className="text-black/65 text-base sm:text-lg mt-3 leading-relaxed">
                Click any of the 20 included deliverables below to inspect what ZED Studio crafts, why it matters specifically for a cosmetics launch, and the exact files you receive.
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleExpandAll}
              className="self-start lg:self-end px-4 py-2.5 rounded-xl border border-black/15 bg-white hover:bg-black hover:text-white text-xs font-mono-code uppercase tracking-wider font-semibold transition cursor-pointer"
            >
              {expandAll ? 'Collapse All Cards' : 'Expand All 20 Details'}
            </button>
          </div>

          {/* Pillar Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {PILLARS.map((p) => {
              const active = activePillar === p.id;
              const count =
                p.id === 'all'
                  ? CORE_DELIVERABLES.length
                  : CORE_DELIVERABLES.filter((d) => d.pillar === p.id).length;

              return (
                <button
                  key={p.id}
                  onClick={() => setActivePillar(p.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#111115] text-white shadow-lg'
                      : 'bg-white text-black/70 border border-black/10 hover:border-black/30'
                  }`}
                >
                  <span>{p.label}</span>
                  <span
                    className={`text-[11px] font-mono-code px-2 py-0.5 rounded-full ${
                      active ? 'bg-[#FFC800] text-black font-bold' : 'bg-black/6 text-black/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Deliverable Cards Grid */}
          <motion.div layout className="grid md:grid-cols-2 gap-4 sm:gap-5">
            {filteredDeliverables.map((item) => {
              const isOpen = expandAll || expandedCards.includes(item.id);
              return (
                <motion.div
                  layout
                  key={item.id}
                  className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[#111115] shadow-xl ring-1 ring-[#111115]/10'
                      : 'border-black/10 hover:border-black/30 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    className="w-full text-left p-6 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-11 h-11 rounded-xl font-mono-code text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#111115] text-[#FFC800]'
                            : 'bg-[#F4F0E8] text-[#111115]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F0E8] text-black/70 font-medium">
                            {item.badge}
                          </span>
                          <span className="text-[11px] font-mono-code text-emerald-700 font-semibold">
                            ✓ Included
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#111115] mt-1 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-black/65 mt-1 leading-relaxed">
                          {item.shortDesc}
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
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-black/8 bg-[#FCFBF8] space-y-4">
                          <p className="text-sm text-black/75 leading-relaxed pt-2">
                            {item.detailDesc}
                          </p>

                          {/* Cosmetics Value Highlight */}
                          <div className="p-3.5 rounded-xl bg-[#FFC800]/18 border border-[#FFC800]/40 text-xs text-[#141418]">
                            <strong className="font-semibold uppercase font-mono-code tracking-wider block mb-0.5">
                              Why It Matters for Cosmetics:
                            </strong>
                            {item.cosmeticsImpact}
                          </div>

                          {/* Concrete Client Outputs */}
                          <div>
                            <div className="text-[11px] font-mono-code uppercase tracking-wider text-black/50 mb-2">
                              What You Receive:
                            </div>
                            <ul className="space-y-1.5">
                              {item.deliverables.map((d) => (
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
          SECTION 02 — INTERACTIVE VISUAL DELIVERABLE STUDIOS (DARK STUDIO)
      ===================================================================== */}
      <section
        id="visual-studio"
        className="py-24 sm:py-32 bg-[#0D0D11] text-white zed-grid-bg no-print"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Heading */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC800]/15 border border-[#FFC800]/30 text-[#FFC800] text-xs font-mono-code uppercase tracking-widest mb-4">
              Experience What You Receive
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl text-white leading-[1.08]">
              Visualizing Your <span className="italic text-[#E8C99B]">Responsive Marks,</span> Brand Bible & Print Specs.
            </h2>
            <p className="text-white/65 text-base sm:text-lg mt-4 leading-relaxed">
              Test how ZED Studio’s 4-variation Responsive Logo System adapts across cosmetic bottles, jars, and embossed cartons—and flip through your 20-Page Brand Guideline & Printing Materials manual below.
            </p>
          </div>

          {/* Simulator 1: Responsive Logo System + Bottle Placement Lab */}
          <ResponsiveLogoLab />

          {/* Visual Deliverables Triptych Gallery */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                img: `${import.meta.env.BASE_URL}images/cosmetics-hero.jpg`,
                tag: 'Deliverables #11 – #13',
                title: 'Bottle & Box Placement Precision',
                desc: 'Stress-testing proportions across frosted glass droppers, curved cream jars, and rigid outer cartons.',
              },
              {
                img: `${import.meta.env.BASE_URL}images/brand-guideline.jpg`,
                tag: 'Deliverables #14 – #15',
                title: '20-Page Visual Brand Bible',
                desc: 'Complete documentation of clear-space grids, Pantone/CMYK palettes, and editorial + INCI typography.',
              },
              {
                img: `${import.meta.env.BASE_URL}images/printing-kit.jpg`,
                tag: 'Deliverable #16 (Upgraded)',
                title: 'Printing Materials Guideline',
                desc: 'Paperboard GSM specs, coated/uncoated Pantone calibration, hot gold foil codes, and embossing guides.',
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -6 }}
                className="rounded-3xl overflow-hidden border border-white/12 bg-[#14141A] flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono-code text-[#FFC800] border border-white/15">
                    {card.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-2xl text-white">{card.title}</h3>
                    <p className="text-sm text-white/65 mt-2 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Simulator 2: 20-Page Brand Guideline & Print Materials Flipper */}
          <BrandGuidelineFlipper />
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 — INTERACTIVE 6-WEEK LAUNCH ROADMAP (WARM ALABASTER)
      ===================================================================== */}
      <section
        id="roadmap"
        className="py-24 sm:py-32 bg-[#EFEAE1] text-[#121216] no-print"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121216] text-[#FFC800] text-xs font-mono-code uppercase tracking-widest mb-4">
              6 Weeks · 5 Strategy Sessions · 3 Revision Rounds
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl text-[#111115] leading-[1.08]">
              Your Structured <span className="italic">6-Week Launch</span> Journey.
            </h2>
            <p className="text-black/65 text-base sm:text-lg mt-3 leading-relaxed">
              Guided by your Dedicated Support Manager, every week has clear strategic checkpoints so your launch stays effortless and on schedule.
            </p>
          </div>

          {/* Interactive Week Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {TIMELINE_WEEKS.map((w, idx) => {
              const active = idx === activeWeekIdx;
              return (
                <button
                  key={w.week}
                  onClick={() => setActiveWeekIdx(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#111115] text-white border-[#111115] shadow-xl'
                      : 'bg-white/80 text-black border-black/10 hover:bg-white'
                  }`}
                >
                  <div
                    className={`text-xs font-mono-code font-bold ${
                      active ? 'text-[#FFC800]' : 'text-black/50'
                    }`}
                  >
                    {w.week}
                  </div>
                  <div className="text-sm font-semibold mt-1 line-clamp-2 leading-snug">
                    {w.phase}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Week Spotlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={TIMELINE_WEEKS[activeWeekIdx].week}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl bg-white border border-black/10 p-6 sm:p-10 shadow-xl grid lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#111115] text-[#FFC800] text-xs font-mono-code font-bold">
                    {TIMELINE_WEEKS[activeWeekIdx].week} of 06
                  </span>
                  {TIMELINE_WEEKS[activeWeekIdx].session && (
                    <span className="px-3 py-1 rounded-full bg-[#FFC800]/25 text-black text-xs font-mono-code font-semibold">
                      ★ {TIMELINE_WEEKS[activeWeekIdx].session}
                    </span>
                  )}
                  {TIMELINE_WEEKS[activeWeekIdx].revision && (
                    <span className="px-3 py-1 rounded-full bg-emerald-900/10 text-emerald-900 text-xs font-mono-code font-semibold">
                      ↻ {TIMELINE_WEEKS[activeWeekIdx].revision}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-3xl sm:text-5xl text-[#111115] mt-2">
                  {TIMELINE_WEEKS[activeWeekIdx].phase}
                </h3>
                <p className="text-black/70 text-base sm:text-lg mt-4 leading-relaxed">
                  {TIMELINE_WEEKS[activeWeekIdx].summary}
                </p>
              </div>

              <div className="lg:col-span-5 bg-[#F7F4EF] rounded-2xl p-6 border border-black/8">
                <div className="text-xs font-mono-code uppercase tracking-widest text-black/50 mb-3">
                  Milestone Outputs Delivered
                </div>
                <div className="space-y-2.5">
                  {TIMELINE_WEEKS[activeWeekIdx].outputs.map((out) => (
                    <div
                      key={out}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/8"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#111115] text-[#FFC800] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-semibold text-black/85">{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — INTERACTIVE OPTIONS & QUOTATION CONFIGURATOR
      ===================================================================== */}
      <ScopeBuilderSection
        selectedAddons={selectedAddons}
        setSelectedAddons={setSelectedAddons}
      />

      {/* =====================================================================
          EXECUTIVE FOOTER
      ===================================================================== */}
      <footer className="bg-[#060608] border-t border-white/10 py-14 text-white/65 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center">
              <img
                src={`${import.meta.env.BASE_URL}zed-logo.png`}
                alt="ZED Studio"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider">ZED STUDIO</div>
              <div className="text-xs text-white/50">
                Brand Strategy, Naming, Visual Identity & Cosmetics Packaging Architecture
              </div>
            </div>
          </div>

          <div className="text-xs font-mono-code text-white/45">
            PROPOSAL REF: {AGENCY_INFO.proposalCode} · PREPARED EXCLUSIVELY FOR CLIENT REVIEW
          </div>
        </div>
      </footer>

      {/* =====================================================================
          CLEAN PRINT-ONLY OFFICIAL QUOTATION SHEET (WHEN PRINTING / SAVING PDF)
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
                Official Quotation — Cosmetics Brand Launching ({AGENCY_INFO.proposalCode})
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase text-gray-500">Total Investment</div>
            <div className="text-2xl font-bold">
              {totalInvestmentBDT.toLocaleString('en-IN')} BDT
            </div>
          </div>
        </div>

        <h2 className="text-lg font-bold mb-3">
          Core Cosmetics Brand Launching Suite (40,000 BDT — 20 Included Items)
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs mb-6">
          {CORE_DELIVERABLES.map((d) => (
            <div key={d.id} className="border-b border-gray-200 py-1 flex justify-between">
              <span>
                <strong>{d.number}.</strong> {d.title}
              </span>
              <span>Included</span>
            </div>
          ))}
        </div>

        {chosenAddonObjects.length > 0 && (
          <>
            <h2 className="text-lg font-bold mb-2">Selected Optional Expansion Modules</h2>
            <div className="space-y-1.5 text-xs mb-6">
              {chosenAddonObjects.map((a) => (
                <div key={a.id} className="flex justify-between border-b border-gray-200 py-1">
                  <span>+ {a.title}</span>
                  <span className="font-semibold">{a.priceBDT.toLocaleString('en-IN')} BDT</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mt-6 pt-4 border-t border-black text-xs flex justify-between">
          <span>Delivery: 6 Weeks (Core) · 3 Rounds of Revision · 1-Year File Support</span>
          <span>Prepared by ZED Studio</span>
        </div>
      </div>
    </div>
  );
}
