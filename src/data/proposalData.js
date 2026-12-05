export const AGENCY_INFO = {
  name: 'ZED Studio',
  tagline: 'Brand Architecture, Identity & Luxury Packaging Studio',
  proposalCode: 'ZED-PROP-2026-COSM',
  projectTitle: 'Cosmetics Brand Launching',
  basePriceBDT: 40000,
  currency: 'BDT',
  deliveryWeeks: 6,
  revisionRounds: 3,
  strategySessions: 5,
  fileSupportYears: 1,
  guidelinePages: 20,
};

export const PILLARS = [
  {
    id: 'all',
    label: 'All 20 Core Deliverables',
    shortLabel: 'All (20)',
    accent: '#FFC800',
  },
  {
    id: 'strategy',
    label: '01 · Brand Strategy',
    shortLabel: 'Strategy',
    accent: '#FFC800',
    summary: 'Market positioning, creative discovery, buyer psychology, and 5 executive strategy sessions.',
  },
  {
    id: 'naming',
    label: '02 · Naming & Verbal Identity',
    shortLabel: 'Naming & Story',
    accent: '#E5B869',
    summary: '5 distinct brand name concepts, origin storytelling, taglines, future sub-line scalability, and domain checks.',
  },
  {
    id: 'visual',
    label: '03 · Visual & Logo System',
    shortLabel: 'Visual Identity',
    accent: '#D49A89',
    summary: 'Art direction moodboards, 4-stage responsive logo architecture, bottle/box placement tests, and typography.',
  },
  {
    id: 'guidelines',
    label: '04 · Brand Book, Print & Care',
    shortLabel: 'Print & Support',
    accent: '#A3B18A',
    summary: '20-page visual brand bible, printing materials & foil specs, dedicated manager, 3 revisions, and 1-year file care.',
  },
];

