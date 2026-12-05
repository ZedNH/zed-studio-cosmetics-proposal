import React from 'react';

const G = '#FFC800';
const C = '#ECD093';
const R = '#C98A7B';
const W = '#F7F4EF';
const L = 'rgba(255,255,255,0.16)';
const M = 'rgba(255,255,255,0.45)';
const F = 'rgba(255,255,255,0.07)';

const T = ({ x, y, children, size = 8, fill = M, anchor = 'middle', weight = 500, family }) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={fill}
    textAnchor={anchor}
    fontWeight={weight}
    fontFamily={family}
    style={{ letterSpacing: '0.04em' }}
  >
    {children}
  </text>
);

const Pulse = ({ cx, cy, r = 6 }) => (
  <circle cx={cx} cy={cy} r={r} fill="none" stroke={G} strokeWidth="1.2">
    <animate attributeName="r" values={`${r};${r + 9};${r}`} dur="2.4s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.8;0;0.8" dur="2.4s" repeatCount="indefinite" />
  </circle>
);

const Frame = ({ children }) => (
  <svg
    viewBox="0 0 320 160"
    className="w-full h-full"
    preserveAspectRatio="xMidYMid meet"
    role="img"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1B1B23" />
        <stop offset="1" stopColor="#0C0C10" />
      </linearGradient>
      <linearGradient id="vgold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F6D98B" />
        <stop offset="1" stopColor="#B68B3C" />
      </linearGradient>
      <pattern id="vgrid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.045)" />
      </pattern>
    </defs>
    <rect width="320" height="160" fill="url(#vbg)" />
    <rect width="320" height="160" fill="url(#vgrid)" />
    {children}
  </svg>
);

/* ---------------------------- CORE DELIVERABLES ---------------------------- */

const Positioning = () => (
  <>
    <line x1="160" y1="22" x2="160" y2="140" stroke={L} />
    <line x1="60" y1="81" x2="260" y2="81" stroke={L} />
    <T x="160" y="16">PREMIUM</T>
    <T x="160" y="152">ACCESSIBLE</T>
    <T x="40" y="84">CLINICAL</T>
    <T x="282" y="84">BOTANICAL</T>
    {[[95, 110], [120, 56], [118, 118], [232, 120], [250, 62], [190, 100], [100, 85]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="5" fill="rgba(255,255,255,0.18)" />
    ))}
    <circle cx="208" cy="46" r="9" fill={G} />
    <Pulse cx={208} cy={46} r={9} />
    <T x="208" y="68" fill={G} weight={700}>YOUR BRAND</T>
  </>
);

const MindMap = () => {
  const pts = [[70, 40], [70, 120], [250, 40], [250, 120], [160, 22], [160, 140]];
  return (
    <>
      {pts.map(([x, y], i) => (
        <g key={i}>
          <path d={`M160 80 Q ${(160 + x) / 2} ${(80 + y) / 2 + (i % 2 ? 10 : -10)} ${x} ${y}`} stroke={L} fill="none" />
          <circle cx={x} cy={y} r="13" fill={F} stroke={i % 2 ? C : R} strokeWidth="1.2" />
          <circle cx={x} cy={y} r="3" fill={i % 2 ? C : R} />
        </g>
      ))}
      <circle cx="160" cy="80" r="23" fill={G} />
      <T x="160" y="83" fill="#0A0A0D" weight={800} size={8}>BRAND</T>
      <Pulse cx={160} cy={80} r={23} />
    </>
  );
};

const Persona = () => (
  <>
    <rect x="60" y="30" width="200" height="100" rx="12" fill={F} stroke={L} />
    <circle cx="105" cy="68" r="20" fill="rgba(255,255,255,0.12)" />
    <circle cx="105" cy="62" r="8" fill={C} />
    <path d="M89 86c2-10 30-10 32 0" fill={C} />
    <rect x="140" y="46" width="90" height="7" rx="3.5" fill={W} opacity="0.85" />
    <rect x="140" y="60" width="64" height="5" rx="2.5" fill={M} />
    {[['SKIN', 0.8], ['BUDGET', 0.55], ['SOCIAL', 0.9]].map(([l, v], i) => (
      <g key={l}>
        <T x="146" y={84 + i * 14} size={6} anchor="start">{l}</T>
        <rect x="180" y={79 + i * 14} width="62" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />
        <rect x="180" y={79 + i * 14} width={62 * v} height="5" rx="2.5" fill={G} />
      </g>
    ))}
  </>
);

