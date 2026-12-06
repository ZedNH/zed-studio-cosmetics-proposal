import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Palette,
  PenTool,
} from 'lucide-react';

const LOGO_VARIATIONS = [
  {
    id: 'master',
    code: '01',
    name: { en: 'Master Box Lockup', bn: 'মাস্টার বক্স লোগো' },
    useCase: {
      en: 'Outer Rigid Cartons · Website · Bags',
      bn: 'প্রোডাক্ট বক্স · ওয়েবসাইট · শপিং ব্যাগ',
    },
    minSize: { en: 'Min: 28 mm / 140 px', bn: 'সর্বনিম্ন মাপ: ২৮ মিমি' },
    vesselLabel: { en: 'Rigid Cosmetics Box (120 mm)', bn: 'প্রিমিয়াম কসমেটিকস বক্স' },
  },
  {
    id: 'stacked',
    code: '02',
    name: { en: 'Stacked Jar Lockup', bn: 'স্ট্যাকড জার লোগো' },
    useCase: {
      en: '50ml Cream Jars · Square Labels',
      bn: '৫০ মিলি ক্রিম জার · স্কয়ার লেবেল',
    },
    minSize: { en: 'Min: 18 mm / 96 px', bn: 'সর্বনিম্ন মাপ: ১৮ মিমি' },
    vesselLabel: { en: 'Frosted Moisturizer Jar (50 ml)', bn: 'ফ্রস্টেড ক্রিম জার (৫০ মিলি)' },
  },
  {
    id: 'monogram',
    code: '03',
    name: { en: 'Bottle Monogram', bn: 'বোতল মনোগ্রাম' },
    useCase: {
      en: '30ml Serum Bottles · Lip Tubes',
      bn: '৩০ মিলি সিরাম বোতল · লিপ টিউব',
    },
    minSize: { en: 'Min: 9 mm / 48 px', bn: 'সর্বনিম্ন মাপ: ৯ মিমি' },
    vesselLabel: { en: 'Glass Dropper Serum (30 ml)', bn: 'গ্লাস ড্রপার সিরাম (৩০ মিলি)' },
  },
  {
    id: 'micro',
    code: '04',
    name: { en: 'Emboss & Social Seal', bn: 'এমবোস ও সোশ্যাল সিল' },
    useCase: {
      en: 'Box Lid Emboss · Social Profile',
      bn: 'বক্সের ঢাকনা এমবোস · প্রোফাইল আইকন',
    },
    minSize: { en: 'Min: 6 mm / 24 px', bn: 'সর্বনিম্ন মাপ: ৬ মিমি' },
    vesselLabel: { en: 'Carton Top Seal & Avatar', bn: 'বক্স টপ এমবোস ও আইকন' },
  },
];

const SURFACE_FINISHES = [
  {
    id: 'obsidian-gold',
    name: { en: 'Gold Foil · Obsidian', bn: 'গোল্ড ফয়েল · ব্ল্যাক' },
    spec: {
      en: '380 GSM Black Board + Kurz Gold Hot-Foil',
      bn: '৩৮০ GSM ব্ল্যাক বোর্ড + গোল্ড হট-ফয়েল প্রিন্ট',
    },
    stageBg: 'radial-gradient(circle at 50% 25%, #23201B 0%, #0D0D11 75%)',
    vesselBg: 'linear-gradient(155deg, #23232B 0%, #101015 100%)',
    ink: '#ECD093',
    subInk: 'rgba(236, 208, 147, 0.65)',
    border: 'rgba(236, 208, 147, 0.32)',
    swatch: 'linear-gradient(135deg, #1B1B22 45%, #E5C170 100%)',
  },
  {
    id: 'alabaster-espresso',
    name: { en: 'Cotton Ivory · Espresso', bn: 'কটন আইভরি · এসপ্রেসো' },
    spec: {
      en: '350 GSM Uncoated Cotton Paper + PMS 412 C',
      bn: '৩৫০ GSM আনকোটেড কটন পেপার + ডিপ এসপ্রেসো ইংক',
    },
    stageBg: 'radial-gradient(circle at 50% 25%, #EAE1D3 0%, #CFC3B2 80%)',
    vesselBg: 'linear-gradient(155deg, #FDFBF7 0%, #EAE0D2 100%)',
    ink: '#2A1F1A',
    subInk: 'rgba(42, 31, 26, 0.62)',
    border: 'rgba(42, 31, 26, 0.18)',
    swatch: 'linear-gradient(135deg, #F8F4EC 45%, #2A1F1A 100%)',
  },
  {
    id: 'terracotta-rose',
    name: { en: 'Terracotta · Silk Foil', bn: 'টেরাকোটা রোজ · সিল্ক' },
    spec: {
      en: 'Soft-Touch Matte Lamination + Champagne UV Ink',
      bn: 'সফট-টাচ ম্যাট ল্যামিনেশন + শ্যাম্পেইন ইউভি প্রিন্ট',
    },
    stageBg: 'radial-gradient(circle at 50% 25%, #7A4338 0%, #3E201A 80%)',
    vesselBg: 'linear-gradient(155deg, #A96557 0%, #774036 100%)',
    ink: '#FFF4EA',
    subInk: 'rgba(255, 244, 234, 0.72)',
    border: 'rgba(255, 244, 234, 0.28)',
    swatch: 'linear-gradient(135deg, #9F5B4E 45%, #FFF4EA 100%)',
  },
  {
    id: 'amber-glass',
    name: { en: 'Frosted Amber Glass', bn: 'ফ্রস্টেড অ্যাম্বার গ্লাস' },
    spec: {
      en: 'Acid-Etched Apothecary Glass + Ceramic Print',
      bn: 'ফ্রস্টেড অ্যাম্বার গ্লাস বোতল + সিরামিক প্রিন্ট',
    },
    stageBg: 'radial-gradient(circle at 50% 25%, #5C3D24 0%, #21140B 80%)',
    vesselBg: 'linear-gradient(155deg, #8A5B36 0%, #462B16 100%)',
    ink: '#F8E5C8',
    subInk: 'rgba(248, 229, 200, 0.7)',
    border: 'rgba(248, 229, 200, 0.3)',
    swatch: 'linear-gradient(135deg, #7C512F 45%, #F8E5C8 100%)',
  },
];