export const CORE_DELIVERABLES = [
  // PILLAR 1: STRATEGY
  {
    id: 'positioning-strategy',
    number: '01',
    pillar: 'strategy',
    title: 'Brand Positioning Strategy',
    badge: 'Foundation',
    shortDesc: 'Carving an unmistakable, high-margin market position in the beauty & skincare landscape.',
    detailDesc:
      'In cosmetics, customers buy trust, ritual, and aspiration before they ever test a formula. We define your exact market territory—balancing clinical efficacy, clean botanical luxury, or bold editorial glamour—so your brand stands apart on both physical shelves and social feeds.',
    cosmeticsImpact: 'Prevents your brand from looking generic and justifies premium retail pricing from Day 1.',
    deliverables: [
      'Market Positioning Matrix (Luxury vs. Clinical vs. Clean Beauty)',
      'Unique Value Proposition (UVP) & Brand Promise Statement',
      'Shelf & Digital Differentiation Blueprint',
      'Emotional vs. Functional Benefit Architecture',
    ],
  },
  {
    id: 'mind-mapping',
    number: '02',
    pillar: 'strategy',
    title: 'Mind Mapping Session',
    badge: 'Interactive Workshop',
    shortDesc: 'Collaborative visual ideation unpacking your vision, hero ingredients, textures, and sensory world.',
    detailDesc:
      'A structured creative workshop with ZED Studio where we translate abstract founder ideas—botanical actives, skin rituals, cultural inspirations, and textures—into concrete creative territories before naming or sketching begins.',
    cosmeticsImpact: 'Aligns founders and designers early so every creative decision feels authentic to your product line.',
    deliverables: [
      'Live Collaborative Discovery & Ideation Board',
      'Sensory, Ingredient & Ritual Keyword Clusters',
      '3 Distinct Creative Territory Directions',
    ],
  },
  {
    id: 'audience-persona',
    number: '03',
    pillar: 'strategy',
    title: 'Audience Persona',
    badge: 'Consumer Psychology',
    shortDesc: 'In-depth beauty buyer profiles mapping skincare concerns, shopping habits, and purchase triggers.',
    detailDesc:
      'We build realistic, actionable customer personas tailored to the cosmetics market—examining age, skin concerns, shade preferences, beauty spending habits, influencer trust triggers, and unboxing expectations.',
    cosmeticsImpact: 'Ensures your naming, tone, and visual aesthetic speak directly to the buyers most likely to repurchase.',
    deliverables: [
      'Primary & Secondary Beauty Buyer Personas',
      'Purchase Motivations, Objections & Trust Signals',
      'Social Discovery & Reorder Behavior Map',
    ],
  },
  {
    id: 'brand-personality',
    number: '04',
    pillar: 'strategy',
    title: 'Brand Personality Development',
    badge: 'Archetype & Voice',
    shortDesc: 'Defining how your cosmetics brand speaks, feels, and behaves across packaging and campaigns.',
    detailDesc:
      'Whether your brand whispers quiet Parisian apothecary luxury or radiates bold Gen-Z glow energy, we codify your Brand Archetype, character traits, tone-of-voice sliders, and copywriting vocabulary.',
    cosmeticsImpact: 'Creates cohesive brand charisma across box copy, Instagram captions, and customer care.',
    deliverables: [
      'Core & Secondary Brand Archetype Profile',
      'Voice & Tone Spectrum (e.g., Clinical ↔ Poetic)',
      'Signature Brand Vocabulary ("Words We Use / Avoid")',
    ],
  },
  {
    id: 'strategy-sessions',
    number: '05',
    pillar: 'strategy',
    title: 'Strategy Session – 5',
    badge: '5 Live Milestones',
    shortDesc: 'Five structured executive consultation & alignment sessions guiding every stage of your 6-week launch.',
    detailDesc:
      'Rather than disappearing and returning weeks later, ZED Studio hosts 5 dedicated strategic sessions across Discovery, Naming Selection, Moodboard Approval, Visual Identity Presentation, and Final Production Handover.',
    cosmeticsImpact: 'Eliminates guesswork and keeps you in full creative control at every pivotal milestone.',
    deliverables: [
      'Session 01: Brand Vision, Product Lineup & Mind Mapping',
      'Session 02: Positioning Strategy & Naming Presentation',
      'Session 03: Visual Moodboard & Art Direction Alignment',
      'Session 04: Responsive Logo System & Placement Review',
      'Session 05: 20-Page Brand Book & Print Production Walkthrough',
    ],
  },

  // PILLAR 2: NAMING & VERBAL
  {
    id: 'name-options',
    number: '06',
    pillar: 'naming',
    title: 'Name Options – 5',
    badge: '5 Curated Concepts',
    shortDesc: 'Five original, memorable, cosmetics-ready brand name candidates crafted across strategic angles.',
    detailDesc:
      'Our naming specialists develop 5 distinct, high-recall brand name candidates—ranging from evocative botanical/scientific roots and timeless European elegance to modern minimalist single-word marks.',
    cosmeticsImpact: 'Gives you 5 vetted, presentation-ready names sculpted specifically to look iconic on cosmetic bottles.',
    deliverables: [
      '5 Curated Brand Name Directions (Evocative, Botanical, Modern, Heritage, Abstract)',
      'Visual Wordmark Balance Assessment (Letterform Symmetry for Bottles)',
      'Initial Local & Social Distinctiveness Screening',
    ],
  },
  {
    id: 'name-meaning-story',
    number: '07',
    pillar: 'naming',
    title: 'Name Meaning & Story',
    badge: 'Brand Narrative',
    shortDesc: 'Rich etymology, emotional origin story, and packaging-ready manifesto for each shortlisted name.',
    detailDesc:
      'Every iconic beauty house has an unforgettable story. For your chosen name, we craft the linguistic meaning, philosophical narrative, and concise packaging story ready for outer cartons, press kits, and your website.',
    cosmeticsImpact: 'Turns a simple product purchase into an emotional ritual customers love sharing.',
    deliverables: [
      'Linguistic Origin & Etymology Breakdown',
      'Full Brand Origin Story (Website & PR Ready)',
      'Short Packaging Box Story Copy (50-Word & 25-Word Cuts)',
    ],
  },
  {
    id: 'future-prospects',
    number: '08',
    pillar: 'naming',
    title: 'Future Prospects',
    badge: 'Scalability Architecture',
    shortDesc: 'Future-proofing your brand architecture so you can expand into new beauty categories effortlessly.',
    detailDesc:
      'A mistake many new beauty brands make is choosing a name or visual lockup that traps them in a single product (e.g., only lipsticks or only face oils). We map how your brand name and sub-line naming scale across Skincare, Color Cosmetics, Haircare, Body, and Fragrance.',
    cosmeticsImpact: 'Protects your brand equity as you grow from 3 launch SKUs to 50+ products over the next 5 years.',
    deliverables: [
      'Multi-Category Brand Extension Architecture',
      'Product Sub-Line & Collection Naming Convention',
      '3-Year SKU Expansion Compatibility Blueprint',
    ],
  },
  {
    id: 'tagline-ideas',
    number: '09',
    pillar: 'naming',
    title: '3 Tagline Ideas',
    badge: '3 Signature Lines',
    shortDesc: 'Three evocative, high-memorability taglines engineered for campaign headlines and box interiors.',
    detailDesc:
      'Distilling your entire positioning into 3–6 unforgettable words. We present 3 distinct tagline options—covering skin philosophy, radiant confidence, and sensory luxury.',
    cosmeticsImpact: 'Delivers an instant verbal hook for social bios, ad campaigns, and inner-box unboxing moments.',
    deliverables: [
      'Option A: Benefit & Skin-Transformation Focused Tagline',
      'Option B: Emotional & Lifestyle Ritual Tagline',
      'Option C: Minimalist Editorial Prestige Tagline',
    ],
  },
  {
    id: 'domain-availability',
    number: '10',
    pillar: 'naming',
    title: 'Domain Availability Check',
    badge: 'Digital Readiness',
    shortDesc: 'Verification of clean web domains and social media handle pathways for every proposed brand name.',
    detailDesc:
      'Every name among our 5 presented options is pre-screened for practical digital ownership—checking `.com`, `.beauty`, `.skin`, `.co`, and `.com.bd` extensions alongside clean handle modifiers for Instagram, Facebook, and TikTok.',
    cosmeticsImpact: 'Saves you from falling in love with a brand name you cannot launch online.',
    deliverables: [
      'Primary TLD Check (.com, .beauty, .skin, .com.bd)',
      'Clean Prefix/Suffix Domain Alternatives (e.g., shopbrand.com, brandbeauty.com)',
      'Instagram, Facebook & TikTok Handle Availability Snapshot',
    ],
  },

  // PILLAR 3: VISUAL IDENTITY
  {
    id: 'visual-moodboard',
    number: '11',
    pillar: 'visual',
    title: 'Visual Moodboard',
    badge: 'Art Direction',
    shortDesc: 'Curated sensory & aesthetic boards setting your lighting, color psychology, textures, and packaging vibe.',
    detailDesc:
      'Before designing logos, we establish the complete visual universe of your cosmetics brand—materiality (frosted glass, travertine, brushed gold, soft matte), botanical/clinical photography mood, lighting temperature, and color harmony.',
    cosmeticsImpact: 'Guarantees complete visual alignment between your expectations and our design execution.',
    deliverables: [
      'Comprehensive Visual Direction Moodboard',
      'Color Psychology & Cosmetic Tone Exploration',
      'Packaging Material, Texture & Photography Reference Sheet',
    ],
  },
  {
    id: 'responsive-logo-system',
    number: '12',
    pillar: 'visual',
    title: 'Responsive Logo System – 4',
    badge: '4-Stage Architecture',
    shortDesc: 'A complete 4-tier logo suite engineered to scale from retail billboards down to 10mm lipstick caps.',
    detailDesc:
      'A single logo fails on tiny cosmetic vessels. We craft a 4-variation Responsive Logo System: Primary Horizontal/Master Lockup, Secondary Stacked Lockup, Standalone Brand Monogram/Crest, and Micro Digital/Emboss Stamp.',
    cosmeticsImpact: 'Ensures razor-sharp legibility whether hot-foiled on a tiny serum collar or displayed on an e-commerce banner.',
    deliverables: [
      '01 · Primary Master Wordmark + Symbol Lockup',
      '02 · Secondary Stacked Lockup (Jars & Square Cartons)',
      '03 · Brand Monogram / Crest (Dropper Caps & Tubes)',
      '04 · Micro Icon / Stamp (Social Avatars & Blind Embossing)',
      'Vector Master Files (AI, EPS, SVG, PDF) + High-Res PNGs',
    ],
  },
  {
    id: 'logo-placement-experiment',
    number: '13',
    pillar: 'visual',
    title: 'Logo Placement Experiment',
    badge: 'Real-World Stress Test',
    shortDesc: 'Rigorous testing of logo proportions, curvature distortion, and contrast across real cosmetic containers.',
    detailDesc:
      'Cylindrical bottles warp wide logos, and translucent serums shift label contrast. We run dedicated placement experiments across dropper bottles, jars, squeeze tubes, outer cartons, and lifestyle imagery to lock exact sizing and clear-space rules.',
    cosmeticsImpact: 'Eliminates costly packaging reprints caused by unreadable or poorly proportioned logos on curved bottles.',
    deliverables: [
      'Curved Cylinder vs. Flat Carton Proportion Study',
      'Foil, Emboss, Dark-on-Light & Light-on-Dark Contrast Tests',
      'Exact Minimum Print Size Specifications (in millimeters & pixels)',
    ],
  },
  {
    id: 'typography-system',
    number: '14',
    pillar: 'visual',
    title: 'Typography System',
    badge: 'Editorial Hierarchy',
    shortDesc: 'Paired display, body, and technical INCI/ingredient typography engineered for beauty packaging.',
    detailDesc:
      'Cosmetics packaging demands both high-fashion allure on the front panel and ultra-clean legibility for 6pt ingredient lists (INCI), directions, and volume markings (`30 ml / 1.0 fl. oz.`) on the back panel.',
    cosmeticsImpact: 'Balances luxury shelf appeal with effortless clinical readability on small labels.',
    deliverables: [
      'Primary Display Typeface (Headlines & Product Names)',
      'Secondary Clean Sans/Editorial Typeface (Benefits & Web UI)',
      'Micro-Legibility Spec for Ingredients (INCI) & Net Weight Marks',
      'Font Hierarchy, Kerning, Tracking & Licensing Guide',
    ],
  },

  // PILLAR 4: GUIDELINES, PRINT & SUPPORT
  {
    id: 'visual-brand-guideline',
    number: '15',
    pillar: 'guidelines',
    title: 'Visual Brand Guideline (20 Pages)',
    badge: '20-Page Master Bible',
    shortDesc: 'An exhaustive 20-page brand manual empowering any designer, marketer, or printer to stay 100% on-brand.',
    detailDesc:
      'Your brand’s single source of truth. Across 20 art-directed pages, we document your positioning, story, 4-stage logo rules, clear-space geometry, misuse examples, HEX/RGB/CMYK/Pantone color palettes, typography scales, photography direction, and application rules.',
    cosmeticsImpact: 'Protects your brand consistency across future agencies, social media teams, and packaging factories.',
    deliverables: [
      '20-Page Art-Directed PDF Brand Bible (Print & Screen Editions)',
      'Logo Construction Grids, Clear-Space & Do/Don’t Rules',
      'Complete Color System (HEX, RGB, CMYK & Pantone Coated/Uncoated)',
      'Photography, Lighting & Layout Composition Guidelines',
    ],
  },
  {
    id: 'printing-materials-guideline',
    number: '16',
    pillar: 'guidelines',
    title: 'Printing Materials Guideline',
    badge: 'Tactile Production Spec',
    shortDesc: 'Specialized cosmetic paper stock, GSM weight, lamination, hot-foil, and print calibration handbook.',
    detailDesc:
      'Screen colors look very different on physical boxes without proper print engineering. Replacing generic digital assets with high-value physical production specs, we specify paperboard GSM, soft-touch matte vs. textured cotton stocks, hot-foil stamping codes, spot UV, embossing depth, and printer handover checklists.',
    cosmeticsImpact: 'Ensures your physical boxes and insert cards feel genuinely luxurious in the customer’s hands—not cheap or washed-out.',
    deliverables: [
      'Recommended Carton & Insert Paper Stocks (300–400 GSM Specs)',
      'Special Finishes Guide (Gold/Silver Hot Foil, Blind Emboss, Spot UV, Soft-Touch)',
      'CMYK Ink Rich-Black & Pantone Calibration Notes for Printers',
      'Pre-Press Vendor Checklist for Bangladesh & International Presses',
    ],
  },
  {
    id: 'dedicated-support-manager',
    number: '17',
    pillar: 'guidelines',
    title: 'Dedicated Support Manager',
    badge: 'VIP Single Point of Contact',
    shortDesc: 'One dedicated ZED Studio project manager coordinating timelines, feedback, and smooth communication.',
    detailDesc:
      'You never have to chase multiple designers. Your Dedicated Support Manager keeps milestones on schedule, summarizes feedback clearly, schedules your 5 Strategy Sessions, and ensures rapid responses throughout your launch.',
    cosmeticsImpact: 'Gives busy founders a stress-free, agency-concierge experience from Kickoff to Launch.',
    deliverables: [
      'Direct WhatsApp / Email / Call Coordination Channel',
      'Weekly Milestone Progress Updates',
      'Structured Feedback Consolidation Before Each Revision',
    ],
  },
  {
    id: 'delivery-time',
    number: '18',
    pillar: 'guidelines',
    title: 'Delivery Time: 6 Weeks',
    badge: '6-Week Sprint',
    shortDesc: 'A disciplined 6-week roadmap taking your brand from blank canvas to launch-ready identity.',
    detailDesc:
      'Crafted for momentum without cutting creative corners: Weeks 1–2 cover Discovery, Positioning & Naming; Weeks 3–4 cover Moodboard, Responsive Logo System & Placement; Weeks 5–6 finalize the 20-Page Brand Book, Print Specs & Master Asset Archive.',
    cosmeticsImpact: 'Predictable launch date so you can align manufacturing, product photography, and marketing timelines.',
    deliverables: [
      'Week-by-Week Gantt & Milestone Calendar',
      '5 Scheduled Review Checkpoints',
      'Guaranteed Final Master Handover in Week 6',
    ],
  },
  {
    id: 'revisions',
    number: '19',
    pillar: 'guidelines',
    title: '3 Rounds of Revision',
    badge: '3 Refinement Cycles',
    shortDesc: 'Three structured, collaborative refinement rounds to perfect every curve, shade, and detail.',
    detailDesc:
      'Great luxury branding lives in micro-refinements. Across 3 comprehensive revision rounds, we fine-tune naming nuances, logo geometry, color warmth, and brand book layouts based on your consolidated feedback.',
    cosmeticsImpact: 'Total peace of mind knowing we iterate together until you are genuinely proud of every detail.',
    deliverables: [
      'Round 01: Direction & Structural Refinement',
      'Round 02: Proportion, Color & Typography Polishing',
      'Round 03: Final Pre-Handover Micro-Perfection',
    ],
  },
  {
    id: 'file-support',
    number: '20',
    pillar: 'guidelines',
    title: 'File Support – 1 Year',
    badge: '12-Month Cloud Care',
    shortDesc: 'One full year of secure cloud backup, instant file retrieval, and printer export support after handover.',
    detailDesc:
      'Lost a logo folder six months later? Your packaging vendor suddenly asks for an outlined PDF/X-1a vector or specific transparent PNG? ZED Studio maintains a backed-up master vault of your brand files for 1 full year at zero extra cost.',
    cosmeticsImpact: 'Protects your investment long after launch and supports your first year of vendor production.',
    deliverables: [
      'Organized Cloud Brand Vault (Vector, Print, Web & Social Folders)',
      '12-Month Complimentary File Recovery & Backup Guarantee',
      'Minor Format Re-Export Assistance for Printers & Manufacturers',
    ],
  },
];