const Personality = () => (
  <>
    {[['CLINICAL', 'POETIC', 0.7], ['PLAYFUL', 'REFINED', 0.82], ['BOLD', 'QUIET', 0.35], ['WARM', 'COOL', 0.25]].map(
      ([a, b, v], i) => (
        <g key={a}>
          <T x="30" y={42 + i * 28} size={7} anchor="start">{a}</T>
          <T x="290" y={42 + i * 28} size={7} anchor="end">{b}</T>
          <line x1="92" y1={40 + i * 28} x2="228" y2={40 + i * 28} stroke={L} strokeWidth="3" strokeLinecap="round" />
          <line x1="92" y1={40 + i * 28} x2={92 + 136 * v} y2={40 + i * 28} stroke={G} strokeWidth="3" strokeLinecap="round" />
          <circle cx={92 + 136 * v} cy={40 + i * 28} r="6" fill={W} stroke={G} strokeWidth="2" />
        </g>
      )
    )}
  </>
);

const Sessions = () => (
  <>
    <line x1="48" y1="80" x2="272" y2="80" stroke={L} strokeWidth="2" strokeDasharray="4 4" />
    {[1, 2, 3, 4, 5].map((n, i) => (
      <g key={n}>
        <circle cx={48 + i * 56} cy="80" r="17" fill={i === 4 ? G : '#16161D'} stroke={i === 4 ? G : C} strokeWidth="1.5" />
        <T x={48 + i * 56} y="84" size={11} weight={800} fill={i === 4 ? '#0A0A0D' : W}>{n}</T>
        <T x={48 + i * 56} y={i % 2 ? 122 : 46} size={6.5}>
          {['KICKOFF', 'NAMING', 'MOODBOARD', 'LOGO', 'HANDOVER'][i]}
        </T>
      </g>
    ))}
  </>
);

const NameOptions = () => (
  <>
    {['AETHELIA', 'LUMÉRA', 'SOLENE', 'VERDANT', 'KAYA'].map((n, i) => {
      const x = 18 + i * 60;
      const sel = i === 1;
      return (
        <g key={n}>
          <rect x={x} y={sel ? 38 : 48} width="52" height={sel ? 84 : 64} rx="8" fill={sel ? 'rgba(255,200,0,0.14)' : F} stroke={sel ? G : L} />
          <T x={x + 26} y={sel ? 78 : 84} size={6.5} fill={sel ? G : W} weight={700} family="Georgia, serif">{n}</T>
          <rect x={x + 12} y={sel ? 90 : 94} width="28" height="3" rx="1.5" fill={M} />
          <T x={x + 26} y={sel ? 56 : 64} size={6} fill={M}>0{i + 1}</T>
        </g>
      );
    })}
  </>
);

const Story = () => (
  <>
    <path d="M160 40 C130 30 90 32 62 40 V122 C90 114 130 112 160 124 Z" fill="#1E1E27" stroke={L} />
    <path d="M160 40 C190 30 230 32 258 40 V122 C230 114 190 112 160 124 Z" fill="#23232D" stroke={L} />
    {[52, 62, 72, 82].map((y, i) => (
      <rect key={i} x="76" y={y} width={i === 3 ? 40 : 70} height="3" rx="1.5" fill={M} />
    ))}
    {[56, 66, 76].map((y, i) => (
      <rect key={i} x="176" y={y} width={i === 2 ? 36 : 66} height="3" rx="1.5" fill={M} />
    ))}
    <path d="M214 100c10-16 26-18 32-14-2 14-16 22-32 14z" fill={G} opacity="0.9" />
    <path d="M214 100c10-8 20-12 28-14" stroke="#0A0A0D" strokeWidth="1" fill="none" />
    <T x="110" y="106" size={9} fill={C} family="Georgia, serif" weight={700}>Once upon…</T>
  </>
);

