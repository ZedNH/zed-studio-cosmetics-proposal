import React from 'react';
import { PILLARS, toBnDigits } from '../data/proposalData';
import { formatCurrency } from '../utils/proposalConfig';

const TXT = {
  en: {
    quotation: 'QUOTATION',
    tagline: 'Brand Strategy · Identity · Cosmetics Packaging',
    ref: 'Quotation No.',
    date: 'Date',
    preparedFor: 'Prepared For',
    project: 'Project',
    validity: 'Valid For',
    delivery: 'Delivery',
    intro:
      'Thank you for considering ZED Studio. This quotation covers a complete brand strategy, naming, responsive visual identity and print production package to launch your cosmetics brand with a premium market presence.',
    scope: 'Scope of Work — Core Package',
    invest: 'Investment Summary',
    core: 'Core Package ({n} deliverables)',
    total: 'TOTAL QUOTATION',
    payment: 'Payment Schedule',
    kickoff: 'At Kickoff ({p}%)',
    mid: 'On Identity Approval ({p}%)',
    handover: 'On Final Handover ({p}%)',
    terms: 'Terms & Inclusions',
    termsList: [
      'Delivery time: {w} weeks from kickoff and first payment.',
      '{s} strategy sessions and {r} rounds of revision included.',
      '25-Page Visual Brand Book & Printing Materials Guide included.',
      'Master files backed up & supported for {f} year(s) post-handover.',
      'All amounts in {c}. Valid for {v} days from date of issue.',
    ],
    clientSign: 'Client Signature & Date',
    zedSign: 'ZED Studio — Authorized Signature',
    thanks: 'Thank you — we look forward to building your brand.',
    weeks: 'weeks',
    days: 'days',
    notes: 'Project Notes',
    optLine:
      'Optional add-ons (packaging design, 3D renders, social kit, e-commerce website and more) are available on request.',
  },
  bn: {
    quotation: 'কোটেশন',
    tagline: 'ব্র্যান্ড স্ট্র্যাটেজি · আইডেন্টিটি · কসমেটিকস প্যাকেজিং',
    ref: 'কোটেশন নং',
    date: 'তারিখ',
    preparedFor: 'প্রস্তুত করা হয়েছে',
    project: 'প্রজেক্ট',
    validity: 'মেয়াদ',
    delivery: 'ডেলিভারি',
    intro:
      'ZED Studio-কে বিবেচনা করার জন্য ধন্যবাদ। এই কোটেশনে আপনার কসমেটিকস ব্র্যান্ডকে প্রিমিয়ামভাবে বাজারে আনার জন্য পূর্ণাঙ্গ ব্র্যান্ড স্ট্র্যাটেজি, নামকরণ, রেসপনসিভ ভিজ্যুয়াল আইডেন্টিটি ও প্রিন্ট প্রোডাকশন প্যাকেজ অন্তর্ভুক্ত।',
    scope: 'কাজের পরিধি — মূল প্যাকেজ',
    invest: 'বাজেট সারসংক্ষেপ',
    core: 'মূল প্যাকেজ ({n}টি ডেলিভারেবল)',
    total: 'সর্বমোট কোটেশন',
    payment: 'পেমেন্ট শিডিউল',
    kickoff: 'কাজ শুরুতে ({p}%)',
    mid: 'আইডেন্টিটি অনুমোদনে ({p}%)',
    handover: 'চূড়ান্ত হস্তান্তরে ({p}%)',
    terms: 'শর্তাবলি ও অন্তর্ভুক্তি',
    termsList: [
      'ডেলিভারি সময়: কাজ শুরু ও প্রথম পেমেন্ট প্রাপ্তির পর {w} সপ্তাহ।',
      'মূল প্যাকেজে {s}টি স্ট্র্যাটেজি সেশন ও {r}টি রিভিশন রাউন্ড অন্তর্ভুক্ত।',
      '২৫ পৃষ্ঠার ভিজ্যুয়াল ব্র্যান্ড বুক ও প্রিন্টিং গাইডলাইন অন্তর্ভুক্ত।',
      'হস্তান্তরের পর {f} বছর মাস্টার ব্র্যান্ড ফাইল ব্যাকআপ ও সাপোর্ট দেওয়া হবে।',
      'কোটেশনের মেয়াদ {v} দিন।',
    ],
    clientSign: 'ক্লায়েন্টের স্বাক্ষর ও তারিখ',
    zedSign: 'ZED Studio — অনুমোদিত স্বাক্ষর',
    thanks: 'ধন্যবাদ — আপনার ব্র্যান্ড গড়ে তুলতে আমরা প্রস্তুত।',
    weeks: 'সপ্তাহ',
    days: 'দিন',
    notes: 'প্রজেক্ট নোট',
    optLine:
      'অতিরিক্ত সার্ভিস (প্যাকেজিং ডিজাইন, ৩ডি রেন্ডার, সোশ্যাল কিট, ই-কমার্স ওয়েবসাইট ইত্যাদি) অনুরোধে পাওয়া যাবে।',
  },
};

