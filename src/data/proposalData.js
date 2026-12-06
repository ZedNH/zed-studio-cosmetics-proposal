export const AGENCY_INFO = {
  name: 'ZED Studio',
  basePriceBDT: 45000,
  deliveryWeeks: 3,
  revisionRounds: 4,
  strategySessions: 5,
  fileSupportYears: 1,
  guidelinePages: 25,
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(strOrNum) {
  return String(strOrNum).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatBDT(amount, lang = 'en') {
  const formatted = Number(amount).toLocaleString('en-IN');
  if (lang === 'bn') {
    return `${toBnDigits(formatted)} টাকা`;
  }
  return `${formatted} BDT`;
}

export const UI_COPY = {
  en: {
    agencySub: 'Brand & Packaging Agency',
    proposalBadge: 'Project Proposal & Official Quotation',
    preparedBy: 'Prepared by ZED Studio',
    forClient: 'Service: Cosmetics Brand Launching',
    heroTitleLine1: 'Cosmetics Brand',
    heroTitleAccent: 'Launching',
    heroTitleLine2: 'Proposal.',
    heroSubtitle:
      'A complete 3-week brand strategy, naming, responsive visual identity, and print production package—crafted by ZED Studio to launch your cosmetics brand with luxury market authority.',
    quotationCardLabel: 'Official Quotation · Core Package',
    quotationIncludes: '28 Complete Brand, Strategy, Mockup & Print Deliverables Included',
    quotationMeta: '3 Weeks Delivery · 4 Revisions · 25-Page Brand Book · 1-Year Support',
    exploreScopeBtn: 'View All 28 Deliverables',
    customizeBtn: 'Customize Package',
    stats: [
      { num: '28', label: 'Included Deliverables' },
      { num: '07', label: 'Brand Name Options' },
      { num: '04', label: 'Responsive Logo Marks' },
      { num: '25p', label: 'Visual Brand Book' },
    ],
    // Deliverables Section
    scopeBadge: 'Included in 45,000 BDT Quotation',
    scopeTitle: 'What Is Included in Your',
    scopeTitleItalic: 'Core Launch Package',
    scopeDesc:
      'Tap any of the 28 deliverables below to see exactly what ZED Studio creates for your cosmetics brand and the files you receive.',
    expandAll: 'Expand All 28',
    collapseAll: 'Collapse All',
    includedTag: 'Included',
    whyCosmetics: 'Why It Matters for Cosmetics:',
    whatYouGet: 'Deliverables You Receive:',
    // Experience What You Receive Section
    expBadge: 'Experience What You Receive',
    expTitle: '25-Page Brand Book Mockup &',
    expTitleAccent: 'Interactive Preview.',
    expDesc:
      'Preview your 25-Page Visual Brand Book spread by spread, inspect real foil & printing specs, and test your 4-stage responsive logo live on cosmetic bottles and boxes.',
    bento: [
      {
        tag: 'Bottle, Jar & Box Precision',
        title: 'Shelf-Ready Cosmetic Identity',
        desc: 'Every mark is proportion-tested across curved serum droppers, frosted cream jars, and embossed outer cartons.',
      },
      {
        tag: '25-Page Master Manual',
        title: '25-Page Visual Brand Book Mockup',
        desc: 'Expanded 25-page brand bible covering positioning, logo clear-space, Pantone/CMYK formulas, patterns, and packaging typography.',
      },
      {
        tag: 'Tactile Print Engineering',
        title: 'Printing Materials Guideline',
        desc: '350–400 GSM board specs, gold hot-foil codes, soft-touch lamination, and factory pre-press checklists.',
      },
    ],
    studioTabLogo: '01 · Interactive Bottle & Logo Lab',
    studioTabBook: '02 · 25-Page Brand Book Mockup Preview',
    footerTagline: 'Brand Strategy, Naming, Identity & Luxury Cosmetics Packaging Studio',
    footerNote: 'Official Project Proposal & Quotation · Prepared by ZED Studio',
  },
  bn: {
    agencySub: 'ব্র্যান্ড ও প্যাকেজিং স্টুডিও',
    proposalBadge: 'প্রজেক্ট প্রপোজাল এবং অফিসিয়াল কোটেশন',
    preparedBy: 'প্রস্তুতকারক: ZED Studio',
    forClient: 'প্রজেক্ট: কসমেটিকস ব্র্যান্ড লঞ্চিং',
    heroTitleLine1: 'কসমেটিকস ব্র্যান্ড',
    heroTitleAccent: 'লঞ্চিং',
    heroTitleLine2: 'প্রপোজাল ও কোটেশন',
    heroSubtitle:
      'আপনার নতুন কসমেটিকস বা স্কিনকেয়ার ব্র্যান্ডকে প্রিমিয়াম ও আন্তর্জাতিক মানে বাজারে লঞ্চ করার জন্য ZED Studio-র ৩ সপ্তাহের পূর্ণাঙ্গ ব্র্যান্ড স্ট্র্যাটেজি, নামকরণ, রেসপনসিভ লোগো এবং প্রিন্টিং গাইডলাইন প্যাকেজ।',
    quotationCardLabel: 'অফিসিয়াল কোটেশন · মূল প্যাকেজ',
    quotationIncludes: 'পূর্ণাঙ্গ ২০টি ব্র্যান্ড ও প্রিন্ট ডেলিভারেবল অন্তর্ভুক্ত',
    quotationMeta: '৩ সপ্তাহ ডেলিভারি · ৩টি রিভিশন · ১ বছর ফাইল সাপোর্ট',
    exploreScopeBtn: '২০টি ডেলিভারেবল দেখুন',
    customizeBtn: 'প্যাকেজ কাস্টমাইজ করুন',
    stats: [
      { num: '২০টি', label: 'মোট ডেলিভারেবল' },
      { num: '০৫টি', label: 'ব্র্যান্ড নাম অপশন' },
      { num: '০৪টি', label: 'রেসপনসিভ লোগো' },
      { num: '২০ পৃষ্ঠা', label: 'ব্র্যান্ড ও প্রিন্ট গাইডবুক' },
    ],
    // Deliverables Section
    scopeBadge: '৪৫,০০০ টাকার মূল কোটেশনে অন্তর্ভুক্ত',
    scopeTitle: 'আপনার মূল প্যাকেজে',
    scopeTitleItalic: 'যা যা থাকছে (২০টি বিষয়)',
    scopeDesc:
      'নিচের যেকোনো ডেলিভারেবলে ট্যাপ করে বিস্তারিত দেখুন ZED Studio আপনার কসমেটিকস ব্র্যান্ডের জন্য কী তৈরি করবে এবং আপনি কী কী ফাইল পাবেন।',
    expandAll: 'সবগুলো বিস্তারিত দেখুন',
    collapseAll: 'সংক্ষিপ্ত করুন',
    includedTag: 'অন্তর্ভুক্ত',
    whyCosmetics: 'কসমেটিকস ব্র্যান্ডের জন্য কেন গুরুত্বপূর্ণ:',
    whatYouGet: 'আপনি যা যা পাবেন:',
    // Experience What You Receive Section
    expBadge: 'আপনার ব্র্যান্ড আউটপুট প্রিভিউ',
    expTitle: 'দেখুন আপনার ব্র্যান্ডটি কীভাবে',
    expTitleAccent: 'বাস্তবে রূপ নেবে',
    expDesc:
      'নিচের ইন্টারঅ্যাক্টিভ স্টুডিওতে আপনার ব্র্যান্ডের নাম লিখে সিরাম বোতল, ক্রিম জার ও বক্সে লোগো টেস্ট করুন এবং ২০ পৃষ্ঠার ব্র্যান্ড গাইডবুক ও প্রিন্টিং ফিনিশিং ঘুরে দেখুন।',
    bento: [
      {
        tag: 'বোতল, জার ও বক্স প্লেসমেন্ট',
        title: 'প্রিমিয়াম কসমেটিকস আইডেন্টিটি',
        desc: 'সিরাম ড্রপার, ফ্রস্টেড ক্রিম জার এবং এমবোসড বক্সে নিখুঁত অনুপাত ও প্রিমিয়াম ভিজ্যুয়াল লুক।',
      },
      {
        tag: '২৫ পৃষ্ঠার মাস্টার গাইডবুক',
        title: '২৫ পৃষ্ঠার ভিজ্যুয়াল ব্র্যান্ড বুক মকআপ',
        desc: 'লোগো ক্লিয়ার-স্পেস, Pantone/CMYK কালার কোড, প্যাটার্ন এবং প্যাকেজিং টাইপোগ্রাফির পূর্ণাঙ্গ ২৫ পৃষ্ঠার ম্যানুয়াল।',
      },
      {
        tag: 'প্রিন্টিং ও ফয়েল স্পেসিফিকেশন',
        title: 'প্রিন্টিং ম্যাটেরিয়ালস গাইডলাইন',
        desc: '৩৫০–৪০০ GSM পেপার বোর্ড, গোল্ড হট-ফয়েল, সফট-টাচ ল্যামিনেশন ও প্রিন্টিং প্রেস চেকলিস্ট।',
      },
    ],
    studioTabLogo: '০১ · ইন্টারঅ্যাক্টিভ বোতল ও লোগো ল্যাব',
    studioTabBook: '০২ · ২৫ পৃষ্ঠার ব্র্যান্ড বুক মকআপ প্রিভিউ',
    footerTagline: 'ব্র্যান্ড স্ট্র্যাটেজি, নামকরণ, ভিজ্যুয়াল আইডেন্টিটি ও কসমেটিকস প্যাকেজিং স্টুডিও',
    footerNote: 'অফিসিয়াল প্রজেক্ট প্রপোজাল ও কোটেশন · প্রস্তুতকারক: ZED Studio',
  },
};

export const PILLARS = [
  {
    id: 'all',
    label: { en: 'All 20 Items', bn: 'সবগুলো (২০টি)' },
  },
  {
    id: 'strategy',
    label: { en: '01 · Strategy', bn: '০১ · ব্র্যান্ড স্ট্র্যাটেজি' },
  },
  {
    id: 'naming',
    label: { en: '02 · Naming & Story', bn: '০২ · নাম ও স্টোরি' },
  },
  {
    id: 'visual',
    label: { en: '03 · Visual & Logo', bn: '০৩ · ভিজ্যুয়াল ও লোগো' },
  },
  {
    id: 'guidelines',
    label: { en: '04 · Print & Support', bn: '০৪ · প্রিন্ট ও সাপোর্ট' },
  },
];

export const CORE_DELIVERABLES = [
  {
    id: 'positioning-strategy',
    number: { en: '01', bn: '০১' },
    pillar: 'strategy',
    title: { en: 'Brand Positioning Strategy', bn: 'Brand Positioning Strategy (ব্র্যান্ড পজিশনিং স্ট্র্যাটেজি)' },
    badge: { en: 'Foundation', bn: 'মূল ভিত্তি' },
    shortDesc: {
      en: 'Carving an unmistakable, high-margin market position in the beauty & skincare landscape.',
      bn: 'বিউটি ও স্কিনকেয়ার বাজারে আপনার ব্র্যান্ডকে অনন্য ও প্রিমিয়াম অবস্থানে প্রতিষ্ঠিত করার কৌশল।',
    },
    detailDesc: {
      en: 'In cosmetics, customers buy trust, ritual, and aspiration before testing a formula. We define your exact market territory—clinical efficacy, clean botanical luxury, or editorial glamour—so your brand stands apart on shelves and social feeds.',
      bn: 'কসমেটিকস পণ্যে ক্রেতারা ফর্মুলা ব্যবহারের আগেই ব্র্যান্ডের বিশ্বাসযোগ্যতা ও প্রিমিয়াম অনুভূতি কেনেন। আমরা আপনার ব্র্যান্ডের সঠিক অবস্থান নির্ধারণ করি যাতে দেশি-বিদেশি ব্র্যান্ডের ভিড়ে আপনার পণ্য সহজেই আলাদা নজর কাড়ে।',
    },
    cosmeticsImpact: {
      en: 'Prevents generic branding and justifies premium retail pricing from Day 1.',
      bn: 'প্রথম দিন থেকেই প্রিমিয়াম মূল্য নির্ধারণ ও ক্রেতার আস্থা অর্জনে সহায়তা করে।',
    },
    deliverables: {
      en: [
        'Market Positioning Matrix (Luxury vs. Clinical vs. Clean Beauty)',
        'Unique Value Proposition (UVP) & Brand Promise',
        'Shelf & Digital Differentiation Blueprint',
      ],
      bn: [
        'মার্কেট পজিশনিং ম্যাট্রিক্স (লাক্সারি / ক্লিনিক্যাল / ন্যাচারাল বিউটি)',
        'ইউনিক ভ্যালু প্রপোজিশন (UVP) ও ব্র্যান্ড প্রমিস',
        'শেলফ ও অনলাইন মার্কেটে আলাদা হওয়ার কৌশলপত্র',
      ],
    },
  },
  {
    id: 'mind-mapping',
    number: { en: '02', bn: '০২' },
    pillar: 'strategy',
    title: { en: 'Mind Mapping Session', bn: 'Mind Mapping Session (মাইন্ড ম্যাপিং সেশন)' },
    badge: { en: 'Creative Workshop', bn: 'ক্রিয়েটিভ সেশন' },
    shortDesc: {
      en: 'Collaborative visual ideation unpacking your vision, hero ingredients, textures, and sensory world.',
      bn: 'আপনার ব্র্যান্ড ভিশন, উপাদান ও পণ্যের অনুভূতি নিয়ে যৌথ ক্রিয়েটিভ ব্রেইনস্টর্মিং সেশন।',
    },
    detailDesc: {
      en: 'A structured creative workshop with ZED Studio translating your product actives, rituals, and inspirations into concrete creative directions before naming or sketching begins.',
      bn: 'নামকরণ ও ডিজাইন শুরুর আগে আপনার পণ্যের মূল উপাদান, স্কিনকেয়ার রুটিন এবং ভবিষ্যৎ স্বপ্নকে সুনির্দিষ্ট ক্রিয়েটিভ ডিরেকশনে রূপ দেওয়ার জন্য বিশেষ সেশন।',
    },
    cosmeticsImpact: {
      en: 'Aligns founder vision and creative direction cleanly from the very start.',
      bn: 'শুরু থেকেই আপনার চিন্তা ও আমাদের ডিজাইন টিমের মধ্যে শতভাগ সমন্বয় নিশ্চিত করে।',
    },
    deliverables: {
      en: [
        'Collaborative Discovery & Mind Map Board',
        'Sensory, Ingredient & Ritual Keyword Clusters',
        '3 Creative Territory Directions',
      ],
      bn: [
        'ভিজ্যুয়াল ডিসকভারি ও মাইন্ড ম্যাপ বোর্ড',
        'ইনগ্রেডিয়েন্ট ও ব্র্যান্ড কীওয়ার্ড ক্লাস্টার',
        '৩টি সুনির্দিষ্ট ক্রিয়েটিভ ডিরেকশন',
      ],
    },
  },
  {
    id: 'audience-persona',
    number: { en: '03', bn: '০৩' },
    pillar: 'strategy',
    title: { en: 'Audience Persona', bn: 'Audience Persona (ক্রেতা ও অডিয়েন্স পারসোনা)' },
    badge: { en: 'Buyer Insights', bn: 'ক্রেতা বিশ্লেষণ' },
    shortDesc: {
      en: 'Detailed beauty buyer profiles mapping skincare concerns, shopping habits, and purchase triggers.',
      bn: 'আপনার আদর্শ ক্রেতাদের বয়স, ত্বকের ধরন, রুচি ও কেনাকাটার মনস্তত্ত্বের পূর্ণাঙ্গ প্রোফাইল।',
    },
    detailDesc: {
      en: 'We construct realistic cosmetics customer personas—analyzing skin concerns, shade preferences, beauty budget, influencer trust triggers, and unboxing expectations.',
      bn: 'কসমেটিকস ক্রেতাদের ত্বকের সমস্যা, বাজেট, সোশ্যাল মিডিয়া অভ্যাস এবং আনবক্সিং প্রত্যাশা বিশ্লেষণ করে বাস্তবসম্মত কাস্টমার প্রোফাইল তৈরি করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Ensures naming, copy, and packaging attract high-repeat beauty buyers.',
      bn: 'সঠিক টার্গেট কাস্টমারদের আকৃষ্ট করতে এবং রিপিট সেল বাড়াতে সরাসরি ভূমিকা রাখে।',
    },
    deliverables: {
      en: [
        'Primary & Secondary Beauty Buyer Personas',
        'Purchase Triggers, Objections & Trust Signals',
        'Customer Discovery-to-Reorder Journey',
      ],
      bn: [
        'প্রাইমারি ও সেকেন্ডারি বিউটি কাস্টমার পারসোনা',
        'কেনাকাটার সিদ্ধান্ত ও আস্থার মূল পয়েন্টসমূহ',
        'সোশ্যাল মিডিয়া থেকে রি-অর্ডার জার্নি ম্যাপ',
      ],
    },
  },
  {
    id: 'brand-personality',
    number: { en: '04', bn: '০৪' },
    pillar: 'strategy',
    title: { en: 'Brand Personality Development', bn: 'Brand Personality Development (ব্র্যান্ড ব্যক্তিত্ব তৈরি)' },
    badge: { en: 'Archetype & Voice', bn: 'ব্র্যান্ড ভয়েস' },
    shortDesc: {
      en: 'Defining how your cosmetics brand speaks, feels, and connects across boxes and social media.',
      bn: 'প্যাকেজিং থেকে সোশ্যাল মিডিয়া—সবখানে আপনার ব্র্যান্ডের কথা বলার ধরন ও ব্যক্তিত্ব নির্ধারণ।',
    },
    detailDesc: {
      en: 'We codify your Brand Archetype, emotional character traits, tone-of-voice spectrum, and signature beauty vocabulary.',
      bn: 'আপনার ব্র্যান্ডটি শান্ত ক্লিনিক্যাল আভিজাত্য নাকি আধুনিক গ্ল্যামার প্রকাশ করবে—তার আর্কিটাইপ, টোন-অব-ভয়েস ও শব্দচয়ন নির্ধারণ করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Creates unmistakable brand charm across packaging, ads, and customer messages.',
      bn: 'বক্সের লেখা, বিজ্ঞাপন ও পেজের ক্যাপশনে একীভূত প্রিমিয়াম ব্যক্তিত্ব বজায় রাখে।',
    },
    deliverables: {
      en: [
        'Brand Archetype & Character Framework',
        'Tone-of-Voice Sliders & Messaging Rules',
        'Signature Beauty Vocabulary Guide',
      ],
      bn: [
        'ব্র্যান্ড আর্কিটাইপ ও ক্যারেক্টার প্রোফাইল',
        'টোন-অব-ভয়েস ও মেসেজিং গাইডলাইন',
        'ব্র্যান্ডের নিজস্ব শব্দচয়ন তালিকা',
      ],
    },
  },
  {
    id: 'strategy-sessions',
    number: { en: '05', bn: '০৫' },
    pillar: 'strategy',
    title: { en: 'Strategy Session – 5', bn: 'Strategy Session – 5 (৫টি স্ট্র্যাটেজি সেশন)' },
    badge: { en: '5 Consultations', bn: '৫টি বিশেষ মিটিং' },
    shortDesc: {
      en: 'Five dedicated strategic consultation & review meetings across every key milestone.',
      bn: 'প্রজেক্টের প্রতিটি গুরুত্বপূর্ণ ধাপে আমাদের টিমের সাথে ৫টি ওয়ান-টু-ওয়ান স্ট্র্যাটেজি ও রিভিউ সেশন।',
    },
    detailDesc: {
      en: 'Structured executive sessions covering Discovery, Naming Presentation, Moodboard Alignment, Logo & Bottle Placement Review, and Final Brand Book Handover.',
      bn: 'ডিসকভারি, নাম নির্বাচন, মুডবোর্ড অনুমোদন, লোগো ও বোতল প্লেসমেন্ট রিভিউ এবং চূড়ান্ত ব্র্যান্ড বুক হ্যান্ডওভার—প্রতিটি ধাপে সরাসরি আলোচনার মাধ্যমে কাজ এগিয়ে নেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Keeps you in effortless creative control from start to finish.',
      bn: 'শুরু থেকে শেষ পর্যন্ত প্রতিটি সিদ্ধান্তে আপনার পূর্ণ নিয়ন্ত্রণ ও স্বচ্ছতা নিশ্চিত করে।',
    },
    deliverables: {
      en: [
        '5 Live Milestone Strategy & Review Sessions',
        'Recorded Decisions & Action Summaries',
        'Final Production & Launch Handover Briefing',
      ],
      bn: [
        '৫টি লাইভ মাইলস্টোন স্ট্র্যাটেজি ও রিভিউ মিটিং',
        'প্রতিটি সেশনের সারসংক্ষেপ ও পরবর্তী পরিকল্পনা',
        'চূড়ান্ত প্রিন্ট ও প্রোডাকশন ব্রিফিং সেশন',
      ],
    },
  },
  {
    id: 'name-options',
    number: { en: '06', bn: '০৬' },
    pillar: 'naming',
    title: { en: 'Name Options – 7', bn: 'Name Options – 7 (৭টি ব্র্যান্ড নাম প্রস্তাবনা)' },
    badge: { en: 'Upgraded · 7 Names', bn: 'আপগ্রেড · ৭টি নাম' },
    shortDesc: {
      en: 'Seven original, memorable cosmetics brand name candidates sculpted to look iconic on bottles.',
      bn: 'বোতল ও প্যাকেজিংয়ে দারুণ দেখায় এমন ৭টি ইউনিক, অর্থবহ ও আকর্ষণীয় ব্র্যান্ড নাম।',
    },
    detailDesc: {
      en: 'We craft 5 distinct brand name options—spanning botanical/scientific elegance, European luxury roots, and clean modern minimalist marks—tested for visual wordmark symmetry.',
      bn: 'বোটানিক্যাল, ইউরোপীয় লাক্সারি কিংবা আধুনিক মিনিমালিস্ট ধাঁচে ৫টি সম্পূর্ণ মৌলিক নাম তৈরি করা হয়, যা উচ্চারণে সহজ এবং বোতলের গায়ে দেখতে প্রিমিয়াম লাগে।',
    },
    cosmeticsImpact: {
      en: 'Gives you 5 strong, beauty-specific candidates with balanced letterforms.',
      bn: 'সহজে মনে থাকে এবং লোগো হিসেবে চমৎকার ব্যালেন্স তৈরি করে এমন সেরা ৫টি অপশন পাবেন।',
    },
    deliverables: {
      en: [
        '5 Curated Cosmetics Brand Name Concepts',
        'Wordmark Letter Symmetry Evaluation',
        'Preliminary Market Distinctiveness Check',
      ],
      bn: [
        '৫টি বাছাইকৃত প্রিমিয়াম ব্র্যান্ড নাম অপশন',
        'প্যাকেজিংয়ে অক্ষরের ভিজ্যুয়াল ব্যালেন্স যাচাই',
        'প্রাথমিক স্বতন্ত্রতা যাচাই রিপোর্ট',
      ],
    },
  },
  {
    id: 'name-meaning-story',
    number: { en: '07', bn: '০৭' },
    pillar: 'naming',
    title: { en: 'Name Meaning & Story', bn: 'Name Meaning & Story (নামের অর্থ ও ব্র্যান্ড স্টোরি)' },
    badge: { en: 'Origin Narrative', bn: 'ব্র্যান্ড গল্প' },
    shortDesc: {
      en: 'Deep linguistic meaning, emotional origin story, and packaging-ready brand narrative.',
      bn: 'নির্বাচিত নামের গভীর অর্থ, ব্র্যান্ডের জন্মগল্প এবং প্যাকেজিং ও ওয়েবসাইটের জন্য প্রস্তুত স্টোরি।',
    },
    detailDesc: {
      en: 'Every great beauty house tells an unforgettable story. We write the linguistic root meaning, full brand story for your website, and concise back-of-box story copy.',
      bn: 'প্রতিটি সফল কসমেটিকস ব্র্যান্ডের পেছনে একটি সুন্দর গল্প থাকে। আমরা নামের উৎপত্তি, পূর্ণাঙ্গ ব্র্যান্ড স্টোরি এবং বক্সের গায়ে দেওয়ার জন্য সংক্ষিপ্ত ও আকর্ষণীয় কপি লিখে দিই।',
    },
    cosmeticsImpact: {
      en: 'Turns an ordinary skincare purchase into an emotional brand connection.',
      bn: 'ক্রেতাদের সাথে ব্র্যান্ডের গভীর আবেগীয় সম্পর্ক তৈরি করে।',
    },
    deliverables: {
      en: [
        'Etymology & Meaning Explanation',
        'Full Website / About Us Brand Manifesto',
        'Short Packaging Carton Story Copy',
      ],
      bn: [
        'নামের ভাষাগত অর্থ ও ব্যাখ্যা',
        'ওয়েবসাইট ও পেজের জন্য পূর্ণাঙ্গ ব্র্যান্ড স্টোরি',
        'প্রোডাক্ট বক্সে ব্যবহারের জন্য সংক্ষিপ্ত স্টোরি কপি',
      ],
    },
  },
  {
    id: 'future-prospects',
    number: { en: '08', bn: '০৮' },
    pillar: 'naming',
    title: { en: 'Future Prospects', bn: 'Future Prospects (ভবিষ্যৎ সম্প্রসারণ পরিকল্পনা)' },
    badge: { en: 'Scalability', bn: 'ভবিষ্যৎ পরিধি' },
    shortDesc: {
      en: 'Future-proofing your name and system to expand across skincare, makeup, haircare, or fragrance.',
      bn: 'ভবিষ্যতে স্কিনকেয়ার থেকে মেকআপ, হেয়ারকেয়ার বা পারফিউমে সহজে পরিধি বাড়ানোর রোডম্যাপ।',
    },
    detailDesc: {
      en: 'We ensure your brand architecture never boxes you into a single SKU—mapping clean sub-line naming conventions as your catalog grows from 3 items to 50+.',
      bn: 'আপনার ব্র্যান্ড যেন কেবল একটি পণ্যে সীমাবদ্ধ না থাকে; ভবিষ্যতে নতুন কালেকশন ও সাব-ব্র্যান্ড যুক্ত করার জন্য নাম ও ভিজ্যুয়াল কাঠামো আগে থেকেই প্রস্তুত রাখা হয়।',
    },
    cosmeticsImpact: {
      en: 'Protects your brand investment as you launch new product lines over time.',
      bn: 'আগামী ৫–১০ বছরে নতুন ক্যাটাগরির প্রোডাক্ট লঞ্চ করা সহজ ও সুশৃঙ্খল করে।',
    },
    deliverables: {
      en: [
        'Multi-Category Extension Roadmap',
        'Sub-Line & Collection Naming Structure',
        'Long-Term Brand Architecture Blueprint',
      ],
      bn: [
        'নতুন প্রোডাক্ট ক্যাটাগরি সম্প্রসারণ প্ল্যান',
        'সাব-লাইন ও কালেকশন নামকরণের নিয়ম',
        'দীর্ঘমেয়াদী ব্র্যান্ড আর্কিটেকচার গাইড',
      ],
    },
  },
  {
    id: 'tagline-ideas',
    number: { en: '09', bn: '০৯' },
    pillar: 'naming',
    title: { en: '5 Tagline Ideas', bn: '5 Tagline Ideas (৫টি সিগনেচার ট্যাগলাইন)' },
    badge: { en: 'Upgraded · 5 Slogans', bn: 'আপগ্রেড · ৫টি স্লোগান' },
    shortDesc: {
      en: 'Five high-impact, memorable taglines crafted for packaging boxes, social bios, and ads.',
      bn: 'প্যাকেজিং বক্স, সোশ্যাল বায়ো এবং বিজ্ঞাপনের জন্য ৫টি আকর্ষণীয় ও মনে রাখার মতো ট্যাগলাইন।',
    },
    detailDesc: {
      en: 'Three distinct verbal hooks capturing efficacy, sensory ritual, and timeless confidence in 3–6 crisp words.',
      bn: 'মাত্র ৩–৬ শব্দের মধ্যে আপনার ব্র্যান্ডের মূল প্রতিশ্রুতি ও সৌন্দর্য তুলে ধরতে ৩টি ভিন্ন ধাঁচের প্রিমিয়াম ট্যাগলাইন তৈরি করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Instant verbal recall for social campaigns and inner-carton unboxing prints.',
      bn: 'বিজ্ঞাপন ও বক্স আনবক্সিং মুহূর্তে ক্রেতার মনে স্থায়ী ছাপ ফেলে।',
    },
    deliverables: {
      en: [
        'Option 01: Skin Efficacy & Result Tagline',
        'Option 02: Sensory Ritual & Glow Tagline',
        'Option 03: Prestige Editorial Tagline',
      ],
      bn: [
        'অপশন ০১: ফলাফল ও কার্যকারিতাভিত্তিক ট্যাগলাইন',
        'অপশন ০২: বিউটি রুটিন ও অনুভূতিভিত্তিক ট্যাগলাইন',
        'অপশন ০৩: মিনিমালিস্ট লাক্সারি ট্যাগলাইন',
      ],
    },
  },
  {
    id: 'domain-availability',
    number: { en: '10', bn: '১০' },
    pillar: 'naming',
    title: { en: 'Domain Availability Check', bn: 'Domain Availability Check (ডোমেইন ও হ্যান্ডেল যাচাই)' },
    badge: { en: 'Digital Ready', bn: 'অনলাইন প্রস্তুতি' },
    shortDesc: {
      en: 'Verification of clean website domains (.com, .beauty, .com.bd) and social handle pathways.',
      bn: 'প্রতিটি প্রস্তাবিত নামের জন্য ওয়েবসাইট ডোমেইন (.com, .beauty, .com.bd) ও সোশ্যাল হ্যান্ডেল যাচাই।',
    },
    detailDesc: {
      en: 'Every proposed brand name comes pre-checked for practical `.com`, `.beauty`, `.skin`, and `.com.bd` domain availability plus clean Instagram/Facebook handle options.',
      bn: 'পছন্দ হওয়া নাম নিয়ে যেন অনলাইনে কোনো জটিলতা না হয়, তাই ৫টি নামেরই ওয়েবসাইট ডোমেইন এবং ফেসবুক/ইনস্টাগ্রাম ইউজারনেম প্রাপ্যতা যাচাই করে দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Ensures seamless e-commerce and social launch without naming roadblocks.',
      bn: 'ওয়েবসাইট ও সোশ্যাল মিডিয়া পেজ খোলার ক্ষেত্রে শতভাগ নিশ্চিন্ত রাখে।',
    },
    deliverables: {
      en: [
        '.com / .beauty / .skin / .com.bd Availability Report',
        'Clean Domain Modifier Recommendations',
        'Social Media Handle Consistency Check',
      ],
      bn: [
        '.com, .beauty, .skin ও .com.bd ডোমেইন রিপোর্ট',
        'বিকল্প ক্লিন ডোমেইন সাজেশন',
        'ফেসবুক, ইনস্টাগ্রাম ও টিকটক হ্যান্ডেল চেক',
      ],
    },
  },
  {
    id: 'visual-moodboard',
    number: { en: '11', bn: '১১' },
    pillar: 'visual',
    title: { en: 'Visual Moodboard', bn: 'Visual Moodboard (ভিজ্যুয়াল মুডবোর্ড)' },
    badge: { en: 'Art Direction', bn: 'আর্ট ডিরেকশন' },
    shortDesc: {
      en: 'Curated art direction boards defining color warmth, cosmetic textures, lighting, and packaging vibe.',
      bn: 'লোগো তৈরির আগেই আপনার ব্র্যান্ডের রঙের আবহ, টেক্সচার, ফটোগ্রাফি ও প্যাকেজিং স্টাইল নির্ধারণ।',
    },
    detailDesc: {
      en: 'Establishes your visual universe—frosted glass vs. matte finishes, warm travertine vs. clinical minimalism, botanical shadows, and color harmony—before logo design starts.',
      bn: 'ফ্রস্টেড গ্লাস নাকি ম্যাট ফিনিশ, ন্যাচারাল টোন নাকি ক্লিনিক্যাল লুক—লোগো ডিজাইনের আগেই সম্পূর্ণ ভিজ্যুয়াল দিকনির্দেশনা মুডবোর্ডের মাধ্যমে চূড়ান্ত করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Guarantees visual alignment so the final identity matches your exact taste.',
      bn: 'চূড়ান্ত ডিজাইন কেমন হবে তার স্পষ্ট ধারণা দেয় এবং রুচির পূর্ণ মিল নিশ্চিত করে।',
    },
    deliverables: {
      en: [
        'Art Direction & Aesthetic Moodboard',
        'Color Psychology & Tone Exploration',
        'Material, Finish & Photography Style Guide',
      ],
      bn: [
        'কিউরেটেড ভিজ্যুয়াল আর্ট ডিরেকশন মুডবোর্ড',
        'কালার সাইকোলজি ও টোন এক্সপ্লোরেশন',
        'প্যাকেজিং ম্যাটেরিয়াল ও ফটোগ্রাফি রেফারেন্স',
      ],
    },
  },
  {
    id: 'responsive-logo-system',
    number: { en: '12', bn: '১২' },
    pillar: 'visual',
    title: { en: 'Responsive Logo System – 4', bn: 'Responsive Logo System – 4 (৪ ধাপের রেসপনসিভ লোগো)' },
    badge: { en: '4 Logo Variations', bn: '৪টি লোগো ভার্সন' },
    shortDesc: {
      en: 'Four adaptable logo variations scaling effortlessly from large signage down to tiny 10mm dropper caps.',
      bn: 'বড় বিলবোর্ড থেকে শুরু করে ছোট ১০ মিমি সিরাম বা লিপস্টিক ক্যাপে বসানোর উপযোগী ৪টি লোগো ভার্সন।',
    },
    detailDesc: {
      en: 'One static logo breaks on small cosmetic bottles. We design a 4-variation Responsive Logo System: Primary Master Lockup, Secondary Stacked Lockup, Sculptural Monogram Crest, and Micro Stamp.',
      bn: 'কসমেটিকস বোতল ও ছোট জারে একটি মাত্র লোগো সবসময় কাজ করে না। তাই আমরা ৪টি সমন্বিত লোগো ভার্সন তৈরি করি—মাস্টার লোগো, স্ট্যাকড লোগো, মনোগ্রাম ক্রেস্ট এবং মাইক্রো স্ট্যাম্প।',
    },
    cosmeticsImpact: {
      en: 'Crystal-clear brand recognition on every bottle size, box lid, and social profile.',
      bn: 'ছোট ড্রপার বোতল থেকে শুরু করে বড় বক্স ও প্রোফাইল পিকচার—সবখানেই লোগো থাকে স্পষ্ট ও আকর্ষণীয়।',
    },
    deliverables: {
      en: [
        '01 · Primary Master Wordmark + Symbol Lockup',
        '02 · Secondary Stacked Lockup (Jars & Square Boxes)',
        '03 · Brand Monogram Crest (Serum Bottles & Tubes)',
        '04 · Micro Stamp (Carton Lid Emboss & Social Icon)',
        'All Master Vector & Transparent Files (AI, EPS, SVG, PDF, PNG)',
      ],
      bn: [
        '০১ · প্রাইমারি মাস্টার লোগো লকআপ',
        '০২ · সেকেন্ডারি স্ট্যাকড লোগো (জার ও স্কয়ার বক্সের জন্য)',
        '০৩ · ব্র্যান্ড মনোগ্রাম (সিরাম বোতল ও টিউবের জন্য)',
        '০৪ · মাইক্রো আইকন স্ট্যাম্প (এমবোস ও সোশ্যাল প্রোফাইলের জন্য)',
        'সব ধরনের মাস্টার ভেক্টর ও হাই-রেজোলিউশন ফাইল (AI, EPS, SVG, PDF, PNG)',
      ],
    },
  },
  {
    id: 'logo-placement-experiment',
    number: { en: '13', bn: '১৩' },
    pillar: 'visual',
    title: { en: 'Logo Placement Experiment', bn: 'Logo Placement Experiment (বোতল ও বক্সে লোগো প্লেসমেন্ট টেস্ট)' },
    badge: { en: 'Container Testing', bn: 'প্যাকেজিং টেস্ট' },
    shortDesc: {
      en: 'Stress-testing logo scale, curvature wrap, and foil contrast across cylindrical bottles, jars, and cartons.',
      bn: 'গোল বোতল, জার ও বক্সের গায়ে লোগোর মাপ, বাঁক ও ফয়েল কনট্রাস্ট বাস্তবসম্মতভাবে পরীক্ষা করা।',
    },
    detailDesc: {
      en: 'Curved cosmetic bottles distort wide wordmarks. We test exact millimeter proportions, optical alignment, and contrast across glass, matte cartons, and dark/light photography.',
      bn: 'গোল বোতলের গায়ে সাধারণ লোগো বসালে অনেক সময় বেঁকে যায় বা ছোট দেখায়। আমরা বিভিন্ন আকারের বোতল, জার ও কার্টনে লোগোর সঠিক মিলিমিটার মাপ ও অবস্থান পরীক্ষা করে নির্ধারণ করি।',
    },
    cosmeticsImpact: {
      en: 'Prevents expensive packaging print errors and awkward bottle proportions.',
      bn: 'প্রিন্টিংয়ে যাওয়ার আগেই ভুল মাপ বা অস্পষ্টতার ঝুঁকি দূর করে খরচ বাঁচায়।',
    },
    deliverables: {
      en: [
        'Cylindrical Bottle vs. Flat Carton Proportion Study',
        'Gold Foil, Emboss & Glass Contrast Simulations',
        'Minimum Print Millimeter & Digital Pixel Specs',
      ],
      bn: [
        'গোল বোতল ও সমতল বক্সে লোগোর অনুপাত পরীক্ষা',
        'গোল্ড ফয়েল, এমবোস ও ফ্রস্টেড গ্লাসে কনট্রাস্ট টেস্ট',
        'সর্বনিম্ন প্রিন্ট সাইজ (মিমি ও পিক্সেল) নির্দেশিকা',
      ],
    },
  },
  {
    id: 'typography-system',
    number: { en: '14', bn: '১৪' },
    pillar: 'visual',
    title: { en: 'Typography System', bn: 'Typography System (টাইপোগ্রাফি ও ফন্ট সিস্টেম)' },
    badge: { en: 'Font Hierarchy', bn: 'ফন্ট সিস্টেম' },
    shortDesc: {
      en: 'Editorial display fonts paired with ultra-clean 6pt ingredient (INCI) & net-weight packaging type.',
      bn: 'প্রোডাক্টের নাম থেকে শুরু করে পেছনের ছোট ইনগ্রেডিয়েন্ট তালিকা (INCI) পর্যন্ত পূর্ণাঙ্গ ফন্ট সিস্টেম।',
    },
    detailDesc: {
      en: 'Balances luxury front-of-pack allure with crisp clinical readability for small ingredient lists, usage directions, and volume markings (30 ml / 1.0 fl. oz.).',
      bn: 'প্যাকেটের সামনের প্রিমিয়াম হেডলাইন এবং পেছনের ছোট আকারের উপাদান তালিকা ও ব্যবহারবিধি যেন সমানভাবে সুন্দর ও স্পষ্ট পড়া যায়, সেজন্য সমন্বিত ফন্ট সিস্টেম তৈরি করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Elevates shelf prestige while keeping small regulatory label text effortless to read.',
      bn: 'প্যাকেজিংকে অভিজাত দেখানোর পাশাপাশি ছোট লেখাগুলোও স্পষ্ট ও পাঠযোগ্য রাখে।',
    },
    deliverables: {
      en: [
        'Primary Editorial Display Font',
        'Secondary Clean Body & UI Typeface',
        'Micro-Scale INCI Ingredient & Volume Spec',
      ],
      bn: [
        'প্রাইমারি প্রিমিয়াম ডিসপ্লে ফন্ট',
        'সেকেন্ডারি বডি ও ওয়েব টাইপফেস',
        'ছোট ইনগ্রেডিয়েন্ট (INCI) ও ওজন লেখার ফন্ট স্পেক',
      ],
    },
  },
  {
    id: 'visual-brand-guideline',
    number: { en: '15', bn: '১৫' },
    pillar: 'guidelines',
    previewImage: 'images/brand-guideline.jpg',
    title: { en: 'Visual Brand Book (25 Pages)', bn: 'Visual Brand Book – 25 Pages (২৫ পৃষ্ঠার ব্র্যান্ড বুক)' },
    badge: { en: 'Upgraded · 25 Pages', bn: 'আপগ্রেড · ২৫ পৃষ্ঠা' },
    shortDesc: {
      en: 'An expanded 25-page master brand book documenting every rule for logos, colors, patterns, fonts, and packaging.',
      bn: 'লোগো, কালার কোড, প্যাটার্ন, ফন্ট ও প্যাকেজিংয়ের ব্যবহারবিধি সংবলিত ২৫ পৃষ্ঠার পূর্ণাঙ্গ মাস্টার ব্র্যান্ড বুক।',
    },
    detailDesc: {
      en: 'Your brand’s permanent 25-page constitution—covering brand story, 4-stage logo grids, clear-space, misuse guardrails, Pantone/CMYK/HEX codes, bespoke pattern rules, typography, and real packaging mockups.',
      bn: 'ভবিষ্যতে যেকোনো ডিজাইনার, মার্কেটিং টিম বা প্রিন্টিং ফ্যাক্টরি যেন আপনার ব্র্যান্ডের মান অক্ষুণ্ণ রেখে কাজ করতে পারে, সেজন্য ২৫ পৃষ্ঠার সুবিন্যস্ত ব্র্যান্ড গাইডবুক প্রদান করা হয়।',
    },
    cosmeticsImpact: {
      en: '25 comprehensive pages keep every future box, bottle, and campaign 100% luxury-consistent.',
      bn: '২৫ পৃষ্ঠার পূর্ণাঙ্গ গাইড ভবিষ্যতের যেকোনো প্রোডাক্ট ও মার্কেটিংয়ে শতভাগ ব্র্যান্ড মান বজায় রাখে।',
    },
    deliverables: {
      en: [
        '25-Page Art-Directed Visual Brand Book (Print & Digital PDF)',
        'Logo Clear-Space Grids, Minimum Sizes & Misuse Guardrails',
        'Calibrated Pantone, CMYK, RGB & HEX Color System',
        'Pattern, Photography Mood & Packaging Layout Rules',
      ],
      bn: [
        '২৫ পৃষ্ঠার পূর্ণাঙ্গ ভিজ্যুয়াল ব্র্যান্ড গাইডবুক (প্রিন্ট ও ডিজিটাল PDF)',
        'লোগো ক্লিয়ার-স্পেস গ্রিড ও সঠিক ব্যবহারের নিয়ম',
        'Pantone, CMYK, RGB ও HEX কালার কোড সিস্টেম',
        'প্যাটার্ন, ফটোগ্রাফি ও প্যাকেজিং লেআউট গাইডলাইন',
      ],
    },
  },
  {
    id: 'printing-materials-guideline',
    number: { en: '16', bn: '১৬' },
    pillar: 'guidelines',
    previewImage: 'images/printing-kit.jpg',
    title: { en: 'Printing Materials Guideline', bn: 'Printing Materials Guideline (প্রিন্টিং ও প্যাকেজিং ম্যাটেরিয়াল গাইড)' },
    badge: { en: 'Print Production Spec', bn: 'প্রিন্ট স্পেসিফিকেশন' },
    shortDesc: {
      en: 'Dedicated cosmetic print manual covering paperboard GSM, soft-touch lamination, gold foil, and embossing.',
      bn: 'কসমেটিকস বক্স ও কার্ডের পেপার GSM, ফয়েল প্রিন্ট, ল্যামিনেশন ও এমবোসিংয়ের পূর্ণাঙ্গ প্রিন্টিং গাইড।',
    },
    detailDesc: {
      en: 'Digital designs only feel luxurious if printed on the right stock. We specify 350–400 GSM boards, textured cotton papers, hot-foil stamping codes, spot UV, blind emboss depth, and pre-press printer checklists.',
      bn: 'স্ক্রিনে সুন্দর ডিজাইনও ভুল কাগজ বা প্রিন্টের কারণে সস্তা দেখাতে পারে। তাই কোন বক্সে কত GSM বোর্ড, ম্যাট/সফট-টাচ ল্যামিনেশন, গোল্ড ফয়েল বা এমবোস হবে—তার নিখুঁত নির্দেশনা আমরা তৈরি করে দিই।',
    },
    cosmeticsImpact: {
      en: 'Guarantees physical boxes look and feel truly high-end in your customer’s hands.',
      bn: 'ক্রেতার হাতে পৌঁছানো ফিজিক্যাল বক্স ও প্যাকেজিং যেন সত্যিকারের লাক্সারি অনুভূতি দেয় তা নিশ্চিত করে।',
    },
    deliverables: {
      en: [
        'Carton & Insert Paper Stock Guide (300–400 GSM)',
        'Hot Foil, Spot UV, Soft-Touch & Emboss Specifications',
        'CMYK Rich-Black & Pantone Press Calibration Notes',
        'Vendor Pre-Press Handover Checklist',
      ],
      bn: [
        'বক্স ও থ্যাংক-ইউ কার্ডের পেপার ও GSM স্পেসিফিকেশন',
        'হট ফয়েল, স্পট ইউভি, সফট-টাচ ও এমবোসিং গাইড',
        'প্রিন্টিং প্রেসের জন্য CMYK ও Pantone কালার নোটস',
        'প্রিন্টিং ভেন্ডর হ্যান্ডওভার চেকলিস্ট',
      ],
    },
  },
  {
    id: 'dedicated-support-manager',
    number: { en: '17', bn: '১৭' },
    pillar: 'guidelines',
    title: { en: 'Dedicated Support Manager', bn: 'Dedicated Support Manager (ডেডিকেটেড সাপোর্ট ম্যানেজার)' },
    badge: { en: 'VIP Concierge', bn: 'সার্বক্ষণিক সমন্বয়' },
    shortDesc: {
      en: 'One dedicated ZED Studio project lead managing updates, timelines, and smooth communication.',
      bn: 'পুরো প্রজেক্ট চলাকালীন যোগাযোগ, আপডেট ও ফিডব্যাক সমন্বয়ের জন্য একজন নির্দিষ্ট প্রজেক্ট ম্যানেজার।',
    },
    detailDesc: {
      en: 'Your single point of contact at ZED Studio—coordinating all 5 strategy sessions, consolidating feedback, and keeping weekly progress effortless.',
      bn: 'একাধিক ডিজাইনারের সাথে কথা বলার ঝামেলা ছাড়াই একজন ডেডিকেটেড ম্যানেজার আপনার সব আপডেট, মিটিং ও ফিডব্যাক নিখুঁতভাবে সমন্বয় করবেন।',
    },
    cosmeticsImpact: {
      en: 'Saves founder time with fast, organized agency communication.',
      bn: 'আপনার মূল্যবান সময় বাঁচায় এবং পুরো কাজের অভিজ্ঞতাকে ঝামেলামুক্ত রাখে।',
    },
    deliverables: {
      en: [
        'Direct WhatsApp & Call Communication Channel',
        'Weekly Milestone Progress Updates',
        'Structured Revision Feedback Coordination',
      ],
      bn: [
        'সরাসরি হোয়াটসঅ্যাপ ও কল কমিউনিকেশন চ্যানেল',
        'সাপ্তাহিক কাজের অগ্রগতির নিয়মিত আপডেট',
        'সুশৃঙ্খল ফিডব্যাক ও রিভিশন সমন্বয়',
      ],
    },
  },
  {
    id: 'delivery-time',
    number: { en: '18', bn: '১৮' },
    pillar: 'guidelines',
    title: { en: 'Delivery Time: 3 Weeks', bn: 'Delivery Time: 3 Weeks (ডেলিভারি সময়: ৩ সপ্তাহ)' },
    badge: { en: '3-Week Timeline', bn: '৩ সপ্তাহে হস্তান্তর' },
    shortDesc: {
      en: 'Structured 3-week launch schedule taking your cosmetics brand from kickoff to complete master files.',
      bn: 'কিক-অফ থেকে চূড়ান্ত মাস্টার ফাইল হস্তান্তর পর্যন্ত সুপরিকল্পিত ৩ সপ্তাহের কর্মপরিকল্পনা।',
    },
    detailDesc: {
      en: 'Predictable milestone pacing across Strategy, Naming, Visual Identity, and your 20-Page Brand & Print Bible so you can plan manufacturing and launch dates confidently.',
      bn: 'স্ট্র্যাটেজি, নামকরণ, লোগো সিস্টেম এবং ২০ পৃষ্ঠার গাইডবুক—প্রতিটি ধাপ নির্ধারিত সময়ে সম্পন্ন করে ৩ সপ্তাহের মধ্যে সম্পূর্ণ প্রজেক্ট বুঝিয়ে দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Lets you align packaging production and marketing launch dates with confidence.',
      bn: 'আপনার প্রোডাক্ট ম্যানুফ্যাকচারিং ও মার্কেটিং লঞ্চের তারিখ নির্ধারণে নিশ্চয়তা দেয়।',
    },
    deliverables: {
      en: [
        'Clear Milestone Delivery Schedule',
        'On-Time Weekly Checkpoints',
        'Complete Master Handover in Week 3',
      ],
      bn: [
        'ধাপে ধাপে সুস্পষ্ট ডেলিভারি শিডিউল',
        'সময়মতো সাপ্তাহিক প্রগ্রেস রিভিউ',
        '৩য় সপ্তাহে সম্পূর্ণ মাস্টার ফাইল হস্তান্তর',
      ],
    },
  },
  {
    id: 'revisions',
    number: { en: '19', bn: '১৯' },
    pillar: 'guidelines',
    title: { en: '4 Rounds of Revision', bn: '4 Rounds of Revision (৪টি রিভিশন রাউন্ড)' },
    badge: { en: 'Upgraded · 4 Cycles', bn: 'আপগ্রেড · ৪ বার পরিমার্জন' },
    shortDesc: {
      en: 'Three comprehensive refinement rounds to fine-tune every detail until it feels unmistakably right.',
      bn: 'আপনার পূর্ণ সন্তুষ্টি নিশ্চিত করতে ডিজাইন ও ডিটেইল নিখুঁত করার ৩টি পূর্ণাঙ্গ রিভিশন সুবিধা।',
    },
    detailDesc: {
      en: 'Across 3 structured revision cycles, we refine naming nuances, logo proportions, color warmth, and guideline spreads based on your consolidated feedback.',
      bn: 'আপনার মতামতের ভিত্তিতে লোগোর সূক্ষ্ম অনুপাত, রঙের উষ্ণতা এবং গাইডবুকের প্রতিটি অংশ ৩টি ধাপে নিখুঁতভাবে পরিমার্জন করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Complete creative peace of mind without rushed sign-offs.',
      bn: 'তাড়াহুড়ো ছাড়া আপনার মনের মতো ব্র্যান্ড আইডেন্টিটি পাওয়ার শতভাগ নিশ্চয়তা।',
    },
    deliverables: {
      en: [
        'Round 01: Structural & Concept Refinement',
        'Round 02: Proportion, Color & Type Polish',
        'Round 03: Final Pre-Handover Perfection',
      ],
      bn: [
        'রাউন্ড ০১: মূল কনসেপ্ট ও গঠন পরিমার্জন',
        'রাউন্ড ০২: অনুপাত, কালার ও ফন্ট ফিনিশিং',
        'রাউন্ড ০৩: চূড়ান্ত হস্তান্তর-পূর্ব ফাইন টিউনিং',
      ],
    },
  },
  {
    id: 'file-support',
    number: { en: '20', bn: '২০' },
    pillar: 'guidelines',
    title: { en: 'File Support – 1 Year', bn: 'File Support – 1 Year (১ বছর ফাইল ব্যাকআপ ও সাপোর্ট)' },
    badge: { en: '12-Month Vault', bn: '১ বছর ক্লাউড সাপোর্ট' },
    shortDesc: {
      en: 'One full year of cloud archive backup, instant file recovery, and printer format assistance.',
      bn: 'প্রজেক্ট হস্তান্তরের পরও দীর্ঘ ১ বছর নিরাপদ ক্লাউড ব্যাকআপ এবং প্রিন্টিং ফরম্যাট সহায়তা।',
    },
    detailDesc: {
      en: 'Need a specific vector format for a box manufacturer months later or misplaced a folder? ZED Studio keeps your entire master brand archive backed up and supported for 12 months free of charge.',
      bn: 'কয়েক মাস পর কোনো ফাইল হারিয়ে গেলে বা প্রিন্টিং প্রেসের জন্য বিশেষ কোনো ফরম্যাট প্রয়োজন হলে ZED Studio পুরো ১ বছর বিনামূল্যে ফাইল ব্যাকআপ ও এক্সপোর্ট সহায়তা প্রদান করবে।',
    },
    cosmeticsImpact: {
      en: 'Protects your brand assets throughout your entire first year of growth.',
      bn: 'লঞ্চ পরবর্তী প্রথম ১ বছর প্রোডাকশন ও প্রিন্টিংয়ে আপনাকে সম্পূর্ণ নিশ্চিন্ত রাখে।',
    },
    deliverables: {
      en: [
        'Organized Cloud Brand Vault (Print, Web & Vector)',
        '12-Month Free File Recovery Guarantee',
        'Printer File Format Export Assistance',
      ],
      bn: [
        'সুবিন্যস্ত ক্লাউড ব্র্যান্ড ভল্ট (প্রিন্ট, ওয়েব ও ভেক্টর ফোল্ডার)',
        '১২ মাস বিনামূল্যে ফাইল রিকভারি গ্যারান্টি',
        'প্রিন্টিং ভেন্ডরের প্রয়োজন অনুযায়ী ফাইল ফরম্যাট সহায়তা',
      ],
    },
  },

  // =========================================================================
  // 8 EXCLUSIVE ZED STUDIO BONUS DELIVERABLES INCLUDED IN 45,000 BDT CORE!
  // =========================================================================
  {
    id: 'industry-analysis',
    number: { en: '21', bn: '২১' },
    pillar: 'strategy',
    isBonus: true,
    title: { en: 'Industry & Competitor Analysis', bn: 'Industry & Competitor Analysis (ইন্ডাস্ট্রি ও কম্পিটিটর বিশ্লেষণ)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Audit of local & global beauty competitors, shelf positioning, and untapped market whitespace.',
      bn: 'দেশি ও বিদেশি প্রতিযোগী বিউটি ব্র্যান্ডের প্যাকেজিং, প্রাইসিং ও বাজারের সুযোগ বিশ্লেষণ।',
    },
    detailDesc: {
      en: 'Included directly in our 45,000 BDT Core Suite—we benchmark 8–10 competing cosmetics brands across packaging design, pricing tiers, and brand messaging so your brand launches in an uncontested sweet spot.',
      bn: 'আমাদের ৪৫,০০০ টাকার মূল প্যাকেজেই সরাসরি অন্তর্ভুক্ত—দেশি ও বিদেশি ৮–১০টি প্রতিযোগী ব্র্যান্ড বিশ্লেষণ করে আপনার ব্র্যান্ডের সেরা অবস্থান নির্ধারণ করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Gives you an unfair competitive edge before spending a single taka on manufacturing.',
      bn: 'প্রোডাক্ট ম্যানুফ্যাকচারিং শুরুর আগেই বাজারে এগিয়ে থাকার সুস্পষ্ট রোডম্যাপ দেয়।',
    },
    deliverables: {
      en: [
        'Audit of 8–10 Local & Aspirational Beauty Competitors',
        'Packaging & Price-Tier Comparison Map',
        'Untapped Market Whitespace Recommendations',
      ],
      bn: [
        '৮–১০টি প্রতিযোগী বিউটি ব্র্যান্ডের পূর্ণাঙ্গ অডিট',
        'প্যাকেজিং ও প্রাইস-টিয়ার তুলনামূলক ম্যাপ',
        'বাজারে আলাদা হওয়ার সুনির্দিষ্ট সুপারিশ',
      ],
    },
  },
  {
    id: 'sound-pronunciation',
    number: { en: '22', bn: '২২' },
    pillar: 'naming',
    isBonus: true,
    title: { en: 'Sound & Pronunciation Testing', bn: 'Sound & Pronunciation Testing (সাউন্ড ও উচ্চারণ টেস্টিং)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Bilingual Bangla/English phonetic clarity, mouthfeel, and word-of-mouth memorability testing.',
      bn: 'বাংলা ও ইংরেজিতে সহজ উচ্চারণ, শ্রুতিমাধুর্য এবং ক্রেতাদের মুখে সহজে ছড়িয়ে পড়ার পরীক্ষা।',
    },
    detailDesc: {
      en: 'If customers hesitate to pronounce a cosmetics brand name, they hesitate to recommend it. We test all shortlisted names for effortless pronunciation across Bangla and English speakers.',
      bn: 'ব্র্যান্ডের নাম উচ্চারণে কঠিন হলে ক্রেতারা তা সহজে মনে রাখতে পারেন না। আমরা বাংলা ও ইংরেজি উভয় ভাষায় নামের সহজ উচ্চারণ ও শ্রুতিমাধুর্য যাচাই করি।',
    },
    cosmeticsImpact: {
      en: 'Boosts organic word-of-mouth referrals and influencer mentions.',
      bn: 'ক্রেতাদের মুখে মুখে ব্র্যান্ডের নাম দ্রুত ছড়িয়ে পড়তে সাহায্য করে।',
    },
    deliverables: {
      en: [
        'Bangla & English Pronunciation Clarity Scorecard',
        'Syllable Rhythm & Verbal Recall Check',
        'Voice-Search & Social Mention Friendliness Test',
      ],
      bn: [
        'বাংলা ও ইংরেজি উচ্চারণ স্পষ্টতা স্কোরকার্ড',
        'শব্দের ছন্দ ও মনে থাকার সক্ষমতা যাচাই',
        'ভয়েস-সার্চ ও সোশ্যাল মেনশন ফ্রেন্ডলি টেস্ট',
      ],
    },
  },
  {
    id: 'social-cover-kit',
    number: { en: '23', bn: '২৩' },
    pillar: 'visual',
    isBonus: true,
    title: { en: 'Social Media Cover & Profile Kit', bn: 'Social Media Cover & Profile Kit (সোশ্যাল কভার ও প্রোফাইল কিট)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Launch-ready Facebook & LinkedIn cover banners, optimized profile avatars, and IG highlight covers.',
      bn: 'ফেসবুক ও লিংকডইন কভার ব্যানার, অপ্টিমাইজড প্রোফাইল আইকন এবং ইনস্টাগ্রাম হাইলাইট কভার।',
    },
    detailDesc: {
      en: 'Launch your digital presence on Day 1 looking like an established international beauty house—complete with pixel-perfect cover banners, circular profile seals, and matching Instagram highlight icons.',
      bn: 'প্রথম দিন থেকেই আপনার ফেসবুক ও ইনস্টাগ্রাম পেজকে আন্তর্জাতিক বিউটি ব্র্যান্ডের মতো সাজাতে পূর্ণাঙ্গ কভার, প্রোফাইল ফ্রেম ও হাইলাইট আইকন দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Builds immediate buyer trust the moment someone visits your Facebook or Instagram page.',
      bn: 'পেজে ভিজিট করা মাত্রই ক্রেতার মনে প্রিমিয়াম আস্থা তৈরি করে।',
    },
    deliverables: {
      en: [
        'Facebook Page & LinkedIn Brand Cover Banners',
        'Optimized Profile Picture Seals (Dark & Light Modes)',
        '6 Custom Instagram Story Highlight Cover Icons',
      ],
      bn: [
        'ফেসবুক পেজ ও লিংকডইন ব্র্যান্ড কভার ব্যানার',
        'অপ্টিমাইজড প্রোফাইল পিকচার সিল (ডার্ক ও লাইট)',
        '৬টি কাস্টম ইনস্টাগ্রাম হাইলাইট কভার আইকন',
      ],
    },
  },
  {
    id: 'color-shade-architecture',
    number: { en: '24', bn: '২৪' },
    pillar: 'visual',
    isBonus: true,
    visualId: 'visual-moodboard',
    title: { en: 'Cosmetic Color & Shade Architecture', bn: 'Cosmetic Color & Shade Architecture (কসমেটিক কালার ও শেড সিস্টেম)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Dedicated primary, neutral, metallic, and SKU differentiation color palette in Pantone, CMYK & HEX.',
      bn: 'প্রাইমারি, নিউট্রাল, মেটালিক এবং আলাদা আলাদা প্রোডাক্টের জন্য Pantone, CMYK ও HEX কালার সিস্টেম।',
    },
    detailDesc: {
      en: 'Beyond basic hex codes, we engineer a cosmetics color hierarchy—separating core house colors from SKU accent shades so serums, creams, and cleansers look cohesive yet distinct.',
      bn: 'সিরাম, ক্রিম ও ক্লিনজারের আলাদা শেড বজায় রেখে পুরো ব্র্যান্ডের একীভূত Pantone, CMYK ও HEX কালার সিস্টেম তৈরি করা হয়।',
    },
    cosmeticsImpact: {
      en: 'Prevents color mismatch between digital ads and physical printed cartons.',
      bn: 'অনলাইন বিজ্ঞাপন ও প্রিন্টেড বক্সের রঙের অমিল পুরোপুরি দূর করে।',
    },
    deliverables: {
      en: [
        'Primary, Neutral & Foil Accent Palette',
        'Calibrated Pantone Coated/Uncoated + CMYK + HEX Codes',
        'Multi-SKU Color Coding Rules',
      ],
      bn: [
        'প্রাইমারি, নিউট্রাল ও ফয়েল অ্যাকসেন্ট প্যালেট',
        'Pantone, CMYK, RGB ও HEX কালার ফর্মুলা',
        'একাধিক প্রোডাক্টের কালার কোডিং গাইড',
      ],
    },
  },
  {
    id: 'brand-pattern-system',
    number: { en: '25', bn: '২৫' },
    pillar: 'visual',
    isBonus: true,
    visualId: 'responsive-logo-system',
    title: { en: 'Brand Pattern & Monogram Texture', bn: 'Brand Pattern & Monogram Texture (ব্র্যান্ড প্যাটার্ন ও মনোগ্রাম)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Bespoke seamless monogram/botanical pattern for inner boxes, tissue wraps, shopping bags, and stories.',
      bn: 'বক্সের ভেতর, টিস্যু পেপার, শপিং ব্যাগ ও সোশ্যাল ব্যাকগ্রাউন্ডের জন্য কাস্টম মনোগ্রাম প্যাটার্ন।',
    },
    detailDesc: {
      en: 'Luxury beauty houses are recognized even before you read their logo thanks to their signature pattern. We design a seamless vector pattern derived from your brand crest.',
      bn: 'লোগো না পড়েও যেন আপনার ব্র্যান্ড চেনা যায়, সেজন্য লোগোর জ্যামিতি থেকে তৈরি কাস্টম সিমলেস ভেক্টর প্যাটার্ন তৈরি করে দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Instantly elevates unboxing tissue paper, bag interiors, and campaign backdrops.',
      bn: 'আনবক্সিং টিস্যু পেপার ও বক্সের ভেতরের অংশকে দারুণ অভিজাত করে তোলে।',
    },
    deliverables: {
      en: [
        'Seamless Repeating Vector Monogram / Botanical Pattern',
        'Light, Dark & Subtle Watermark Pattern Exports',
        'Ready-to-Print Tile for Tissue Paper & Box Interiors',
      ],
      bn: [
        'সিমলেস রিপিটিং ভেক্টর মনোগ্রাম/বোটানিক্যাল প্যাটার্ন',
        'লাইট, ডার্ক ও ওয়াটারমার্ক ফাইল এক্সপোর্ট',
        'টিস্যু পেপার ও বক্সের ভেতরের প্রিন্ট-রেডি টাইল',
      ],
    },
  },
  {
    id: 'hero-3d-mockup',
    number: { en: '26', bn: '২৬' },
    pillar: 'visual',
    isBonus: true,
    visualId: 'renders-3d',
    previewImage: 'images/cosmetics-hero.jpg',
    title: { en: 'Hero Product 3D Packaging Mockup', bn: 'Hero Product 3D Mockup (হিরো প্রোডাক্ট ৩ডি মকআপ)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: '1 photorealistic studio mockup of your new identity applied onto a hero bottle/jar and rigid box.',
      bn: 'আপনার নতুন ব্র্যান্ড লোগোসহ ১টি ফটোরিয়ালিস্টিক বোতল/জার ও বক্সের স্টুডিও মকআপ।',
    },
    detailDesc: {
      en: 'See your finished cosmetics brand in real life immediately—we deliver a high-resolution hero packaging mockup ready for investor decks, coming-soon posts, and pre-launch buzz.',
      bn: 'প্রোডাক্ট প্রিন্ট হওয়ার আগেই প্রি-লঞ্চ টিজার ও প্রেজেন্টেশনে ব্যবহারের জন্য আপনার ব্র্যান্ডের ১টি হাই-রেজোলিউশন হিরো মকআপ দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Lets you start building pre-launch hype on social media right after handover.',
      bn: 'হ্যান্ডওভারের পরপরই সোশ্যাল মিডিয়ায় প্রি-লঞ্চ মার্কেটিং শুরু করা যায়।',
    },
    deliverables: {
      en: [
        '1 High-Resolution Hero Bottle/Jar + Carton Mockup',
        'Editorial Lighting Composition Ready for Social & Web',
      ],
      bn: [
        '১টি হাই-রেজোলিউশন হিরো বোতল/জার ও বক্স মকআপ',
        'সোশ্যাল মিডিয়া ও ওয়েবসাইটে ব্যবহারের উপযোগী ফাইল',
      ],
    },
  },
  {
    id: 'packaging-inci-structure',
    number: { en: '27', bn: '২৭' },
    pillar: 'guidelines',
    isBonus: true,
    visualId: 'typography-system',
    title: { en: 'Packaging Copy & INCI Label Guide', bn: 'Packaging Copy & INCI Guide (প্যাকেজিং কপি ও লেবেল স্ট্রাকচার)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Front-of-pack claim hierarchy and back-of-pack INCI ingredients, directions, and net-weight layout guide.',
      bn: 'প্রোডাক্টের সামনের তথ্য ও পেছনের উপাদান তালিকা (INCI), ব্যবহারবিধি ও ওজন সাজানোর পূর্ণাঙ্গ লেআউট।',
    },
    detailDesc: {
      en: 'Cosmetics packaging has strict visual hierarchy requirements. We provide a structured label layout blueprint covering product name, key actives, directions, warnings, PAO symbol (12M), and volume.',
      bn: 'কসমেটিকস লেবেলের সামনে মূল উপাদান এবং পেছনে ব্যবহারবিধি, সতর্কতা, PAO সিম্বল (12M) ও ওজন কীভাবে সাজাতে হবে তার সুস্পষ্ট টেমপ্লেট গাইড।',
    },
    cosmeticsImpact: {
      en: 'Makes your bottles look genuinely clinical, compliant, and export-ready.',
      bn: 'আপনার প্রোডাক্টকে আন্তর্জাতিক ও এক্সপোর্ট-মানের প্রফেশনাল লুক দেয়।',
    },
    deliverables: {
      en: [
        'Front-of-Pack Product Name & Claim Hierarchy Template',
        'Back-of-Pack INCI Ingredients, Usage & PAO Icon Layout',
      ],
      bn: [
        'ফ্রন্ট লেবেল হায়ারার্কি ও ক্লেইম লেআউট টেমপ্লেট',
        'ব্যাক লেবেল ইনগ্রেডিয়েন্ট (INCI), ব্যবহারবিধি ও PAO আইকন গাইড',
      ],
    },
  },
  {
    id: 'thankyou-stationery',
    number: { en: '28', bn: '২৮' },
    pillar: 'guidelines',
    isBonus: true,
    visualId: 'pr-unboxing-kit',
    title: { en: 'Thank-You Card & Branded Stationery', bn: 'Thank-You Card & Stationery (থ্যাংক-ইউ কার্ড ও বিজনেস কার্ড)' },
    badge: { en: 'Bonus Included', bn: 'বোনাস অন্তর্ভুক্ত' },
    shortDesc: {
      en: 'Print-ready luxury unboxing thank-you insert card and founder business card matching your new identity.',
      bn: 'ক্রেতাদের জন্য লাক্সারি আনবক্সিং থ্যাংক-ইউ কার্ড এবং ফাউন্ডারের বিজনেস কার্ডের প্রিন্ট-রেডি ডিজাইন।',
    },
    detailDesc: {
      en: 'Every order shipped in Bangladesh creates a memorable unboxing moment. We design a double-sided customer thank-you card (with QR/review prompt) plus a refined brand business card.',
      bn: 'প্রতিটি ডেলিভারি বক্সের ভেতরে দেওয়ার জন্য কিউআর কোডসহ ডাবল-সাইডেড থ্যাংক-ইউ কার্ড এবং ব্র্যান্ডের অফিসিয়াল বিজনেস কার্ড ডিজাইন করে দেওয়া হয়।',
    },
    cosmeticsImpact: {
      en: 'Encourages repeat orders, Instagram unboxing stories, and customer reviews.',
      bn: 'ক্রেতাদের আনবক্সিং রিভিউ ও রিপিট অর্ডার বাড়াতে সরাসরি কাজ করে।',
    },
    deliverables: {
      en: [
        'Double-Sided Luxury Customer Thank-You Insert Card (Print-Ready)',
        'Official Brand Founder Business Card Design (CMYK + Bleed)',
      ],
      bn: [
        'ডাবল-সাইডেড কাস্টমার থ্যাংক-ইউ কার্ড (প্রিন্ট-রেডি)',
        'অফিসিয়াল ব্র্যান্ড বিজনেস কার্ড ডিজাইন (CMYK + ব্লিডসহ)',
      ],
    },
  },
];

export const OPTIONAL_ADDONS = [
  {
    id: 'packaging-3sku',
    code: 'ADD-01',
    title: {
      en: 'Primary Packaging & Box Dieline Design (3 Hero SKUs)',
      bn: 'প্রোডাক্ট প্যাকেজিং ও বক্স ডাইলাইন ডিজাইন (৩টি প্রোডাক্ট)',
    },
    category: { en: 'Packaging Design', bn: 'প্যাকেজিং ডিজাইন' },
    priceBDT: 18000,
    extraWeeks: 2,
    popular: true,
    shortDesc: {
      en: 'Print-ready outer carton dielines + inner bottle/jar wrap labels for your first 3 cosmetic products.',
      bn: 'আপনার প্রথম ৩টি কসমেটিকস পণ্যের বাইরের বক্স ডাইলাইন এবং বোতল/জারের প্রিন্ট-রেডি লেবেল ডিজাইন।',
    },
    includedItems: {
      en: [
        'Custom Outer Carton Artwork & Dielines for 3 SKUs',
        'Inner Bottle / Jar / Tube Labels (INCI, Barcode, Directions)',
        'Press-Ready CMYK + Foil Separation Master Files',
      ],
      bn: [
        '৩টি প্রোডাক্টের কাস্টম আউটার বক্স ও ডাইলাইন ডিজাইন',
        'বোতল, জার বা টিউবের মূল লেবেল ডিজাইন (উপাদান ও বারকোডসহ)',
        'প্রিন্টিং প্রেসের জন্য সম্পূর্ণ প্রস্তুত CMYK ও ফয়েল ফাইল',
      ],
    },
  },
  {
    id: 'renders-3d',
    code: 'ADD-02',
    title: {
      en: '3D Photorealistic Product Render Pack (3 SKUs)',
      bn: '৩ডি ফটোরিয়ালিস্টিক প্রোডাক্ট রেন্ডার প্যাক (৩টি প্রোডাক্ট)',
    },
    category: { en: '3D Studio Visuals', bn: '৩ডি ভিজ্যুয়াল' },
    priceBDT: 12000,
    extraWeeks: 1,
    popular: true,
    shortDesc: {
      en: 'Full 4K studio-lit 3D renders of your bottles, jars, and boxes for website & ads before factory printing.',
      bn: 'ফ্যাক্টরি প্রিন্টিং শেষ হওয়ার আগেই ওয়েবসাইট ও প্রি-অর্ডার বিজ্ঞাপনের জন্য 4K ৩ডি প্রোডাক্ট রেন্ডার প্যাক।',
    },
    includedItems: {
      en: [
        'Custom 3D Bottle, Jar & Carton Modeling (Up to 3 SKUs)',
        '6 Studio 4K E-Commerce Product Renders',
        '3 Luxury Hero Group Lifestyle Scenes',
      ],
      bn: [
        '৩টি প্রোডাক্টের কাস্টম ৩ডি মডেলিং ও টেক্সচারিং',
        '৬টি 4K ই-কমার্স স্টুডিও রেন্ডার ইমেজ',
        '৩টি লাক্সারি গ্রুপ হিরো ক্যাম্পেইন ভিজ্যুয়াল',
      ],
    },
  },
  {
    id: 'pr-unboxing-kit',
    code: 'ADD-03',
    title: {
      en: 'Luxury PR & Influencer Unboxing Kit Design',
      bn: 'লাক্সারি পিআর (PR) ও ইনফ্লুয়েন্সার আনবক্সিং কিট ডিজাইন',
    },
    category: { en: 'PR & Unboxing', bn: 'আনবক্সিং অভিজ্ঞতা' },
    priceBDT: 10000,
    extraWeeks: 1,
    popular: false,
    shortDesc: {
      en: 'Rigid magnetic PR box, branded monogram tissue wrap, founder note card, and custom seal sticker.',
      bn: 'ইনফ্লুয়েন্সার ও ভিআইপি ক্রেতাদের জন্য ম্যাগনেটিক পিআর বক্স, মনোগ্রাম টিস্যু র‍্যাপ ও সিল স্টিকার।',
    },
    includedItems: {
      en: [
        'Rigid Magnetic PR Mailer Box Design',
        'Custom Monogram Tissue Paper + Tamper Seal Sticker',
        'Influencer Campaign Card & Shade Swatch Insert',
      ],
      bn: [
        'রিজিড ম্যাগনেটিক পিআর বক্স ডিজাইন',
        'মনোগ্রাম টিস্যু পেপার প্যাটার্ন ও সিল স্টিকার',
        'ইনফ্লুয়েন্সার ক্যাম্পেইন ও শেড সোয়াচ কার্ড',
      ],
    },
  },
  {
    id: 'motion-reel-pack',
    code: 'ADD-04',
    title: {
      en: 'Animated Logo Reveal & Launch Reel Pack',
      bn: 'অ্যানিমেটেড লোগো রিভিল ও লঞ্চ রিলস প্যাক',
    },
    category: { en: 'Motion Video', bn: 'মোশন ভিডিও' },
    priceBDT: 14000,
    extraWeeks: 1,
    popular: false,
    shortDesc: {
      en: 'Bespoke luxury logo animation + 4 vertical (9:16) motion teaser videos for Reels & TikTok.',
      bn: 'সাউন্ড ডিজাইনসহ লাক্সারি লোগো অ্যানিমেশন এবং রিলস ও টিকটকের জন্য ৪টি মোশন টিজার ভিডিও।',
    },
    includedItems: {
      en: [
        '5-Second Luxury Logo Motion Intro/Outro',
        '4 Vertical Launch Teaser Videos (Reels / TikTok)',
        'Transparent Video Watermark Bumper',
      ],
      bn: [
        '৫ সেকেন্ডের প্রিমিয়াম লোগো অ্যানিমেশন ভিডিও',
        '৪টি ভার্টিক্যাল (9:16) লঞ্চ টিজার মোশন ভিডিও',
        'ভিডিওতে ব্যবহারের ট্রান্সপারেন্ট লোগো ওভারলে',
      ],
    },
  },
  {
    id: 'social-launch-templates',
    code: 'ADD-05',
    title: {
      en: 'Social Media Launch Campaign Pack (15 Templates)',
      bn: 'সোশ্যাল মিডিয়া লঞ্চ ক্যাম্পেইন প্যাক (১৫টি টেমপ্লেট)',
    },
    category: { en: 'Digital Launch', bn: 'ডিজিটাল লঞ্চ' },
    priceBDT: 8500,
    extraWeeks: 1,
    popular: false,
    shortDesc: {
      en: '15 editable Instagram/Facebook feed posts, carousel frames, and story templates for launch month.',
      bn: 'লঞ্চ মাসের জন্য ১৫টি এডিটেবল ইনস্টাগ্রাম/ফেসবুক পোস্ট, ক্যারোসেল ও স্টোরি টেমপ্লেট।',
    },
    includedItems: {
      en: [
        '9 Cohesive Launch Grid & Carousel Templates',
        '6 Vertical Story & Offer Frames (Canva / Figma / PSD)',
        'Launch-Week Content Layout Guide',
      ],
      bn: [
        '৯টি লঞ্চ গ্রিড ও ক্যারোসেল ডিজাইন টেমপ্লেট',
        '৬টি ভার্টিক্যাল স্টোরি ও অফার ফ্রেম',
        'লঞ্চ-উইক কন্টেন্ট লেআউট গাইড',
      ],
    },
  },
  {
    id: 'ecommerce-storefront',
    code: 'ADD-06',
    title: {
      en: 'Cosmetics E-Commerce Website / Online Store',
      bn: 'কসমেটিকস ই-কমার্স ওয়েবসাইট / অনলাইন স্টোর',
    },
    category: { en: 'Web & Storefront', bn: 'ই-কমার্স ওয়েবসাইট' },
    priceBDT: 35000,
    extraWeeks: 3,
    popular: true,
    shortDesc: {
      en: 'Mobile-first beauty online store with skin-concern filtering, ingredient showcase, and bKash/Nagad/COD checkout.',
      bn: 'মোবাইল-বান্ধব প্রিমিয়াম বিউটি ই-কমার্স ওয়েবসাইট—বিকাশ, নগদ, কার্ড ও ক্যাশ-অন-ডেলিভারি সুবিধাসহ।',
    },
    includedItems: {
      en: [
        'Custom Cosmetics Home, Shop, Product & Story Pages',
        'Ingredient Spotlight, Routine Bundles & Reviews UI',
        'Order Dashboard + bKash / Nagad / SSLCommerz / COD Setup',
      ],
      bn: [
        'কাস্টম হোম, শপ, প্রোডাক্ট ডিটেইল ও ব্র্যান্ড স্টোরি পেজ',
        'ইনগ্রেডিয়েন্ট হাইলাইট, বান্ডেল অফার ও রিভিউ সেকশন',
        'অর্ডার ম্যানেজমেন্ট প্যানেল + বিকাশ/নগদ/SSLCommerz ও COD সেটআপ',
      ],
    },
  },
];

export const PACKAGE_PRESETS = [
  {
    id: 'foundation',
    name: { en: 'Foundation Launch', bn: 'ফাউন্ডেশন লঞ্চ (মূল প্যাকেজ)' },
    subtitle: { en: 'Official Core Quotation', bn: 'অফিসিয়াল মূল কোটেশন' },
    badge: { en: 'Core Quotation · 45,000 BDT', bn: 'মূল কোটেশন · ৪৫,০০০ টাকা' },
    addonIds: [],
    description: {
      en: 'Complete 20-point Cosmetics Brand Launching package—Strategy, 5 Name Concepts, 4-Stage Responsive Logo, 20-Page Brand Book & Print Materials Guide.',
      bn: 'কসমেটিকস ব্র্যান্ড লঞ্চিংয়ের পূর্ণাঙ্গ ২০টি মূল ডেলিভারেবল—স্ট্র্যাটেজি, ৫টি নাম, ৪-ধাপের লোগো, ২০ পৃষ্ঠার ব্র্যান্ড বুক ও প্রিন্টিং গাইড।',
    },
    highlight: false,
  },
  {
    id: 'signature',
    name: { en: 'Signature Beauty Suite', bn: 'সিগনেচার বিউটি স্যুইট' },
    subtitle: { en: 'Identity + 3-SKU Packaging + Social Kit', bn: 'ব্র্যান্ডিং + ৩টি প্যাকেজিং + সোশ্যাল কিট' },
    badge: { en: 'Most Popular Choice', bn: 'সবচেয়ে জনপ্রিয় প্যাকেজ' },
    addonIds: ['industry-analysis', 'packaging-3sku', 'social-cover-kit'],
    description: {
      en: 'Everything in Core (45,000 BDT) PLUS Competitor Analysis, Print-Ready Packaging for 3 Products, and your Social Media Launch Visual Kit.',
      bn: 'মূল ২০টি বিষয়ের সাথে যুক্ত থাকছে কম্পিটিটর অ্যানালাইসিস, ৩টি প্রোডাক্টের পূর্ণাঙ্গ বক্স ও লেবেল ডিজাইন এবং সোশ্যাল মিডিয়া লঞ্চ কিট।',
    },
    highlight: true,
  },
  {
    id: 'flagship',
    name: { en: 'Omnichannel Flagship', bn: 'অমনিচ্যানেল ফ্ল্যাগশিপ স্যুইট' },
    subtitle: { en: 'Full Brand, Packaging, 3D, PR & Website', bn: 'ব্র্যান্ড + প্যাকেজিং + ৩ডি + ওয়েবসাইট' },
    badge: { en: 'Complete Turnkey Brand', bn: 'সম্পূর্ণ রেডি-টু-সেল ব্র্যান্ড' },
    addonIds: [
      'industry-analysis',
      'sound-pronunciation',
      'social-cover-kit',
      'packaging-3sku',
      'renders-3d',
      'pr-unboxing-kit',
      'ecommerce-storefront',
    ],
    description: {
      en: 'Our ultimate beauty launch suite: Strategy, Naming, Identity, 3-SKU Packaging, 4K 3D Renders, Influencer PR Box, and a live E-Commerce Store.',
      bn: 'শূন্য থেকে পূর্ণাঙ্গ ব্র্যান্ড ও সেলস সিস্টেম: ব্র্যান্ডিং, প্যাকেজিং, 4K ৩ডি রেন্ডার, পিআর বক্স এবং সম্পূর্ণ ই-কমার্স ওয়েবসাইট।',
    },
    highlight: false,
  },
];
