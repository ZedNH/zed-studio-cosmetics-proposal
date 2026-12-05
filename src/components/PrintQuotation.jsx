import React from 'react';
import {
  AGENCY_INFO,
  PILLARS,
  CORE_DELIVERABLES,
  OPTIONAL_ADDONS,
  formatBDT,
  toBnDigits,
} from '../data/proposalData';

const TXT = {
  en: {
    quotation: 'QUOTATION',
    tagline: 'Brand Strategy · Identity · Cosmetics Packaging',
    ref: 'Quotation No.',
    date: 'Date',
    preparedFor: 'Prepared For',
    project: 'Project',
    projectName: 'Cosmetics Brand Launching',
    validity: 'Valid For',
    validityVal: '30 days',
    delivery: 'Delivery',
    intro:
      'Thank you for considering ZED Studio. This quotation covers a complete brand strategy, naming, responsive visual identity and print production package to launch your cosmetics brand with a premium market presence.',
    scope: 'Scope of Work — Core Package',
    included: 'Included',
    addons: 'Selected Optional Services',
    addonsAvail: 'Optional Services Available on Request',
    invest: 'Investment Summary',
    item: 'Item',
    amount: 'Amount',
    core: 'Cosmetics Brand Launching — Core Package (20 deliverables)',
    total: 'TOTAL QUOTATION',
    payment: 'Payment Schedule',
    kickoff: 'At Kickoff (50%)',
    mid: 'On Identity Approval (30%)',
    handover: 'On Final Handover (20%)',
    terms: 'Terms & Inclusions',
    termsList: [
      'Delivery time: {w} weeks from kickoff and receipt of the first payment.',
      '5 strategy sessions and 3 rounds of revision are included in the core package.',
      'A dedicated support manager is assigned for the whole project.',
      'Master brand files are backed up and supported for 1 year after handover.',
      'All amounts are in Bangladeshi Taka (BDT). This quotation is valid for 30 days.',
    ],
    accept: 'Acceptance',
    clientSign: 'Client Signature & Date',
    zedSign: 'ZED Studio — Authorized Signature',
    thanks: 'Thank you — we look forward to building your brand.',
    weeks: 'weeks',
    notes: 'Project Notes',
  },
  bn: {
    quotation: 'কোটেশন',
    tagline: 'ব্র্যান্ড স্ট্র্যাটেজি · আইডেন্টিটি · কসমেটিকস প্যাকেজিং',
    ref: 'কোটেশন নং',
    date: 'তারিখ',
    preparedFor: 'প্রস্তুত করা হয়েছে',
    project: 'প্রজেক্ট',
    projectName: 'কসমেটিকস ব্র্যান্ড লঞ্চিং',
    validity: 'মেয়াদ',
    validityVal: '৩০ দিন',
    delivery: 'ডেলিভারি',
    intro:
      'ZED Studio-কে বিবেচনা করার জন্য ধন্যবাদ। এই কোটেশনে আপনার কসমেটিকস ব্র্যান্ডকে প্রিমিয়ামভাবে বাজারে আনার জন্য পূর্ণাঙ্গ ব্র্যান্ড স্ট্র্যাটেজি, নামকরণ, রেসপনসিভ ভিজ্যুয়াল আইডেন্টিটি ও প্রিন্ট প্রোডাকশন প্যাকেজ অন্তর্ভুক্ত।',
    scope: 'কাজের পরিধি — মূল প্যাকেজ',
    included: 'অন্তর্ভুক্ত',
    addons: 'নির্বাচিত অতিরিক্ত সার্ভিস',
    addonsAvail: 'অনুরোধে পাওয়া যাবে এমন অতিরিক্ত সার্ভিস',
    invest: 'বাজেট সারসংক্ষেপ',
    item: 'বিবরণ',
    amount: 'পরিমাণ',
    core: 'কসমেটিকস ব্র্যান্ড লঞ্চিং — মূল প্যাকেজ (২০টি ডেলিভারেবল)',
    total: 'সর্বমোট কোটেশন',
    payment: 'পেমেন্ট শিডিউল',
    kickoff: 'কাজ শুরুতে (৫০%)',
    mid: 'আইডেন্টিটি অনুমোদনে (৩০%)',
    handover: 'চূড়ান্ত হস্তান্তরে (২০%)',
    terms: 'শর্তাবলি ও অন্তর্ভুক্তি',
    termsList: [
      'ডেলিভারি সময়: কাজ শুরু ও প্রথম পেমেন্ট প্রাপ্তির পর {w} সপ্তাহ।',
      'মূল প্যাকেজে ৫টি স্ট্র্যাটেজি সেশন ও ৩টি রিভিশন রাউন্ড অন্তর্ভুক্ত।',
      'পুরো প্রজেক্টের জন্য একজন ডেডিকেটেড সাপোর্ট ম্যানেজার থাকবেন।',
      'হস্তান্তরের পর ১ বছর মাস্টার ব্র্যান্ড ফাইল ব্যাকআপ ও সাপোর্ট দেওয়া হবে।',
      'সব পরিমাণ বাংলাদেশি টাকায়। কোটেশনের মেয়াদ ৩০ দিন।',
    ],
    accept: 'অনুমোদন',
    clientSign: 'ক্লায়েন্টের স্বাক্ষর ও তারিখ',
    zedSign: 'ZED Studio — অনুমোদিত স্বাক্ষর',
    thanks: 'ধন্যবাদ — আপনার ব্র্যান্ড গড়ে তুলতে আমরা প্রস্তুত।',
    weeks: 'সপ্তাহ',
    notes: 'প্রজেক্ট নোট',
  },
};

