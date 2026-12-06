import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Trash2,
  RotateCcw,
  Link2,
  Check,
  Sliders,
  Package,
  Layers,
  Save,
  Eye,
  EyeOff,
  Star,
} from 'lucide-react';
import {
  getDefaultConfig,
  buildShareableClientUrl,
  saveLocalConfig,
  clearLocalConfig,
} from '../utils/proposalConfig';
import { formatBDT } from '../data/proposalData';

export default function AdminPanel({ isOpen, onClose, config, setConfig }) {
  const [tab, setTab] = useState('general'); // 'general' | 'deliverables' | 'addons'
  const [draft, setDraft] = useState(config);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  // Sync draft when opening
  React.useEffect(() => {
    if (isOpen) setDraft(config);
  }, [isOpen, config]);

  const handleSave = () => {
    setConfig(draft);
    saveLocalConfig(draft);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2000);
  };

  const handleCopyClientLink = () => {
    setConfig(draft);
    saveLocalConfig(draft);
    const url = buildShareableClientUrl(draft);
    navigator.clipboard?.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2800);
  };

  const handleReset = () => {
    const def = getDefaultConfig();
    setDraft(def);
    setConfig(def);
    clearLocalConfig();
  };

  const updateDeliverable = (id, patch) => {
    setDraft((prev) => ({
      ...prev,
      deliverables: prev.deliverables.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    }));
  };

  const addCustomDeliverable = () => {
    const nextNum = String(draft.deliverables.length + 1).padStart(2, '0');
    const id = `custom-d-${Date.now()}`;
    setDraft((prev) => ({
      ...prev,
      deliverables: [
        ...prev.deliverables,
        {
          id,
          number: { en: nextNum, bn: nextNum },
          pillar: 'strategy',
          enabled: true,
          title: { en: 'New Custom Deliverable', bn: 'নতুন কাস্টম ডেলিভারেবল' },
          badge: { en: 'Custom', bn: 'কাস্টম' },
          shortDesc: {
            en: 'Describe what ZED Studio will deliver for this client.',
            bn: 'এই ডেলিভারেবলের সংক্ষিপ্ত বিবরণ লিখুন।',
          },
          detailDesc: {
            en: 'Tailored deliverable crafted specifically for this client proposal.',
            bn: 'ক্লায়েন্টের বিশেষ প্রয়োজনের জন্য প্রস্তুতকৃত ডেলিভারেবল।',
          },
          cosmeticsImpact: {
            en: 'Directly supports your cosmetics launch objectives.',
            bn: 'আপনার ব্র্যান্ড লঞ্চের লক্ষ্য পূরণে সহায়ক।',
          },
          deliverables: {
            en: ['Custom tailored output by ZED Studio'],
            bn: ['ZED Studio কর্তৃক প্রস্তুতকৃত কাস্টম আউটপুট'],
          },
        },
      ],
    }));
  };

  const removeCustomDeliverable = (id) => {
    setDraft((prev) => ({
      ...prev,
      deliverables: prev.deliverables.filter((d) => d.id !== id),
    }));
  };

  const updateAddon = (id, patch) => {
    setDraft((prev) => ({
      ...prev,
      addons: prev.addons.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  };

  const addCustomAddon = () => {
    const id = `custom-a-${Date.now()}`;
    setDraft((prev) => ({
      ...prev,
      addons: [
        ...prev.addons,
        {
          id,
          code: 'CUSTOM',
          enabled: true,
          popular: false,
          priceBDT: 10000,
          extraWeeks: 1,
          category: { en: 'Custom Add-on', bn: 'কাস্টম সার্ভিস' },
          title: { en: 'New Optional Add-on', bn: 'নতুন অপশনাল সার্ভিস' },
          shortDesc: {
            en: 'Custom optional service tailored for this client.',
            bn: 'ক্লায়েন্টের জন্য অতিরিক্ত কাস্টম সার্ভিস।',
          },
          includedItems: {
            en: ['Custom Scope Item 1', 'Custom Scope Item 2', 'Final Master Files'],
            bn: ['কাস্টম আইটেম ১', 'কাস্টম আইটেম ২', 'মাস্টার ফাইল হস্তান্তর'],
          },
        },
      ],
    }));
  };

  const removeCustomAddon = (id) => {
    setDraft((prev) => ({
      ...prev,
      addons: prev.addons.filter((a) => a.id !== id),
    }));
  };

  const enabledDelivCount = draft.deliverables.filter((d) => d.enabled).length;
  const enabledAddonCount = draft.addons.filter((a) => a.enabled).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end no-print">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#101810]/65 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative w-full max-w-2xl bg-[#F7F5F0] text-[#1A2318] h-full flex flex-col shadow-2xl border-l border-[#D8D4C8]"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 bg-[#192418] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={`${import.meta.env.BASE_URL}zed-logo.png`}
                    alt="ZED Studio"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base tracking-wide flex items-center gap-2">
                    ZED Studio · Admin Panel
                    <span className="px-2 py-0.5 rounded-full bg-[#C8D8A8]/20 text-[#D7E6B8] text-[10px] font-mono-code">
                      Client Editor
                    </span>
                  </div>
                  <div className="text-[11px] text-white/60">
                    Customize pricing, deliverables & add-ons per client, then copy their unique link
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-5 sm:px-6 py-3 bg-white border-b border-[#E5E1D8] flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { id: 'general', label: 'Package & Client', icon: Sliders },
                { id: 'deliverables', label: `Core Items (${enabledDelivCount})`, icon: Package },
                { id: 'addons', label: `Add-ons (${enabledAddonCount})`, icon: Layers },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#3C4F29] text-white shadow-sm'
                        : 'bg-[#F2EFE8] text-[#3F483C] hover:bg-[#E7E3D9]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
              {/* TAB 1: GENERAL */}
              {tab === 'general' && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-4">
                    <h3 className="font-bold text-sm text-[#1A2318]">Client & Proposal Details</h3>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Client / Brand Name (Shown on Hero & PDF)
                        </label>
                        <input
                          type="text"
                          value={draft.clientName}
                          onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                          placeholder="e.g. Aura Botanicals BD"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Project Title (English)
                        </label>
                        <input
                          type="text"
                          value={draft.projectTitle.en}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              projectTitle: { ...draft.projectTitle, en: e.target.value },
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#555F51] mb-1">
                        Hero Subtitle (English)
                      </label>
                      <textarea
                        rows={2}
                        value={draft.subtitle.en}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            subtitle: { ...draft.subtitle, en: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-4">
                    <h3 className="font-bold text-sm text-[#1A2318]">
                      Pricing, Timeline & Support Settings
                    </h3>
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Core Package Price (BDT)
                        </label>
                        <input
                          type="number"
                          step={500}
                          value={draft.basePriceBDT}
                          onChange={(e) =>
                            setDraft({ ...draft, basePriceBDT: Math.max(0, Number(e.target.value) || 0) })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Delivery Time (Weeks)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={24}
                          value={draft.deliveryWeeks}
                          onChange={(e) =>
                            setDraft({ ...draft, deliveryWeeks: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Revision Rounds
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={draft.revisionRounds}
                          onChange={(e) =>
                            setDraft({ ...draft, revisionRounds: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          File Support (Years)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          value={draft.fileSupportYears}
                          onChange={(e) =>
                            setDraft({ ...draft, fileSupportYears: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#EDF2E3] border border-[#CFE0B4] text-xs text-[#24331C]">
                      <strong>Tip:</strong> After editing a package for a client, click{' '}
                      <strong>“Copy Custom Client Link”</strong> below. Sending that URL gives that
                      specific client their own tailored pricing & scope without changing other clients’ links.
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CORE DELIVERABLES */}
              {tab === 'deliverables' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#5A6356]">
                      Toggle items on/off or edit titles & descriptions for this client.
                    </p>
                    <button
                      type="button"
                      onClick={addCustomDeliverable}
                      className="px-3 py-1.5 rounded-full bg-[#3C4F29] text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#2F3F20] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Item
                    </button>
                  </div>

                  {draft.deliverables.map((d) => {
                    const isCustom = d.id.startsWith('custom-d-');
                    return (
                      <div
                        key={d.id}
                        className={`rounded-2xl border p-3.5 transition ${
                          d.enabled
                            ? 'bg-white border-[#E2DED4]'
                            : 'bg-[#F0EDE6] border-dashed border-[#D2CEC3] opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#EDF2E3] text-[#2F4020]">
                            #{d.number.en} · {d.pillar}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateDeliverable(d.id, { enabled: !d.enabled })}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                d.enabled
                                  ? 'bg-[#3C4F29]/12 text-[#2F4020]'
                                  : 'bg-black/10 text-black/60'
                              }`}
                            >
                              {d.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                              {d.enabled ? 'Included' : 'Hidden'}
                            </button>
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => removeCustomDeliverable(d.id)}
                                className="p-1 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={d.title.en}
                            onChange={(e) =>
                              updateDeliverable(d.id, {
                                title: { ...d.title, en: e.target.value },
                              })
                            }
                            className="px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs font-semibold"
                            placeholder="Title (EN)"
                          />
                          <input
                            type="text"
                            value={d.shortDesc.en}
                            onChange={(e) =>
                              updateDeliverable(d.id, {
                                shortDesc: { ...d.shortDesc, en: e.target.value },
                              })
                            }
                            className="px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs"
                            placeholder="Short description"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 3: ADD-ONS */}
              {tab === 'addons' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#5A6356]">
                      Customize optional add-on services, prices, and popular badges.
                    </p>
                    <button
                      type="button"
                      onClick={addCustomAddon}
                      className="px-3 py-1.5 rounded-full bg-[#3C4F29] text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#2F3F20] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Add-on
                    </button>
                  </div>

                  {draft.addons.map((a) => {
                    const isCustom = a.id.startsWith('custom-a-');
                    return (
                      <div
                        key={a.id}
                        className={`rounded-2xl border p-3.5 space-y-2 transition ${
                          a.enabled
                            ? 'bg-white border-[#E2DED4]'
                            : 'bg-[#F0EDE6] border-dashed border-[#D2CEC3] opacity-65'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono-code font-bold text-[#3C4F29]">
                            + {formatBDT(a.priceBDT, 'en')}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateAddon(a.id, { popular: !a.popular })}
                              className={`px-2 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                a.popular
                                  ? 'bg-[#FFC800]/30 text-[#5C4500]'
                                  : 'bg-black/5 text-black/50'
                              }`}
                            >
                              <Star className="w-3 h-3" /> Popular
                            </button>
                            <button
                              type="button"
                              onClick={() => updateAddon(a.id, { enabled: !a.enabled })}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                                a.enabled
                                  ? 'bg-[#3C4F29]/12 text-[#2F4020]'
                                  : 'bg-black/10 text-black/60'
                              }`}
                            >
                              {a.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                              {a.enabled ? 'Visible' : 'Hidden'}
                            </button>
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => removeCustomAddon(a.id)}
                                className="p-1 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={a.title.en}
                            onChange={(e) =>
                              updateAddon(a.id, { title: { ...a.title, en: e.target.value } })
                            }
                            className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs font-semibold"
                            placeholder="Add-on Title"
                          />
                          <input
                            type="number"
                            step={500}
                            value={a.priceBDT}
                            onChange={(e) =>
                              updateAddon(a.id, {
                                priceBDT: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            className="px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs font-mono-code font-bold"
                            placeholder="Price BDT"
                          />
                        </div>
                        <input
                          type="text"
                          value={a.shortDesc.en}
                          onChange={(e) =>
                            updateAddon(a.id, {
                              shortDesc: { ...a.shortDesc, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs"
                          placeholder="Short description"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sticky Footer Controls */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E5E1D8] space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#192418] hover:bg-[#243422] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {savedBanner ? <Check className="w-4 h-4 text-[#C8D8A8]" /> : <Save className="w-4 h-4" />}
                  {savedBanner ? 'Changes Applied!' : 'Apply & Save Locally'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyClientLink}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#D5E1BD] hover:bg-[#C6D6A7] text-[#192418] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {copiedLink ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                  {copiedLink ? 'Custom Client URL Copied!' : 'Copy Custom Client Link'}
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#666F63]">
                <span>
                  Base: <strong>{formatBDT(draft.basePriceBDT, 'en')}</strong> · {draft.deliveryWeeks} Weeks ·{' '}
                  {enabledDelivCount} Core Items
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-[#5A6356] hover:text-red-700 font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset Defaults
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