const Future = () => (
  <>
    {[26, 44, 62].map((r, i) => (
      <circle key={r} cx="160" cy="80" r={r} fill="none" stroke={L} strokeDasharray={i ? '3 4' : ''} />
    ))}
    <circle cx="160" cy="80" r="14" fill={G} />
    <T x="160" y="83" size={7} fill="#0A0A0D" weight={800}>CORE</T>
    {[['SKIN', 160, 26], ['MAKEUP', 232, 62], ['HAIR', 218, 122], ['BODY', 102, 122], ['SCENT', 88, 62]].map(([l, x, y]) => (
      <g key={l}>
        <rect x={x - 22} y={y - 9} width="44" height="18" rx="9" fill="#16161D" stroke={C} />
        <T x={x} y={y + 3} size={6.5} fill={W}>{l}</T>
      </g>
    ))}
  </>
);

const Taglines = () => (
  <>
    {[[36, 28, G], [48, 62, C], [60, 96, R]].map(([x, y, col], i) => (
      <g key={i}>
        <rect x={x} y={y} width="224" height="26" rx="13" fill={F} stroke={L} />
        <text x={x + 14} y={y + 21} fontSize="22" fill={col} fontFamily="Georgia, serif">“</text>
        <rect x={x + 34} y={y + 9} width={[120, 96, 140][i]} height="4" rx="2" fill={W} opacity="0.8" />
        <rect x={x + 34} y={y + 16} width={[70, 60, 44][i]} height="3" rx="1.5" fill={M} />
        <T x={x + 206} y={y + 16} size={7} fill={col} weight={700}>0{i + 1}</T>
      </g>
    ))}
  </>
);

const Domain = () => (
  <>
    <rect x="42" y="26" width="236" height="110" rx="10" fill="#14141B" stroke={L} />
    <rect x="42" y="26" width="236" height="20" rx="10" fill="#1D1D26" />
    {[0, 1, 2].map((i) => <circle key={i} cx={56 + i * 10} cy="36" r="2.5" fill={[R, C, G][i]} />)}
    <rect x="96" y="31" width="160" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
    <T x="108" y="39" size={6.5} anchor="start" fill={W}>yourbrand.com</T>
    {[['.com', true], ['.beauty', true], ['.skin', true], ['.com.bd', true]].map(([d, ok], i) => (
      <g key={d}>
        <T x="64" y={68 + i * 17} size={9} anchor="start" fill={W} weight={700}>yourbrand{d}</T>
        <rect x="204" y={59 + i * 17} width="56" height="13" rx="6.5" fill="rgba(52,211,153,0.16)" stroke="rgba(52,211,153,0.6)" />
        <T x="232" y={68.5 + i * 17} size={7} fill="#6EE7B7" weight={700}>✓ FREE</T>
      </g>
    ))}
  </>
);

const Moodboard = () => (
  <>
    {[
      [30, 24, 70, 62, '#DEC3B0'], [104, 24, 54, 38, '#BA7664'], [104, 66, 54, 52, '#2B211C'],
      [162, 24, 46, 94, '#C8AE7E'], [212, 24, 80, 44, '#EFE6D8'], [212, 72, 38, 46, '#7B5230'],
      [254, 72, 38, 46, '#A3B18A'], [30, 90, 70, 28, '#3A2A22'],
    ].map(([x, y, w, h, c], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill={c} opacity="0.95" />
    ))}
    <circle cx="65" cy="55" r="12" fill="rgba(255,255,255,0.35)" />
    <rect x="224" y="38" width="56" height="3" rx="1.5" fill="rgba(0,0,0,0.25)" />
    <rect x="224" y="46" width="36" height="3" rx="1.5" fill="rgba(0,0,0,0.2)" />
  </>
);

const LogoMark = ({ x, y, s, fill = G }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="14" cy="14" r="10" fill={fill} />
    <path d="M26 2h10L18 46H8z" fill={W} />
    <path d="M30 46l8-14 8 14z" fill={fill} />
  </g>
);