export const OPTIONAL_ADDONS = [
  {
    id: 'industry-analysis',
    code: 'ADD-01',
    title: 'Industry & Competitor Deep-Dive Analysis',
    category: 'Strategy Upgrade',
    priceBDT: 6000,
    extraWeeks: 0,
    popular: true,
    shortDesc: 'Comprehensive audit of 8–10 local & international beauty competitors, pricing tiers, and visual gaps.',
    includedItems: [
      'Visual Audit of 8–10 Direct & Aspirational Beauty Competitors',
      'Pricing Tier & SKU Packaging Benchmark Report',
      'Untapped Positioning Whitespace Opportunity Map',
    ],
  },
  {
    id: 'sound-pronunciation',
    code: 'ADD-02',
    title: 'Linguistic Sound & Pronunciation Testing',
    category: 'Naming Upgrade',
    priceBDT: 4000,
    extraWeeks: 0,
    popular: false,
    shortDesc: 'Phonetic memorability, bilingual Bangla/English pronunciation ease, and word-of-mouth recall testing.',
    includedItems: [
      'Phonetic & Mouthfeel Evaluation Across 10+ Test Listeners',
      'Bangla + English + International Accent Clarity Check',
      'Voice-Search & Verbal Recall Scorecard',
    ],
  },
  {
    id: 'social-cover-kit',
    code: 'ADD-03',
    title: 'Social Media Cover & Launch Visual Kit',
    category: 'Digital Launch',
    priceBDT: 8500,
    extraWeeks: 1,
    popular: true,
    shortDesc: 'Facebook/LinkedIn Cover Photos, IG Story Highlights, profile seals, and 9 editable launch post templates.',
    includedItems: [
      '2 Campaign Cover Photos (Facebook Page & LinkedIn)',
      '6 Custom Instagram Highlight Covers + Optimized Profile Avatar',
      '9 Cohesive Launch Grid Post & Story Templates (Canva / Figma / PSD)',
    ],
  },
  {
    id: 'packaging-3sku',
    code: 'ADD-04',
    title: 'Primary Packaging & Box Dieline Design (3 Hero SKUs)',
    category: 'Packaging Production',
    priceBDT: 18000,
    extraWeeks: 2,
    popular: true,
    shortDesc: 'Print-ready outer carton dielines + bottle/jar wrap labels for your first 3 cosmetic products.',
    includedItems: [
      'Custom Outer Box Dieline & Artwork for Up to 3 Hero SKUs',
      'Inner Bottle / Jar / Tube Wrap Label Layouts (INCI, Barcode, Usage)',
      'Press-Ready Outlined CMYK + Foil/Spot-UV Separation Files',
    ],
  },
  {
    id: 'renders-3d',
    code: 'ADD-05',
    title: '3D Photorealistic Cosmetic Product Renders',
    category: 'Visual Production',
    priceBDT: 12000,
    extraWeeks: 1,
    popular: false,
    shortDesc: '4K studio-lit 3D renders of your bottles, jars, and boxes so you can market before physical printing finishes.',
    includedItems: [
      'Custom 3D Modeling & Material Texturing for Up to 3 SKUs',
      '6 High-Resolution 4K E-Commerce Renders (Clean White/Stone Backdrops)',
      '3 Editorial Hero Group Scenes for Website & Pre-Order Ads',
    ],
  },
  {
    id: 'pr-unboxing-kit',
    code: 'ADD-06',
    title: 'Luxury PR & Influencer Unboxing Experience',
    category: 'Brand Experience',
    priceBDT: 10000,
    extraWeeks: 1,
    popular: false,
    shortDesc: 'Rigid magnetic PR mailer box, custom monogram tissue paper, founder thank-you card, and seal sticker.',
    includedItems: [
      'Rigid Influencer PR Box Exterior & Interior Message Print',
      'Custom Branded Monogram Tissue Wrap Pattern + Tamper Sticker Seal',
      'Double-Sided Founder Story & Ritual Instruction Insert Card',
    ],
  },
  {
    id: 'motion-reel-pack',
    code: 'ADD-07',
    title: 'Animated Logo Reveal & Launch Reel Pack',
    category: 'Motion Design',
    priceBDT: 14000,
    extraWeeks: 1,
    popular: false,
    shortDesc: 'Luxury animated logo intro/outro + 4 vertical motion teaser videos for Instagram Reels & TikTok.',
    includedItems: [
      'Bespoke 5-Second Luxury Logo Motion Reveal (With Sound Design)',
      '4 Vertical (9:16) Teaser & Product Reveal Motion Videos',
      'Transparent Overlay Bumper for Future Creator Videos',
    ],
  },
  {
    id: 'ecommerce-storefront',
    code: 'ADD-08',
    title: 'Cosmetics E-Commerce Website / Flagship Store',
    category: 'Web & Commerce',
    priceBDT: 35000,
    extraWeeks: 3,
    popular: true,
    shortDesc: 'High-converting mobile-first online beauty store with ingredient storytelling, bundles, and local payment checkout.',
    includedItems: [
      'Bespoke Cosmetics Home, Shop, Product Detail & Brand Story Pages',
      'Skin-Concern Filter, Ingredient Spotlight & Bundle Upsell UI',
      'Order Management + bKash / Nagad / SSLCommerz / Cash-on-Delivery Setup',
    ],
  },
];

