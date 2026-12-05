import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Maximize2,
  Layers,
  BookOpen,
  Printer,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Sliders,
} from 'lucide-react';

const LOGO_VARIATIONS = [
  {
    id: 'master',
    stage: 'Variation 01 / 04',
    name: 'Primary Master Lockup',
    useCase: 'Outer Hero Cartons · Website Header · Press Releases',
    minSize: 'Min Print Width: 28 mm · Digital: 140 px',
    vesselLabel: 'Outer Rigid Cosmetics Box (120 × 120 mm)',
    description:
      'Combines the sculptural crest, full letter-spaced brand wordmark, and origin descriptor for high-impact flagship touchpoints.',
  },
  {
    id: 'stacked',
    stage: 'Variation 02 / 04',
    name: 'Secondary Stacked Lockup',
    useCase: '50ml Cream Jars · Square Pouches · Mobile Headers',
    minSize: 'Min Print Width: 18 mm · Digital: 96 px',
    vesselLabel: 'Frosted Glass Moisturizer Jar (50 ml)',
    description:
      'Rebalances vertical proportions for compact square surfaces and curved jar fronts without sacrificing prestige.',
  },
  {
    id: 'monogram',
    stage: 'Variation 03 / 04',
    name: 'Sculptural Monogram Crest',
    useCase: '15ml Serum Dropper Collars · Lipstick Caps · Foil Seals',
    minSize: 'Min Print Width: 9 mm · Digital: 48 px',
    vesselLabel: 'Botanical Elixir Serum Bottle (30 ml)',
    description:
      'Distills the identity into an unmistakable geometric monogram engineered for narrow cylindrical bottles and luxury caps.',
  },
  {
    id: 'micro',
    stage: 'Variation 04 / 04',
    name: 'Micro Stamp & Blind Emboss',
    useCase: 'Carton Top Lid Emboss · Wax Seals · 32px Social Favicon',
    minSize: 'Min Print Width: 6 mm · Digital: 24 px',
    vesselLabel: 'Tactile Box Top-Flap Emboss & Social Seal',
    description:
      'Ultra-simplified stroke weights prevent ink bleed or foil bridging at tiny physical scales and circular social avatars.',
  },
];

const SURFACE_FINISHES = [
  {
    id: 'obsidian-gold',
    name: 'Hot Gold Foil on Obsidian',
    spec: '380 GSM Black Dyed Board + Kurz Luxor 220 Foil',
    bg: 'linear-gradient(145deg, #16161B 0%, #0B0B0E 100%)',
    vesselBg: 'linear-gradient(160deg, #1F1F26 0%, #101015 100%)',
    ink: '#E7C27D',
    subInk: 'rgba(231, 194, 125, 0.65)',
    border: 'rgba(231, 194, 125, 0.28)',
    swatch: '#D4AF37',
  },
  {
    id: 'alabaster-espresso',
    name: 'Deep Espresso on Cotton Ivory',
    spec: '350 GSM Uncoated Cotton Stock + Pantone 412 C',
    bg: 'linear-gradient(145deg, #F5EFE6 0%, #E8DFD1 100%)',
    vesselBg: 'linear-gradient(160deg, #FCF9F4 0%, #EDE4D7 100%)',
    ink: '#2B211B',
    subInk: 'rgba(43, 33, 27, 0.62)',
    border: 'rgba(43, 33, 27, 0.16)',
    swatch: '#EFE7DA',
  },
  {
    id: 'terracotta-rose',
    name: 'Champagne Silk on Terracotta',
    spec: 'Soft-Touch Matte Lamination + Metallic Silkscreen',
    bg: 'linear-gradient(145deg, #8F5347 0%, #68382F 100%)',
    vesselBg: 'linear-gradient(160deg, #A46356 0%, #784238 100%)',
    ink: '#FAF0E6',
    subInk: 'rgba(250, 240, 230, 0.7)',
    border: 'rgba(250, 240, 230, 0.25)',
    swatch: '#9E5B4E',
  },
  {
    id: 'amber-glass',
    name: 'Frosted Amber Apothecary Glass',
    spec: 'Acid-Etched Amber Glass + Ceramic UV Ink',
    bg: 'linear-gradient(145deg, #4A321F 0%, #26180E 100%)',
    vesselBg: 'linear-gradient(160deg, #7B5230 0%, #3E2715 100%)',
    ink: '#F4DFC0',
    subInk: 'rgba(244, 223, 192, 0.68)',
    border: 'rgba(244, 223, 192, 0.25)',
    swatch: '#7B5230',
  },
];