const LogoSystem = () => (
  <>
    {[[26, 1.4, 'MASTER'], [96, 1.0, 'STACKED'], [166, 0.7, 'MONOGRAM'], [236, 0.42, 'MICRO']].map(([x, s, l], i) => (
      <g key={l}>
        <rect x={x - 6} y="30" width="62" height="86" rx="8" fill={F} stroke={L} />
        <LogoMark x={x + 3 + (1.4 - s) * 6} y={50 + (1.4 - s) * 18} s={s} fill={i === 0 ? G : C} />
        <T x={x + 25} y="108" size={6}>{l}</T>
        <T x={x + 25} y="136" size={7} fill={G} weight={700}>0{i + 1}</T>
      </g>
    ))}
  </>
);

const Bottle = ({ x = 120 }) => (
  <g>
    <rect x={x + 22} y="26" width="22" height="14" rx="4" fill={C} />
    <rect x={x + 16} y="38" width="34" height="12" rx="2" fill="url(#vgold)" />
    <rect x={x + 6} y="50" width="54" height="88" rx="10" fill="rgba(236,208,147,0.18)" stroke={C} />
    <rect x={x + 6} y="62" width="54" height="3" fill="rgba(255,255,255,0.1)" />
  </g>
);

const Placement = () => (
  <>
    <Bottle x={60} />
    <LogoMark x={95} y={82} s={0.55} />
    <rect x="86" y="74" width="40" height="36" fill="none" stroke={G} strokeDasharray="3 3" />
    <g transform="translate(180 30)">
      <rect width="100" height="100" rx="8" fill={F} stroke={L} />
      <line x1="50" y1="0" x2="50" y2="100" stroke={L} strokeDasharray="3 4" />
      <line x1="0" y1="50" x2="100" y2="50" stroke={L} strokeDasharray="3 4" />
      <LogoMark x={30} y={32} s={0.7} />
      <T x="50" y="92" size={6.5}>MIN 9 MM</T>
    </g>
    <T x="236" y="22" size={6.5} fill={G}>CLEAR-SPACE TEST</T>
  </>
);

const Typography = () => (
  <>
    <text x="52" y="106" fontSize="76" fill={W} fontFamily="Georgia, serif" fontWeight="600">Aa</text>
    <text x="68" y="132" fontSize="9" fill={M} style={{ letterSpacing: '0.2em' }}>DISPLAY SERIF</text>
    <line x1="168" y1="36" x2="168" y2="132" stroke={L} />
    <text x="184" y="52" fontSize="15" fill={W} fontFamily="Georgia, serif">Luminous Skin</text>
    <text x="184" y="76" fontSize="9" fill={C}>Apply 3–4 drops morning &amp; night.</text>
    <text x="184" y="98" fontSize="5.5" fill={M} style={{ letterSpacing: '0.08em' }}>AQUA, NIACINAMIDE, SQUALANE,</text>
    <text x="184" y="106" fontSize="5.5" fill={M} style={{ letterSpacing: '0.08em' }}>ROSA DAMASCENA OIL · 30 ML</text>
    <rect x="184" y="116" width="34" height="12" rx="6" fill="rgba(255,200,0,0.16)" stroke={G} />
    <T x="201" y="124.5" size={6.5} fill={G} weight={700}>6 PT</T>
  </>
);

const Guideline = () => (
  <>
    {[0, 1, 2].map((i) => (
      <rect key={i} x={74 + i * 14} y={30 - i * 4} width="100" height="100" rx="6" fill={['#17171F', '#1D1D26', '#F7F4EF'][i]} stroke={L} />
    ))}
    <g transform="translate(102 34)">
      <rect width="72" height="92" fill="none" />
      <rect x="4" y="6" width="26" height="4" rx="2" fill="#0A0A0D" />
      <rect x="4" y="14" width="40" height="3" rx="1.5" fill="rgba(0,0,0,0.35)" />
      {['#DEC3B0', '#BA7664', '#C8AE7E', '#2B211C'].map((c, i) => (
        <rect key={c} x={4 + i * 16} y="26" width="13" height="22" rx="3" fill={c} />
      ))}
      <rect x="4" y="56" width="64" height="30" rx="4" fill="rgba(0,0,0,0.07)" stroke="rgba(0,0,0,0.25)" strokeDasharray="3 3" />
      <LogoMark x={26} y={60} s={0.35} fill="#0A0A0D" />
    </g>
    <circle cx="238" cy="74" r="34" fill="none" stroke={L} />
    <T x="238" y="82" size={28} fill={G} weight={800}>20</T>
    <T x="238" y="104" size={7}>PAGES</T>
  </>
);