const GUIDELINE_CHAPTERS = [
  {
    pages: { en: 'Pages 01–05', bn: 'পৃষ্ঠা ০১–০৫' },
    shortTab: { en: '01 · Brand Story', bn: '০১ · ব্র্যান্ড স্টোরি' },
    headline: {
      en: 'Brand Positioning, Persona & Voice',
      bn: 'ব্র্যান্ড পজিশনিং, ক্রেতা প্রোফাইল ও স্টোরি',
    },
    summary: {
      en: 'Sets your strategic foundation—brand manifesto, market positioning matrix, competitor whitespace, target skincare buyer personas, and copywriting voice rules.',
      bn: 'আপনার ব্র্যান্ডের মূল গল্প, পজিশনিং, টার্গেট ক্রেতা প্রোফাইল এবং সোশ্যাল মিডিয়া ও বক্সে লেখার টোন-অব-ভয়েস সুস্পষ্টভাবে সাজানো থাকে।',
    },
    bullets: {
      en: ['Market Positioning Map', 'Competitor Whitespace', 'Target Buyer Personas', 'Voice & Messaging Rules'],
      bn: ['মার্কেট পজিশনিং ম্যাপ', 'কম্পিটিটর বিশ্লেষণ', 'টার্গেট কাস্টমার প্রোফাইল', 'টোন-অব-ভয়েস গাইড'],
    },
    mode: 'bookPhoto',
  },
  {
    pages: { en: 'Pages 06–10', bn: 'পৃষ্ঠা ০৬–১০' },
    shortTab: { en: '02 · Logo & Pattern', bn: '০২ · লোগো ও প্যাটার্ন' },
    headline: {
      en: '4-Stage Logo Geometry & Monogram Pattern',
      bn: '৪-ধাপের লোগো গ্রিড ও ব্র্যান্ড প্যাটার্ন',
    },
    summary: {
      en: 'Protects visual precision with mathematical construction grids, safe clear-space margins, minimum print sizes, custom pattern tiles, and misuse guardrails.',
      bn: 'লোগোর নিখুঁত অনুপাত, ক্লিয়ার-স্পেস, সর্বনিম্ন প্রিন্ট সাইজ, কাস্টম মনোগ্রাম প্যাটার্ন এবং ভুল ব্যবহার এড়ানোর নিয়মাবলি।',
    },
    bullets: {
      en: ['4 Responsive Lockup Grids', 'Safe Clear-Space Margins', 'Bespoke Monogram Pattern', 'Logo Misuse Guardrails'],
      bn: ['৪টি রেসপনসিভ লোগো গ্রিড', 'ক্লিয়ার-স্পেস মার্জিন', 'কাস্টম মনোগ্রাম প্যাটার্ন', 'লোগো ব্যবহারের সতর্কতা'],
    },
    mode: 'bookPhoto',
  },
  {
    pages: { en: 'Pages 11–15', bn: 'পৃষ্ঠা ১১–১৫' },
    shortTab: { en: '03 · Color System', bn: '০৩ · কালার কোড' },
    headline: {
      en: 'Pantone, CMYK & Cosmetic Shade Formulas',
      bn: 'Pantone, CMYK ও কসমেটিক কালার সিস্টেম',
    },
    summary: {
      en: 'Ensures exact color matching from Instagram screens to physical cosmetic boxes with calibrated HEX, RGB, CMYK, and Pantone codes.',
      bn: 'মোবাইল স্ক্রিন থেকে শুরু করে ফিজিক্যাল বক্স প্রিন্টিংয়ে হুবহু এক রঙ রাখতে Pantone, CMYK, RGB ও HEX কালার কোড।',
    },
    bullets: {
      en: ['Primary & Secondary Shades', 'Pantone Coated / Uncoated', 'CMYK Packaging Ink Mix', 'Multi-SKU Shade Ratios'],
      bn: ['প্রাইমারি ও সেকেন্ডারি কালার', 'Pantone কোটেড / আনকোটেড কোড', 'প্রিন্টিং প্রেসের CMYK অনুপাত', 'SKU কালার কোডিং'],
    },
    mode: 'palette',
  },
  {
    pages: { en: 'Pages 16–20', bn: 'পৃষ্ঠা ১৬–২০' },
    shortTab: { en: '04 · Typography & INCI', bn: '০৪ · টাইপোগ্রাফি' },
    headline: {
      en: 'Luxury Display & 6pt Ingredient Hierarchy',
      bn: 'প্রিমিয়াম হেডলাইন ও ইনগ্রেডিয়েন্ট ফন্ট সিস্টেম',
    },
    summary: {
      en: 'Pairs high-fashion product title fonts with clean clinical typography for directions, net weight (30 ml), PAO symbols, and back-of-pack INCI lists.',
      bn: 'প্রোডাক্টের নামের আভিজাত্য এবং পেছনের ছোট উপাদান তালিকা (INCI) ও ব্যবহারবিধি স্পষ্ট পড়ার উপযোগী ফন্ট সিস্টেম।',
    },
    bullets: {
      en: ['Display Title Serif', 'Clean Body Sans-Serif', '6pt INCI Label Spec', 'Volume & PAO Pairing'],
      bn: ['প্রিমিয়াম ডিসপ্লে ফন্ট', 'ক্লিন বডি টাইপফেস', 'ছোট ইনগ্রেডিয়েন্ট ফন্ট স্পেক', 'ওজন ও PAO আইকন গাইড'],
    },
    mode: 'typography',
  },
  {
    pages: { en: 'Pages 21–25', bn: 'পৃষ্ঠা ২১–২৫' },
    shortTab: { en: '05 · Print & Mockups', bn: '০৫ · প্রিন্ট ও মকআপ' },
    headline: {
      en: 'Printing Materials, GSM, Foil & Brand Mockups',
      bn: 'প্রিন্টিং ম্যাটেরিয়ালস, পেপার GSM ও ফয়েল গাইড',
    },
    summary: {
      en: 'Your factory-ready production guide covering 350–400 GSM boards, soft-touch matte lamination, gold hot-foil codes, blind embossing, and packaging mockups.',
      bn: 'ফ্যাক্টরি ও প্রিন্টিং প্রেসের জন্য ৩৫০–৪০০ GSM পেপার বোর্ড, সফট-টাচ ল্যামিনেশন, গোল্ড ফয়েল এবং এমবোসিং গাইডলাইন।',
    },
    bullets: {
      en: ['350–400 GSM Paperboard Spec', 'Hot Gold Foil & Spot UV', '0.4mm Blind Emboss Guide', 'Press Handover Checklist'],
      bn: ['৩৫০–৪০০ GSM পেপার বোর্ড গাইড', 'গোল্ড ফয়েল ও স্পট ইউভি স্পেক', 'এমবোস ও ডিবোস গভীরতা', 'প্রিন্টিং প্রেস চেকলিস্ট'],
    },
    mode: 'printPhoto',
  },
];

