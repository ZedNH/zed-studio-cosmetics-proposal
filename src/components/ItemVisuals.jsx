import React, { useEffect, useRef, useState } from 'react';

const G = '#FFC800';
const C = '#ECD093';
const R = '#C98A7B';
const W = '#F7F4EF';
const L = 'rgba(255,255,255,0.16)';
const M = 'rgba(255,255,255,0.45)';
const F = 'rgba(255,255,255,0.07)';

/* Entrance (k) + optional ambient loop (amb). Delay d in seconds. */
const E = ({ k = 'pop', d = 0, amb, ad = 0, children }) => (
  <g className={`av av-${k}`} style={{ '--d': `${d}s` }}>
    {amb ? (
      <g className={`av av-${amb}`} style={{ '--d': `${ad}s` }}>
        {children}
      </g>
    ) : (
      children
    )}
  </g>
);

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

const Pulse = ({ cx, cy, r = 6, begin = 0 }) => (
  <circle cx={cx} cy={cy} r={r} fill="none" stroke={G} strokeWidth="1.2">
    <animate attributeName="r" values={`${r};${r + 10};${r}`} dur="2.4s" begin={`${begin}s`} repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.8;0;0.8" dur="2.4s" begin={`${begin}s`} repeatCount="indefinite" />
  </circle>
);

/* Sequential highlight sweep: overlay that lights up in turn (SMIL). */
const Sweep = ({ x, y, w, h, rx = 8, i, n, step = 1.2, color = G }) => {
  const dur = n * step;
  const a = i / n;
  const b = (i + 1) / n;
  const kt = `0;${a};${Math.min(a + 0.02, b)};${Math.max(b - 0.02, a + 0.02)};${b};1`;
  return (
    <rect x={x} y={y} width={w} height={h} rx={rx} fill="rgba(255,200,0,0.14)" stroke={color} strokeWidth="1.4" opacity="0">
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={kt} dur={`${dur}s`} repeatCount="indefinite" />
    </rect>
  );
};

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
    <line className="av av-draw" pathLength="1" style={{ '--d': '0s' }} x1="160" y1="22" x2="160" y2="140" stroke={L} />
    <line className="av av-draw" pathLength="1" style={{ '--d': '0.15s' }} x1="60" y1="81" x2="260" y2="81" stroke={L} />
    <E k="fade" d={0.3}>
      <T x="160" y="16">PREMIUM</T>
      <T x="160" y="152">ACCESSIBLE</T>
      <T x="40" y="84">CLINICAL</T>
      <T x="282" y="84">BOTANICAL</T>
    </E>
    {[[95, 110], [120, 56], [118, 118], [232, 120], [250, 62], [190, 100], [100, 85]].map(([x, y], i) => (
      <E key={i} k="pop" d={0.4 + i * 0.07} amb={i % 2 ? 'float' : 'float2'} ad={i * 0.3}>
        <circle cx={x} cy={y} r="5" fill="rgba(255,255,255,0.2)" />
      </E>
    ))}
    <E k="pop" d={1.1}>
      <circle cx="208" cy="46" r="9" fill={G} />
    </E>
    <Pulse cx={208} cy={46} r={9} begin={1.2} />
    <E k="up" d={1.3}>
      <T x="208" y="68" fill={G} weight={700}>YOUR BRAND</T>
    </E>
  </>
);

const MindMap = () => {
  const pts = [[70, 40], [70, 120], [250, 40], [250, 120], [160, 22], [160, 140]];
  return (
    <>
      {pts.map(([x, y], i) => (
        <path
          key={`p${i}`}
          className="av av-draw"
          pathLength="1"
          style={{ '--d': `${0.3 + i * 0.1}s` }}
          d={`M160 80 Q ${(160 + x) / 2} ${(80 + y) / 2 + (i % 2 ? 10 : -10)} ${x} ${y}`}
          stroke={L}
          fill="none"
        />
      ))}
      {pts.map(([x, y], i) => (
        <E key={`n${i}`} k="pop" d={0.6 + i * 0.1} amb={i % 2 ? 'float' : 'float2'} ad={i * 0.4}>
          <circle cx={x} cy={y} r="13" fill={F} stroke={i % 2 ? C : R} strokeWidth="1.2" />
          <circle cx={x} cy={y} r="3" fill={i % 2 ? C : R} />
        </E>
      ))}
      <E k="pop" d={0.1}>
        <circle cx="160" cy="80" r="23" fill={G} />
        <T x="160" y="83" fill="#0A0A0D" weight={800} size={8}>BRAND</T>
      </E>
      <Pulse cx={160} cy={80} r={23} />
    </>
  );
};

const Persona = () => (
  <>
    <E k="up" d={0}>
      <rect x="60" y="30" width="200" height="100" rx="12" fill={F} stroke={L} />
    </E>
    <E k="pop" d={0.3} amb="float" ad={0.5}>
      <circle cx="105" cy="68" r="20" fill="rgba(255,255,255,0.12)" />
      <circle cx="105" cy="62" r="8" fill={C} />
      <path d="M89 86c2-10 30-10 32 0" fill={C} />
    </E>
    <E k="wipe" d={0.45}>
      <rect x="140" y="46" width="90" height="7" rx="3.5" fill={W} opacity="0.85" />
    </E>
    <E k="wipe" d={0.55}>
      <rect x="140" y="60" width="64" height="5" rx="2.5" fill={M} />
    </E>
    {[['SKIN', 0.8], ['BUDGET', 0.55], ['SOCIAL', 0.9]].map(([l, v], i) => (
      <g key={l}>
        <E k="fade" d={0.7 + i * 0.15}>
          <T x="146" y={84 + i * 14} size={6} anchor="start">{l}</T>
          <rect x="180" y={79 + i * 14} width="62" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />
        </E>
        <E k="wipe" d={0.8 + i * 0.15}>
          <rect x="180" y={79 + i * 14} width={62 * v} height="5" rx="2.5" fill={G} />
        </E>
      </g>
    ))}
  </>
);

