import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Printer,
  Send,
  ShoppingCart,
  Puzzle,
  ArrowRight,
  X,
  Clock,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import ItemVisual from './ItemVisuals';
import { toBnDigits } from '../data/proposalData';
import { formatCurrency } from '../utils/proposalConfig';

export default function ScopeBuilderSection({
  lang,
  config,
  theme,
  selectedAddons,
  setSelectedAddons,
  clientName,
  setClientName,
  brandNote,
  setBrandNote,
}) {
  const [finalizeOpen, setFinalizeOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const enabledCore = config.deliverables.filter((d) => d.enabled);
  const enabledAddons = config.addons.filter((a) => a.enabled);
  const fmt = (amt) => formatCurrency(amt, lang, config.currency);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chosenAddonObjects = enabledAddons.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const addonsTotal = chosenAddonObjects.reduce((sum, a) => sum + a.priceBDT, 0);
  const netBase = Math.max(0, config.basePriceBDT - (config.discountBDT || 0));
  const grandTotal = netBase + addonsTotal;

  const extraWeeksRaw = chosenAddonObjects.reduce((sum, a) => sum + (a.extraWeeks || 0), 0);
  const estimatedWeeks =
    config.deliveryWeeks + Math.min(4, Math.ceil(extraWeeksRaw * 0.65));

  const effectiveClient = clientName.trim() || config.clientName.trim();
  const split = config.paymentSplit || [50, 30, 20];

  const buildSummaryText = () => {
    if (lang === 'bn') {
      const addonLines =
        chosenAddonObjects.length > 0
          ? chosenAddonObjects
              .map((a) => `  + ${a.title.bn} (${fmt(a.priceBDT)})`)
              .join('\n')
          : `  • অতিরিক্ত সার্ভিস নেই (শুধুমাত্র ${fmt(netBase)} মূল প্যাকেজ)`;

      return [
        `ZED STUDIO — ${config.projectTitle.bn} প্রপোজাল ও কোটেশন`,
        `ক্লায়েন্ট / ব্র্যান্ড: ${effectiveClient || 'নতুন কসমেটিকস ব্র্যান্ড'}`,
        `--------------------------------------------`,
        `✓ মূল প্যাকেজ (${toBnDigits(enabledCore.length)}টি ডেলিভারেবল): ${fmt(config.basePriceBDT)}`,
        config.discountBDT > 0 ? `✓ ${config.discountLabel}: -${fmt(config.discountBDT)}` : '',
        `নির্বাচিত অতিরিক্ত সার্ভিসসমূহ:`,
        addonLines,
        `--------------------------------------------`,
        `মোট বাজেট: ${fmt(grandTotal)}`,
        `সম্ভাব্য ডেলিভারি সময়: ${toBnDigits(estimatedWeeks)} সপ্তাহ`,
        brandNote.trim() ? `নোট: ${brandNote.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    const addonLines =
      chosenAddonObjects.length > 0
        ? chosenAddonObjects
            .map((a) => `  + ${a.title.en} (${fmt(a.priceBDT)})`)
            .join('\n')
        : `  • None selected (Core ${fmt(netBase)} Package only)`;

    return [
      `ZED STUDIO — ${config.projectTitle.en.toUpperCase()} QUOTATION`,
      `Client / Brand: ${effectiveClient || 'Prospective Partner'}`,
      `--------------------------------------------`,
      `✓ Core Package (${enabledCore.length} Deliverables): ${fmt(config.basePriceBDT)}`,
      config.discountBDT > 0 ? `✓ ${config.discountLabel}: -${fmt(config.discountBDT)}` : '',
      `Selected Add-on Packages:`,
      addonLines,
      `--------------------------------------------`,
      `TOTAL INVESTMENT: ${fmt(grandTotal)}`,
      `ESTIMATED DELIVERY: ${estimatedWeeks} Weeks`,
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

  const contactName = config.agencyContactName || 'Tushar';
  const contactPhoneDisplay = config.agencyWhatsApp || '+8801302100428';
  const contactPhoneDigits = contactPhoneDisplay.replace(/[^\d]/g, '') || '8801302100428';

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(buildSummaryText());
    window.open(`https://wa.me/${contactPhoneDigits}?text=${text}`, '_blank');
  };

  const handleEmailApprove = () => {
    const subject = encodeURIComponent(
      `Proposal Confirmation: ${config.projectTitle.en} — ${effectiveClient || 'New Brand'} × ZED Studio`
    );
    const body = encodeURIComponent(buildSummaryText());
    const to = config.agencyEmail ? encodeURIComponent(config.agencyEmail) : '';
    window.open(`mailto:${to}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="addons" className="py-12 sm:py-16 bg-[#F4F2EC] text-[#1A2418] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Core Package Base Ribbon */}
        <div className="rounded-2xl bg-white border border-[#E5E2D9] shadow-xs p-5 sm:p-7 grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold text-[#1A2418]">
                {lang === 'bn' ? 'মূল প্যাকেজ' : 'Core Package'}
              </h3>
              <span className="text-xs text-[#6B7468]">
                {lang === 'bn' ? '(বেস)' : '(Base)'}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-white text-[11px] font-semibold"
                style={{ backgroundColor: theme.primary }}
              >
                {lang === 'bn' ? 'অন্তর্ভুক্ত' : 'Included'}
              </span>
            </div>
            <p className="text-xs text-[#636C60] mt-2 leading-relaxed">
              {lang === 'bn'
                ? `ব্র্যান্ড লঞ্চিংয়ের মূল প্যাকেজ (${toBnDigits(enabledCore.length)}টি ডেলিভারেবল · ${fmt(netBase)})`
                : `The essential brand launch package (${enabledCore.length} deliverables · ${fmt(netBase)})`}
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2">
            {enabledCore.map((item) => (
              <div key={item.id} className="flex items-start gap-2 text-xs text-[#2B3528]">
                <Check
                  className="w-3.5 h-3.5 shrink-0 mt-0.5 stroke-[2.5]"
                  style={{ color: theme.primary }}
                />
                <span className="leading-snug">{item.title[lang].split(' (')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Add-on Packages 3-Column Grid */}
        <div>
          <div className="flex items-start gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: theme.softBg,
                borderColor: theme.softBorder,
                color: theme.primary,
              }}
            >
              <Puzzle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2418] tracking-tight">
                {lang === 'bn' ? 'অতিরিক্ত অ্যাড-অন প্যাকেজসমূহ' : 'Add-on Packages'}
              </h2>
              <p className="text-xs sm:text-sm text-[#60695D] mt-1">
                {lang === 'bn'
                  ? 'আপনার ব্র্যান্ড লঞ্চকে আরও সমৃদ্ধ করতে প্রয়োজনীয় অতিরিক্ত সার্ভিস সিলেক্ট করে প্রপোজালে যুক্ত করুন।'
                  : 'Extend your brand launch with optional, high-impact services. Select what you need and add to your proposal.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {enabledAddons.map((addon) => {
              const isSelected = selectedAddons.includes(addon.id);
              const footerChips = (addon.includedItems?.[lang] || []).slice(0, 3);

              return (
                <motion.div
                  key={addon.id}
                  whileHover={{ y: -3 }}
                  onClick={() => toggleAddon(addon.id)}
                  className={`group/visual rounded-2xl bg-white border transition-all duration-200 overflow-hidden flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'shadow-lg'
                      : 'border-[#E5E2D9] hover:border-[#BFC9B0] shadow-xs hover:shadow-md'
                  }`}
                  style={
                    isSelected
                      ? { borderColor: theme.primary, boxShadow: `0 0 0 2px ${theme.primary}33` }
                      : undefined
                  }
                >
                  <div>
                    <div className="relative p-2.5 pb-0">
                      <div className="relative rounded-xl overflow-hidden bg-[#131518] h-40">
                        <ItemVisual id={addon.id} className="w-full h-full" />

                        <div
                          className="absolute top-3 left-3 w-5 h-5 rounded-md border flex items-center justify-center transition"
                          style={
                            isSelected
                              ? {
                                  backgroundColor: theme.sage,
                                  borderColor: theme.sage,
                                  color: '#162015',
                                }
                              : {
                                  backgroundColor: 'rgba(0,0,0,0.35)',
                                  borderColor: 'rgba(255,255,255,0.55)',
                                  color: 'transparent',
                                }
                          }
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>

                        {isSelected && (
                          <span
                            className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[#162015] text-[10px] font-mono-code font-bold shadow"
                            style={{ backgroundColor: theme.sage }}
                          >
                            ✓ {lang === 'bn' ? 'যুক্ত' : 'ADDED'}
                          </span>
                        )}
                      </div>

                      {addon.popular && (
                        <span className="inline-block -mt-3 ml-2 relative z-10 px-2.5 py-0.5 rounded-full bg-[#FFC800] text-[#141418] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                          {lang === 'bn' ? 'জনপ্রিয়' : 'POPULAR'}
                        </span>
                      )}
                    </div>

                    <div className="px-4 sm:px-5 pt-3 pb-4">
                      <div className="flex items-start justify-between gap-2.5">
                        <h3 className="font-bold text-sm sm:text-[15px] text-[#1A2418] leading-snug">
                          {addon.title[lang]}
                        </h3>
                        <span
                          className="font-mono-code font-bold text-xs sm:text-sm whitespace-nowrap shrink-0"
                          style={{ color: theme.primary }}
                        >
                          + {fmt(addon.priceBDT)}
                        </span>
                      </div>
                      <p className="text-xs text-[#646D61] mt-2 leading-relaxed">
                        {addon.shortDesc[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3 border-t border-[#F0EDE6] bg-[#FAF9F5] flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#556052]">
                    {footerChips.map((chip, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 truncate max-w-full">
                        <CheckCircle2
                          className="w-3 h-3 shrink-0"
                          style={{ color: theme.primary }}
                        />
                        <span className="truncate">{chip.split('(')[0].trim()}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Investment Summary Bar */}
        <div
          id="investment-bar"
          className="rounded-2xl bg-white border border-[#E2DFD6] shadow-md p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: theme.softBg,
                borderColor: theme.softBorder,
                color: theme.primary,
              }}
            >
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base text-[#1A2418]">
                {lang === 'bn'
                  ? `নির্বাচিত অ্যাড-অন (${toBnDigits(selectedAddons.length)})`
                  : `Selected Add-ons (${selectedAddons.length})`}
              </div>
              <div className="text-xs text-[#667063]">
                {selectedAddons.length > 0
                  ? lang === 'bn'
                    ? `${toBnDigits(selectedAddons.length)}টি অতিরিক্ত সার্ভিস যুক্ত · সময়: ${toBnDigits(estimatedWeeks)} সপ্তাহ`
                    : `${selectedAddons.length} optional service${selectedAddons.length > 1 ? 's' : ''} added · Est. ${estimatedWeeks} Weeks`
                  : lang === 'bn'
                  ? 'প্রয়োজন অনুযায়ী যেকোনো অ্যাড-অন যুক্ত করুন'
                  : 'Add optional packages to customize your proposal'}
              </div>
            </div>
          </div>

          <div className="md:border-l md:border-[#EAE7DF] md:pl-6">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#667063]">
              {lang === 'bn' ? 'মোট বাজেট' : 'Total Investment'}
            </div>
            <div className="flex flex-wrap items-baseline gap-2">
              <motion.span
                key={grandTotal}
                initial={{ scale: 0.94 }}
                animate={{ scale: 1 }}
                className="text-2xl sm:text-3xl font-extrabold font-mono-code"
                style={{ color: theme.primary }}
              >
                {fmt(grandTotal)}
              </motion.span>
              <span className="text-xs text-[#6E776B]">
                {selectedAddons.length === 0
                  ? lang === 'bn'
                    ? '(শুধুমাত্র মূল প্যাকেজ)'
                    : '(Core Package Only)'
                  : lang === 'bn'
                  ? `(মূল + ${toBnDigits(selectedAddons.length)}টি অ্যাড-অন)`
                  : `(Core + ${selectedAddons.length} Add-on${selectedAddons.length > 1 ? 's' : ''})`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedAddons.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAddons([])}
                className="px-3 py-3 rounded-full border border-[#DFDCD2] text-xs font-semibold text-[#5A6357] hover:text-[#1A2418] cursor-pointer"
              >
                {lang === 'bn' ? 'রিসেট' : 'Reset'}
              </button>
            )}
            <button
              type="button"
              onClick={handleDirectWhatsApp}
              title={`WhatsApp ${contactName} (${contactPhoneDisplay})`}
              className="px-4 py-3.5 rounded-full bg-[#1F7A4C] hover:bg-[#18633D] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition shadow-xs cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
            </button>
            <button
              type="button"
              onClick={() => setFinalizeOpen(true)}
              className="flex-1 md:flex-none px-6 py-3.5 rounded-full text-[#172312] font-bold text-sm inline-flex items-center justify-center gap-2 transition shadow-xs cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: theme.sage }}
            >
              <span>
                {lang === 'bn' ? 'প্রপোজাল চূড়ান্ত করুন' : 'Finalize Proposal'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Finalize & Share Modal */}
      <AnimatePresence>
        {finalizeOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFinalizeOpen(false)}
              className="absolute inset-0 bg-[#111910]/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative w-full max-w-lg rounded-3xl bg-white border border-[#E2DFD6] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              <div
                className="px-6 py-4 text-white flex items-center justify-between"
                style={{ backgroundColor: theme.heroBg }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center">
                    <img
                      src={`${import.meta.env.BASE_URL}zed-logo.png`}
                      alt="ZED Studio"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-sm">ZED Studio · Quotation Summary</div>
                    <div className="text-[11px]" style={{ color: theme.sage }}>
                      {lang === 'bn' ? 'আপনার নির্বাচিত প্রপোজাল সামারি' : 'Review, WhatsApp, or Download 1-Page PDF'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFinalizeOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="rounded-2xl bg-[#F6F4EE] border border-[#E5E2D9] p-4 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2 font-semibold text-[#1A2418]">
                    <span>
                      {lang === 'bn'
                        ? `মূল প্যাকেজ (${toBnDigits(enabledCore.length)}টি ডেলিভারেবল)`
                        : `Core Package (${enabledCore.length} Deliverables)`}
                    </span>
                    <span className="font-mono-code">{fmt(config.basePriceBDT)}</span>
                  </div>
                  {config.discountBDT > 0 && (
                    <div className="flex justify-between gap-2 text-emerald-700 font-semibold">
                      <span>{config.discountLabel}</span>
                      <span className="font-mono-code">- {fmt(config.discountBDT)}</span>
                    </div>
                  )}
                  {chosenAddonObjects.map((a) => (
                    <div
                      key={a.id}
                      className="flex justify-between gap-2 text-[#445040] pt-1.5 border-t border-[#E6E3DA]"
                    >
                      <span>+ {a.title[lang]}</span>
                      <span className="font-mono-code font-semibold shrink-0">
                        {fmt(a.priceBDT)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between items-baseline pt-3 border-t border-[#D3CFC2]">
                    <span className="font-bold text-[#1A2418]">
                      {lang === 'bn' ? 'সর্বমোট বাজেট' : 'Total Investment'}
                    </span>
                    <span
                      className="text-2xl font-extrabold font-mono-code"
                      style={{ color: theme.primary }}
                    >
                      {fmt(grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Custom Payment Milestones */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    [lang === 'bn' ? `${toBnDigits(split[0])}% শুরু` : `${split[0]}% Kickoff`, split[0] / 100],
                    [lang === 'bn' ? `${toBnDigits(split[1])}% ডিজাইন` : `${split[1]}% Midpoint`, split[1] / 100],
                    [lang === 'bn' ? `${toBnDigits(split[2])}% হস্তান্তর` : `${split[2]}% Handover`, split[2] / 100],
                  ].map(([label, r]) => (
                    <div
                      key={label}
                      className="p-2.5 rounded-xl bg-[#FAF9F5] border border-[#E5E2D9] text-center"
                    >
                      <div className="text-[10px] text-[#667063]">{label}</div>
                      <div className="text-xs font-mono-code font-bold text-[#1A2418] mt-0.5">
                        {fmt(Math.round(grandTotal * r))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-[#556052] px-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                    {lang === 'bn'
                      ? `ডেলিভারি: ${toBnDigits(estimatedWeeks)} সপ্তাহ`
                      : `Delivery: ${estimatedWeeks} Weeks`}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                    {lang === 'bn'
                      ? `${toBnDigits(config.fileSupportYears)} বছর ফাইল সাপোর্ট`
                      : `${config.fileSupportYears}-Year File Support`}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'আপনার নাম বা ব্র্যান্ডের নাম (পিডিএফ-এ দেখাবে)'
                        : 'Your Name or Brand Name (Appears on PDF)'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD9CF] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3E502A]"
                  />
                  <input
                    type="text"
                    value={brandNote}
                    onChange={(e) => setBrandNote(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'অতিরিক্ত নোট (যেমন: স্কিনকেয়ার প্রোডাক্ট লাইন)'
                        : 'Notes (e.g., Skincare line, target launch month)'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD9CF] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3E502A]"
                  />
                </div>

                {/* Direct Contact Bar Inside Proposal Window */}
                <div className="rounded-xl bg-[#EDF2E3] border border-[#CFE0B4] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1B2B14]">
                  <div>
                    <span className="font-bold">
                      {lang === 'bn' ? `সরাসরি যোগাযোগ: ${contactName}` : `Direct Contact: ${contactName}`}
                    </span>
                    <span className="mx-1.5 opacity-50">·</span>
                    <span className="font-mono-code font-semibold">{contactPhoneDisplay}</span>
                  </div>
                  <a
                    href={`tel:${contactPhoneDisplay}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#192418] font-bold text-[11px] border border-[#CFE0B4] hover:bg-[#FAF9F5]"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{lang === 'bn' ? 'কল করুন' : 'Call'}</span>
                  </a>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleDirectWhatsApp}
                      className="py-3 px-3 rounded-xl bg-[#1F7A4C] hover:bg-[#18633D] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {lang === 'bn' ? `হোয়াটসঅ্যাপ (${contactName})` : `WhatsApp (${contactName})`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="py-3 px-3 rounded-xl bg-[#F2F5EC] hover:bg-[#E5ECD9] border border-[#D4DFC1] text-xs sm:text-sm font-bold text-[#1A2418] flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (lang === 'bn' ? 'কপি করুন' : 'Copy Text')}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleEmailApprove}
                      className="py-2.5 px-3 rounded-xl border border-[#E2DFD6] hover:bg-[#F7F5F0] text-xs font-bold text-[#1A2418] flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" style={{ color: theme.primary }} />
                      <span>{lang === 'bn' ? 'ইমেইল পাঠান' : 'Send Email'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFinalizeOpen(false);
                        setTimeout(() => window.print(), 180);
                      }}
                      className="py-2.5 px-3 rounded-xl text-xs font-bold text-[#172312] flex items-center justify-center gap-1.5 transition cursor-pointer"
                      style={{ backgroundColor: theme.sage }}
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? '১-পেজ পিডিএফ' : '1-Page PDF'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