export default function ExperienceShowcaseSection({ lang, copy }) {
  const [activeStudioTab, setActiveStudioTab] = useState('book'); // Default to 25-Page Brand Book Mockup Preview!
  const [activeVar, setActiveVar] = useState(LOGO_VARIATIONS[0]);
  const [finish, setFinish] = useState(SURFACE_FINISHES[0]);
  const [brandName, setBrandName] = useState('AETHELIA');
  const [chapterIdx, setChapterIdx] = useState(0); // Start on real open Brand Book Mockup photo!
  const [copiedHex, setCopiedHex] = useState(null);

  const cleanName = (brandName || 'AETHELIA').toUpperCase().slice(0, 13);
  const monogram = cleanName.length >= 2 ? `${cleanName[0]}${cleanName[cleanName.length - 1]}` : 'AE';
  const currentChapter = GUIDELINE_CHAPTERS[chapterIdx];

  const swatches = [
    { name: 'Warm Nude', pantone: 'PMS 7527 C', cmyk: '06·14·22·02', hex: '#DEC3B0' },
    { name: 'Terracotta Rose', pantone: 'PMS 7522 C', cmyk: '18·56·54·08', hex: '#BA7664' },
    { name: 'Champagne Gold', pantone: 'PMS 465 C', cmyk: '15·24·52·04', hex: '#C8AE7E' },
    { name: 'Deep Espresso', pantone: 'PMS 412 C', cmyk: '62·68·72·78', hex: '#2B211C' },
  ];

  const handleCopyHex = (hex) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <section
      id="visual-studio"
      className="py-16 sm:py-24 bg-[#182317] text-white relative overflow-hidden zed-grid-bg no-print"
    >
      {/* Ambient Luxury Lighting */}
      <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[#C8D8A8]/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12 sm:space-y-16">
        {/* ===============================================================
            1. CENTERED EDITORIAL HEADER
        =============================================================== */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC800]/12 border border-[#FFC800]/30 text-[#FFC800] text-xs font-mono-code uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{copy.expBadge}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.12]">
            {copy.expTitle}{' '}
            <span className="italic text-[#ECD093]">{copy.expTitleAccent}</span>
          </h2>
          <p className="text-white/65 text-sm sm:text-lg mt-3 sm:mt-4 leading-relaxed">
            {copy.expDesc}
          </p>
        </div>

        {/* ===============================================================
            2. ASYMMETRIC EDITORIAL BENTO GALLERY (DESKTOP + PHONE POLISHED)
        =============================================================== */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Primary Wide Showcase Card (7 Cols) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-white/12 bg-[#131318] min-h-[300px] sm:min-h-[430px] flex flex-col justify-end shadow-2xl"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/cosmetics-hero.jpg`}
              alt={copy.bento[0].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/35 to-transparent" />

            {/* Floating Material Pills */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono-code text-[#FFC800]">
                {copy.bento[0].tag}
              </span>
              <div className="hidden sm:flex items-center gap-1.5">
                {['Dropper', 'Jar', 'Rigid Box', 'Swatches'].map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[10px] text-white/80"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Text */}
            <div className="relative p-5 sm:p-8">
              <h3 className="font-editorial text-2xl sm:text-4xl text-white">
                {copy.bento[0].title}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 mt-1.5 max-w-xl leading-relaxed">
                {copy.bento[0].desc}
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Pair (5 Cols) */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
            {/* Top Right: 20-Page Brand Book */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActiveStudioTab('book')}
              className="group relative rounded-3xl overflow-hidden border border-white/12 bg-[#131318] min-h-[210px] flex flex-col justify-end p-5 sm:p-6 cursor-pointer shadow-xl"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/brand-guideline.jpg`}
                alt={copy.bento[1].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/45 to-transparent" />
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono-code text-[#FFC800]">
                {copy.bento[1].tag}
              </span>
              <div className="relative">
                <h3 className="font-editorial text-xl sm:text-2xl text-white">
                  {copy.bento[1].title}
                </h3>
                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                  {copy.bento[1].desc}
                </p>
              </div>
            </motion.div>

            {/* Bottom Right: Printing Materials Kit */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                setActiveStudioTab('book');
                setChapterIdx(4);
              }}
              className="group relative rounded-3xl overflow-hidden border border-white/12 bg-[#131318] min-h-[210px] flex flex-col justify-end p-5 sm:p-6 cursor-pointer shadow-xl"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/printing-kit.jpg`}
                alt={copy.bento[2].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/50 to-transparent" />
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FFC800] text-[#09090C] font-bold text-[10px] font-mono-code">
                {copy.bento[2].tag}
              </span>
              <div className="relative">
                <h3 className="font-editorial text-xl sm:text-2xl text-white">
                  {copy.bento[2].title}
                </h3>
                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                  {copy.bento[2].desc}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ===============================================================
            3. UNIFIED INTERACTIVE DELIVERABLE STUDIO (TABBED LUXURY THEATER)
        =============================================================== */}
        <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-[#15151C] to-[#0E0E13] shadow-2xl overflow-hidden">
          {/* Studio Segmented Switcher Header */}
          <div className="p-3 sm:p-4 border-b border-white/10 bg-[#0C0C10] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="grid grid-cols-2 sm:flex gap-1.5 sm:gap-2 bg-white/[0.04] p-1.5 rounded-2xl border border-white/10">
              <button
                type="button"
                onClick={() => setActiveStudioTab('logo')}
                className={`px-2.5 sm:px-5 py-2.5 rounded-xl text-[11px] sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                  activeStudioTab === 'logo'
                    ? 'bg-[#FFC800] text-[#09090C] shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="sm:hidden">
                  {lang === 'bn' ? 'বোতল ও লোগো ল্যাব' : 'Bottle & Logo Lab'}
                </span>
                <span className="hidden sm:inline">{copy.studioTabLogo}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveStudioTab('book')}
                className={`px-2.5 sm:px-5 py-2.5 rounded-xl text-[11px] sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                  activeStudioTab === 'book'
                    ? 'bg-[#FFC800] text-[#09090C] shadow-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="sm:hidden">
                  {lang === 'bn' ? '২৫ পৃষ্ঠার ব্র্যান্ড বুক' : '25-Page Brand Book'}
                </span>
                <span className="hidden sm:inline">{copy.studioTabBook}</span>
              </button>
            </div>

            {/* Live Brand Name Input when in Logo Studio */}
            {activeStudioTab === 'logo' && (
              <div className="flex items-center justify-between sm:justify-end gap-2.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="text-[11px] text-white/55 font-mono-code whitespace-nowrap">
                  {lang === 'bn' ? 'আপনার ব্র্যান্ড নাম লিখুন:' : 'Type Brand Name:'}
                </span>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  maxLength={13}
                  placeholder="YOUR BRAND"
                  className="bg-transparent text-xs sm:text-sm font-mono-code font-bold text-[#FFC800] focus:outline-none w-28 sm:w-32 uppercase tracking-wider text-right sm:text-left"
                />
              </div>
            )}
          </div>

          {/* ===========================================================
              TAB 1: LIVE BOTTLE, JAR & CARTON RESPONSIVE LOGO LAB
          =========================================================== */}
          {activeStudioTab === 'logo' && (
            <div className="grid lg:grid-cols-12">
              {/* Live 3D-Styled Vessel Stage FIRST on Mobile so client sees instant visual! */}
              <div
                className="lg:col-span-7 lg:order-2 p-5 sm:p-10 flex flex-col justify-between min-h-[370px] sm:min-h-[450px] transition-all duration-500 relative"
                style={{ background: finish.stageBg }}
              >
                {/* Top Vessel Spec Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-mono-code px-3 py-1 rounded-full border backdrop-blur-md"
                    style={{
                      color: finish.ink,
                      borderColor: finish.border,
                      background: 'rgba(0,0,0,0.22)',
                    }}
                  >
                    {activeVar.vesselLabel[lang]}
                  </span>
                  <span
                    className="text-[11px] font-mono-code px-3 py-1 rounded-full border backdrop-blur-md"
                    style={{
                      color: finish.ink,
                      borderColor: finish.border,
                      background: 'rgba(0,0,0,0.22)',
                    }}
                  >
                    {activeVar.minSize[lang]}
                  </span>
                </div>

                {/* Center Animated Cosmetic Vessel */}
                <div className="my-auto py-6 sm:py-8 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeVar.id}-${finish.id}`}
                      initial={{ opacity: 0, scale: 0.93, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center"
                    >
                      {activeVar.id === 'master' && (
                        <div
                          className="w-64 sm:w-80 h-56 sm:h-64 rounded-2xl border shadow-[0_28px_60px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center p-6 sm:p-8 relative overflow-hidden"
                          style={{ background: finish.vesselBg, borderColor: finish.border }}
                        >
                          {/* Subtle Diagonal Light Sheen */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent" />
                          <span className="absolute top-3.5 left-3.5 w-2.5 h-2.5 border-t border-l" style={{ borderColor: finish.subInk }} />
                          <span className="absolute top-3.5 right-3.5 w-2.5 h-2.5 border-t border-r" style={{ borderColor: finish.subInk }} />
                          <span className="absolute bottom-3.5 left-3.5 w-2.5 h-2.5 border-b border-l" style={{ borderColor: finish.subInk }} />
                          <span className="absolute bottom-3.5 right-3.5 w-2.5 h-2.5 border-b border-r" style={{ borderColor: finish.subInk }} />

                          <svg className="w-10 h-10 mb-2.5" viewBox="0 0 64 64" fill="none">
                            <circle cx="32" cy="32" r="25" stroke={finish.ink} strokeWidth="1.3" strokeDasharray="3 3" opacity="0.55" />
                            <path
                              d="M32 11C38 22 45 28 53 32C45 36 38 42 32 53C26 42 19 36 11 32C19 28 26 22 32 11Z"
                              stroke={finish.ink}
                              strokeWidth="1.8"
                            />
                            <circle cx="32" cy="32" r="3.5" fill={finish.ink} />
                          </svg>

                          <div
                            className="font-editorial text-2xl sm:text-4xl tracking-[0.24em] font-semibold text-center"
                            style={{ color: finish.ink }}
                          >
                            {cleanName}
                          </div>
                          <div
                            className="text-[9px] sm:text-[10px] tracking-[0.34em] uppercase mt-1.5"
                            style={{ color: finish.subInk }}
                          >
                            BOTANICAL SKIN ATELIER
                          </div>
                          <div
                            className="mt-5 pt-2.5 border-t text-[9px] font-mono-code tracking-widest"
                            style={{ borderColor: finish.border, color: finish.subInk }}
                          >
                            CELLULAR ELIXIR · 50 ML
                          </div>
                        </div>
                      )}

                      {activeVar.id === 'stacked' && (
                        <div className="flex flex-col items-center">
                          <div
                            className="w-48 sm:w-56 h-8 rounded-t-xl border-x border-t shadow-md"
                            style={{
                              background: 'linear-gradient(90deg, #B89152 0%, #F4E0AC 50%, #9E773B 100%)',
                              borderColor: finish.border,
                            }}
                          />
                          <div
                            className="w-52 sm:w-60 h-40 sm:h-44 rounded-b-3xl border shadow-[0_25px_55px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center p-5 relative overflow-hidden"
                            style={{ background: finish.vesselBg, borderColor: finish.border }}
                          >
                            <div className="pointer-events-none absolute inset-y-0 left-3 w-4 bg-white/[0.06] blur-sm" />
                            <div
                              className="w-9 h-9 rounded-full border flex items-center justify-center font-editorial text-sm tracking-widest mb-2"
                              style={{ borderColor: finish.ink, color: finish.ink }}
                            >
                              {monogram}
                            </div>
                            <div
                              className="font-editorial text-xl sm:text-2xl tracking-[0.2em] font-semibold"
                              style={{ color: finish.ink }}
                            >
                              {cleanName}
                            </div>
                            <div
                              className="text-[9px] tracking-[0.28em] uppercase mt-1"
                              style={{ color: finish.subInk }}
                            >
                              VELVET BARRIER CREAM
                            </div>
                          </div>
                        </div>
                      )}

                      {activeVar.id === 'monogram' && (
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-10 rounded-t-full bg-[#F5EFE6] shadow-inner border border-white/30" />
                          <div
                            className="w-14 h-6 rounded-xs shadow"
                            style={{
                              background: 'linear-gradient(90deg, #B89152 0%, #F3DFA9 50%, #9C7538 100%)',
                            }}
                          />
                          <div
                            className="w-28 sm:w-32 h-48 sm:h-52 rounded-t-2xl rounded-b-xl border shadow-[0_25px_55px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center p-4 relative overflow-hidden"
                            style={{ background: finish.vesselBg, borderColor: finish.border }}
                          >
                            <div className="pointer-events-none absolute inset-y-0 left-2.5 w-3 bg-white/[0.08] blur-[2px]" />
                            <div
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 flex items-center justify-center"
                              style={{ borderColor: finish.ink }}
                            >
                              <span
                                className="font-editorial text-xl sm:text-2xl tracking-widest font-semibold"
                                style={{ color: finish.ink }}
                              >
                                {monogram}
                              </span>
                            </div>
                            <div
                              className="text-[9px] font-mono-code tracking-[0.22em] uppercase mt-3.5"
                              style={{ color: finish.subInk }}
                            >
                              30 ML · SERUM
                            </div>
                          </div>
                        </div>
                      )}

                      {activeVar.id === 'micro' && (
                        <div className="flex items-center gap-6 sm:gap-10">
                          <div className="flex flex-col items-center gap-2">
                            <div
                              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 shadow-2xl flex items-center justify-center"
                              style={{ background: finish.vesselBg, borderColor: finish.ink }}
                            >
                              <div
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-dashed flex items-center justify-center font-editorial text-3xl font-bold"
                                style={{ borderColor: finish.subInk, color: finish.ink }}
                              >
                                {cleanName[0] || 'A'}
                              </div>
                            </div>
                            <span className="text-[10px] font-mono-code" style={{ color: finish.subInk }}>
                              12mm Lid Emboss
                            </span>
                          </div>

                          <div className="flex flex-col items-center gap-2">
                            <div
                              className="w-14 h-14 rounded-2xl border shadow-xl flex items-center justify-center font-editorial text-xl font-bold"
                              style={{ background: finish.vesselBg, borderColor: finish.ink, color: finish.ink }}
                            >
                              {cleanName[0] || 'A'}
                            </div>
                            <span className="text-[10px] font-mono-code" style={{ color: finish.subInk }}>
                              Social Seal
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Material Finish Spec Pill */}
                <div
                  className="rounded-2xl px-4 py-3 border backdrop-blur-md flex items-center justify-between gap-3"
                  style={{ borderColor: finish.border, background: 'rgba(0,0,0,0.28)' }}
                >
                  <span className="text-xs font-medium" style={{ color: finish.ink }}>
                    {finish.spec[lang]}
                  </span>
                  <span
                    className="text-[10px] font-mono-code px-2.5 py-1 rounded-md border shrink-0"
                    style={{ color: finish.ink, borderColor: finish.border }}
                  >
                    ✓ {lang === 'bn' ? 'পরীক্ষিত' : 'Verified'}
                  </span>
                </div>
              </div>

              {/* Controls Column (5 Cols on Desktop, Compact Grid on Phone) */}
              <div className="lg:col-span-5 lg:order-1 p-5 sm:p-8 border-t lg:border-t-0 lg:border-r border-white/10 flex flex-col justify-between gap-6 bg-[#111116]">
                <div>
                  <div className="text-xs font-mono-code uppercase tracking-wider text-[#FFC800] mb-3">
                    {lang === 'bn'
                      ? '১ · ৪টি রেসপনসিভ লোগো ভার্সন ট্যাপ করুন'
                      : '1 · Switch Responsive Logo Variation (4 Included)'}
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {LOGO_VARIATIONS.map((v) => {
                      const selected = activeVar.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setActiveVar(v)}
                          className={`text-left p-3 sm:p-3.5 rounded-2xl border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#FFC800]/14 border-[#FFC800] shadow-md'
                              : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] font-mono-code text-[#FFC800]">
                              #{v.code}
                            </span>
                            {selected && (
                              <span className="w-2 h-2 rounded-full bg-[#FFC800]" />
                            )}
                          </div>
                          <div className="font-semibold text-xs sm:text-sm text-white mt-0.5 leading-snug">
                            {v.name[lang]}
                          </div>
                          <div className="text-[11px] text-white/50 mt-0.5 line-clamp-1">
                            {v.useCase[lang]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-mono-code uppercase tracking-wider text-white/60 mb-3 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-[#FFC800]" />
                    <span>
                      {lang === 'bn'
                        ? '২ · প্যাকেজিং ম্যাটেরিয়াল ও ফয়েল ফিনিশ'
                        : '2 · Test Packaging Material & Foil'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SURFACE_FINISHES.map((f) => {
                      const active = finish.id === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFinish(f)}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                            active
                              ? 'border-[#FFC800] bg-white/10'
                              : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full shrink-0 border border-white/30"
                            style={{ background: f.swatch }}
                          />
                          <span className="text-[11px] sm:text-xs font-medium text-white/90 leading-tight">
                            {f.name[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===========================================================
              TAB 2: COHESIVE DARK-LUXURY 20-PAGE BRAND BOOK PREVIEWER
          =========================================================== */}
          {activeStudioTab === 'book' && (
            <div>
              {/* Chapter Selector Strip */}
              <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-[#101016] border-b border-white/10 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2">
                  {GUIDELINE_CHAPTERS.map((ch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setChapterIdx(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono-code whitespace-nowrap transition cursor-pointer ${
                        chapterIdx === idx
                          ? 'bg-white text-[#09090C] font-bold'
                          : 'bg-white/[0.04] text-white/65 hover:text-white'
                      }`}
                    >
                      {ch.shortTab[lang]}
                    </button>
                  ))}
                </div>

                <div className="hidden md:flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setChapterIdx((p) => (p === 0 ? GUIDELINE_CHAPTERS.length - 1 : p - 1))
                    }
                    className="p-2 rounded-lg border border-white/15 hover:border-[#FFC800] text-white/80 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setChapterIdx((p) => (p === GUIDELINE_CHAPTERS.length - 1 ? 0 : p + 1))
                    }
                    className="p-2 rounded-lg border border-white/15 hover:border-[#FFC800] text-white/80 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={chapterIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid lg:grid-cols-12"
                >
                  {/* Left Spread Info */}
                  <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#FFC800]/15 text-[#FFC800] text-xs font-mono-code mb-3">
                        {currentChapter.pages[lang]} · 25-Page Master Brand Book
                      </span>
                      <h4 className="font-editorial text-2xl sm:text-4xl text-white leading-snug">
                        {currentChapter.headline[lang]}
                      </h4>
                      <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
                        {currentChapter.summary[lang]}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-2.5 mt-6">
                        {currentChapter.bullets[lang].map((b) => (
                          <div
                            key={b}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.04] border border-white/10"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#FFC800] text-[#09090C] flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            </span>
                            <span className="text-xs font-medium text-white/90">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-code text-white/45">
                      <span>ZED STUDIO · DELIVERABLES #15 & #16</span>
                      <span>PDF + PRINT READY</span>
                    </div>
                  </div>

                  {/* Right Interactive Specimen */}
                  <div className="lg:col-span-6 p-6 sm:p-10 bg-[#121218] flex flex-col justify-center">
                    {currentChapter.mode === 'palette' && (
                      <div>
                        <div className="text-xs font-mono-code text-white/55 mb-3">
                          {lang === 'bn'
                            ? 'কালার কোড কপি করতে যেকোনো কার্ডে ট্যাপ করুন:'
                            : 'Tap any calibrated cosmetic swatch to copy HEX:'}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {swatches.map((s) => (
                            <button
                              key={s.hex}
                              type="button"
                              onClick={() => handleCopyHex(s.hex)}
                              className="text-left rounded-2xl overflow-hidden bg-[#1A1A22] border border-white/12 hover:border-[#FFC800] transition cursor-pointer"
                            >
                              <div className="h-20 relative" style={{ background: s.hex }}>
                                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono-code">
                                  {copiedHex === s.hex ? 'Copied!' : s.hex}
                                </span>
                              </div>
                              <div className="p-3">
                                <div className="text-xs font-semibold text-white">{s.name}</div>
                                <div className="text-[11px] font-mono-code text-white/60 mt-0.5">
                                  {s.pantone}
                                </div>
                                <div className="text-[10px] font-mono-code text-white/40">
                                  CMYK {s.cmyk}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentChapter.mode === 'typography' && (
                      <div className="rounded-2xl bg-[#FAF7F2] text-[#141418] p-6 space-y-4 shadow-xl">
                        <div>
                          <div className="text-[10px] font-mono-code uppercase text-black/45">
                            Primary Display Serif
                          </div>
                          <div className="font-editorial text-3xl sm:text-4xl text-black mt-0.5">
                            Aa Bb Cc · Luminous Ritual
                          </div>
                        </div>
                        <div className="border-t border-black/10 pt-3">
                          <div className="text-[10px] font-mono-code uppercase text-black/45">
                            Clean Packaging Directions
                          </div>
                          <div className="text-sm font-medium text-black/85 mt-0.5">
                            Apply 3–4 drops onto clean skin morning and night.
                          </div>
                        </div>
                        <div className="border-t border-black/10 pt-3">
                          <div className="text-[10px] font-mono-code uppercase text-black/45">
                            6pt INCI Ingredient & Volume Spec
                          </div>
                          <div className="text-[11px] font-mono-code text-black/70 mt-0.5 leading-relaxed">
                            AQUA, NIACINAMIDE, SQUALANE, ROSA DAMASCENA OIL · 30 ML / 1.0 FL. OZ.
                          </div>
                        </div>
                      </div>
                    )}

                    {currentChapter.mode === 'printPhoto' && (
                      <div className="space-y-3.5">
                        <img
                          src={`${import.meta.env.BASE_URL}images/printing-kit.jpg`}
                          alt="Printing Materials Guideline"
                          className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-white/15"
                        />
                        <div className="grid grid-cols-3 gap-2 text-center">
                          {[
                            ['350–400 GSM', 'FSC Rigid Board'],
                            ['Kurz Foil', 'Gold Stamping'],
                            ['0.4mm Depth', 'Blind Emboss'],
                          ].map(([top, sub]) => (
                            <div
                              key={top}
                              className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10"
                            >
                              <div className="text-xs font-mono-code font-bold text-[#FFC800]">
                                {top}
                              </div>
                              <div className="text-[10px] text-white/60 mt-0.5">{sub}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentChapter.mode === 'bookPhoto' && (
                      <div className="space-y-3.5">
                        <img
                          src={`${import.meta.env.BASE_URL}images/brand-guideline.jpg`}
                          alt="25-Page Visual Brand Book Mockup"
                          className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-white/15"
                        />
                        <div className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
                          <span className="text-white/80">
                            {lang === 'bn'
                              ? 'প্রিন্ট-রেডি এবং ডিজিটাল ব্র্যান্ড বুক হিসেবে হস্তান্তর'
                              : 'Delivered as Print-Ready + Digital Brand Bible'}
                          </span>
                          <span className="font-mono-code font-bold text-[#FFC800]">25 Pages</span>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