export default function PrintQuotation({ lang, selectedAddons, clientName, brandNote }) {
  const t = TXT[lang];
  const num = (n) => (lang === 'bn' ? toBnDigits(n) : String(n));
  const chosen = OPTIONAL_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const total = AGENCY_INFO.basePriceBDT + chosen.reduce((s, a) => s + a.priceBDT, 0);
  const extra = chosen.reduce((s, a) => s + a.extraWeeks, 0);
  const weeks = AGENCY_INFO.deliveryWeeks + Math.min(4, Math.ceil(extra * 0.65));

  const now = new Date();
  const dateStr = now.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const refNo = `ZED-Q-${stamp}`;
  const pct = (r) => formatBDT(Math.round(total * r), lang);

  const pillars = PILLARS.filter((p) => p.id !== 'all');

  return (
    <div className="pq-doc hidden print-only">
      {/* Header */}
      <div className="pq-header">
        <div className="pq-brand">
          <img src={`${import.meta.env.BASE_URL}zed-logo.png`} alt="ZED Studio" />
          <div>
            <div className="pq-brand-name">ZED STUDIO</div>
            <div className="pq-brand-sub">{t.tagline}</div>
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
          <div className="pq-value">{clientName?.trim() || '______________________'}</div>
        </div>
        <div>
          <div className="pq-label">{t.project}</div>
          <div className="pq-value">{t.projectName}</div>
        </div>
        <div>
          <div className="pq-label">{t.delivery}</div>
          <div className="pq-value">
            {num(weeks)} {t.weeks}
          </div>
        </div>
        <div>
          <div className="pq-label">{t.validity}</div>
          <div className="pq-value">{t.validityVal}</div>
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
      {pillars.map((p) => {
        const items = CORE_DELIVERABLES.filter((d) => d.pillar === p.id);
        return (
          <div key={p.id} className="pq-pillar">
            <div className="pq-pillar-title">{p.label[lang]}</div>
            <div className="pq-items">
              {items.map((d) => (
                <div key={d.id} className="pq-item">
                  <div className="pq-item-num">{d.number[lang]}</div>
                  <div>
                    <div className="pq-item-title">{d.title[lang]}</div>
                    <div className="pq-item-desc">{d.shortDesc[lang]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Add-ons */}
      <h2 className="pq-h2">{chosen.length ? t.addons : t.addonsAvail}</h2>
      <div className="pq-addons">
        {(chosen.length ? chosen : OPTIONAL_ADDONS).map((a) => (
          <div key={a.id} className="pq-addon">
            <div className="pq-addon-head">
              <span>{a.title[lang]}</span>
              <b>+ {formatBDT(a.priceBDT, lang)}</b>
            </div>
            <div className="pq-item-desc">{a.shortDesc[lang]}</div>
          </div>
        ))}
      </div>

      {/* Investment */}
      <div className="pq-keep">
        <h2 className="pq-h2">{t.invest}</h2>
        <table className="pq-table">
          <thead>
            <tr>
              <th>{t.item}</th>
              <th className="r">{t.amount}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t.core}</td>
              <td className="r">{formatBDT(AGENCY_INFO.basePriceBDT, lang)}</td>
            </tr>
            {chosen.map((a) => (
              <tr key={a.id}>
                <td>+ {a.title[lang]}</td>
                <td className="r">{formatBDT(a.priceBDT, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pq-total">
          <span>{t.total}</span>
          <span>{formatBDT(total, lang)}</span>
        </div>

        <h2 className="pq-h2">{t.payment}</h2>
        <div className="pq-pay">
          {[
            [t.kickoff, 0.5],
            [t.mid, 0.3],
            [t.handover, 0.2],
          ].map(([l, r]) => (
            <div key={l} className="pq-pay-box">
              <div className="pq-label">{l}</div>
              <div className="pq-pay-amt">{pct(r)}</div>
            </div>
          ))}
        </div>

        <h2 className="pq-h2">{t.terms}</h2>
        <ul className="pq-terms">
          {t.termsList.map((s) => (
            <li key={s}>{s.replace('{w}', num(weeks))}</li>
          ))}
        </ul>

        <h2 className="pq-h2">{t.accept}</h2>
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
        <div className="pq-thanks">{t.thanks}</div>
      </div>
    </div>
  );
}
