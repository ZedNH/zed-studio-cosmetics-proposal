import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Plus,
  Sparkles,
  Copy,
  Printer,
  Send,
  ShieldCheck,
  Clock,
  FileCheck2,
  ChevronDown,
  Layers,
} from 'lucide-react';
import {
  AGENCY_INFO,
  OPTIONAL_ADDONS,
  PACKAGE_PRESETS,
} from '../data/proposalData';

export default function ScopeBuilderSection({ selectedAddons, setSelectedAddons }) {
  const [expandedAddon, setExpandedAddon] = useState(null);
  const [clientName, setClientName] = useState('');
  const [brandNote, setBrandNote] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (addonIds) => {
    setSelectedAddons(addonIds);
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

  // Calculate timeline smartly (parallelized cap so it stays realistic)
  const extraWeeksRaw = chosenAddonObjects.reduce((sum, a) => sum + a.extraWeeks, 0);
  const estimatedWeeks = AGENCY_INFO.deliveryWeeks + Math.min(4, Math.ceil(extraWeeksRaw * 0.65));

  const formatBDT = (num) => `${num.toLocaleString('en-IN')} BDT`;

  const buildSummaryText = () => {
    const addonLines =
      chosenAddonObjects.length > 0
        ? chosenAddonObjects
            .map((a) => `  + ${a.title} (${formatBDT(a.priceBDT)})`)
            .join('\n')
        : '  • None selected (Core 40,000 BDT Suite only)';

    return [
      `ZED STUDIO — COSMETICS BRAND LAUNCHING PROPOSAL`,
      `Client / Brand: ${clientName.trim() || 'Prospective Cosmetics Partner'}`,
      `--------------------------------------------`,
      `✓ Core Cosmetics Brand Launching Suite (20 Deliverables): 40,000 BDT`,
      `Selected Optional Upgrades:`,
      addonLines,
      `--------------------------------------------`,
      `TOTAL INVESTMENT: ${formatBDT(grandTotalBDT)}`,
      `ESTIMATED TIMELINE: ${estimatedWeeks} Weeks`,
      `TERMS: 50% Kickoff (${formatBDT(Math.round(grandTotalBDT * 0.5))}) · 30% Identity Milestone (${formatBDT(Math.round(grandTotalBDT * 0.3))}) · 20% Final Handover (${formatBDT(Math.round(grandTotalBDT * 0.2))})`,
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
      `Proposal Approval: Cosmetics Brand Launching — ${clientName.trim() || 'New Brand'} × ZED Studio`
    );
    const body = encodeURIComponent(buildSummaryText());
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-[#0A0A0D] text-white relative zed-grid-bg no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFC800]/15 border border-[#FFC800]/30 text-[#FFC800] text-xs font-mono-code uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Tailored Options & Transparent Investment
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl font-medium tracking-tight text-white leading-[1.08]">
            Start With Our <span className="italic text-[#FFC800]">40,000 BDT</span> Core Suite—Or Customize Your Launch.
          </h2>
          <p className="text-white/65 text-base sm:text-lg mt-4 leading-relaxed">
            Choose a curated package preset below or toggle individual cosmetics expansion modules (Competitor Analysis, Packaging Dielines, 3D Renders, Social Launch Kits, or E-Commerce) to build your exact scope.
          </p>
        </div>

        {/* 3 Ready-Made Tier Presets */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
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
                whileHover={{ y: -4 }}
                onClick={() => applyPreset(preset.addonIds)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all cursor-pointer flex flex-col justify-between relative ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#FFC800]/16 to-[#14141A] border-[#FFC800] shadow-2xl shadow-[#FFC800]/10'
                    : preset.highlight
                    ? 'bg-[#14141B] border-white/20 hover:border-[#FFC800]/60'
                    : 'bg-[#111116] border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-mono-code px-3 py-1 rounded-full ${
                        preset.highlight
                          ? 'bg-[#FFC800] text-[#0A0A0D] font-bold'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {preset.badge}
                    </span>
                    {isCurrent && (
                      <span className="text-xs font-mono-code text-[#FFC800] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Active
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-3xl text-white">{preset.name}</h3>
                  <div className="text-xs font-mono-code text-white/50 mt-0.5">{preset.subtitle}</div>

                  <div className="mt-5 pb-5 border-b border-white/10">
                    <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono-code">
                      {formatBDT(presetTotal)}
                    </div>
                    <div className="text-xs text-white/50 mt-1">
                      Includes 20 Core Deliverables{' '}
                      {preset.addonIds.length > 0 ? `+ ${preset.addonIds.length} Expansion Modules` : ''}
                    </div>
                  </div>

                  <p className="text-sm text-white/70 mt-4 leading-relaxed">{preset.description}</p>
                </div>

                <button
                  type="button"
                  className={`mt-6 w-full py-3 rounded-xl text-xs font-mono-code uppercase tracking-wider font-semibold transition cursor-pointer ${
                    isCurrent
                      ? 'bg-[#FFC800] text-[#0A0A0D]'
                      : 'bg-white/8 text-white hover:bg-white/15'
                  }`}
                >
                  {isCurrent ? '✓ Currently Selected' : `Select ${preset.name}`}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Main Interactive Add-On Customizer + Sticky Quotation Summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Optional Add-On Modules */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2">
              <div>
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#FFC800]" />
                  Optional Cosmetics Expansion Modules
                </h3>
                <p className="text-xs text-white/55 mt-0.5">
                  Toggle any additional services you want ZED Studio to include alongside your core 40,000 BDT package.
                </p>
              </div>
              {selectedAddons.length > 0 && (
                <button
                  onClick={() => setSelectedAddons([])}
                  className="text-xs font-mono-code text-white/60 hover:text-[#FFC800] underline cursor-pointer"
                >
                  Reset to Core (40,000 BDT)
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
                      ? 'bg-[#171612] border-[#FFC800] shadow-lg shadow-[#FFC800]/5'
                      : 'bg-[#121217] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="p-5 flex items-start gap-4">
                    {/* Checkbox Button */}
                    <button
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-label={`Toggle ${addon.title}`}
                      className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFC800] border-[#FFC800] text-[#0A0A0D]'
                          : 'border-white/25 bg-white/5 text-transparent hover:border-[#FFC800]'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-mono-code text-white/45">{addon.code}</span>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/8 text-white/75 font-medium">
                            {addon.category}
                          </span>
                          {addon.popular && (
                            <span className="text-[10px] font-mono-code uppercase px-2 py-0.5 rounded-full bg-[#FFC800]/20 text-[#FFC800]">
                              Recommended
                            </span>
                          )}
                        </div>
                        <div className="font-mono-code font-bold text-base sm:text-lg text-[#FFC800]">
                          + {formatBDT(addon.priceBDT)}
                        </div>
                      </div>

                      <div
                        onClick={() => toggleAddon(addon.id)}
                        className="font-semibold text-base sm:text-lg text-white mt-1.5 cursor-pointer"
                      >
                        {addon.title}
                      </div>
                      <p className="text-sm text-white/65 mt-1 leading-relaxed">{addon.shortDesc}</p>

                      {/* Expand details button */}
                      <button
                        type="button"
                        onClick={() => setExpandedAddon(isExpanded ? null : addon.id)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono-code text-white/55 hover:text-white cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Deliverable Specs' : 'View Included Deliverables'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-3 pt-3 border-t border-white/10 space-y-2 overflow-hidden"
                          >
                            {addon.includedItems.map((line) => (
                              <li key={line} className="flex items-center gap-2 text-xs text-white/80">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FFC800]" />
                                {line}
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

          {/* Right 5 Columns: Live Quotation Calculator & Approval Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-[#17171F] to-[#101015] p-6 sm:p-8 shadow-2xl">
              {/* Agency Badge Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shadow">
                    <img
                      src={`${import.meta.env.BASE_URL}zed-logo.png`}
                      alt="ZED Studio Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-sm tracking-wide text-white">ZED STUDIO</div>
                    <div className="text-[11px] font-mono-code text-white/50">LIVE QUOTATION SUMMARY</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono-code">
                  Valid 30 Days
                </span>
              </div>

              {/* Line Items */}
              <div className="py-5 space-y-3 border-b border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Cosmetics Brand Launching (Core Suite)
                    </div>
                    <div className="text-xs text-white/50">
                      All 20 Core Strategy, Naming, Logo, 20p Book & Print Deliverables
                    </div>
                  </div>
                  <div className="font-mono-code text-sm font-semibold text-white shrink-0">
                    40,000 BDT
                  </div>
                </div>

                {chosenAddonObjects.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 pt-2 border-t border-white/5"
                  >
                    <div className="text-xs text-white/80">
                      <span className="text-[#FFC800] mr-1.5">+</span>
                      {item.title}
                    </div>
                    <div className="font-mono-code text-xs text-[#FFC800] shrink-0">
                      {formatBDT(item.priceBDT)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Animated Grand Total */}
              <div className="py-5 border-b border-white/10">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-white/55">
                    Total Investment
                  </span>
                  <motion.span
                    key={grandTotalBDT}
                    initial={{ scale: 0.94, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl sm:text-4xl font-bold font-mono-code text-[#FFC800]"
                  >
                    {formatBDT(grandTotalBDT)}
                  </motion.span>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-center">
                    <div className="text-[10px] font-mono-code text-white/45">50% Kickoff</div>
                    <div className="text-xs font-mono-code font-semibold text-white mt-0.5">
                      {Math.round(grandTotalBDT * 0.5).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-center">
                    <div className="text-[10px] font-mono-code text-white/45">30% Identity</div>
                    <div className="text-xs font-mono-code font-semibold text-white mt-0.5">
                      {Math.round(grandTotalBDT * 0.3).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/8 text-center">
                    <div className="text-[10px] font-mono-code text-white/45">20% Handover</div>
                    <div className="text-xs font-mono-code font-semibold text-white mt-0.5">
                      {Math.round(grandTotalBDT * 0.2).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-white/65 mt-4 pt-3 border-t border-white/5">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FFC800]" />
                    Est. Delivery: <strong className="text-white">{estimatedWeeks} Weeks</strong>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FFC800]" />
                    1-Year File Care
                  </span>
                </div>
              </div>

              {/* Client Customization Inputs */}
              <div className="py-4 space-y-3">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your Name or Tentative Brand Name (Optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFC800]"
                />
                <input
                  type="text"
                  value={brandNote}
                  onChange={(e) => setBrandNote(e.target.value)}
                  placeholder="Project notes (e.g., Skincare line, target launch month)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFC800]"
                />
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#FFC800] hover:bg-[#ffd43b] text-[#0A0A0D] font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-[#FFC800]/15 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied Selected Proposal Summary!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Custom Proposal for WhatsApp / Chat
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
                    Approve via Email
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="py-3 px-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-xs font-medium text-white flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#FFC800]" />
                    Print / Save PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
