import {
  AGENCY_INFO,
  CORE_DELIVERABLES,
  OPTIONAL_ADDONS,
} from '../data/proposalData';

const STORAGE_KEY = 'zed_studio_proposal_config_v6';
const PROFILES_KEY = 'zed_studio_saved_client_profiles_v1';

export const THEME_PRESETS = {
  botanical: {
    id: 'botanical',
    name: 'Botanical Forest',
    heroBg: '#162015',
    darkCard: '#192618',
    primary: '#3E502A',
    sage: '#D5E1BD',
    sageHover: '#C6D6A8',
    softBg: '#E9EFE0',
    softBorder: '#D0DFB9',
    swatch: '#3E502A',
  },
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Gold',
    heroBg: '#101014',
    darkCard: '#15151B',
    primary: '#23232C',
    sage: '#FFC800',
    sageHover: '#F0BC00',
    softBg: '#FFF7D6',
    softBorder: '#F2DE8A',
    swatch: '#FFC800',
  },
  burgundy: {
    id: 'burgundy',
    name: 'Velvet Rose',
    heroBg: '#241418',
    darkCard: '#2B171D',
    primary: '#6B2D3E',
    sage: '#F0C7D0',
    sageHover: '#E6B3BE',
    softBg: '#F9ECEF',
    softBorder: '#E7C8D0',
    swatch: '#6B2D3E',
  },
  navy: {
    id: 'navy',
    name: 'Atelier Navy',
    heroBg: '#111A28',
    darkCard: '#162235',
    primary: '#243B5E',
    sage: '#C6DAFA',
    sageHover: '#B2CCF7',
    softBg: '#EBF2FC',
    softBorder: '#C9DCF7',
    swatch: '#243B5E',
  },
};

export function getDefaultConfig() {
  return {
    clientName: '',
    clientLogo: '', // data URL (uploaded) or external URL
    clientTagline: '',
    quotationRef: '',
    validityDays: 30,
    agencyContactName: 'Tushar',
    agencyWhatsApp: '+8801302100428',
    agencyEmail: '',
    themeId: 'botanical',
    currency: 'BDT',
    discountBDT: 0,
    discountLabel: 'Launch Partner Discount',
    paymentSplit: [50, 30, 20],
    defaultLang: 'en',
    sections: {
      projectFlow: true,
      visualStudio: true,
      addons: true,
      langToggle: true,
    },
    projectTitle: {
      en: 'Cosmetics Brand Launching',
      bn: 'কসমেটিকস ব্র্যান্ড লঞ্চিং',
    },
    subtitle: {
      en: 'A complete brand foundation for a new cosmetics brand — from strategy to a premium, market-ready visual identity.',
      bn: 'আপনার নতুন কসমেটিকস বা স্কিনকেয়ার ব্র্যান্ডের জন্য স্ট্র্যাটেজি থেকে শুরু করে প্রিমিয়াম ভিজ্যুয়াল আইডেন্টিটি ও প্রিন্টিং গাইডলাইন পর্যন্ত পূর্ণাঙ্গ প্যাকেজ।',
    },
    basePriceBDT: AGENCY_INFO.basePriceBDT, // 45000
    deliveryWeeks: AGENCY_INFO.deliveryWeeks, // 3
    revisionRounds: AGENCY_INFO.revisionRounds, // 3
    strategySessions: AGENCY_INFO.strategySessions, // 5
    fileSupportYears: AGENCY_INFO.fileSupportYears, // 1
    deliverables: CORE_DELIVERABLES.map((d) => ({
      ...d,
      enabled: true,
    })),
    addons: OPTIONAL_ADDONS.map((a) => ({
      ...a,
      enabled: true,
    })),
  };
}

