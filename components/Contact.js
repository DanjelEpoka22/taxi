'use client';

import { useState } from 'react';
import { useApp } from '../lib/context';
import { nicePhone, waLink } from '../lib/message';
import { PhoneIcon, ViberIcon, WhatsAppIcon } from './Icons';

function Social({ url, name }) {
  const { t } = useApp();
  if (!/^https:\/\//.test(url || '')) return <span className="h-14 px-5 grid place-items-center rounded-xl border border-dashed border-[var(--border)] text-[var(--muted)]">{name}, {t('soon')}</span>;
  return <a href={url} target="_blank" rel="noopener noreferrer" className="h-14 px-5 grid place-items-center rounded-xl border border-[var(--border)] font-semibold hover:border-[var(--accent)] transition-colors">{name}</a>;
}

export default function Contact() {
  const { t, lang, phone, settings, isSample, bookLink } = useApp();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(nicePhone(phone)); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* numri duket në ekran */ }
  };

  return (
    <section id="kontakti" className="max-w-6xl mx-auto px-5 pb-20 md:pb-28 scroll-mt-24">
      <div className="gradient-border">
        <div className="rounded-2xl bg-[var(--surface)] p-6 sm:p-10 md:p-14">
          <h2 className="title">{t('contact_title')}</h2>
          {settings.notice && <p className="mt-4 text-lg font-semibold text-[var(--accent)]">{settings.notice}</p>}
          <a href={`tel:+${phone}`} className="mt-5 block font-display font-bold tracking-tight whitespace-nowrap text-[clamp(1.9rem,8.2vw,5.6rem)] leading-tight hover:text-[var(--accent)] transition-colors">{nicePhone(phone)}</a>
          <button onClick={copy} className="mt-1 h-11 font-semibold text-[var(--accent)] underline underline-offset-4">{copied ? t('copied') : t('copy')}</button>
          {isSample && <p className="text-[15px] text-[var(--muted)]">{t('sample')}</p>}
          <div className="mt-7 grid sm:grid-cols-3 gap-3">
            <a href={bookLink} target="_blank" rel="noopener noreferrer" className="btn-big bg-[#1f7a4d]"><WhatsAppIcon size={26} />WhatsApp</a>
            <a href={`viber://chat?number=%2B${phone}`} className="btn-big bg-[#6350d6]"><ViberIcon size={26} />Viber</a>
            <a href={`tel:+${phone}`} className="btn-big bg-[#0b6b78]"><PhoneIcon size={24} />{t('call')}</a>
          </div>
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            <Social url={settings.ig} name="Instagram" /><Social url={settings.fb} name="Facebook" />
            <Social url={settings.map || 'https://www.google.com/maps/search/?api=1&query=Elbasan'} name={settings.map ? 'Google Maps' : t('map_elbasan')} />
          </div>
        </div>
      </div>
    </section>
  );
}
