import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Sparkles,
  Copy,
  Printer,
  Send,
  ShieldCheck,
  Clock,
  ChevronDown,
  Layers,
  ArrowDown,
} from 'lucide-react';
import ItemVisual from './ItemVisuals';
import {
  AGENCY_INFO,
  OPTIONAL_ADDONS,
  PACKAGE_PRESETS,
  formatBDT,
  toBnDigits,
} from '../data/proposalData';

export default function ScopeBuilderSection({
  lang,
  selectedAddons,
  setSelectedAddons,
}) {
  const [expandedAddon, setExpandedAddon] = useState(null);
  const [clientName, setClientName] = useState('');
  const [brandNote, setBrandNote] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activePresetId = PACKAGE_PRESETS.find(
    (p) =>
      p.addonIds.length === selectedAddons.length &&
      p.addonIds.every((id) => selectedAddons.includes(id))
  )?.id;

  const chosenAddonObjects = OPTIONAL_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  );

  const addonsTotalBDT = chosenAddonObjects.reduce((sum, a) => sum + a.priceBDT, 0);
  const grandTotalBDT = AGENCY_INFO.basePriceBDT + addonsTotalBDT;

  const extraWeeksRaw = chosenAddonObjects.reduce((sum, a) => sum + a.extraWeeks, 0);
  const estimatedWeeks =
    AGENCY_INFO.deliveryWeeks + Math.min(4, Math.ceil(extraWeeksRaw * 0.65));

  const buildSummaryText = () => {
    if (lang === 'bn') {
      const addonLines =
        chosenAddonObjects.length > 0
          ? chosenAddonObjects
              .map((a) => `  + ${a.title.bn} (${formatBDT(a.priceBDT, 'bn')})`)
              .join('\n')
          : '  • অতিরিক্ত মডিউল নেই (শুধুমাত্র ৪০,০০০ টাকার মূল প্যাকেজ)';

      return [
        `ZED STUDIO — কসমেটিকস ব্র্যান্ড লঞ্চিং প্রপোজাল ও কোটেশন`,
        `ক্লায়েন্ট / ব্র্যান্ড: ${clientName.trim() || 'নতুন কসমেটিকস ব্র্যান্ড'}`,
        `--------------------------------------------`,
        `✓ মূল কসমেটিকস ব্র্যান্ড লঞ্চিং প্যাকেজ (২০টি ডেলিভারেবল): ৪০,০০০ টাকা`,
        `নির্বাচিত অতিরিক্ত সার্ভিসসমূহ:`,
        addonLines,
        `--------------------------------------------`,
        `মোট বাজেট: ${formatBDT(grandTotalBDT, 'bn')}`,
        `সম্ভাব্য ডেলিভারি সময়: ${toBnDigits(estimatedWeeks)} সপ্তাহ`,
        brandNote.trim() ? `নোট: ${brandNote.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    const addonLines =
      chosenAddonObjects.length > 0
        ? chosenAddonObjects
            .map((a) => `  + ${a.title.en} (${formatBDT(a.priceBDT, 'en')})`)
            .join('\n')
        : '  • None selected (Core 40,000 BDT Package only)';

    return [
      `ZED STUDIO — COSMETICS BRAND LAUNCHING QUOTATION`,
      `Client / Brand: ${clientName.trim() || 'Prospective Cosmetics Partner'}`,
      `--------------------------------------------`,
      `✓ Core Cosmetics Brand Launching Package (20 Deliverables): 40,000 BDT`,
      `Selected Optional Upgrades:`,
      addonLines,
      `--------------------------------------------`,
      `TOTAL INVESTMENT: ${formatBDT(grandTotalBDT, 'en')}`,
      `ESTIMATED TIMELINE: ${estimatedWeeks} Weeks`,
      brandNote.trim() ? `Notes: ${brandNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleEmailApprove = () => {
    const subject = encodeURIComponent(
      `Quotation Selection: Cosmetics Brand Launching — ${clientName.trim() || 'New Brand'} × ZED Studio`
    );
    const body = encodeURIComponent(buildSummaryText());
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 bg-[#F7F4EF] text-[#121216] relative zed-light-grid-bg no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111115] text-[#FFC800] text-xs font-mono-code uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === 'bn'
                ? 'প্যাকেজ অপশন ও কাস্টম কোটেশন'
                : 'Packages & Custom Quotation Builder'}
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#111115] leading-[1.1]">
            {lang === 'bn' ? (
              <>
                আমাদের <span className="text-[#9B7210]">৪০,০০০ টাকার</span> মূল প্যাকেজ—অথবা আপনার প্রয়োজনমতো সাজিয়ে নিন
              </>
            ) : (
              <>
                Start With Our <span className="italic">40,000 BDT</span> Core Quotation—Or Add Extra Options.
              </>
            )}
          </h2>
          <p className="text-black/65 text-sm sm:text-lg mt-3 leading-relaxed">
            {lang === 'bn'
              ? 'নিচের যেকোনো রেডি প্যাকেজ বেছে নিন অথবা আপনার ব্র্যান্ডের প্রয়োজন অনুযায়ী প্যাকেজিং ডিজাইন, ৩ডি রেন্ডার, সোশ্যাল কিট বা ই-কমার্স ওয়েবসাইট যুক্ত করে বাজেট দেখে নিন।'
              : 'Choose one of our 3 ready-made packages below, or toggle extra cosmetics options (Packaging Design, 3D Renders, Social Launch Kit, E-Commerce Website) to customize your exact quotation.'}
          </p>
        </div>

        {/* 3 Ready-Made Tier Presets */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {PACKAGE_PRESETS.map((preset) => {
            const presetTotal =
              AGENCY_INFO.basePriceBDT +
              OPTIONAL_ADDONS.filter((a) => preset.addonIds.includes(a.id)).reduce(
                (s, a) => s + a.priceBDT,
                0
              );
            const isCurrent = activePresetId === preset.id;

            return (
              <motion.div
                key={preset.id}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedAddons(preset.addonIds)}
                className={`rounded-3xl p-5 sm:p-7 border transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-[#111115] text-white border-[#111115] shadow-2xl ring-2 ring-[#FFC800]'
                    : 'bg-white text-[#111115] border-black/12 hover:border-black/35 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-mono-code px-3 py-1 rounded-full font-semibold ${
                        preset.highlight
                          ? 'bg-[#FFC800] text-[#09090C]'
                          : isCurrent
                          ? 'bg-white/15 text-white'
                          : 'bg-black/6 text-black/70'
                      }`}
                    >
                      {preset.badge[lang]}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-mono-code text-[#FFC800] font-semibold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        {lang === 'bn' ? 'নির্বাচিত' : 'Selected'}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                    {preset.name[lang]}
                  </h3>
                  <div
                    className={`text-xs font-mono-code mt-0.5 ${
                      isCurrent ? 'text-white/60' : 'text-black/50'
                    }`}
                  >
                    {preset.subtitle[lang]}
                  </div>

                  <div
                    className={`mt-4 pb-4 border-b ${
                      isCurrent ? 'border-white/12' : 'border-black/10'
                    }`}
                  >
                    <div
                      className={`text-2xl sm:text-3xl font-bold font-mono-code ${
                        isCurrent ? 'text-[#FFC800]' : 'text-[#111115]'
                      }`}
                    >
                      {formatBDT(presetTotal, lang)}
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm mt-3.5 leading-relaxed ${
                      isCurrent ? 'text-white/75' : 'text-black/68'
                    }`}
                  >
                    {preset.description[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  className={`mt-5 w-full py-3 rounded-xl text-xs font-mono-code uppercase tracking-wider font-bold transition cursor-pointer ${
                    isCurrent
                      ? 'bg-[#FFC800] text-[#09090C]'
                      : 'bg-[#F3EFE7] text-[#111115] hover:bg-[#111115] hover:text-white'
                  }`}
                >
                  {isCurrent
                    ? lang === 'bn'
                      ? '✓ নির্বাচিত প্যাকেজ'
                      : '✓ Active Package'
                    : lang === 'bn'
                    ? 'এই প্যাকেজটি বেছে নিন'
                    : 'Choose This Package'}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Add-On Modules + Live Quotation Summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Optional Add-Ons */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#111115] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#111115]" />
                  <span>
                    {lang === 'bn'
                      ? 'অতিরিক্ত অপশনাল সার্ভিসসমূহ (চাইলে যুক্ত করুন)'
                      : 'Optional Add-On Services (Select Any)'}
                  </span>
                </h3>
                <p className="text-xs text-black/55 mt-0.5">
                  {lang === 'bn'
                    ? 'আপনার মূল ৪০,০০০ টাকার প্যাকেজের সাথে প্রয়োজন অনুযায়ী যেকোনো অপশন যুক্ত বা বাদ দিতে পারেন।'
                    : 'Customize your proposal by toggling extra services alongside your core 40,000 BDT package.'}
                </p>
              </div>
              {selectedAddons.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedAddons([])}
                  className="text-xs font-mono-code font-semibold text-black/65 hover:text-black underline cursor-pointer"
                >
                  {lang === 'bn' ? 'রিসেট করুন (৪০,০০০ টাকা)' : 'Reset to Core (40,000 BDT)'}
                </button>
              )}
            </div>

            {OPTIONAL_ADDONS.map((addon) => {
              const isSelected = selectedAddons.includes(addon.id);
              const isExpanded = expandedAddon === addon.id;

              return (
                <div
                  key={addon.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isSelected
                      ? 'bg-white border-[#111115] ring-2 ring-[#FFC800] shadow-lg'
                      : 'bg-white border-black/10 hover:border-black/25 shadow-2xs'
                  }`}
                >
                  <div
                    onClick={() => toggleAddon(addon.id)}
                    className="group/visual relative cursor-pointer"
                  >
                    <ItemVisual id={addon.id} className="h-36 sm:h-40 w-full" />
                    {isSelected && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#FFC800] text-[#09090C] text-[10px] font-mono-code font-bold">
                        ✓ {lang === 'bn' ? 'যুক্ত হয়েছে' : 'ADDED'}
                      </span>
                    )}
                  </div>
                  <div className="p-4 sm:p-5 flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-label={`Toggle ${addon.title.en}`}
                      className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#111115] border-[#111115] text-[#FFC800]'
                          : 'border-black/25 bg-[#F7F4EF] text-transparent hover:border-black'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F3EFE7] text-black/75 font-medium">
                            {addon.category[lang]}
                          </span>
                          {addon.popular && (
                            <span className="text-[10px] font-mono-code uppercase px-2 py-0.5 rounded-full bg-[#FFC800] text-[#09090C] font-bold">
                              {lang === 'bn' ? 'জনপ্রিয়' : 'Popular'}
                            </span>
                          )}
                        </div>
                        <div className="font-mono-code font-bold text-sm sm:text-base text-[#111115]">
                          + {formatBDT(addon.priceBDT, lang)}
                        </div>
                      </div>

                      <div
                        onClick={() => toggleAddon(addon.id)}
                        className="font-semibold text-base sm:text-lg text-[#111115] mt-1 cursor-pointer leading-snug"
                      >
                        {addon.title[lang]}
                      </div>
                      <p className="text-xs sm:text-sm text-black/65 mt-1 leading-relaxed">
                        {addon.shortDesc[lang]}
                      </p>

                      <button
                        type="button"
                        onClick={() => setExpandedAddon(isExpanded ? null : addon.id)}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-mono-code font-semibold text-black/60 hover:text-black cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? lang === 'bn'
                              ? 'সংক্ষিপ্ত করুন'
                              : 'Hide Details'
                            : lang === 'bn'
                            ? 'বিস্তারিত দেখুন'
                            : 'See What’s Included'}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-3 pt-3 border-t border-black/10 space-y-1.5 overflow-hidden"
                          >
                            {addon.includedItems[lang].map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-xs text-black/80 font-medium"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Cols: Official Quotation Summary Card */}
          <div id="quotation-summary" className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#0E0E13] text-white p-6 sm:p-8 shadow-2xl border border-black/15">
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center">
                    <img
                      src={`${import.meta.env.BASE_URL}zed-logo.png`}
                      alt="ZED Studio"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-sm tracking-wide text-white">ZED STUDIO</div>
                    <div className="text-[11px] font-mono-code text-white/55">
                      {lang === 'bn' ? 'অফিসিয়াল কোটেশন সামারি' : 'OFFICIAL QUOTATION SUMMARY'}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FFC800]/15 text-[#FFC800] text-[11px] font-mono-code font-semibold">
                  {lang === 'bn' ? 'কোটেশন' : 'Quotation'}
                </span>
              </div>

              {/* Line Items */}
              <div className="py-5 space-y-3 border-b border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {lang === 'bn'
                        ? 'কসমেটিকস ব্র্যান্ড লঞ্চিং (মূল প্যাকেজ)'
                        : 'Cosmetics Brand Launching (Core)'}
                    </div>
                    <div className="text-xs text-white/50 mt-0.5">
                      {lang === 'bn'
                        ? '২০টি মূল স্ট্র্যাটেজি, নাম, লোগো ও প্রিন্ট ডেলিভারেবল'
                        : 'All 20 Core Strategy, Naming, Logo & Print Items'}
                    </div>
                  </div>
                  <div className="font-mono-code text-sm font-semibold text-white shrink-0">
                    {formatBDT(40000, lang)}
                  </div>
                </div>

                {chosenAddonObjects.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 pt-2.5 border-t border-white/8"
                  >
                    <div className="text-xs text-white/85">
                      <span className="text-[#FFC800] mr-1.5">+</span>
                      {item.title[lang]}
                    </div>
                    <div className="font-mono-code text-xs text-[#FFC800] shrink-0">
                      {formatBDT(item.priceBDT, lang)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Grand Total */}
              <div className="py-5 border-b border-white/10">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-white/60">
                    {lang === 'bn' ? 'সর্বমোট বাজেট' : 'Total Quotation'}
                  </span>
                  <motion.span
                    key={grandTotalBDT}
                    initial={{ scale: 0.94, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl sm:text-4xl font-bold font-mono-code text-[#FFC800]"
                  >
                    {formatBDT(grandTotalBDT, lang)}
                  </motion.span>
                </div>

                {/* Payment Milestones */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    [lang === 'bn' ? '৫০% শুরু' : '50% Kickoff', 0.5],
                    [lang === 'bn' ? '৩০% ডিজাইন' : '30% Midpoint', 0.3],
                    [lang === 'bn' ? '২০% হস্তান্তর' : '20% Handover', 0.2],
                  ].map(([label, ratio]) => (
                    <div
                      key={label}
                      className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center"
                    >
                      <div className="text-[10px] text-white/50">{label}</div>
                      <div className="text-xs font-mono-code font-bold text-white mt-0.5">
                        {lang === 'bn'
                          ? toBnDigits(Math.round(grandTotalBDT * ratio).toLocaleString('en-IN'))
                          : Math.round(grandTotalBDT * ratio).toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-white/65 mt-4 pt-3 border-t border-white/8">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FFC800]" />
                    <span>
                      {lang === 'bn'
                        ? `সময়কাল: ${toBnDigits(estimatedWeeks)} সপ্তাহ`
                        : `Delivery: ${estimatedWeeks} Weeks`}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FFC800]" />
                    <span>{lang === 'bn' ? '১ বছর ফাইল সাপোর্ট' : '1-Year File Care'}</span>
                  </span>
                </div>
              </div>

              {/* Client Inputs */}
              <div className="py-4 space-y-2.5">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'আপনার নাম বা ব্র্যান্ডের নাম (ঐচ্ছিক)'
                      : 'Your Name or Brand Name (Optional)'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFC800]"
                />
                <input
                  type="text"
                  value={brandNote}
                  onChange={(e) => setBrandNote(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'প্রজেক্ট নোট (যেমন: স্কিনকেয়ার লাইন)'
                      : 'Notes (e.g., Skincare launch, target date)'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFC800]"
                />
              </div>

              {/* Actions */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#FFC800] hover:bg-[#ffd53d] text-[#09090C] font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'কোটেশন সামারি কপি হয়েছে!'
                          : 'Copied Quotation Summary!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'হোয়াটসঅ্যাপ / চ্যাটের জন্য কপি করুন'
                          : 'Copy Quotation for WhatsApp / Chat'}
                      </span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleEmailApprove}
                    className="py-3 px-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-xs font-medium text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FFC800]" />
                    <span>{lang === 'bn' ? 'ইমেইল পাঠান' : 'Send via Email'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="py-3 px-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-xs font-medium text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#FFC800]" />
                    <span>{lang === 'bn' ? 'পিডিএফ / প্রিন্ট' : 'Print / Save PDF'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          MOBILE STICKY BOTTOM QUOTATION BAR (VISIBLE ON PHONES WHEN ADDONS SELECTED)
      ================================================================= */}
      {selectedAddons.length > 0 && (
        <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#0E0E13]/95 backdrop-blur-xl border border-[#FFC800]/40 px-4 py-3 shadow-2xl flex items-center justify-between gap-3 no-print">
          <div>
            <div className="text-[10px] font-mono-code text-white/55">
              {lang === 'bn'
                ? `মূল + ${toBnDigits(selectedAddons.length)}টি অপশন`
                : `Core + ${selectedAddons.length} Add-On${selectedAddons.length > 1 ? 's' : ''}`}
            </div>
            <div className="text-base font-mono-code font-bold text-[#FFC800]">
              {formatBDT(grandTotalBDT, lang)}
            </div>
          </div>
          <a
            href="#quotation-summary"
            className="px-4 py-2 rounded-xl bg-[#FFC800] text-[#09090C] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <span>{lang === 'bn' ? 'সামারি দেখুন' : 'Review Quote'}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </section>
  );
}