export const PACKAGE_PRESETS = [
  {
    id: 'foundation',
    name: 'Foundation Launch',
    subtitle: 'Official Core Quotation',
    badge: 'Core Quotation · 40,000 BDT',
    addonIds: [],
    description:
      'Complete 20-point Cosmetics Brand Launching identity—from Positioning, 5 Name Concepts & 4-Stage Responsive Logo to your 20-Page Brand Book & Print Materials Guide.',
    highlight: false,
  },
  {
    id: 'signature',
    name: 'Signature Beauty Suite',
    subtitle: 'Identity + Packaging + Launch Kit',
    badge: 'Most Popular for New Brands',
    addonIds: ['industry-analysis', 'packaging-3sku', 'social-cover-kit'],
    description:
      'Everything in Foundation PLUS Competitor Analysis, Print-Ready Packaging for 3 Hero SKUs, and your complete Social Media Cover & Launch Visual Kit.',
    highlight: true,
  },
  {
    id: 'flagship',
    name: 'Omnichannel Flagship',
    subtitle: 'Full Brand, 3D, PR Box & E-Commerce',
    badge: 'Turnkey Market Domination',
    addonIds: [
      'industry-analysis',
      'sound-pronunciation',
      'social-cover-kit',
      'packaging-3sku',
      'renders-3d',
      'pr-unboxing-kit',
      'ecommerce-storefront',
    ],
    description:
      'Our end-to-end cosmetics empire suite: Strategy, Naming, Identity, 3-SKU Packaging, 4K 3D Renders, Influencer PR Box, and a live E-Commerce Storefront.',
    highlight: false,
  },
];