const GUIDELINE_SPREADS = [
  {
    pages: 'Pages 01 – 04',
    chapter: '01 · Brand Ethos, Positioning & Persona',
    headline: 'Strategic DNA & Verbal Manifesto',
    summary:
      'Codifies your brand story, market positioning matrix, target beauty buyer personas, and voice guidelines so every writer and marketer speaks with one unmistakable tone.',
    metrics: ['Positioning Matrix', 'Buyer Persona Cards', 'Brand Manifesto & Story', 'Tone-of-Voice Rules'],
    type: 'ethos',
  },
  {
    pages: 'Pages 05 – 08',
    chapter: '02 · Responsive Logo Geometry & Clear-Space',
    headline: 'Mathematical Precision Across All 4 Marks',
    summary:
      'Defines exact x-height construction grids, safe clear-space zones, minimum millimeter print sizes, and visual "Do Not" misuse rules to protect logo integrity.',
    metrics: ['4-Stage Lockup Grids', 'Minimum Print & Pixel Spec', 'Safe Clear-Space Ratios', '8 Logo Misuse Guardrails'],
    type: 'geometry',
  },
  {
    pages: 'Pages 09 – 12',
    chapter: '03 · Cosmetics Color & Formulation Palette',
    headline: 'Screen-to-Packaging Color Fidelity',
    summary:
      'Bridges digital screens and physical cosmetic cartons with calibrated HEX, RGB, CMYK process mixes, and Pantone Coated/Uncoated swatch specifications.',
    metrics: ['Primary & Accent Palette', 'Pantone Coated / Uncoated', 'CMYK Print Mixes', 'Color Proportion Ratios'],
    type: 'palette',
  },
  {
    pages: 'Pages 13 – 16',
    chapter: '04 · Typography & Ingredient Hierarchy',
    headline: 'High-Fashion Display Meets 6pt INCI Clarity',
    summary:
      'Establishes headline serif elegance alongside ultra-legible secondary sans typography for product benefits, net weights (30 ml / 1.0 fl. oz.), and back-of-pack ingredients.',
    metrics: ['Display Headline Scale', 'Editorial Body System', 'INCI Ingredient Legibility', 'Numeric & Unit Pairing'],
    type: 'typography',
  },
  {
    pages: 'Pages 17 – 20',
    chapter: '05 · Printing Materials & Tactile Finishes',
    headline: 'Paper GSM, Foil Stamping & Vendor Pre-Press',
    summary:
      'Your physical production handbook—specifying 350–400 GSM FSC boards, soft-touch lamination, hot gold foil codes, blind emboss depth, and factory quality checklists.',
    metrics: ['350–400 GSM Stock Guide', 'Hot Foil & Spot UV Specs', 'Emboss / Deboss Depth', 'Printer Handover Checklist'],
    type: 'print',
  },
];

