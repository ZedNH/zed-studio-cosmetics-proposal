import {
  AGENCY_INFO,
  CORE_DELIVERABLES,
  OPTIONAL_ADDONS,
} from '../data/proposalData';

const STORAGE_KEY = 'zed_studio_proposal_config_v3';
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
    agencyWhatsApp: '',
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

export function buildShareableClientUrl(config) {
  const def = getDefaultConfig();
  const payload = {};

  if (config.clientName) payload.cn = config.clientName;
  if (config.clientTagline) payload.ct = config.clientTagline;
  // Only include clientLogo in URL if it is an external http(s) URL (data URLs stay in localStorage/PDF to keep links short)
  if (config.clientLogo && /^https?:\/\//i.test(config.clientLogo)) {
    payload.cl = config.clientLogo;
  }
  if (config.quotationRef) payload.qr = config.quotationRef;
  if (config.validityDays !== def.validityDays) payload.vd = config.validityDays;
  if (config.agencyWhatsApp) payload.wa = config.agencyWhatsApp;
  if (config.agencyEmail) payload.em = config.agencyEmail;
  if (config.themeId !== def.themeId) payload.th = config.themeId;
  if (config.currency !== def.currency) payload.cu = config.currency;
  if (config.discountBDT > 0) {
    payload.dc = config.discountBDT;
    if (config.discountLabel !== def.discountLabel) payload.dl = config.discountLabel;
  }
  if (JSON.stringify(config.paymentSplit) !== JSON.stringify(def.paymentSplit)) {
    payload.ps = config.paymentSplit;
  }
  if (config.defaultLang !== def.defaultLang) payload.lg = config.defaultLang;
  if (JSON.stringify(config.sections) !== JSON.stringify(def.sections)) {
    payload.sc = config.sections;
  }

  if (config.projectTitle.en !== def.projectTitle.en) payload.te = config.projectTitle.en;
  if (config.projectTitle.bn !== def.projectTitle.bn) payload.tb = config.projectTitle.bn;
  if (config.subtitle.en !== def.subtitle.en) payload.se = config.subtitle.en;
  if (config.subtitle.bn !== def.subtitle.bn) payload.sb = config.subtitle.bn;
  if (config.basePriceBDT !== def.basePriceBDT) payload.bp = config.basePriceBDT;
  if (config.deliveryWeeks !== def.deliveryWeeks) payload.dw = config.deliveryWeeks;
  if (config.revisionRounds !== def.revisionRounds) payload.rr = config.revisionRounds;
  if (config.strategySessions !== def.strategySessions) payload.ss = config.strategySessions;
  if (config.fileSupportYears !== def.fileSupportYears) payload.fs = config.fileSupportYears;

  const delivDiff = {};
  const customDelivs = [];
  config.deliverables.forEach((d) => {
    const orig = def.deliverables.find((o) => o.id === d.id);
    if (!orig) {
      customDelivs.push({
        id: d.id,
        v: d.visualId || '',
        p: d.pillar,
        te: d.title.en,
        tb: d.title.bn,
        de: d.shortDesc.en,
        db: d.shortDesc.bn,
      });
    } else {
      const ch = {};
      if (!d.enabled) ch.e = 0;
      if (d.title.en !== orig.title.en) ch.te = d.title.en;
      if (d.title.bn !== orig.title.bn) ch.tb = d.title.bn;
      if (d.shortDesc.en !== orig.shortDesc.en) ch.de = d.shortDesc.en;
      if (Object.keys(ch).length) delivDiff[d.id] = ch;
    }
  });
  if (Object.keys(delivDiff).length) payload.dd = delivDiff;
  if (customDelivs.length) payload.cd = customDelivs;

  const addonDiff = {};
  const customAddons = [];
  config.addons.forEach((a) => {
    const orig = def.addons.find((o) => o.id === a.id);
    if (!orig) {
      customAddons.push({
        id: a.id,
        pr: a.priceBDT,
        pop: a.popular ? 1 : 0,
        te: a.title.en,
        tb: a.title.bn,
        de: a.shortDesc.en,
        db: a.shortDesc.bn,
      });
    } else {
      const ch = {};
      if (!a.enabled) ch.e = 0;
      if (a.priceBDT !== orig.priceBDT) ch.pr = a.priceBDT;
      if (a.popular !== orig.popular) ch.pop = a.popular ? 1 : 0;
      if (a.title.en !== orig.title.en) ch.te = a.title.en;
      if (a.title.bn !== orig.title.bn) ch.tb = a.title.bn;
      if (a.shortDesc.en !== orig.shortDesc.en) ch.de = a.shortDesc.en;
      if (Object.keys(ch).length) addonDiff[a.id] = ch;
    }
  });
  if (Object.keys(addonDiff).length) payload.ad = addonDiff;
  if (customAddons.length) payload.ca = customAddons;

  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  if (Object.keys(payload).length === 0) return baseUrl;
  return `${baseUrl}?p=${toBase64Url(JSON.stringify(payload))}`;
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