const Personality = () => (
  <>
    {[['CLINICAL', 'POETIC', 0.7], ['PLAYFUL', 'REFINED', 0.82], ['BOLD', 'QUIET', 0.35], ['WARM', 'COOL', 0.25]].map(
      ([a, b, v], i) => {
        const y = 40 + i * 28;
        const x0 = 92 + 136 * v;
        const vals = `${x0};${Math.min(x0 + 22, 226)};${Math.max(x0 - 24, 94)};${x0}`;
        return (
          <g key={a}>
            <E k="fade" d={i * 0.12}>
              <T x="30" y={y + 2} size={7} anchor="start">{a}</T>
              <T x="290" y={y + 2} size={7} anchor="end">{b}</T>
            </E>
            <line className="av av-draw" pathLength="1" style={{ '--d': `${i * 0.12}s` }} x1="92" y1={y} x2="228" y2={y} stroke={L} strokeWidth="3" strokeLinecap="round" />
            <line x1="92" y1={y} x2={x0} y2={y} stroke={G} strokeWidth="3" strokeLinecap="round">
              <animate attributeName="x2" values={vals} keyTimes="0;0.35;0.7;1" dur={`${4 + i * 0.6}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" />
            </line>
            <circle cx={x0} cy={y} r="6" fill={W} stroke={G} strokeWidth="2">
              <animate attributeName="cx" values={vals} keyTimes="0;0.35;0.7;1" dur={`${4 + i * 0.6}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" />
            </circle>
          </g>
        );
      }
    )}
  </>
);

const Sessions = () => (
  <>
    <line className="av av-draw" pathLength="1" style={{ '--d': '0s', animationDuration: '1.2s' }} x1="48" y1="80" x2="272" y2="80" stroke={L} strokeWidth="2" />
    {[1, 2, 3, 4, 5].map((n, i) => (
      <g key={n}>
        <E k="pop" d={0.2 + i * 0.22}>
          <circle cx={48 + i * 56} cy="80" r="17" fill={i === 4 ? G : '#16161D'} stroke={i === 4 ? G : C} strokeWidth="1.5" />
          <T x={48 + i * 56} y="84" size={11} weight={800} fill={i === 4 ? '#0A0A0D' : W}>{n}</T>
        </E>
        <E k="up" d={0.4 + i * 0.22}>
          <T x={48 + i * 56} y={i % 2 ? 122 : 46} size={6.5}>
            {['KICKOFF', 'NAMING', 'MOODBOARD', 'LOGO', 'HANDOVER'][i]}
          </T>
        </E>
      </g>
    ))}
    <circle cy="80" r="3.5" fill={G}>
      <animate attributeName="cx" values="48;272;272;48" keyTimes="0;0.7;0.75;1" dur="5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.7;0.75;1" dur="5s" repeatCount="indefinite" />
    </circle>
    <Pulse cx={272} cy={80} r={17} begin={0.5} />
  </>
);

const NameOptions = () => {
  const names = ['AETHELIA', 'LUMÉRA', 'SOLENE', 'VERDANT', 'KAYA'];
  return (
    <>
      {names.map((n, i) => {
        const x = 18 + i * 60;
        return (
          <g key={n}>
            <E k="up" d={i * 0.12} amb="float" ad={i * 0.5}>
              <rect x={x} y="44" width="52" height="72" rx="8" fill={F} stroke={L} />
              <T x={x + 26} y="62" size={6} fill={M}>0{i + 1}</T>
              <T x={x + 26} y="84" size={6.5} fill={W} weight={700} family="Georgia, serif">{n}</T>
              <rect x={x + 12} y="94" width="28" height="3" rx="1.5" fill={M} />
              <rect x={x + 18} y="102" width="16" height="3" rx="1.5" fill={M} opacity="0.6" />
            </E>
            <Sweep x={x} y={44} w={52} h={72} i={i} n={5} step={1.1} />
          </g>
        );
      })}
      <E k="fade" d={0.9}>
        <T x="160" y="142" size={7} fill={G} weight={700}>5 ORIGINAL NAME CONCEPTS</T>
      </E>
    </>
  );
};

const Story = () => (
  <>
    <E k="left" d={0}>
      <path d="M160 40 C130 30 90 32 62 40 V122 C90 114 130 112 160 124 Z" fill="#1E1E27" stroke={L} />
    </E>
    <E k="right" d={0.1}>
      <path d="M160 40 C190 30 230 32 258 40 V122 C230 114 190 112 160 124 Z" fill="#23232D" stroke={L} />
    </E>
    {[52, 62, 72, 82].map((y, i) => (
      <E key={`l${i}`} k="wipe" d={0.4 + i * 0.15}>
        <rect x="76" y={y} width={i === 3 ? 40 : 70} height="3" rx="1.5" fill={M} />
      </E>
    ))}
    {[56, 66, 76].map((y, i) => (
      <E key={`r${i}`} k="wipe" d={0.7 + i * 0.15}>
        <rect x="176" y={y} width={i === 2 ? 36 : 66} height="3" rx="1.5" fill={M} />
      </E>
    ))}
    <E k="pop" d={1.1} amb="sway">
      <path d="M214 100c10-16 26-18 32-14-2 14-16 22-32 14z" fill={G} opacity="0.9" />
      <path d="M214 100c10-8 20-12 28-14" stroke="#0A0A0D" strokeWidth="1" fill="none" />
    </E>
    <E k="up" d={0.9}>
      <T x="110" y="106" size={9} fill={C} family="Georgia, serif" weight={700}>Once upon…</T>
    </E>
  </>
);

const Future = () => (
  <>
    {[26, 44, 62].map((r, i) => (
      <E key={r} k="pop" d={i * 0.12}>
        <circle cx="160" cy="80" r={r} fill="none" stroke={L} strokeDasharray={i ? '3 4' : ''} className={i === 1 ? 'av-spin' : i === 2 ? 'av-spin-rev' : ''} />
      </E>
    ))}
    <E k="pop" d={0.1}>
      <circle cx="160" cy="80" r="14" fill={G} />
      <T x="160" y="83" size={7} fill="#0A0A0D" weight={800}>CORE</T>
    </E>
    <Pulse cx={160} cy={80} r={14} />
    {[['SKIN', 160, 26], ['MAKEUP', 232, 62], ['HAIR', 218, 122], ['BODY', 102, 122], ['SCENT', 88, 62]].map(([l, x, y], i) => (
      <E key={l} k="pop" d={0.5 + i * 0.15} amb={i % 2 ? 'float' : 'float2'} ad={i * 0.4}>
        <rect x={x - 22} y={y - 9} width="44" height="18" rx="9" fill="#16161D" stroke={C} />
        <T x={x} y={y + 3} size={6.5} fill={W}>{l}</T>
      </E>
    ))}
  </>
);

const Taglines = () => (
  <>
    {[[36, 28, G], [48, 62, C], [60, 96, R]].map(([x, y, col], i) => (
      <g key={i}>
        <E k={i % 2 ? 'left' : 'right'} d={i * 0.2} amb="float" ad={i * 0.7}>
          <rect x={x} y={y} width="224" height="26" rx="13" fill={F} stroke={L} />
          <text x={x + 14} y={y + 21} fontSize="22" fill={col} fontFamily="Georgia, serif">“</text>
          <T x={x + 206} y={y + 16} size={7} fill={col} weight={700}>0{i + 1}</T>
        </E>
        <E k="wipe" d={0.5 + i * 0.2}>
          <rect x={x + 34} y={y + 9} width={[120, 96, 140][i]} height="4" rx="2" fill={W} opacity="0.8" />
        </E>
        <E k="wipe" d={0.65 + i * 0.2}>
          <rect x={x + 34} y={y + 16} width={[70, 60, 44][i]} height="3" rx="1.5" fill={M} />
        </E>
        <Sweep x={x} y={y} w={224} h={26} rx={13} i={i} n={3} step={1.6} color={col} />
      </g>
    ))}
  </>
);

const Domain = () => (
  <>
    <E k="up" d={0}>
      <rect x="42" y="26" width="236" height="110" rx="10" fill="#14141B" stroke={L} />
      <rect x="42" y="26" width="236" height="20" rx="10" fill="#1D1D26" />
      {[0, 1, 2].map((i) => <circle key={i} cx={56 + i * 10} cy="36" r="2.5" fill={[R, C, G][i]} />)}
      <rect x="96" y="31" width="160" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
      <T x="108" y="39" size={6.5} anchor="start" fill={W}>yourbrand.com</T>
    </E>
    <rect x="164" y="33" width="1.5" height="6" fill={G}>
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
    </rect>
    {['.com', '.beauty', '.skin', '.com.bd'].map((d, i) => (
      <g key={d}>
        <E k="left" d={0.4 + i * 0.25}>
          <T x="64" y={68 + i * 17} size={9} anchor="start" fill={W} weight={700}>yourbrand{d}</T>
        </E>
        <E k="pop" d={0.7 + i * 0.25}>
          <rect x="204" y={59 + i * 17} width="56" height="13" rx="6.5" fill="rgba(52,211,153,0.16)" stroke="rgba(52,211,153,0.6)" />
          <T x="232" y={68.5 + i * 17} size={7} fill="#6EE7B7" weight={700}>✓ FREE</T>
        </E>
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
      <E key={i} k="pop" d={i * 0.1} amb={i % 2 ? 'float' : 'float2'} ad={i * 0.35}>
        <rect x={x} y={y} width={w} height={h} rx="6" fill={c} opacity="0.95" />
      </E>
    ))}
    <E k="pop" d={0.9} amb="pulse">
      <circle cx="65" cy="55" r="12" fill="rgba(255,255,255,0.35)" />
    </E>
    <E k="wipe" d={1}>
      <rect x="224" y="38" width="56" height="3" rx="1.5" fill="rgba(0,0,0,0.25)" />
      <rect x="224" y="46" width="36" height="3" rx="1.5" fill="rgba(0,0,0,0.2)" />
    </E>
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
        <E k="up" d={i * 0.15}>
          <rect x={x - 6} y="30" width="62" height="86" rx="8" fill={F} stroke={L} />
          <T x={x + 25} y="108" size={6}>{l}</T>
          <T x={x + 25} y="136" size={7} fill={G} weight={700}>0{i + 1}</T>
        </E>
        <E k="pop" d={0.4 + i * 0.15} amb="float" ad={i * 0.5}>
          <LogoMark x={x + 3 + (1.4 - s) * 6} y={50 + (1.4 - s) * 18} s={s} fill={i === 0 ? G : C} />
        </E>
        <Sweep x={x - 6} y={30} w={62} h={86} i={i} n={4} step={1.3} />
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
    <E k="up" d={0} amb="float" ad={0.6}>
      <Bottle x={60} />
    </E>
    <E k="pop" d={0.5} amb="pulse">
      <LogoMark x={95} y={82} s={0.55} />
    </E>
    <rect x="86" y="74" width="40" height="36" fill="none" stroke={G} strokeDasharray="3 3">
      <animate attributeName="stroke-dashoffset" values="0;12" dur="1.2s" repeatCount="indefinite" />
    </rect>
    <E k="right" d={0.3}>
      <g transform="translate(180 30)">
        <rect width="100" height="100" rx="8" fill={F} stroke={L} />
        <line x1="50" y1="0" x2="50" y2="100" stroke={L} strokeDasharray="3 4" />
        <line x1="0" y1="50" x2="100" y2="50" stroke={L} strokeDasharray="3 4" />
        <LogoMark x={30} y={32} s={0.7} />
        <T x="50" y="92" size={6.5}>MIN 9 MM</T>
      </g>
    </E>
    <rect x="180" y="30" width="100" height="1.5" fill={G} opacity="0.7">
      <animate attributeName="y" values="30;130;30" dur="4s" repeatCount="indefinite" />
    </rect>
    <E k="fade" d={0.8}>
      <T x="236" y="22" size={6.5} fill={G}>CLEAR-SPACE TEST</T>
    </E>
  </>
);

const Typography = () => (
  <>
    <E k="pop" d={0} amb="pulse">
      <text x="52" y="106" fontSize="76" fill={W} fontFamily="Georgia, serif" fontWeight="600">Aa</text>
    </E>
    <E k="up" d={0.3}>
      <text x="68" y="132" fontSize="9" fill={M} style={{ letterSpacing: '0.2em' }}>DISPLAY SERIF</text>
    </E>
    <line className="av av-draw" pathLength="1" style={{ '--d': '0.2s' }} x1="168" y1="36" x2="168" y2="132" stroke={L} />
    <E k="right" d={0.4}>
      <text x="184" y="52" fontSize="15" fill={W} fontFamily="Georgia, serif">Luminous Skin</text>
    </E>
    <E k="right" d={0.6}>
      <text x="184" y="76" fontSize="9" fill={C}>Apply 3–4 drops morning &amp; night.</text>
    </E>
    <E k="right" d={0.8}>
      <text x="184" y="98" fontSize="5.5" fill={M} style={{ letterSpacing: '0.08em' }}>AQUA, NIACINAMIDE, SQUALANE,</text>
      <text x="184" y="106" fontSize="5.5" fill={M} style={{ letterSpacing: '0.08em' }}>ROSA DAMASCENA OIL · 30 ML</text>
    </E>
    <E k="pop" d={1}>
      <rect x="184" y="116" width="34" height="12" rx="6" fill="rgba(255,200,0,0.16)" stroke={G} />
      <T x="201" y="124.5" size={6.5} fill={G} weight={700}>6 PT</T>
    </E>
    <rect x="52" y="112" width="2" height="12" fill={G} opacity="0">
      <animate attributeName="opacity" values="0;0;1;0" keyTimes="0;0.6;0.8;1" dur="1.4s" repeatCount="indefinite" />
    </rect>
  </>
);

const Guideline = () => (
  <>
    {[0, 1, 2].map((i) => (
      <E key={i} k="fan" d={i * 0.18} amb={i === 2 ? 'float' : undefined}>
        <rect x={74 + i * 14} y={30 - i * 4} width="100" height="100" rx="6" fill={['#17171F', '#1D1D26', '#F7F4EF'][i]} stroke={L} />
      </E>
    ))}
    <E k="up" d={0.7} amb="float" ad={0}>
      <g transform="translate(102 34)">
        <rect x="4" y="6" width="26" height="4" rx="2" fill="#0A0A0D" />
        <rect x="4" y="14" width="40" height="3" rx="1.5" fill="rgba(0,0,0,0.35)" />
        {['#DEC3B0', '#BA7664', '#C8AE7E', '#2B211C'].map((c, i) => (
          <rect key={c} x={4 + i * 16} y="26" width="13" height="22" rx="3" fill={c} />
        ))}
        <rect x="4" y="56" width="64" height="30" rx="4" fill="rgba(0,0,0,0.07)" stroke="rgba(0,0,0,0.25)" strokeDasharray="3 3" />
        <LogoMark x={26} y={60} s={0.35} fill="#0A0A0D" />
      </g>
    </E>
    <circle className="av av-ring" pathLength="1" style={{ '--d': '0.5s', animationDuration: '1.4s' }} cx="238" cy="74" r="34" fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" transform="rotate(-90 238 74)" />
    <E k="pop" d={1}>
      <T x="238" y="82" size={28} fill={G} weight={800}>25</T>
      <T x="238" y="104" size={7}>PAGES</T>
    </E>
  </>
);

const Printing = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = -34 + i * 17;
      return (
        <g key={i}>
          <rect x="64" y="38" width="12" height="96" rx="3" fill={['#E7D9C6', '#D5BFA0', '#BE9A74', '#8E6648', '#4A3224'][i]}>
            <animateTransform attributeName="transform" type="rotate" values={`0 70 132;${a} 70 132;${a} 70 132;0 70 132`} keyTimes="0;0.3;0.8;1" dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.2 1;0 0 1 1;0.4 0 0.2 1" />
          </rect>
        </g>
      );
    })}
    <circle cx="70" cy="132" r="5" fill={W} />
    <E k="up" d={0.3} amb="float" ad={0.4}>
      <g transform="translate(150 36)">
        <rect width="70" height="86" rx="6" fill="#1B1B22" stroke={C} />
        <rect x="10" y="12" width="50" height="3" fill="url(#vgold)" />
        <circle cx="35" cy="43" r="14" fill="none" stroke="url(#vgold)" strokeWidth="2" />
        <path d="M28 50l7-14 7 14z" fill="url(#vgold)" />
        <T x="35" y="76" size={6} fill={C}>HOT FOIL</T>
      </g>
    </E>
    <circle cx="185" cy="79" r="14" fill="none" stroke={G} strokeWidth="2.4" opacity="0.8" strokeDasharray="90" strokeLinecap="round">
      <animate attributeName="stroke-dashoffset" values="90;0;0;90" keyTimes="0;0.4;0.8;1" dur="4s" repeatCount="indefinite" />
    </circle>
    <E k="up" d={0.6} amb="float2" ad={0.2}>
      <g transform="translate(236 44)">
        <rect width="56" height="70" rx="4" fill="#F4EEE3" />
        <rect x="6" y="6" width="44" height="58" rx="2" fill="none" stroke="rgba(0,0,0,0.2)" />
        <T x="28" y="38" size={9} fill="#6B5A45" weight={700}>350</T>
        <T x="28" y="48" size={6} fill="#6B5A45">GSM</T>
      </g>
    </E>
  </>
);

