import React, { useState, useRef } from 'react';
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
  Upload,
  Image as ImageIcon,
  FolderOpen,
  Download,
  Palette,
  Building2,
} from 'lucide-react';
import {
  THEME_PRESETS,
  getDefaultConfig,
  buildShareableClientUrl,
  shortenClientUrl,
  saveLocalConfig,
  clearLocalConfig,
  loadSavedProfiles,
  persistSavedProfiles,
  formatCurrency,
} from '../utils/proposalConfig';

export default function AdminPanel({ isOpen, onClose, config, setConfig }) {
  const [tab, setTab] = useState('client'); // 'client' | 'pricing' | 'deliverables' | 'addons' | 'vault'
  const [draft, setDraft] = useState(config);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shortening, setShortening] = useState(false);
  const [shortUrlPreview, setShortUrlPreview] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const [profiles, setProfiles] = useState(() => loadSavedProfiles());
  const [profileLabel, setProfileLabel] = useState('');
  const [autoAddPriceToCore, setAutoAddPriceToCore] = useState(true);
  const logoFileRef = useRef(null);
  const jsonFileRef = useRef(null);

  React.useEffect(() => {
    if (isOpen) setDraft(config);
  }, [isOpen, config]);

  const handleSave = () => {
    setConfig(draft);
    saveLocalConfig(draft);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2000);
  };

  const handleCopyClientLink = async () => {
    setConfig(draft);
    saveLocalConfig(draft);
    const longUrl = buildShareableClientUrl(draft);
    setShortening(true);
    const shortUrl = await shortenClientUrl(longUrl);
    setShortening(false);
    setShortUrlPreview(shortUrl);
    navigator.clipboard?.writeText(shortUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleShareWhatsAppLink = async () => {
    setConfig(draft);
    saveLocalConfig(draft);
    const longUrl = buildShareableClientUrl(draft);
    setShortening(true);
    const shortUrl = await shortenClientUrl(longUrl);
    setShortening(false);
    setShortUrlPreview(shortUrl);
    const msg = [
      `*ZED Studio — ${draft.projectTitle.en} Proposal*`,
      draft.clientName?.trim() ? `Prepared for: ${draft.clientName.trim()}` : '',
      shortUrl,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleReset = () => {
    const def = getDefaultConfig();
    setDraft(def);
    setConfig(def);
    clearLocalConfig();
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        // Resize cleanly to max 240px wide so localStorage stays lightweight
        const maxDim = 240;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setDraft((prev) => ({ ...prev, clientLogo: dataUrl }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveProfile = () => {
    const label =
      profileLabel.trim() ||
      `${draft.clientName.trim() || 'Client Proposal'} — ${formatCurrency(
        Math.max(0, draft.basePriceBDT - (draft.discountBDT || 0)),
        'en',
        draft.currency
      )}`;
    const next = [
      {
        id: `prof-${Date.now()}`,
        label,
        savedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        config: draft,
      },
      ...profiles,
    ];
    setProfiles(next);
    persistSavedProfiles(next);
    setProfileLabel('');
  };

  const handleLoadProfile = (prof) => {
    const merged = { ...getDefaultConfig(), ...prof.config };
    setDraft(merged);
    setConfig(merged);
    saveLocalConfig(merged);
  };

  const handleDeleteProfile = (id) => {
    const next = profiles.filter((p) => p.id !== id);
    setProfiles(next);
    persistSavedProfiles(next);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zed-proposal-${(draft.clientName || 'default').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const merged = { ...getDefaultConfig(), ...parsed };
        setDraft(merged);
        setConfig(merged);
        saveLocalConfig(merged);
      } catch {
        // invalid json ignored
      }
    };
    reader.readAsText(file);
    e.target.value = '';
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
            en: 'Tailored deliverable crafted specifically for this client.',
            bn: 'ক্লায়েন্টের বিশেষ প্রয়োজনের জন্য প্রস্তুতকৃত ডেলিভারেবল।',
          },
          detailDesc: {
            en: 'Tailored deliverable crafted specifically for this client proposal.',
            bn: 'ক্লায়েন্টের বিশেষ প্রয়োজনের জন্য প্রস্তুতকৃত ডেলিভারেবল।',
          },
          cosmeticsImpact: {
            en: 'Directly supports your brand launch objectives.',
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
            en: ['Custom Scope Item 1', 'Custom Scope Item 2', 'Master Files'],
            bn: ['কাস্টম আইটেম ১', 'কাস্টম আইটেম ২', 'মাস্টার ফাইল'],
          },
        },
      ],
    }));
  };

  const promoteAddonToCore = (addon) => {
    const coreId = `addon-core-${addon.id}`;
    setDraft((prev) => {
      if (prev.deliverables.some((d) => d.id === coreId)) return prev;
      const nextNum = String(prev.deliverables.length + 1).padStart(2, '0');
      const pillarMap = {
        'industry-analysis': 'strategy',
        'sound-pronunciation': 'naming',
        'social-cover-kit': 'visual',
        'packaging-3sku': 'visual',
        'renders-3d': 'visual',
        'pr-unboxing-kit': 'guidelines',
        'motion-reel-pack': 'visual',
        'ecommerce-storefront': 'guidelines',
      };
      return {
        ...prev,
        basePriceBDT: autoAddPriceToCore
          ? prev.basePriceBDT + (addon.priceBDT || 0)
          : prev.basePriceBDT,
        deliverables: [
          ...prev.deliverables,
          {
            id: coreId,
            visualId: addon.id,
            fromAddonId: addon.id,
            promotedPrice: autoAddPriceToCore ? addon.priceBDT || 0 : 0,
            number: { en: nextNum, bn: nextNum },
            pillar: pillarMap[addon.id] || 'visual',
            enabled: true,
            title: { ...addon.title },
            badge: { en: 'Included Add-on', bn: 'অন্তর্ভুক্ত অ্যাড-অন' },
            shortDesc: { ...addon.shortDesc },
            detailDesc: { ...addon.shortDesc },
            cosmeticsImpact: {
              en: 'Included directly inside your custom Core Package by ZED Studio.',
              bn: 'ZED Studio কর্তৃক আপনার মূল প্যাকেজে সরাসরি অন্তর্ভুক্ত করা হয়েছে।',
            },
            deliverables: {
              en: addon.includedItems?.en || [addon.shortDesc.en],
              bn: addon.includedItems?.bn || [addon.shortDesc.bn],
            },
          },
        ],
        addons: prev.addons.map((a) =>
          a.id === addon.id ? { ...a, enabled: false } : a
        ),
      };
    });
  };

  const movePromotedBackToAddons = (deliv) => {
    setDraft((prev) => ({
      ...prev,
      basePriceBDT: Math.max(0, prev.basePriceBDT - (deliv.promotedPrice || 0)),
      deliverables: prev.deliverables.filter((d) => d.id !== deliv.id),
      addons: prev.addons.map((a) =>
        a.id === deliv.fromAddonId ? { ...a, enabled: true } : a
      ),
    }));
  };

  const enabledDelivCount = draft.deliverables.filter((d) => d.enabled).length;
  const enabledAddonCount = draft.addons.filter((a) => a.enabled).length;
  const netBasePrice = Math.max(0, draft.basePriceBDT - (draft.discountBDT || 0));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end no-print">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#101810]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative w-full max-w-2xl bg-[#F7F5F0] text-[#1A2318] h-full flex flex-col shadow-2xl border-l border-[#D8D4C8]"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 bg-[#192418] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={`${import.meta.env.BASE_URL}zed-logo.png`}
                    alt="ZED Studio"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base tracking-wide flex items-center gap-2 truncate">
                    <span>ZED Studio · Admin Control</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C8D8A8]/20 text-[#D7E6B8] text-[10px] font-mono-code">
                      Pro
                    </span>
                  </div>
                  <div className="text-[11px] text-white/60 truncate">
                    Client logos, custom pricing, discounts, themes, items & shareable links
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 5-Tab Bar */}
            <div className="px-4 sm:px-6 py-2.5 bg-white border-b border-[#E5E1D8] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { id: 'client', label: 'Client & Logo', icon: Building2 },
                { id: 'pricing', label: 'Pricing & Theme', icon: Sliders },
                { id: 'deliverables', label: `Core (${enabledDelivCount})`, icon: Package },
                { id: 'addons', label: `Add-ons (${enabledAddonCount})`, icon: Layers },
                { id: 'vault', label: `Clients (${profiles.length})`, icon: FolderOpen },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer shrink-0 ${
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
              {/* =========================================================
                  TAB 1: CLIENT & LOGO BRANDING
              ========================================================= */}
              {tab === 'client' && (
                <div className="space-y-4">
                  {/* Client Logo Upload & URL Card */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-[#1A2318] flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-[#3C4F29]" />
                        Client Logo Co-Branding
                      </h3>
                      {draft.clientLogo && (
                        <button
                          type="button"
                          onClick={() => setDraft({ ...draft, clientLogo: '' })}
                          className="text-xs text-red-600 hover:underline font-medium cursor-pointer"
                        >
                          Remove Logo
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl bg-[#F7F5F0] border border-[#E5E2D9]">
                      {/* Co-Brand Preview Lockup */}
                      <div className="flex items-center gap-2.5 shrink-0">
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#E2DFD6] p-1.5 flex items-center justify-center">
                          <img
                            src={`${import.meta.env.BASE_URL}zed-logo.png`}
                            alt="ZED Studio"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-xs font-bold text-[#7A8477]">×</span>
                        <div className="w-11 h-11 rounded-xl bg-white border border-dashed border-[#BFC9B0] p-1.5 flex items-center justify-center overflow-hidden">
                          {draft.clientLogo ? (
                            <img
                              src={draft.clientLogo}
                              alt="Client Logo Preview"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <span className="text-[9px] text-center text-[#8B9488] leading-tight">
                              Client Logo
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex-1 w-full space-y-2">
                        <div className="flex flex-wrap gap-2">
                          <input
                            ref={logoFileRef}
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => logoFileRef.current?.click()}
                            className="px-3.5 py-2 rounded-xl bg-[#3C4F29] hover:bg-[#2F3F20] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Upload Client Logo (PNG/SVG/JPG)
                          </button>
                        </div>
                        <input
                          type="url"
                          value={draft.clientLogo.startsWith('data:') ? '' : draft.clientLogo}
                          onChange={(e) => setDraft({ ...draft, clientLogo: e.target.value })}
                          placeholder="Or paste public logo URL (recommended for shared client links)"
                          className="w-full px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-white text-xs focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Client Details */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-3.5">
                    <h3 className="font-bold text-sm text-[#1A2318]">Client & Proposal Text</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Client / Brand Name
                        </label>
                        <input
                          type="text"
                          value={draft.clientName}
                          onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                          placeholder="e.g. Aura Botanicals BD"
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Client Industry / Tagline (Optional)
                        </label>
                        <input
                          type="text"
                          value={draft.clientTagline}
                          onChange={(e) => setDraft({ ...draft, clientTagline: e.target.value })}
                          placeholder="e.g. Organic Skincare Line"
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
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
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Project Title (বাংলা)
                        </label>
                        <input
                          type="text"
                          value={draft.projectTitle.bn}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              projectTitle: { ...draft.projectTitle, bn: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#3C4F29]"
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
                        className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs sm:text-sm focus:outline-none focus:border-[#3C4F29]"
                      />
                    </div>
                  </div>

                  {/* Direct Agency Contact & Ref */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-3.5">
                    <h3 className="font-bold text-sm text-[#1A2318]">
                      Agency Direct Contact & Quotation Ref
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          WhatsApp Number
                        </label>
                        <input
                          type="text"
                          value={draft.agencyWhatsApp}
                          onChange={(e) => setDraft({ ...draft, agencyWhatsApp: e.target.value })}
                          placeholder="8801XXXXXXXXX"
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs font-mono-code focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Agency Email
                        </label>
                        <input
                          type="email"
                          value={draft.agencyEmail}
                          onChange={(e) => setDraft({ ...draft, agencyEmail: e.target.value })}
                          placeholder="hello@zedstudio.com"
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Custom Quote Ref
                        </label>
                        <input
                          type="text"
                          value={draft.quotationRef}
                          onChange={(e) => setDraft({ ...draft, quotationRef: e.target.value })}
                          placeholder="Auto (ZED-Q-...)"
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs font-mono-code focus:outline-none focus:border-[#3C4F29]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================
                  TAB 2: PRICING, DISCOUNTS, PAYMENT SPLIT & THEME
              ========================================================= */}
              {tab === 'pricing' && (
                <div className="space-y-4">
                  {/* Pricing & Discount */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-4">
                    <h3 className="font-bold text-sm text-[#1A2318]">
                      Package Pricing, Currency & Discount
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Core Base Price
                        </label>
                        <input
                          type="number"
                          step={500}
                          value={draft.basePriceBDT}
                          onChange={(e) =>
                            setDraft({ ...draft, basePriceBDT: Math.max(0, Number(e.target.value) || 0) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Currency
                        </label>
                        <select
                          value={draft.currency}
                          onChange={(e) => setDraft({ ...draft, currency: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-semibold"
                        >
                          <option value="BDT">BDT (৳ / টাকা)</option>
                          <option value="USD">USD ($)</option>
                          <option value="GBP">GBP (£)</option>
                          <option value="EUR">EUR (€)</option>
                          <option value="AED">AED</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Discount Amount
                        </label>
                        <input
                          type="number"
                          step={500}
                          value={draft.discountBDT}
                          onChange={(e) =>
                            setDraft({ ...draft, discountBDT: Math.max(0, Number(e.target.value) || 0) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold text-emerald-700"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Delivery (Weeks)
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={draft.deliveryWeeks}
                          onChange={(e) =>
                            setDraft({ ...draft, deliveryWeeks: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Revision Rounds
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={draft.revisionRounds}
                          onChange={(e) =>
                            setDraft({ ...draft, revisionRounds: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Validity (Days)
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={draft.validityDays}
                          onChange={(e) =>
                            setDraft({ ...draft, validityDays: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-sm font-mono-code font-bold"
                        />
                      </div>
                    </div>

                    {draft.discountBDT > 0 && (
                      <div>
                        <label className="block text-xs font-semibold text-[#555F51] mb-1">
                          Discount Badge Label
                        </label>
                        <input
                          type="text"
                          value={draft.discountLabel}
                          onChange={(e) => setDraft({ ...draft, discountLabel: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs"
                        />
                      </div>
                    )}

                    {/* Payment Split */}
                    <div className="pt-2 border-t border-[#ECE9E0]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <label className="text-xs font-semibold text-[#555F51]">
                          Payment Milestone Split (%)
                        </label>
                        <div className="flex gap-1.5">
                          {[
                            [50, 30, 20],
                            [40, 40, 20],
                            [50, 50, 0],
                          ].map((arr) => (
                            <button
                              key={arr.join('-')}
                              type="button"
                              onClick={() => setDraft({ ...draft, paymentSplit: arr })}
                              className="px-2 py-0.5 rounded bg-[#F2EFE8] hover:bg-[#E4E0D5] text-[10px] font-mono-code font-semibold cursor-pointer"
                            >
                              {arr.join('/')}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {['Kickoff %', 'Midpoint %', 'Handover %'].map((lbl, idx) => (
                          <div key={lbl}>
                            <span className="text-[10px] text-[#6B7468]">{lbl}</span>
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={draft.paymentSplit[idx]}
                              onChange={(e) => {
                                const next = [...draft.paymentSplit];
                                next[idx] = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                                setDraft({ ...draft, paymentSplit: next });
                              }}
                              className="w-full mt-0.5 px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-[#FAF9F6] text-xs font-mono-code font-bold"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Theme & Section Visibility */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 sm:p-5 space-y-4">
                    <h3 className="font-bold text-sm text-[#1A2318] flex items-center gap-2">
                      <Palette className="w-4 h-4 text-[#3C4F29]" />
                      Color Theme & Visible Sections
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {Object.values(THEME_PRESETS).map((th) => {
                        const active = draft.themeId === th.id;
                        return (
                          <button
                            key={th.id}
                            type="button"
                            onClick={() => setDraft({ ...draft, themeId: th.id })}
                            className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                              active
                                ? 'border-[#1A2418] bg-[#F4F2EC] ring-1 ring-[#1A2418]'
                                : 'border-[#E2DFD6] hover:border-[#BFC9B0]'
                            }`}
                          >
                            <span
                              className="w-5 h-5 rounded-full shrink-0 border border-black/15"
                              style={{ background: th.swatch }}
                            />
                            <span className="text-[11px] font-semibold leading-tight">{th.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#ECE9E0]">
                      {[
                        ['projectFlow', 'Project Flow Ribbon'],
                        ['visualStudio', 'Visual Logo & Book Lab'],
                        ['addons', 'Add-on Packages Section'],
                        ['langToggle', 'EN / বাংলা Switcher'],
                      ].map(([key, label]) => {
                        const on = draft.sections?.[key] !== false;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                sections: { ...draft.sections, [key]: !on },
                              })
                            }
                            className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between transition cursor-pointer ${
                              on
                                ? 'bg-[#EDF2E3] border-[#C6D6A8] text-[#1F3017]'
                                : 'bg-[#F5F3EE] border-[#E2DFD6] text-[#7A8277]'
                            }`}
                          >
                            <span>{label}</span>
                            {on ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* =========================================================
                  TAB 3: CORE DELIVERABLES
              ========================================================= */}
              {tab === 'deliverables' && (
                <div className="space-y-3">
                  {/* Direct Core Package Price Editor right inside Core Tab! */}
                  <div className="rounded-2xl bg-white border border-[#DCD8CE] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                    <div>
                      <div className="text-xs font-bold text-[#1A2418]">
                        Core Package Total Price ({draft.currency})
                      </div>
                      <div className="text-[11px] text-[#606A5E]">
                        Edit core budget directly here or apply quick +/- 1,000 adjustments
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            basePriceBDT: Math.max(0, draft.basePriceBDT - 1000),
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-[#F2EFE8] hover:bg-[#E4E0D5] text-xs font-mono-code font-bold cursor-pointer"
                      >
                        −1k
                      </button>
                      <input
                        type="number"
                        step={500}
                        value={draft.basePriceBDT}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            basePriceBDT: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-28 px-3 py-1.5 rounded-lg border border-[#3C4F29] bg-[#FAF9F6] text-sm font-mono-code font-extrabold text-[#1A2418] text-center"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, basePriceBDT: draft.basePriceBDT + 1000 })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-[#F2EFE8] hover:bg-[#E4E0D5] text-xs font-mono-code font-bold cursor-pointer"
                      >
                        +1k
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#5A6356]">
                      Toggle items on/off, add custom items, or pull Add-ons directly into Core.
                    </p>
                    <button
                      type="button"
                      onClick={addCustomDeliverable}
                      className="px-3 py-1.5 rounded-full bg-[#3C4F29] text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#2F3F20] cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Custom
                    </button>
                  </div>

                  {/* Quick-Add Add-ons Directly Into Core Package */}
                  {draft.addons.some(
                    (a) => !draft.deliverables.some((d) => d.fromAddonId === a.id)
                  ) && (
                    <div className="rounded-2xl bg-[#EDF2E3] border border-[#CFE0B4] p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1F3017]">
                          + Add an Add-on Option Directly into Core Package:
                        </span>
                        <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#2F4020] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={autoAddPriceToCore}
                            onChange={(e) => setAutoAddPriceToCore(e.target.checked)}
                            className="accent-[#3C4F29]"
                          />
                          Auto-add its price to Core Budget
                        </label>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {draft.addons
                          .filter(
                            (a) => !draft.deliverables.some((d) => d.fromAddonId === a.id)
                          )
                          .map((addon) => (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => promoteAddonToCore(addon)}
                              className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#3C4F29] hover:text-white border border-[#C8D8A8] text-[11px] font-semibold text-[#1F3017] inline-flex items-center gap-1 transition cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>{addon.title.en.split('(')[0].trim()}</span>
                              <span className="opacity-65 font-mono-code">
                                ({formatCurrency(addon.priceBDT, 'en', draft.currency)})
                              </span>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  {draft.deliverables.map((d) => {
                    const isCustom = d.id.startsWith('custom-d-');
                    const isPromotedAddon = Boolean(d.fromAddonId);
                    return (
                      <div
                        key={d.id}
                        className={`rounded-2xl border p-3.5 transition ${
                          d.enabled
                            ? 'bg-white border-[#E2DED4]'
                            : 'bg-[#F0EDE6] border-dashed border-[#D2CEC3] opacity-65'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#EDF2E3] text-[#2F4020]">
                              #{d.number.en} · {d.pillar}
                            </span>
                            {isPromotedAddon && (
                              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#FFC800]/30 text-[#5C4500]">
                                From Add-on
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            {isPromotedAddon && (
                              <button
                                type="button"
                                onClick={() => movePromotedBackToAddons(d)}
                                className="px-2 py-1 rounded-lg bg-[#F2EFE8] hover:bg-[#E5E0D5] text-[11px] font-semibold text-[#3C4F29] cursor-pointer"
                              >
                                Move back to Add-ons
                              </button>
                            )}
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
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    deliverables: prev.deliverables.filter((x) => x.id !== d.id),
                                  }))
                                }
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

              {/* =========================================================
                  TAB 4: ADD-ONS
              ========================================================= */}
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
                    const alreadyInCore = draft.deliverables.some((d) => d.fromAddonId === a.id);
                    return (
                      <div
                        key={a.id}
                        className={`rounded-2xl border p-3.5 space-y-2 transition ${
                          a.enabled
                            ? 'bg-white border-[#E2DED4]'
                            : 'bg-[#F0EDE6] border-dashed border-[#D2CEC3] opacity-65'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono-code font-bold text-[#3C4F29]">
                            + {formatCurrency(a.priceBDT, 'en', draft.currency)}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {alreadyInCore ? (
                              <span className="px-2.5 py-1 rounded-lg bg-[#EDF2E3] text-[#24341C] text-[11px] font-bold">
                                ✓ Added to Core
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => promoteAddonToCore(a)}
                                className="px-2.5 py-1 rounded-lg bg-[#3C4F29] hover:bg-[#2B3B1C] text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" /> Add to Core
                              </button>
                            )}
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
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    addons: prev.addons.filter((x) => x.id !== a.id),
                                  }))
                                }
                                className="p-1 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            value={a.title.en}
                            onChange={(e) =>
                              updateAddon(a.id, { title: { ...a.title, en: e.target.value } })
                            }
                            className="sm:col-span-7 px-3 py-1.5 rounded-lg border border-[#E0DCD2] bg-[#FAF9F6] text-xs font-semibold"
                            placeholder="Add-on Title"
                          />
                          <div className="sm:col-span-5 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateAddon(a.id, {
                                  priceBDT: Math.max(0, (a.priceBDT || 0) - 500),
                                })
                              }
                              className="px-2 py-1.5 rounded-lg bg-[#F2EFE8] hover:bg-[#E4E0D5] text-[11px] font-mono-code font-bold cursor-pointer"
                            >
                              −
                            </button>
                            <input
                              type="number"
                              step={500}
                              value={a.priceBDT}
                              onChange={(e) =>
                                updateAddon(a.id, {
                                  priceBDT: Math.max(0, Number(e.target.value) || 0),
                                })
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg border border-[#3C4F29]/50 bg-[#FAF9F6] text-xs font-mono-code font-bold text-center"
                              placeholder="Price"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateAddon(a.id, { priceBDT: (a.priceBDT || 0) + 500 })
                              }
                              className="px-2 py-1.5 rounded-lg bg-[#F2EFE8] hover:bg-[#E4E0D5] text-[11px] font-mono-code font-bold cursor-pointer"
                            >
                              +
                            </button>
                          </div>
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

              {/* =========================================================
                  TAB 5: SAVED CLIENT PROFILES & JSON BACKUP
              ========================================================= */}
              {tab === 'vault' && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 space-y-3">
                    <h3 className="font-bold text-sm text-[#1A2318]">
                      Save Current Setup as Client Profile
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={profileLabel}
                        onChange={(e) => setProfileLabel(e.target.value)}
                        placeholder="e.g. Noor Skincare — 45k Launch"
                        className="flex-1 px-3 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] text-xs sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleSaveProfile}
                        className="px-4 py-2 rounded-xl bg-[#3C4F29] text-white text-xs font-semibold hover:bg-[#2F3F20] cursor-pointer shrink-0"
                      >
                        Save Profile
                      </button>
                    </div>
                  </div>

                  {/* Profile List */}
                  <div className="space-y-2.5">
                    {profiles.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-[#D3CFC4] p-6 text-center text-xs text-[#6B7468]">
                        No saved client profiles yet. Customize a proposal and save it above to reuse anytime.
                      </div>
                    ) : (
                      profiles.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-2xl bg-white border border-[#E2DFD6] p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-[#1A2418] truncate">{p.label}</div>
                            <div className="text-[11px] text-[#6B7468]">Saved {p.savedAt}</div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleLoadProfile(p)}
                              className="px-3 py-1.5 rounded-lg bg-[#EDF2E3] hover:bg-[#DDE7CB] text-[#24341C] text-xs font-bold cursor-pointer"
                            >
                              Load
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProfile(p.id)}
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* JSON Export / Import */}
                  <div className="rounded-2xl bg-white border border-[#E5E1D8] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-xs text-[#1A2318]">Export / Import Config JSON</div>
                      <div className="text-[11px] text-[#6B7468]">
                        Transfer client setups between devices
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <input
                        ref={jsonFileRef}
                        type="file"
                        accept="application/json"
                        onChange={handleImportJson}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="px-3 py-1.5 rounded-lg border border-[#DCD8CE] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#F4F2EC] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Export
                      </button>
                      <button
                        type="button"
                        onClick={() => jsonFileRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg border border-[#DCD8CE] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#F4F2EC] cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" /> Import
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer Controls */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E5E1D8] space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  className="py-2.5 px-3 rounded-xl bg-[#192418] hover:bg-[#243422] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  {savedBanner ? <Check className="w-3.5 h-3.5 text-[#C8D8A8]" /> : <Save className="w-3.5 h-3.5" />}
                  {savedBanner ? 'Saved!' : 'Save Locally'}
                </button>
                <button
                  type="button"
                  disabled={shortening}
                  onClick={handleCopyClientLink}
                  className="py-2.5 px-3 rounded-xl bg-[#D5E1BD] hover:bg-[#C6D6A7] text-[#192418] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-60"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                  {shortening
                    ? 'Shortening...'
                    : copiedLink
                    ? 'Short Link Copied!'
                    : 'Copy Short Link'}
                </button>
                <button
                  type="button"
                  disabled={shortening}
                  onClick={handleShareWhatsAppLink}
                  className="py-2.5 px-3 rounded-xl bg-[#EDF2E3] hover:bg-[#DCE7C8] border border-[#C6D6A7] text-[#1F3017] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-60"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Share on WhatsApp
                </button>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-[#F7F5F0] border border-[#E5E2D9] text-[10px] font-mono-code text-[#556052] truncate">
                {shortUrlPreview || 'Click "Copy Short Link" to generate a ~22-char link'}
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#666F63]">
                <span>
                  Net Core: <strong>{formatCurrency(netBasePrice, 'en', draft.currency)}</strong> ·{' '}
                  {draft.deliveryWeeks}w · {enabledDelivCount} Items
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