export default function PrintQuotation({
  lang,
  config,
  selectedAddons,
  clientName,
  brandNote,
}) {
  const t = TXT[lang];
  const num = (n) => (lang === 'bn' ? toBnDigits(n) : String(n));
  const fmt = (amt) => formatCurrency(amt, lang, config.currency);

  const enabledCore = config.deliverables.filter((d) => d.enabled);
  const enabledAddons = config.addons.filter((a) => a.enabled);
  const chosen = enabledAddons.filter((a) => selectedAddons.includes(a.id));

  const netBase = Math.max(0, config.basePriceBDT - (config.discountBDT || 0));
  const total = netBase + chosen.reduce((s, a) => s + a.priceBDT, 0);
  const extra = chosen.reduce((s, a) => s + (a.extraWeeks || 0), 0);
  const weeks = config.deliveryWeeks + Math.min(4, Math.ceil(extra * 0.65));
  const split = config.paymentSplit || [50, 30, 20];

  const now = new Date();
  const dateStr = now.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const refNo = config.quotationRef?.trim() || `ZED-Q-${stamp}`;
  const pct = (r) => fmt(Math.round(total * r));

  const displayClient = clientName?.trim() || config.clientName?.trim() || '______________________';
  const contactName = config.agencyContactName || 'Tushar';
  const contactPhone = config.agencyWhatsApp || '+8801302100428';
  const pillars = PILLARS.filter((p) => p.id !== 'all');

  return (
    <div className="pq-doc hidden print-only">
      {/* Header with ZED Studio × Client Logo */}
      <div className="pq-header">
        <div className="pq-brand">
          <img src={`${import.meta.env.BASE_URL}zed-logo.png`} alt="ZED Studio" />
          {config.clientLogo && (
            <>
              <span style={{ fontWeight: 700, color: '#777' }}>×</span>
              <img src={config.clientLogo} alt={displayClient} />
            </>
          )}
          <div>
            <div className="pq-brand-name">ZED STUDIO</div>
            <div className="pq-brand-sub">{t.tagline}</div>
            <div className="pq-brand-sub" style={{ color: '#192418', fontWeight: 700 }}>
              {lang === 'bn'
                ? `যোগাযোগ: ${contactName} · হোয়াটসঅ্যাপ / ফোন: ${contactPhone}`
                : `Contact: ${contactName} · WhatsApp / Phone: ${contactPhone}`}
            </div>
          </div>
        </div>
        <div className="pq-title">
          <div className="pq-title-main">{t.quotation}</div>
          <div className="pq-title-meta">
            {t.ref}: <b>{refNo}</b>
          </div>
          <div className="pq-title-meta">
            {t.date}: <b>{dateStr}</b>
          </div>
        </div>
      </div>
      <div className="pq-rule" />

      {/* Meta */}
      <div className="pq-meta">
        <div>
          <div className="pq-label">{t.preparedFor}</div>
          <div className="pq-value">{displayClient}</div>
        </div>
        <div>
          <div className="pq-label">{t.project}</div>
          <div className="pq-value">{config.projectTitle[lang]}</div>
        </div>
        <div>
          <div className="pq-label">{t.delivery}</div>
          <div className="pq-value">
            {num(weeks)} {t.weeks}
          </div>
        </div>
        <div>
          <div className="pq-label">{t.validity}</div>
          <div className="pq-value">
            {num(config.validityDays || 30)} {t.days}
          </div>
        </div>
      </div>

      <p className="pq-intro">{t.intro}</p>
      {brandNote?.trim() && (
        <p className="pq-note">
          <b>{t.notes}:</b> {brandNote.trim()}
        </p>
      )}

      {/* Scope */}
      <h2 className="pq-h2">{t.scope}</h2>
      <div className="pq-pillars">
        {pillars.map((p) => {
          const items = enabledCore.filter((d) => d.pillar === p.id);
          if (items.length === 0) return null;
          return (
            <div key={p.id} className="pq-pillar">
              <div className="pq-pillar-title">{p.label[lang]}</div>
              <ul className="pq-list">
                {items.map((d) => (
                  <li key={d.id}>
                    <span className="pq-item-num">{d.number[lang]}</span>
                    <span>{d.title[lang].split(' (')[0]}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Investment */}
      <h2 className="pq-h2">{t.invest}</h2>
      <table className="pq-table">
        <tbody>
          <tr>
            <td>{t.core.replace('{n}', num(enabledCore.length))}</td>
            <td className="r">{fmt(config.basePriceBDT)}</td>
          </tr>
          {config.discountBDT > 0 && (
            <tr>
              <td style={{ color: '#2F4F1C', fontWeight: 700 }}>{config.discountLabel}</td>
              <td className="r" style={{ color: '#2F4F1C' }}>
                - {fmt(config.discountBDT)}
              </td>
            </tr>
          )}
          {chosen.map((a) => (
            <tr key={a.id}>
              <td>+ {a.title[lang].split(' (')[0]}</td>
              <td className="r">{fmt(a.priceBDT)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {chosen.length === 0 && <div className="pq-opt">{t.optLine}</div>}
      <div className="pq-total">
        <span>{t.total}</span>
        <span>{fmt(total)}</span>
      </div>

      <div className="pq-two">
        <div>
          <h2 className="pq-h2">{t.payment}</h2>
          <div className="pq-pay">
            {[
              [t.kickoff.replace('{p}', num(split[0])), split[0] / 100],
              [t.mid.replace('{p}', num(split[1])), split[1] / 100],
              [t.handover.replace('{p}', num(split[2])), split[2] / 100],
            ]
              .filter(([, r]) => r > 0)
              .map(([l, r]) => (
                <div key={l} className="pq-pay-row">
                  <span>{l}</span>
                  <b>{pct(r)}</b>
                </div>
              ))}
          </div>
        </div>
        <div>
          <h2 className="pq-h2">{t.terms}</h2>
          <ul className="pq-terms">
            {t.termsList.map((s) => (
              <li key={s}>
                {s
                  .replace('{w}', num(weeks))
                  .replace('{s}', num(config.strategySessions))
                  .replace('{r}', num(config.revisionRounds))
                  .replace('{f}', num(config.fileSupportYears))
                  .replace('{c}', config.currency || 'BDT')
                  .replace('{v}', num(config.validityDays || 30))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pq-sign">
        <div>
          <div className="pq-sign-line" />
          <div className="pq-label">{t.clientSign}</div>
        </div>
        <div>
          <div className="pq-sign-line" />
          <div className="pq-label">{t.zedSign}</div>
        </div>
      </div>
      <div className="pq-thanks">
        {t.thanks} · <b>{contactName}</b> ({contactPhone})
      </div>
    </div>
  );
}