const Support = () => (
  <>
    <E k="pop" d={0} amb="float" ad={0.3}>
      <circle cx="86" cy="80" r="30" fill="#16161D" stroke={G} strokeWidth="1.6" />
      <circle cx="86" cy="74" r="10" fill={C} />
      <path d="M68 100c3-16 33-16 36 0" fill={C} />
      <path d="M62 78a24 24 0 0148 0" fill="none" stroke={G} strokeWidth="3" />
      <rect x="58" y="76" width="7" height="14" rx="3" fill={G} />
      <rect x="107" y="76" width="7" height="14" rx="3" fill={G} />
    </E>
    <Pulse cx={86} cy={80} r={32} />
    <E k="left" d={0.5}>
      <rect x="140" y="38" width="130" height="28" rx="12" fill={F} stroke={L} />
      <rect x="152" y="48" width="86" height="4" rx="2" fill={W} opacity="0.8" />
      <rect x="152" y="56" width="52" height="3" rx="1.5" fill={M} />
    </E>
    <E k="right" d={1}>
      <rect x="164" y="76" width="106" height="28" rx="12" fill="rgba(255,200,0,0.16)" stroke={G} />
      <rect x="176" y="86" width="70" height="4" rx="2" fill={W} opacity="0.85" />
      <rect x="176" y="94" width="40" height="3" rx="1.5" fill={M} />
    </E>
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={150 + i * 8} cy="116" r="2.2" fill={M}>
        <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
      </circle>
    ))}
    <circle cx="188" cy="125" r="2.5" fill="#34D399">
      <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite" />
    </circle>
    <E k="fade" d={1.3}>
      <T x="236" y="128" size={7} fill={G} weight={700}>ONLINE · ONE CONTACT</T>
    </E>
  </>
);