export function formatCurrency(amount, lang = 'en', currency = 'BDT') {
  const formatted = Number(amount || 0).toLocaleString('en-IN');
  if (currency === 'BDT') {
    if (lang === 'bn') {
      const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return `${formatted.replace(/\d/g, (d) => bnDigits[Number(d)])} টাকা`;
    }
    return `${formatted} BDT`;
  }
  const symbols = { USD: '$', GBP: '£', EUR: '€', AED: 'AED ' };
  const sym = symbols[currency] || `${currency} `;
  return `${sym}${formatted}`;
}

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const THEME_SHORT = { botanical: 'g', obsidian: 'o', burgundy: 'r', navy: 'n' };
const THEME_LONG = { g: 'botanical', o: 'obsidian', r: 'burgundy', n: 'navy' };

/**
 * Ultra-short clean query encoder:
 * e.g. https://.../?c=Aura&b=42000&w=3&in=0
 * Falls back to compact &x= ONLY when custom free-text items/edits exist.
 */
export function buildShareableClientUrl(config) {
  const def = getDefaultConfig();
  const params = new URLSearchParams();
  const extra = {};

  if (config.clientName?.trim()) params.set('c', config.clientName.trim());
  if (config.basePriceBDT !== def.basePriceBDT) params.set('b', String(config.basePriceBDT));
  if (config.deliveryWeeks !== def.deliveryWeeks) params.set('w', String(config.deliveryWeeks));
  if (config.discountBDT > 0) params.set('d', String(config.discountBDT));
  if (config.revisionRounds !== def.revisionRounds) params.set('r', String(config.revisionRounds));
  if (config.themeId !== def.themeId) params.set('t', THEME_SHORT[config.themeId] || config.themeId);
  if (config.currency !== def.currency) params.set('cur', config.currency);
  if (config.defaultLang !== def.defaultLang) params.set('l', config.defaultLang);
  if (config.clientLogo && /^https?:\/\//i.test(config.clientLogo)) {
    params.set('logo', config.clientLogo);
  }

  // Hidden core items by compact index
  const offCore = [];
  def.deliverables.forEach((orig, idx) => {
    const cur = config.deliverables.find((d) => d.id === orig.id);
    if (!cur || !cur.enabled) offCore.push(idx);
  });
  if (offCore.length) params.set('off', offCore.join(','));

  // Promoted add-ons by compact index (instead of serializing full text!)
  const promotedIdx = [];
  def.addons.forEach((orig, idx) => {
    if (config.deliverables.some((d) => d.fromAddonId === orig.id && d.enabled)) {
      promotedIdx.push(idx);
    }
  });
  if (promotedIdx.length) params.set('in', promotedIdx.join(','));

  // Hidden add-ons (excluding ones already promoted via `in`)
  const offAddons = [];
  const priceOverrides = [];
  def.addons.forEach((orig, idx) => {
    const cur = config.addons.find((a) => a.id === orig.id);
    const isPromoted = promotedIdx.includes(idx);
    if ((!cur || !cur.enabled) && !isPromoted) offAddons.push(idx);
    if (cur && cur.priceBDT !== orig.priceBDT) priceOverrides.push(`${idx}:${cur.priceBDT}`);
  });
  if (offAddons.length) params.set('aoff', offAddons.join(','));
  if (priceOverrides.length) params.set('ap', priceOverrides.join(','));

  // Only pack extra JSON if there are custom text edits or brand-new custom items
  if (config.clientTagline) extra.ct = config.clientTagline;
  if (config.quotationRef) extra.qr = config.quotationRef;
  if (config.validityDays !== def.validityDays) extra.vd = config.validityDays;
  if (config.agencyWhatsApp) extra.wa = config.agencyWhatsApp;
  if (config.agencyEmail) extra.em = config.agencyEmail;
  if (config.discountBDT > 0 && config.discountLabel !== def.discountLabel) extra.dl = config.discountLabel;
  if (JSON.stringify(config.paymentSplit) !== JSON.stringify(def.paymentSplit)) extra.ps = config.paymentSplit;
  if (JSON.stringify(config.sections) !== JSON.stringify(def.sections)) extra.sc = config.sections;
  if (config.projectTitle.en !== def.projectTitle.en) extra.te = config.projectTitle.en;
  if (config.projectTitle.bn !== def.projectTitle.bn) extra.tb = config.projectTitle.bn;
  if (config.subtitle.en !== def.subtitle.en) extra.se = config.subtitle.en;
  if (config.fileSupportYears !== def.fileSupportYears) extra.fs = config.fileSupportYears;

  const customDelivs = [];
  const delivTextDiff = {};
  config.deliverables.forEach((d) => {
    if (d.fromAddonId && def.addons.some((o) => o.id === d.fromAddonId)) return; // Already encoded in `in=`!
    const orig = def.deliverables.find((o) => o.id === d.id);
    if (!orig) {
      customDelivs.push({
        id: d.id,
        v: d.visualId || '',
        p: d.pillar,
        te: d.title.en,
        de: d.shortDesc.en,
      });
    } else {
      const ch = {};
      if (d.title.en !== orig.title.en) ch.te = d.title.en;
      if (d.shortDesc.en !== orig.shortDesc.en) ch.de = d.shortDesc.en;
      if (Object.keys(ch).length) delivTextDiff[d.id] = ch;
    }
  });
  if (Object.keys(delivTextDiff).length) extra.dd = delivTextDiff;
  if (customDelivs.length) extra.cd = customDelivs;

  const customAddons = [];
  config.addons.forEach((a) => {
    const orig = def.addons.find((o) => o.id === a.id);
    if (!orig) {
      customAddons.push({
        id: a.id,
        pr: a.priceBDT,
        pop: a.popular ? 1 : 0,
        te: a.title.en,
        de: a.shortDesc.en,
      });
    }
  });
  if (customAddons.length) extra.ca = customAddons;

  if (Object.keys(extra).length > 0) {
    params.set('x', toBase64Url(JSON.stringify(extra)));
  }

  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const qs = params.toString();
  return qs ? `${baseUrl}?${qs}` : baseUrl;
}