const Printing = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`rotate(${-34 + i * 17} 70 132)`}>
        <rect x="64" y="38" width="12" height="96" rx="3" fill={['#E7D9C6', '#D5BFA0', '#BE9A74', '#8E6648', '#4A3224'][i]} />
      </g>
    ))}
    <circle cx="70" cy="132" r="5" fill={W} />
    <g transform="translate(150 36)">
      <rect width="70" height="86" rx="6" fill="#1B1B22" stroke={C} />
      <rect x="10" y="12" width="50" height="3" fill="url(#vgold)" />
      <circle cx="35" cy="43" r="14" fill="none" stroke="url(#vgold)" strokeWidth="2" />
      <path d="M28 50l7-14 7 14z" fill="url(#vgold)" />
      <T x="35" y="76" size={6} fill={C}>HOT FOIL</T>
    </g>
    <g transform="translate(236 44)">
      <rect width="56" height="70" rx="4" fill="#F4EEE3" />
      <rect x="6" y="6" width="44" height="58" rx="2" fill="none" stroke="rgba(0,0,0,0.2)" />
      <T x="28" y="38" size={9} fill="#6B5A45" weight={700}>350</T>
      <T x="28" y="48" size={6} fill="#6B5A45">GSM</T>
    </g>
  </>
);

const Support = () => (
  <>
    <circle cx="86" cy="80" r="30" fill="#16161D" stroke={G} strokeWidth="1.6" />
    <circle cx="86" cy="74" r="10" fill={C} />
    <path d="M68 100c3-16 33-16 36 0" fill={C} />
    <path d="M62 78a24 24 0 0148 0" fill="none" stroke={G} strokeWidth="3" />
    <rect x="58" y="76" width="7" height="14" rx="3" fill={G} />
    <rect x="107" y="76" width="7" height="14" rx="3" fill={G} />
    <rect x="140" y="38" width="130" height="28" rx="12" fill={F} stroke={L} />
    <rect x="152" y="48" width="86" height="4" rx="2" fill={W} opacity="0.8" />
    <rect x="152" y="56" width="52" height="3" rx="1.5" fill={M} />
    <rect x="164" y="76" width="106" height="28" rx="12" fill="rgba(255,200,0,0.16)" stroke={G} />
    <rect x="176" y="86" width="70" height="4" rx="2" fill={W} opacity="0.85" />
    <rect x="176" y="94" width="40" height="3" rx="1.5" fill={M} />
    <T x="205" y="126" size={7} fill={G} weight={700}>● ONLINE · ONE POINT OF CONTACT</T>
  </>
);

const Delivery = () => (
  <>
    <rect x="30" y="30" width="260" height="100" rx="10" fill={F} stroke={L} />
    <rect x="30" y="30" width="260" height="22" rx="10" fill="#1F1F28" />
    <T x="46" y="45" size={8} anchor="start" fill={W} weight={700}>6-WEEK LAUNCH</T>
    {[1, 2, 3, 4, 5, 6].map((n, i) => (
      <g key={n}>
        <rect x={40 + i * 41} y="64" width="36" height="24" rx="6" fill={i < 5 ? 'rgba(255,200,0,0.18)' : G} stroke={i < 5 ? 'rgba(255,200,0,0.5)' : G} />
        <T x={58 + i * 41} y="80" size={9} weight={800} fill={i < 5 ? G : '#0A0A0D'}>W{n}</T>
      </g>
    ))}
    <rect x="40" y="100" width="240" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
    <rect x="40" y="100" width="240" height="6" rx="3" fill="url(#vgold)">
      <animate attributeName="width" values="20;240;240" keyTimes="0;0.8;1" dur="3.4s" repeatCount="indefinite" />
    </rect>
    <T x="160" y="122" size={7}>KICKOFF → MASTER HANDOVER</T>
  </>
);