const Delivery = () => {
  const dur = 4.2;
  return (
    <>
      <E k="up" d={0}>
        <rect x="30" y="30" width="260" height="100" rx="10" fill={F} stroke={L} />
        <rect x="30" y="30" width="260" height="22" rx="10" fill="#1F1F28" />
        <T x="46" y="45" size={8} anchor="start" fill={W} weight={700}>3-WEEK LAUNCH</T>
      </E>
      {[1, 2, 3].map((n, i) => {
        const t = 0.15 + i * 0.25;
        const dim = 'rgba(255,200,0,0.14)';
        return (
          <E key={n} k="pop" d={0.2 + i * 0.15}>
            <rect x={40 + i * 84} y="62" width="72" height="30" rx="8" fill={dim} stroke="rgba(255,200,0,0.5)">
              <animate attributeName="fill" values={`${dim};${dim};${G};${G};${dim}`} keyTimes={`0;${t};${t + 0.04};0.92;1`} dur={`${dur}s`} repeatCount="indefinite" />
            </rect>
            <T x={76 + i * 84} y="82" size={11} weight={800} fill={G}>
              <animate attributeName="fill" values={`${G};${G};#0A0A0D;#0A0A0D;${G}`} keyTimes={`0;${t};${t + 0.04};0.92;1`} dur={`${dur}s`} repeatCount="indefinite" />
              WEEK {n}
            </T>
          </E>
        );
      })}
      <rect x="40" y="100" width="240" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
      <rect x="40" y="100" width="20" height="6" rx="3" fill="url(#vgold)">
        <animate attributeName="width" values="20;240;240;20" keyTimes="0;0.8;0.92;1" dur={`${dur}s`} repeatCount="indefinite" />
      </rect>
      <E k="fade" d={0.8}>
        <T x="160" y="122" size={7}>KICKOFF → MASTER HANDOVER</T>
      </E>
    </>
  );
};