export async function shortenClientUrl(longUrl) {
  try {
    const res = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: longUrl }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.shortUrl) return data.shortUrl;
    }
  } catch {
    // Fallback cleanly to compact query URL
  }
  return longUrl;
}

export function applyDiffToDefault(payload) {
  const cfg = getDefaultConfig();
  if (!payload || typeof payload !== 'object') return cfg;

  if (typeof payload.cn === 'string') cfg.clientName = payload.cn;
  if (typeof payload.ct === 'string') cfg.clientTagline = payload.ct;
  if (typeof payload.cl === 'string') cfg.clientLogo = payload.cl;
  if (typeof payload.qr === 'string') cfg.quotationRef = payload.qr;
  if (typeof payload.vd === 'number') cfg.validityDays = payload.vd;
  if (typeof payload.wa === 'string') cfg.agencyWhatsApp = payload.wa;
  if (typeof payload.em === 'string') cfg.agencyEmail = payload.em;
  if (typeof payload.th === 'string' && THEME_PRESETS[payload.th]) cfg.themeId = payload.th;
  if (typeof payload.cu === 'string') cfg.currency = payload.cu;
  if (typeof payload.dc === 'number') cfg.discountBDT = payload.dc;
  if (typeof payload.dl === 'string') cfg.discountLabel = payload.dl;
  if (Array.isArray(payload.ps) && payload.ps.length === 3) cfg.paymentSplit = payload.ps;
  if (payload.lg === 'en' || payload.lg === 'bn') cfg.defaultLang = payload.lg;
  if (payload.sc && typeof payload.sc === 'object') cfg.sections = { ...cfg.sections, ...payload.sc };

  if (typeof payload.te === 'string') cfg.projectTitle.en = payload.te;
  if (typeof payload.tb === 'string') cfg.projectTitle.bn = payload.tb;
  if (typeof payload.se === 'string') cfg.subtitle.en = payload.se;
  if (typeof payload.sb === 'string') cfg.subtitle.bn = payload.sb;
  if (typeof payload.bp === 'number') cfg.basePriceBDT = payload.bp;
  if (typeof payload.dw === 'number') cfg.deliveryWeeks = payload.dw;
  if (typeof payload.rr === 'number') cfg.revisionRounds = payload.rr;
  if (typeof payload.ss === 'number') cfg.strategySessions = payload.ss;
  if (typeof payload.fs === 'number') cfg.fileSupportYears = payload.fs;

  if (payload.dd) {
    cfg.deliverables = cfg.deliverables.map((d) => {
      const ch = payload.dd[d.id];
      if (!ch) return d;
      return {
        ...d,
        enabled: ch.e === 0 ? false : true,
        title: { en: ch.te ?? d.title.en, bn: ch.tb ?? d.title.bn },
        shortDesc: { en: ch.de ?? d.shortDesc.en, bn: ch.db ?? d.shortDesc.bn },
      };
    });
  }

  if (Array.isArray(payload.cd)) {
    payload.cd.forEach((c, idx) => {
      const num = String(cfg.deliverables.length + 1).padStart(2, '0');
      cfg.deliverables.push({
        id: c.id || `custom-d-${idx}`,
        visualId: c.v || undefined,
        number: { en: num, bn: num },
        pillar: c.p || 'strategy',
        enabled: true,
        title: { en: c.te || 'Custom Deliverable', bn: c.tb || c.te || 'কাস্টম ডেলিভারেবল' },
        badge: { en: c.v ? 'Included Upgrade' : 'Custom Item', bn: c.v ? 'অন্তর্ভুক্ত আপগ্রেড' : 'কাস্টম' },
        shortDesc: { en: c.de || '', bn: c.db || c.de || '' },
        detailDesc: { en: c.de || '', bn: c.db || c.de || '' },
        cosmeticsImpact: {
          en: 'Tailored specifically for your cosmetics launch scope.',
          bn: 'আপনার ব্র্যান্ডের বিশেষ প্রয়োজনের জন্য যুক্ত করা হয়েছে।',
        },
        deliverables: {
          en: ['Custom tailored deliverable prepared by ZED Studio'],
          bn: ['ZED Studio কর্তৃক কাস্টম ডেলিভারেবল'],
        },
      });
    });
  }

  if (payload.ad) {
    cfg.addons = cfg.addons.map((a) => {
      const ch = payload.ad[a.id];
      if (!ch) return a;
      return {
        ...a,
        enabled: ch.e === 0 ? false : true,
        priceBDT: typeof ch.pr === 'number' ? ch.pr : a.priceBDT,
        popular: typeof ch.pop === 'number' ? ch.pop === 1 : a.popular,
        title: { en: ch.te ?? a.title.en, bn: ch.tb ?? a.title.bn },
        shortDesc: { en: ch.de ?? a.shortDesc.en, bn: ch.db ?? a.shortDesc.bn },
      };
    });
  }

  if (Array.isArray(payload.ca)) {
    payload.ca.forEach((c, idx) => {
      cfg.addons.push({
        id: c.id || `custom-a-${idx}`,
        code: `CUSTOM-${idx + 1}`,
        enabled: true,
        popular: c.pop === 1,
        priceBDT: typeof c.pr === 'number' ? c.pr : 5000,
        extraWeeks: 1,
        category: { en: 'Custom Add-on', bn: 'কাস্টম সার্ভিস' },
        title: { en: c.te || 'Custom Service', bn: c.tb || c.te || 'কাস্টম সার্ভিস' },
        shortDesc: { en: c.de || '', bn: c.db || c.de || '' },
        includedItems: {
          en: ['Tailored add-on by ZED Studio', 'Press & digital files', 'Dedicated support'],
          bn: ['ZED Studio-র বিশেষ কাস্টম সার্ভিস', 'প্রিন্ট ও ডিজিটাল ফাইল', 'ডেডিকেটেড সাপোর্ট'],
        },
      });
    });
  }

  return cfg;
}