export const TIMELINE_WEEKS = [
  {
    week: 'Week 01',
    phase: 'Discovery & Brand Positioning',
    session: 'Strategy Session #1 — Kickoff & Mind Mapping',
    revision: null,
    summary:
      'Deep founder immersion, live Mind Mapping workshop, Audience Persona construction, Brand Personality archetype, and Market Positioning Strategy.',
    outputs: ['Mind Mapping Canvas', 'Audience Personas', 'Brand Positioning Blueprint'],
  },
  {
    week: 'Week 02',
    phase: 'Naming Architecture & Verbal Story',
    session: 'Strategy Session #2 — Naming & Story Presentation',
    revision: 'Revision Round #1 (Verbal & Strategic Alignment)',
    summary:
      'Presentation of 5 curated cosmetics brand names, etymology & brand stories, 3 signature taglines, Future Prospects scalability map, and Domain Availability report.',
    outputs: ['5 Brand Name Candidates', 'Origin Story & 3 Taglines', 'Domain & Handle Verification'],
  },
  {
    week: 'Week 03',
    phase: 'Visual Moodboard & Aesthetic Direction',
    session: 'Strategy Session #3 — Art Direction Sign-Off',
    revision: null,
    summary:
      'Translating your finalized brand name and positioning into tactileVisual Moodboards—defining color warmth, cosmetic finishes, photography lighting, and typographic mood.',
    outputs: ['Approved Visual Moodboard', 'Color & Texture Territory', 'Typographic Exploration'],
  },
  {
    week: 'Week 04',
    phase: 'Responsive Logo System & Placement Lab',
    session: 'Strategy Session #4 — Identity & Bottle Placement Review',
    revision: 'Revision Round #2 (Visual Identity & Proportion Polish)',
    summary:
      'Unveiling your 4-stage Responsive Logo System, paired Typography System, and real-world Logo Placement Experiments across curved bottles, jars, cartons, and digital viewports.',
    outputs: ['4-Variation Responsive Logo Suite', 'Bottle & Carton Placement Study', 'Typography Hierarchy Spec'],
  },
  {
    week: 'Week 05',
    phase: '20-Page Brand Bible & Print Engineering',
    session: null,
    revision: 'Revision Round #3 (Final Guideline & Print Spec Refinement)',
    summary:
      'Designing your comprehensive 20-Page Visual Brand Guideline alongside the specialized Printing Materials Guideline covering paper GSM, hot foil, embossing, and CMYK/Pantone specs.',
    outputs: ['20-Page Visual Brand Guideline Draft', 'Printing Materials & Finishes Guide'],
  },
  {
    week: 'Week 06',
    phase: 'Master Handover & 1-Year Care Activation',
    session: 'Strategy Session #5 — Executive Handover & Production Briefing',
    revision: '1-Year Complimentary File Support Activated',
    summary:
      'Final executive walkthrough, complete cloud vault delivery (AI, EPS, SVG, PDF, PNGs, Fonts, Guidelines), printer briefing notes, and activation of 12-month file support.',
    outputs: ['Master Brand Cloud Vault', 'Print-Ready Vector Package', '1-Year File Care Certificate'],
  },
];