const Revisions = () => (
  <>
    {[0, 1, 2].map((i) => (
      <E key={i} k="up" d={i * 0.2} amb="float" ad={i * 0.6}>
        <g transform={`translate(${44 + i * 82} 40)`}>
          <rect width="70" height="80" rx="10" fill={F} stroke={i === 2 ? G : L} />
          <circle cx="35" cy="30" r="16" fill="none" stroke={i === 2 ? G : C} strokeWidth="2" strokeDasharray="70 30">
            <animateTransform attributeName="transform" type="rotate" from="0 35 30" to="360 35 30" dur={`${3 + i}s`} repeatCount="indefinite" />
          </circle>
          <path d="M27 30l6 6 11-12" stroke={i === 2 ? G : C} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeDasharray="30" strokeDashoffset="30">
            <animate attributeName="stroke-dashoffset" values="30;0;0;30" keyTimes="0;0.25;0.85;1" dur="4s" begin={`${0.6 + i * 0.5}s`} repeatCount="indefinite" />
          </path>
          <T x="35" y="64" size={7} fill={W} weight={700}>ROUND 0{i + 1}</T>
        </g>
      </E>
    ))}
  </>
);

const FileSupport = () => (
  <>
    <E k="up" d={0} amb="float" ad={0.4}>
      <path d="M96 106a26 26 0 01-4-51 34 34 0 0164-8 28 28 0 0112 59z" fill="#1B1B24" stroke={C} strokeWidth="1.5" />
      <rect x="120" y="68" width="46" height="34" rx="4" fill={G} />
      <path d="M120 74h18l4-6h24" fill="none" stroke="#0A0A0D" strokeWidth="1" />
    </E>
    <E k="pop" d={0.5} amb="pulse">
      <rect x="178" y="74" width="32" height="26" rx="5" fill="#0C0C10" stroke={G} />
      <path d="M186 74v-6a8 8 0 0116 0v6" fill="none" stroke={G} strokeWidth="2" />
      <circle cx="194" cy="86" r="3" fill={G} />
    </E>
    {[['AI', 236, 52], ['PDF', 258, 78], ['SVG', 236, 104]].map(([l, x, y], i) => (
      <g key={l}>
        <E k="right" d={0.7 + i * 0.2} amb="float2" ad={i * 0.5}>
          <rect x={x - 14} y={y - 9} width="28" height="18" rx="5" fill={F} stroke={L} />
          <T x={x} y={y + 3} size={7} fill={W} weight={700}>{l}</T>
        </E>
        <circle r="2.4" fill={G}>
          <animate attributeName="cx" values={`${x - 16};212`} dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
          <animate attributeName="cy" values={`${y};76`} dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
        </circle>
      </g>
    ))}
    <E k="fade" d={1.2}>
      <T x="160" y="144" size={7} fill={G} weight={700}>12-MONTH CLOUD VAULT</T>
    </E>
  </>
);