export function loadInitialConfig() {
  try {
    const params = new URLSearchParams(window.location.search);

    // 1. New ultra-short clean URL format (?c=...&b=...&w=...&in=...)
    const shortKeys = ['c', 'b', 'w', 'd', 'r', 't', 'cur', 'l', 'logo', 'off', 'in', 'aoff', 'ap', 'x'];
    const hasShortParams = shortKeys.some((k) => params.has(k));
    if (hasShortParams) {
      let cfg = params.has('x')
        ? applyDiffToDefault(JSON.parse(fromBase64Url(params.get('x'))))
        : getDefaultConfig();

      if (params.has('c')) cfg.clientName = params.get('c');
      if (params.has('b')) cfg.basePriceBDT = Math.max(0, Number(params.get('b')) || cfg.basePriceBDT);
      if (params.has('w')) cfg.deliveryWeeks = Math.max(1, Number(params.get('w')) || cfg.deliveryWeeks);
      if (params.has('d')) cfg.discountBDT = Math.max(0, Number(params.get('d')) || 0);
      if (params.has('r')) cfg.revisionRounds = Math.max(1, Number(params.get('r')) || cfg.revisionRounds);
      if (params.has('t')) {
        const mapped = THEME_LONG[params.get('t')] || params.get('t');
        if (THEME_PRESETS[mapped]) cfg.themeId = mapped;
      }
      if (params.has('cur')) cfg.currency = params.get('cur');
      if (params.get('l') === 'en' || params.get('l') === 'bn') cfg.defaultLang = params.get('l');
      if (params.has('logo')) cfg.clientLogo = params.get('logo');

      if (params.has('off')) {
        const offSet = new Set(params.get('off').split(',').map((n) => Number(n)));
        cfg.deliverables = cfg.deliverables.map((d, i) =>
          offSet.has(i) ? { ...d, enabled: false } : d
        );
      }

      if (params.has('in')) {
        const inIdx = params.get('in').split(',').map((n) => Number(n));
        inIdx.forEach((idx) => {
          const addon = cfg.addons[idx];
          if (!addon) return;
          const nextNum = String(cfg.deliverables.length + 1).padStart(2, '0');
          cfg.deliverables.push({
            id: `addon-core-${addon.id}`,
            visualId: addon.id,
            fromAddonId: addon.id,
            number: { en: nextNum, bn: nextNum },
            pillar: 'visual',
            enabled: true,
            isBonus: true,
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
          });
          addon.enabled = false;
        });
      }

      if (params.has('aoff')) {
        const aoffSet = new Set(params.get('aoff').split(',').map((n) => Number(n)));
        cfg.addons = cfg.addons.map((a, i) => (aoffSet.has(i) ? { ...a, enabled: false } : a));
      }

      if (params.has('ap')) {
        params.get('ap').split(',').forEach((pair) => {
          const [idxStr, priceStr] = pair.split(':');
          const i = Number(idxStr);
          const pr = Number(priceStr);
          if (cfg.addons[i] && !Number.isNaN(pr)) {
            cfg.addons[i] = { ...cfg.addons[i], priceBDT: pr };
          }
        });
      }

      return { config: cfg, isSharedLink: true };
    }

    // 2. Legacy ?p= support
    const shared = params.get('p');
    if (shared) {
      const parsed = JSON.parse(fromBase64Url(shared));
      return { config: applyDiffToDefault(parsed), isSharedLink: true };
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      const def = getDefaultConfig();
      return {
        config: {
          ...def,
          ...saved,
          sections: { ...def.sections, ...(saved.sections || {}) },
        },
        isSharedLink: false,
      };
    }
  } catch {
    // fallback
  }
  return { config: getDefaultConfig(), isSharedLink: false };
}

export function saveLocalConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore
  }
}

export function clearLocalConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadSavedProfiles() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function persistSavedProfiles(profiles) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // ignore
  }
}