export function ResponsiveLogoLab() {
  const [activeVar, setActiveVar] = useState(LOGO_VARIATIONS[0]);
  const [finish, setFinish] = useState(SURFACE_FINISHES[0]);
  const [brandPreviewName, setBrandPreviewName] = useState('AETHELIA');

  const cleanName = (brandPreviewName || 'AETHELIA').toUpperCase().slice(0, 14);
  const monogramLetters = cleanName.length >= 2 ? `${cleanName[0]}${cleanName[cleanName.length - 1]}` : 'AE';

  return (
    <div className="rounded-3xl border border-white/10 bg-[#121217] overflow-hidden shadow-2xl">
      {/* Lab Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#0D0D11]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code font-medium bg-[#FFC800]/15 text-[#FFC800] border border-[#FFC800]/30">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE DELIVERABLE SIMULATOR
          </span>
          <span className="text-sm text-white/70 hidden sm:inline">
            Deliverables #12 & #13 — Responsive Logo System (4) + Placement Experiment
          </span>
        </div>

        {/* Live Client Brand Name Tester */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-white/50 font-mono-code uppercase tracking-wider">
            Test Sample Name:
          </label>
          <input
            type="text"
            value={brandPreviewName}
            onChange={(e) => setBrandPreviewName(e.target.value)}
            placeholder="YOUR BRAND"
            maxLength={14}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-mono-code text-[#FFC800] focus:outline-none focus:border-[#FFC800] w-36 uppercase tracking-widest"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Left Controls: 4 Logo Stages + 4 Cosmetic Finishes */}
        <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-6">
          <div>
            <div className="text-xs font-mono-code uppercase tracking-widest text-[#FFC800] mb-3">
              1 · Select Logo Variation (4 Included)
            </div>
            <div className="space-y-2.5">
              {LOGO_VARIATIONS.map((item) => {
                const isSelected = activeVar.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveVar(item)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFC800]/12 border-[#FFC800] shadow-lg shadow-[#FFC800]/5'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-mono-code uppercase tracking-wider text-white/50">
                        {item.stage}
                      </span>
                      <span
                        className={`text-[11px] font-mono-code px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-[#FFC800] text-black font-semibold' : 'bg-white/10 text-white/60'
                        }`}
                      >
                        {isSelected ? 'Active View' : 'Preview'}
                      </span>
                    </div>
                    <div className="font-semibold text-white text-sm sm:text-base">{item.name}</div>
                    <div className="text-xs text-white/55 mt-0.5">{item.useCase}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Surface Material / Foil Selector */}
          <div>
            <div className="text-xs font-mono-code uppercase tracking-widest text-white/60 mb-3 flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-[#FFC800]" />
              2 · Test Packaging Material & Print Finish
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SURFACE_FINISHES.map((f) => {
                const active = finish.id === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFinish(f)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#FFC800] bg-white/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full shrink-0 border border-white/30 shadow-inner"
                      style={{ background: f.swatch }}
                    />
                    <span className="text-xs font-medium text-white/90 leading-tight">{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Interactive Cosmetic Vessel Stage */}
        <div
          className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between relative min-h-[440px] transition-all duration-500"
          style={{ background: finish.bg }}
        >
          {/* Top Measurement Overlay */}
          <div className="flex flex-wrap items-center justify-between gap-2 z-10">
            <span
              className="text-xs font-mono-code px-3 py-1 rounded-full border backdrop-blur-md"
              style={{ color: finish.ink, borderColor: finish.border, background: 'rgba(0,0,0,0.18)' }}
            >
              {activeVar.vesselLabel}
            </span>
            <span
              className="text-xs font-mono-code px-3 py-1 rounded-full border backdrop-blur-md"
              style={{ color: finish.ink, borderColor: finish.border, background: 'rgba(0,0,0,0.18)' }}
            >
              {activeVar.minSize}
            </span>
          </div>

          {/* Animated Vessel & Lockup Mockup */}
          <div className="my-auto py-8 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeVar.id}-${finish.id}`}
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center justify-center"
              >
                {/* Vessel Shape adapts to stage! */}
                {activeVar.id === 'master' && (
                  <div
                    className="w-72 sm:w-80 h-64 rounded-2xl border shadow-2xl flex flex-col items-center justify-center p-8 relative"
                    style={{ background: finish.vesselBg, borderColor: finish.border }}
                  >
                    {/* Clear-space corner guides */}
                    <span className="absolute top-4 left-4 w-3 h-3 border-t border-l" style={{ borderColor: finish.subInk }} />
                    <span className="absolute top-4 right-4 w-3 h-3 border-t border-r" style={{ borderColor: finish.subInk }} />
                    <span className="absolute bottom-4 left-4 w-3 h-3 border-b border-l" style={{ borderColor: finish.subInk }} />
                    <span className="absolute bottom-4 right-4 w-3 h-3 border-b border-r" style={{ borderColor: finish.subInk }} />

                    {/* Botanical Geometric Crest */}
                    <svg className="w-11 h-11 mb-3" viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="32" r="26" stroke={finish.ink} strokeWidth="1.4" strokeDasharray="3 3" opacity="0.5" />
                      <path
                        d="M32 10C38 22 46 28 54 32C46 36 38 42 32 54C26 42 18 36 10 32C18 28 26 22 32 10Z"
                        stroke={finish.ink}
                        strokeWidth="1.8"
                      />
                      <circle cx="32" cy="32" r="4" fill={finish.ink} />
                    </svg>
                    <div
                      className="font-editorial text-3xl sm:text-4xl tracking-[0.26em] font-semibold text-center"
                      style={{ color: finish.ink }}
                    >
                      {cleanName}
                    </div>
                    <div
                      className="text-[10px] tracking-[0.38em] uppercase mt-2 font-medium"
                      style={{ color: finish.subInk }}
                    >
                      BOTANICAL SKIN ATELIER
                    </div>
                    <div
                      className="mt-6 pt-3 border-t text-[10px] font-mono-code tracking-widest"
                      style={{ borderColor: finish.border, color: finish.subInk }}
                    >
                      RADIANCE CELLULAR ELIXIR · 50 ML / 1.7 FL. OZ.
                    </div>
                  </div>
                )}

                {activeVar.id === 'stacked' && (
                  <div className="flex flex-col items-center">
                    {/* Cream Jar Lid */}
                    <div
                      className="w-56 h-8 rounded-t-xl border-x border-t shadow-md"
                      style={{
                        background: 'linear-gradient(90deg, #C7A265 0%, #F1DCA7 50%, #B38B4D 100%)',
                        borderColor: finish.border,
                      }}
                    />
                    {/* Cream Jar Body */}
                    <div
                      className="w-60 h-44 rounded-b-3xl border shadow-2xl flex flex-col items-center justify-center p-6"
                      style={{ background: finish.vesselBg, borderColor: finish.border }}
                    >
                      <div
                        className="w-9 h-9 rounded-full border flex items-center justify-center font-editorial text-sm tracking-widest mb-2"
                        style={{ borderColor: finish.ink, color: finish.ink }}
                      >
                        {monogramLetters}
                      </div>
                      <div
                        className="font-editorial text-2xl tracking-[0.22em] font-semibold"
                        style={{ color: finish.ink }}
                      >
                        {cleanName}
                      </div>
                      <div
                        className="text-[9px] tracking-[0.3em] uppercase mt-1"
                        style={{ color: finish.subInk }}
                      >
                        VELVET BARRIER CREAM
                      </div>
                    </div>
                  </div>
                )}

                {activeVar.id === 'monogram' && (
                  <div className="flex flex-col items-center">
                    {/* Dropper Bulb */}
                    <div className="w-9 h-11 rounded-t-full bg-[#F5EFE6] shadow-inner border border-white/20" />
                    {/* Gold Collar */}
                    <div
                      className="w-16 h-7 rounded-sm shadow-md"
                      style={{
                        background: 'linear-gradient(90deg, #B89152 0%, #F3DFA9 50%, #A98142 100%)',
                      }}
                    />
                    {/* Narrow Cylindrical Serum Bottle */}
                    <div
                      className="w-32 h-52 rounded-t-2xl rounded-b-xl border shadow-2xl flex flex-col items-center justify-center p-4"
                      style={{ background: finish.vesselBg, borderColor: finish.border }}
                    >
                      <div
                        className="w-16 h-16 rounded-full border-2 flex items-center justify-center relative"
                        style={{ borderColor: finish.ink }}
                      >
                        <span
                          className="font-editorial text-2xl tracking-widest font-semibold"
                          style={{ color: finish.ink }}
                        >
                          {monogramLetters}
                        </span>
                      </div>
                      <div
                        className="text-[9px] font-mono-code tracking-[0.25em] uppercase mt-4"
                        style={{ color: finish.subInk }}
                      >
                        30 ML · SERUM
                      </div>
                    </div>
                  </div>
                )}

                {activeVar.id === 'micro' && (
                  <div className="flex items-center gap-8">
                    {/* Blind Emboss Wax/Box Top Stamp */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className="w-28 h-28 rounded-full border-2 shadow-2xl flex items-center justify-center"
                        style={{ background: finish.vesselBg, borderColor: finish.ink }}
                      >
                        <div
                          className="w-20 h-20 rounded-full border border-dashed flex items-center justify-center font-editorial text-3xl font-bold"
                          style={{ borderColor: finish.subInk, color: finish.ink }}
                        >
                          {cleanName[0] || 'A'}
                        </div>
                      </div>
                      <span className="text-[11px] font-mono-code" style={{ color: finish.subInk }}>
                        Carton Lid Stamp (12mm)
                      </span>
                    </div>

                    {/* 32px Digital Favicon Preview */}
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className="w-14 h-14 rounded-2xl border shadow-xl flex items-center justify-center font-editorial text-xl font-bold"
                        style={{ background: finish.vesselBg, borderColor: finish.ink, color: finish.ink }}
                      >
                        {cleanName[0] || 'A'}
                      </div>
                      <span className="text-[11px] font-mono-code" style={{ color: finish.subInk }}>
                        Social / Favicon (32px)
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Spec Footer */}
          <div
            className="rounded-2xl p-4 border backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{ borderColor: finish.border, background: 'rgba(0,0,0,0.24)' }}
          >
            <div>
              <div className="text-xs font-semibold" style={{ color: finish.ink }}>
                {finish.spec}
              </div>
              <div className="text-xs mt-0.5" style={{ color: finish.subInk }}>
                {activeVar.description}
              </div>
            </div>
            <span
              className="shrink-0 text-[11px] font-mono-code px-3 py-1.5 rounded-lg border self-start sm:self-center"
              style={{ color: finish.ink, borderColor: finish.border }}
            >
              ✓ Placement Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandGuidelineFlipper() {
  const [index, setIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState(null);
  const spread = GUIDELINE_SPREADS[index];

  const swatches = [
    { name: 'Warm Nude', pantone: 'PMS 7527 C', cmyk: '06 · 14 · 22 · 02', hex: '#DEC3B0' },
    { name: 'Terracotta Rose', pantone: 'PMS 7522 C', cmyk: '18 · 56 · 54 · 08', hex: '#BA7664' },
    { name: 'Champagne Gold', pantone: 'PMS 465 C', cmyk: '15 · 24 · 52 · 04', hex: '#C8AE7E' },
    { name: 'Deep Espresso', pantone: 'PMS 412 C', cmyk: '62 · 68 · 72 · 78', hex: '#2B211C' },
  ];

  const copyColor = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="rounded-3xl border border-[#18181D]/12 bg-white shadow-xl overflow-hidden text-[#141418]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-[#121216] text-white">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#FFC800] uppercase tracking-widest">
            <BookOpen className="w-3.5 h-3.5" />
            Deliverables #15 & #16 — Inside Your 20-Page Brand Book & Print Manual
          </div>
          <h4 className="font-editorial text-2xl sm:text-3xl text-white mt-1">
            Interactive Brand Guideline Previewer
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIndex((prev) => (prev === 0 ? GUIDELINE_SPREADS.length - 1 : prev - 1))}
            className="p-2.5 rounded-full border border-white/15 hover:border-[#FFC800] hover:text-[#FFC800] transition cursor-pointer"
            aria-label="Previous chapter"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3.5 py-1.5 rounded-full bg-white/10 font-mono-code text-xs">
            {spread.pages}
          </span>
          <button
            onClick={() => setIndex((prev) => (prev === GUIDELINE_SPREADS.length - 1 ? 0 : prev + 1))}
            className="p-2.5 rounded-full border border-white/15 hover:border-[#FFC800] hover:text-[#FFC800] transition cursor-pointer"
            aria-label="Next chapter"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chapter Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-black/10 bg-[#F7F4EF]">
        {GUIDELINE_SPREADS.map((item, i) => (
          <button
            key={item.pages}
            onClick={() => setIndex(i)}
            className={`px-5 py-3.5 text-xs font-mono-code whitespace-nowrap border-b-2 transition-all cursor-pointer ${
              i === index
                ? 'border-[#0D0D11] bg-white text-[#0D0D11] font-semibold'
                : 'border-transparent text-black/55 hover:text-black'
            }`}
          >
            {item.pages} · {item.chapter.split('·')[1]}
          </button>
        ))}
      </div>

      {/* Book Spread Body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={spread.pages}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
          className="grid lg:grid-cols-12"
        >
          {/* Left Page: Editorial Specification */}
          <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between bg-[#FCFBF8]">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#FFC800]/25 text-[#141418] text-xs font-mono-code font-semibold mb-4">
                {spread.chapter}
              </div>
              <h5 className="font-editorial text-3xl sm:text-4xl text-[#111115] leading-tight">
                {spread.headline}
              </h5>
              <p className="text-sm sm:text-base text-black/70 mt-3 leading-relaxed">
                {spread.summary}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {spread.metrics.map((m) => (
                  <div
                    key={m}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-black/8 shadow-2xs"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#121216] text-[#FFC800] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-xs font-medium text-black/85">{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono-code text-black/50">
              <span>ZED STUDIO · BRAND BIBLE SPEC</span>
              <span>20 PAGES TOTAL (PDF + PRINT)</span>
            </div>
          </div>

          {/* Right Page: Live Interactive Specimen */}
          <div className="lg:col-span-6 p-6 sm:p-10 bg-[#F3EFE7] flex flex-col justify-center">
            {spread.type === 'palette' && (
              <div>
                <div className="text-xs font-mono-code uppercase tracking-wider text-black/55 mb-3">
                  Click Any Cosmetic Swatch to Copy Calibrated HEX
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {swatches.map((s) => (
                    <button
                      key={s.hex}
                      onClick={() => copyColor(s.hex)}
                      className="text-left rounded-2xl overflow-hidden bg-white border border-black/10 shadow-sm hover:shadow-md transition cursor-pointer group"
                    >
                      <div className="h-20 w-full relative" style={{ background: s.hex }}>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono-code opacity-90 group-hover:opacity-100">
                          {copiedHex === s.hex ? 'Copied!' : s.hex}
                        </span>
                      </div>
                      <div className="p-3">
                        <div className="font-semibold text-xs text-black">{s.name}</div>
                        <div className="text-[11px] font-mono-code text-black/60 mt-0.5">{s.pantone}</div>
                        <div className="text-[10px] font-mono-code text-black/45">CMYK {s.cmyk}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {spread.type === 'typography' && (
              <div className="rounded-2xl bg-white p-6 border border-black/10 space-y-5">
                <div>
                  <div className="text-[11px] font-mono-code text-black/45 uppercase">
                    Primary Editorial Serif — Product Titles & Campaigns
                  </div>
                  <div className="font-editorial text-4xl text-black mt-1">
                    Aa Bb Cc · Luminous Skin
                  </div>
                </div>
                <div className="border-t border-black/10 pt-4">
                  <div className="text-[11px] font-mono-code text-black/45 uppercase">
                    Secondary Clean Sans — Ritual Directions & Benefits
                  </div>
                  <div className="text-base font-medium text-black/85 mt-1">
                    Apply 3–4 drops onto damp skin morning and evening.
                  </div>
                </div>
                <div className="border-t border-black/10 pt-4">
                  <div className="text-[11px] font-mono-code text-black/45 uppercase">
                    6pt Packaging INCI & Compliance Spec
                  </div>
                  <div className="text-[11px] font-mono-code text-black/70 mt-1 leading-relaxed">
                    INGREDIENTS: AQUA, NIACINAMIDE, SQUALANE, ROSA DAMASCENA FLOWER OIL, TOCOPHEROL · 30 ML / 1.0 FL. OZ.
                  </div>
                </div>
              </div>
            )}

            {spread.type === 'print' && (
              <div className="space-y-4">
                <img
                  src={`${import.meta.env.BASE_URL}images/printing-kit.jpg`}
                  alt="Cosmetics Printing Materials & Packaging Guide"
                  className="w-full h-56 object-cover rounded-2xl border border-black/10 shadow-md"
                />
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-2.5 rounded-xl bg-white border border-black/8">
                    <div className="font-mono-code text-xs font-bold text-black">350–400 GSM</div>
                    <div className="text-[11px] text-black/60">FSC Rigid Carton</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-black/8">
                    <div className="font-mono-code text-xs font-bold text-black">Hot Foil + UV</div>
                    <div className="text-[11px] text-black/60">Metallic Stamping</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-black/8">
                    <div className="font-mono-code text-xs font-bold text-black">0.4mm Depth</div>
                    <div className="text-[11px] text-black/60">Blind Embossing</div>
                  </div>
                </div>
              </div>
            )}

            {(spread.type === 'ethos' || spread.type === 'geometry') && (
              <div className="space-y-4">
                <img
                  src={`${import.meta.env.BASE_URL}images/brand-guideline.jpg`}
                  alt="20-Page Visual Brand Guideline Open Book"
                  className="w-full h-60 object-cover rounded-2xl border border-black/10 shadow-md"
                />
                <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-black/8 text-xs">
                  <span className="font-medium text-black/80">
                    Delivered as Print-Ready Spreads + Interactive Digital Brand Book
                  </span>
                  <span className="font-mono-code font-semibold text-black">20 Pages</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