/* ------------------------------- ADD-ONS ------------------------------- */

const Industry = () => (
  <>
    {[0.9, 0.55, 0.72, 0.4, 0.62].map((v, i) => (
      <E key={i} k="grow" d={i * 0.12}>
        <rect x={52 + i * 28} y={128 - 86 * v} width="18" height={86 * v} rx="4" fill={i === 0 ? G : 'rgba(255,255,255,0.16)'} />
      </E>
    ))}
    <line className="av av-draw" pathLength="1" style={{ '--d': '0s' }} x1="42" y1="128" x2="200" y2="128" stroke={L} />
    <E k="fade" d={0.6}>
      <T x="61" y="142" size={6} fill={G}>YOU</T>
      {['A', 'B', 'C', 'D'].map((l, i) => <T key={l} x={89 + i * 28} y="142" size={6}>{l}</T>)}
    </E>
    <E k="pop" d={0.3}>
      <circle cx="256" cy="80" r="38" fill="none" stroke={L} />
      <circle cx="256" cy="80" r="22" fill="none" stroke={L} strokeDasharray="3 4" />
    </E>
    <line x1="256" y1="80" x2="256" y2="42" stroke={G} strokeWidth="1.5" opacity="0.7">
      <animateTransform attributeName="transform" type="rotate" from="0 256 80" to="360 256 80" dur="4s" repeatCount="indefinite" />
    </line>
    {[[240, 62], [276, 70], [262, 100], [236, 94]].map(([x, y], i) => (
      <E key={i} k="pop" d={0.6 + i * 0.12} amb="pulse" ad={i * 0.5}>
        <circle cx={x} cy={y} r="4" fill={M} />
      </E>
    ))}
    <circle cx="258" cy="80" r="6" fill={G} />
    <Pulse cx={258} cy={80} r={6} />
    <E k="fade" d={0.9}>
      <T x="256" y="34" size={6.5} fill={G}>WHITESPACE</T>
    </E>
  </>
);

const Sound = () => (
  <>
    {Array.from({ length: 31 }).map((_, i) => {
      const h = 10 + Math.abs(Math.sin(i * 0.7) * 44) + (i % 3) * 5;
      const d = `${1.2 + (i % 5) * 0.2}s`;
      return (
        <rect key={i} x={40 + i * 8.4} y={80 - h / 2} width="4" height={h} rx="2" fill={i > 10 && i < 21 ? G : 'rgba(255,255,255,0.28)'}>
          <animate attributeName="height" values={`${h};${h * 0.45};${h * 1.1};${h}`} dur={d} repeatCount="indefinite" />
          <animate attributeName="y" values={`${80 - h / 2};${80 - h * 0.225};${80 - h * 0.55};${80 - h / 2}`} dur={d} repeatCount="indefinite" />
        </rect>
      );
    })}
    <E k="up" d={0.2}>
      <T x="160" y="24" size={9} fill={W} family="Georgia, serif" weight={700}>“AE · THE · LI · A”</T>
    </E>
    <E k="up" d={0.5}>
      <T x="160" y="142" size={7}>বাংলা · ENGLISH · CLARITY SCORE 9.4</T>
    </E>
  </>
);