const Revisions = () => (
  <>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${44 + i * 82} 40)`}>
        <rect width="70" height="80" rx="10" fill={F} stroke={i === 2 ? G : L} />
        <circle cx="35" cy="30" r="16" fill="none" stroke={i === 2 ? G : C} strokeWidth="2" strokeDasharray="70 30">
          <animateTransform attributeName="transform" type="rotate" from="0 35 30" to="360 35 30" dur={`${3 + i}s`} repeatCount="indefinite" />
        </circle>
        <path d="M27 30l6 6 11-12" stroke={i === 2 ? G : C} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <T x="35" y="64" size={7} fill={W} weight={700}>ROUND 0{i + 1}</T>
      </g>
    ))}
  </>
);

const FileSupport = () => (
  <>
    <path d="M96 106a26 26 0 01-4-51 34 34 0 0164-8 28 28 0 0112 59z" fill="#1B1B24" stroke={C} strokeWidth="1.5" />
    <rect x="120" y="68" width="46" height="34" rx="4" fill={G} />
    <path d="M120 74h18l4-6h24" fill="none" stroke="#0A0A0D" strokeWidth="1" />
    <rect x="178" y="74" width="32" height="26" rx="5" fill="#0C0C10" stroke={G} />
    <path d="M186 74v-6a8 8 0 0116 0v6" fill="none" stroke={G} strokeWidth="2" />
    <circle cx="194" cy="86" r="3" fill={G} />
    {[['AI', 236, 52], ['PDF', 258, 78], ['SVG', 236, 104]].map(([l, x, y]) => (
      <g key={l}>
        <rect x={x - 14} y={y - 9} width="28" height="18" rx="5" fill={F} stroke={L} />
        <T x={x} y={y + 3} size={7} fill={W} weight={700}>{l}</T>
      </g>
    ))}
    <T x="160" y="144" size={7} fill={G} weight={700}>12-MONTH CLOUD VAULT</T>
  </>
);

/* ------------------------------- ADD-ONS ------------------------------- */

const Industry = () => (
  <>
    {[0.9, 0.55, 0.72, 0.4, 0.62].map((v, i) => (
      <g key={i}>
        <rect x={52 + i * 28} y={128 - 86 * v} width="18" height={86 * v} rx="4" fill={i === 0 ? G : 'rgba(255,255,255,0.16)'} />
      </g>
    ))}
    <line x1="42" y1="128" x2="200" y2="128" stroke={L} />
    <T x="61" y="142" size={6} fill={G}>YOU</T>
    {['A', 'B', 'C', 'D'].map((l, i) => <T key={l} x={89 + i * 28} y="142" size={6}>{l}</T>)}
    <circle cx="256" cy="80" r="38" fill="none" stroke={L} />
    <circle cx="256" cy="80" r="22" fill="none" stroke={L} strokeDasharray="3 4" />
    {[[240, 62], [276, 70], [262, 100], [236, 94]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill={M} />)}
    <circle cx="258" cy="80" r="6" fill={G} />
    <Pulse cx={258} cy={80} r={6} />
    <T x="256" y="34" size={6.5} fill={G}>WHITESPACE</T>
  </>
);

const Sound = () => (
  <>
    {Array.from({ length: 31 }).map((_, i) => {
      const h = 10 + Math.abs(Math.sin(i * 0.7) * 44) + (i % 3) * 5;
      return (
        <rect key={i} x={40 + i * 8.4} y={80 - h / 2} width="4" height={h} rx="2" fill={i > 10 && i < 21 ? G : 'rgba(255,255,255,0.28)'}>
          <animate attributeName="height" values={`${h};${h * 0.55};${h}`} dur={`${1.2 + (i % 5) * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${80 - h / 2};${80 - h * 0.275};${80 - h / 2}`} dur={`${1.2 + (i % 5) * 0.2}s`} repeatCount="indefinite" />
        </rect>
      );
    })}
    <T x="160" y="24" size={9} fill={W} family="Georgia, serif" weight={700}>“AE · THE · LI · A”</T>
    <T x="160" y="142" size={7}>বাংলা · ENGLISH · CLARITY SCORE 9.4</T>
  </>
);

const SocialKit = () => (
  <>
    <rect x="102" y="12" width="116" height="140" rx="16" fill="#101016" stroke={L} strokeWidth="1.5" />
    <rect x="148" y="17" width="24" height="4" rx="2" fill={L} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={122 + i * 26} cy="42" r="9" fill="none" stroke={i === 0 ? G : C} strokeWidth="1.6" />)}
    <rect x="112" y="60" width="96" height="34" rx="4" fill="#DEC3B0" />
    <rect x="112" y="98" width="30" height="30" rx="3" fill="#BA7664" />
    <rect x="145" y="98" width="30" height="30" rx="3" fill="#2B211C" />
    <rect x="178" y="98" width="30" height="30" rx="3" fill="#C8AE7E" />
    <LogoMark x={146} y={64} s={0.4} fill="#2B211C" />
    <rect x="30" y="52" width="58" height="34" rx="6" fill={F} stroke={L} />
    <T x="59" y="73" size={6.5} fill={C}>COVER</T>
    <rect x="232" y="64" width="58" height="34" rx="6" fill={F} stroke={L} />
    <T x="261" y="85" size={6.5} fill={C}>STORIES</T>
  </>
);

const Box = ({ x, y, w, h, c = '#F4EEE3' }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="3" fill={c} />
    <rect x={x} y={y} width={w} height="8" fill="rgba(0,0,0,0.12)" />
    <LogoMark x={x + w / 2 - 10} y={y + h / 2 - 8} s={0.3} fill="#2B211C" />
  </g>
);

const Packaging = () => (
  <>
    <Box x={40} y={60} w={64} h={64} c="#F4EEE3" />
    <Box x={128} y={44} w={64} h={80} c="#DEC3B0" />
    <Box x={216} y={72} w={64} h={52} c="#2B211C" />
    <g stroke={G} strokeDasharray="3 3" fill="none">
      <rect x="34" y="54" width="76" height="76" />
      <rect x="122" y="38" width="76" height="92" />
      <rect x="210" y="66" width="76" height="64" />
    </g>
    <T x="72" y="144" size={6.5} fill={G}>SKU 01</T>
    <T x="160" y="144" size={6.5} fill={G}>SKU 02</T>
    <T x="248" y="144" size={6.5} fill={G}>SKU 03</T>
  </>
);

const Renders3D = () => (
  <>
    <ellipse cx="160" cy="132" rx="90" ry="10" fill="rgba(255,200,0,0.1)" />
    <ellipse cx="160" cy="130" rx="56" ry="6" fill="rgba(0,0,0,0.5)" />
    <rect x="132" y="40" width="26" height="14" rx="4" fill={C} />
    <rect x="124" y="52" width="42" height="10" rx="2" fill="url(#vgold)" />
    <rect x="114" y="62" width="62" height="64" rx="10" fill="rgba(236,208,147,0.22)" stroke={C} />
    <rect x="122" y="70" width="10" height="48" rx="5" fill="rgba(255,255,255,0.28)" />
    <path d="M44 112l22-12 22 12v24l-22 12-22-12z" fill="#1E1E27" stroke={C} />
    <path d="M44 112l22 12 22-12M66 124v24" stroke={C} fill="none" />
    <circle cx="246" cy="100" r="26" fill="#BA7664" />
    <circle cx="238" cy="92" r="9" fill="rgba(255,255,255,0.3)" />
    <T x="262" y="38" size={9} fill={G} weight={800}>4K</T>
    <T x="58" y="38" size={7}>3D</T>
  </>
);

const PrKit = () => (
  <>
    <path d="M70 70h180v62H70z" fill="#1F1F28" stroke={C} />
    <path d="M60 70l20-24h160l20 24z" fill="#2A2A35" stroke={C} />
    <rect x="152" y="70" width="16" height="62" fill={G} />
    <path d="M160 70c-18-22-34-8-22 0M160 70c18-22 34-8 22 0" fill="none" stroke={G} strokeWidth="3" />
    <rect x="104" y="30" width="62" height="46" rx="3" fill="#F7F4EF" transform="rotate(-8 135 53)" />
    <rect x="114" y="42" width="38" height="3" rx="1.5" fill="#2B211C" transform="rotate(-8 135 53)" />
    <rect x="114" y="50" width="28" height="3" rx="1.5" fill="rgba(0,0,0,0.3)" transform="rotate(-8 135 53)" />
    <circle cx="214" cy="52" r="13" fill={G} />
    <LogoMark x={206} y={44} s={0.22} fill="#0A0A0D" />
    <T x="160" y="148" size={7}>PR BOX · TISSUE · SEAL · NOTE CARD</T>
  </>
);

const Motion = () => (
  <>
    <rect x="118" y="10" width="84" height="140" rx="12" fill="#101016" stroke={L} strokeWidth="1.5" />
    <rect x="124" y="16" width="72" height="116" rx="8" fill="#17171F" />
    <circle cx="160" cy="74" r="20" fill={G} />
    <path d="M154 63l16 11-16 11z" fill="#0A0A0D" />
    <Pulse cx={160} cy={74} r={20} />
    <rect x="130" y="124" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
    <rect x="130" y="124" width="60" height="3" rx="1.5" fill={G}>
      <animate attributeName="width" values="4;60;60" keyTimes="0;0.85;1" dur="3s" repeatCount="indefinite" />
    </rect>
    {[['9:16', 52, 40], ['REEL', 52, 70], ['LOGO', 268, 50], ['TEASER', 268, 84]].map(([l, x, y]) => (
      <g key={l}>
        <rect x={x - 26} y={y - 11} width="52" height="22" rx="11" fill={F} stroke={L} />
        <T x={x} y={y + 3} size={7} fill={C} weight={700}>{l}</T>
      </g>
    ))}
  </>
);

const Store = () => (
  <>
    <rect x="34" y="18" width="252" height="126" rx="10" fill="#14141B" stroke={L} />
    <rect x="34" y="18" width="252" height="18" rx="10" fill="#1D1D26" />
    {[0, 1, 2].map((i) => <circle key={i} cx={48 + i * 10} cy="27" r="2.5" fill={[R, C, G][i]} />)}
    <LogoMark x={140} y={20} s={0.14} />
    <text x="276" y="30" fontSize="9" fill={G} textAnchor="end">🛒 2</text>
    {[['#DEC3B0', 'SERUM'], ['#BA7664', 'CREAM'], ['#C8AE7E', 'OIL'], ['#2B211C', 'MASK']].map(([c, l], i) => (
      <g key={l}>
        <rect x={46 + i * 60} y="46" width="52" height="52" rx="6" fill={c} />
        <rect x={46 + i * 60} y="102" width="34" height="3" rx="1.5" fill={W} opacity="0.8" />
        <T x={46 + i * 60} y="118" size={6.5} anchor="start" fill={G} weight={700}>৳ 1,{2 + i}00</T>
        <T x={72 + i * 60} y="76" size={6.5} fill="rgba(0,0,0,0.5)">{l}</T>
      </g>
    ))}
    <rect x="238" y="104" width="42" height="26" rx="13" fill={G} />
    <T x="259" y="120" size={7} fill="#0A0A0D" weight={800}>BUY</T>
    <T x="240" y="136" size={5.5}>bKash · Nagad · COD</T>
  </>
);

const MAP = {
  'positioning-strategy': Positioning,
  'mind-mapping': MindMap,
  'audience-persona': Persona,
  'brand-personality': Personality,
  'strategy-sessions': Sessions,
  'name-options': NameOptions,
  'name-meaning-story': Story,
  'future-prospects': Future,
  'tagline-ideas': Taglines,
  'domain-availability': Domain,
  'visual-moodboard': Moodboard,
  'responsive-logo-system': LogoSystem,
  'logo-placement-experiment': Placement,
  'typography-system': Typography,
  'visual-brand-guideline': Guideline,
  'printing-materials-guideline': Printing,
  'dedicated-support-manager': Support,
  'delivery-time': Delivery,
  revisions: Revisions,
  'file-support': FileSupport,
  'industry-analysis': Industry,
  'sound-pronunciation': Sound,
  'social-cover-kit': SocialKit,
  'packaging-3sku': Packaging,
  'renders-3d': Renders3D,
  'pr-unboxing-kit': PrKit,
  'motion-reel-pack': Motion,
  'ecommerce-storefront': Store,
};

export default function ItemVisual({ id, className = '' }) {
  const Art = MAP[id];
  if (!Art) return null;
  return (
    <div className={`relative overflow-hidden bg-[#121218] ${className}`}>
      <div className="w-full h-full transition-transform duration-500 group-hover/visual:scale-[1.04]">
        <Frame>
          <Art />
        </Frame>
      </div>
    </div>
  );
}