const SocialKit = () => (
  <>
    <E k="up" d={0} amb="float" ad={0.3}>
      <rect x="102" y="12" width="116" height="140" rx="16" fill="#101016" stroke={L} strokeWidth="1.5" />
      <rect x="148" y="17" width="24" height="4" rx="2" fill={L} />
    </E>
    {[0, 1, 2, 3].map((i) => (
      <E key={i} k="pop" d={0.4 + i * 0.1}>
        <circle cx={122 + i * 26} cy="42" r="9" fill="none" stroke={i === 0 ? G : C} strokeWidth="1.6" strokeDasharray={i === 0 ? '14 6' : undefined}>
          {i === 0 && <animateTransform attributeName="transform" type="rotate" from="0 122 42" to="360 122 42" dur="4s" repeatCount="indefinite" />}
        </circle>
      </E>
    ))}
    {[[112, 60, 96, 34, '#DEC3B0'], [112, 98, 30, 30, '#BA7664'], [145, 98, 30, 30, '#2B211C'], [178, 98, 30, 30, '#C8AE7E']].map(([x, y, w, h, c], i) => (
      <E key={i} k="pop" d={0.7 + i * 0.12}>
        <rect x={x} y={y} width={w} height={h} rx="3" fill={c} />
      </E>
    ))}
    <E k="pop" d={1.1}>
      <LogoMark x={146} y={64} s={0.4} fill="#2B211C" />
    </E>
    <E k="left" d={0.5} amb="float2" ad={0.2}>
      <rect x="30" y="52" width="58" height="34" rx="6" fill={F} stroke={L} />
      <T x="59" y="73" size={6.5} fill={C}>COVER</T>
    </E>
    <E k="right" d={0.7} amb="float" ad={0.6}>
      <rect x="232" y="64" width="58" height="34" rx="6" fill={F} stroke={L} />
      <T x="261" y="85" size={6.5} fill={C}>STORIES</T>
    </E>
    <text x="196" y="120" fontSize="10" fill={R} textAnchor="middle" opacity="0">
      ♥
      <animate attributeName="y" values="120;86" dur="2.4s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite" />
    </text>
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
    {[[40, 60, 64, 64, '#F4EEE3'], [128, 44, 64, 80, '#DEC3B0'], [216, 72, 64, 52, '#2B211C']].map(([x, y, w, h, c], i) => (
      <g key={i}>
        <E k="up" d={i * 0.2} amb={i % 2 ? 'float' : 'float2'} ad={i * 0.5}>
          <Box x={x} y={y} w={w} h={h} c={c} />
        </E>
        <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="none" stroke={G} strokeDasharray="3 3">
          <animate attributeName="stroke-dashoffset" values="0;12" dur="1.4s" repeatCount="indefinite" />
        </rect>
        <E k="fade" d={0.6 + i * 0.15}>
          <T x={x + w / 2} y="144" size={6.5} fill={G}>SKU 0{i + 1}</T>
        </E>
      </g>
    ))}
  </>
);

const Renders3D = () => (
  <>
    <ellipse cx="160" cy="132" rx="90" ry="10" fill="rgba(255,200,0,0.1)" />
    <ellipse cx="160" cy="130" rx="56" ry="6" fill="rgba(0,0,0,0.5)">
      <animate attributeName="rx" values="56;48;56" dur="4.5s" repeatCount="indefinite" />
    </ellipse>
    <E k="up" d={0} amb="float" ad={0}>
      <rect x="132" y="40" width="26" height="14" rx="4" fill={C} />
      <rect x="124" y="52" width="42" height="10" rx="2" fill="url(#vgold)" />
      <rect x="114" y="62" width="62" height="64" rx="10" fill="rgba(236,208,147,0.22)" stroke={C} />
      <rect x="122" y="70" width="10" height="48" rx="5" fill="rgba(255,255,255,0.28)">
        <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3s" repeatCount="indefinite" />
      </rect>
    </E>
    <E k="left" d={0.4} amb="spin3d">
      <path d="M44 112l22-12 22 12v24l-22 12-22-12z" fill="#1E1E27" stroke={C} />
      <path d="M44 112l22 12 22-12M66 124v24" stroke={C} fill="none" />
    </E>
    <E k="right" d={0.6} amb="float2" ad={0.8}>
      <circle cx="246" cy="100" r="26" fill="#BA7664" />
      <circle cx="238" cy="92" r="9" fill="rgba(255,255,255,0.3)" />
    </E>
    <E k="pop" d={1}>
      <T x="262" y="38" size={9} fill={G} weight={800}>4K</T>
      <T x="58" y="38" size={7}>3D</T>
    </E>
  </>
);

const PrKit = () => (
  <>
    <E k="up" d={0}>
      <path d="M70 70h180v62H70z" fill="#1F1F28" stroke={C} />
    </E>
    <g>
      <g transform="rotate(-8 135 53)">
        <rect x="104" y="30" width="62" height="46" rx="3" fill="#F7F4EF" />
        <rect x="114" y="42" width="38" height="3" rx="1.5" fill="#2B211C" />
        <rect x="114" y="50" width="28" height="3" rx="1.5" fill="rgba(0,0,0,0.3)" />
      </g>
      <animateTransform attributeName="transform" type="translate" values="0 14;0 -4;0 -4;0 14" keyTimes="0;0.3;0.8;1" dur="5s" repeatCount="indefinite" />
    </g>
    <E k="down" d={0.2}>
      <path d="M60 70l20-24h160l20 24z" fill="#2A2A35" stroke={C} />
    </E>
    <E k="grow" d={0.5}>
      <rect x="152" y="70" width="16" height="62" fill={G} />
    </E>
    <E k="pop" d={0.8} amb="sway">
      <path d="M160 70c-18-22-34-8-22 0M160 70c18-22 34-8 22 0" fill="none" stroke={G} strokeWidth="3" />
    </E>
    <E k="pop" d={1} amb="pulse">
      <circle cx="214" cy="52" r="13" fill={G} />
      <LogoMark x={206} y={44} s={0.22} fill="#0A0A0D" />
    </E>
    <E k="fade" d={1.1}>
      <T x="160" y="148" size={7}>PR BOX · TISSUE · SEAL · NOTE CARD</T>
    </E>
  </>
);

const Motion = () => (
  <>
    <E k="up" d={0} amb="float" ad={0.3}>
      <rect x="118" y="10" width="84" height="140" rx="12" fill="#101016" stroke={L} strokeWidth="1.5" />
      <rect x="124" y="16" width="72" height="116" rx="8" fill="#17171F" />
    </E>
    <E k="pop" d={0.4}>
      <circle cx="160" cy="74" r="20" fill={G} />
      <path d="M154 63l16 11-16 11z" fill="#0A0A0D" />
    </E>
    <Pulse cx={160} cy={74} r={20} />
    <rect x="130" y="124" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
    <rect x="130" y="124" width="4" height="3" rx="1.5" fill={G}>
      <animate attributeName="width" values="4;60;60;4" keyTimes="0;0.85;0.95;1" dur="3.4s" repeatCount="indefinite" />
    </rect>
    {[['9:16', 52, 40, 'left'], ['REEL', 52, 70, 'left'], ['LOGO', 268, 50, 'right'], ['TEASER', 268, 84, 'right']].map(
      ([l, x, y, k], i) => (
        <E key={l} k={k} d={0.5 + i * 0.15} amb="float2" ad={i * 0.4}>
          <rect x={x - 26} y={y - 11} width="52" height="22" rx="11" fill={F} stroke={L} />
          <T x={x} y={y + 3} size={7} fill={C} weight={700}>{l}</T>
        </E>
      )
    )}
  </>
);

const Store = () => (
  <>
    <E k="up" d={0}>
      <rect x="34" y="18" width="252" height="126" rx="10" fill="#14141B" stroke={L} />
      <rect x="34" y="18" width="252" height="18" rx="10" fill="#1D1D26" />
      {[0, 1, 2].map((i) => <circle key={i} cx={48 + i * 10} cy="27" r="2.5" fill={[R, C, G][i]} />)}
      <LogoMark x={140} y={20} s={0.14} />
    </E>
    <E k="pop" d={0.3} amb="pulse">
      <text x="276" y="30" fontSize="9" fill={G} textAnchor="end">🛒 2</text>
    </E>
    {[['#DEC3B0', 'SERUM'], ['#BA7664', 'CREAM'], ['#C8AE7E', 'OIL'], ['#2B211C', 'MASK']].map(([c, l], i) => (
      <E key={l} k="up" d={0.3 + i * 0.15} amb="float" ad={i * 0.5}>
        <rect x={46 + i * 60} y="46" width="52" height="52" rx="6" fill={c} />
        <rect x={46 + i * 60} y="102" width="34" height="3" rx="1.5" fill={W} opacity="0.8" />
        <T x={46 + i * 60} y="118" size={6.5} anchor="start" fill={G} weight={700}>৳ 1,{2 + i}00</T>
        <T x={72 + i * 60} y="76" size={6.5} fill="rgba(0,0,0,0.5)">{l}</T>
      </E>
    ))}
    <E k="pop" d={1} amb="pulse">
      <rect x="238" y="104" width="42" height="26" rx="13" fill={G} />
      <T x="259" y="120" size={7} fill="#0A0A0D" weight={800}>BUY</T>
    </E>
    <E k="fade" d={1.2}>
      <T x="240" y="138" size={5.5}>bKash · Nagad · COD</T>
    </E>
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
  'social-launch-templates': SocialKit,
  'packaging-3sku': Packaging,
  'renders-3d': Renders3D,
  'pr-unboxing-kit': PrKit,
  'motion-reel-pack': Motion,
  'ecommerce-storefront': Store,
};

export default function ItemVisual({ id, className = '' }) {
  const Art = MAP[id];
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  const [rep, setRep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRun(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setRun(entry.isIntersecting);
        if (entry.isIntersecting) setRep((r) => r + 1);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!Art) return null;
  return (
    <div
      ref={ref}
      onMouseEnter={() => setRep((r) => r + 1)}
      className={`relative overflow-hidden bg-[#121218] ${run ? 'av-run' : ''} ${className}`}
    >
      <div className="w-full h-full transition-transform duration-500 group-hover/visual:scale-[1.04]">
        <div key={rep} className="w-full h-full">
          <Frame>
            <Art />
          </Frame>
        </div>
      </div>
    </div>
  );
}
