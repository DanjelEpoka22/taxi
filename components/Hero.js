'use client';

import { useEffect, useRef } from 'react';
import { useApp } from '../lib/context';
import { ROUTES, byId } from '../lib/config';
import { nicePhone } from '../lib/message';
import { PhoneIcon, WhatsAppIcon } from './Icons';

const DOT = { free: 'bg-available', busy: 'bg-[#F0A83A]', rest: 'bg-busy' };

export default function Hero() {
  const { t, lang, trip, update, status, phone, bookLink, price } = useApp();
  const video = useRef(null);
  const r = byId(trip.dest);

  // Pa lëvizje për ata që e kanë kërkuar te telefoni ose kompjuteri.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.pause();
  }, []);

  return (
    // Hyrja mbetet gjithmonë natë, edhe në pamjen e çelët.
    <section id="kreu" className="dark hero relative overflow-hidden text-[var(--fg)] flex items-center pt-7 md:pt-14 pb-[370px] md:pb-48">
      <div className="hero-media">
        <video ref={video} autoPlay muted loop playsInline poster="/images/hero-poster.jpg" aria-hidden="true" tabIndex={-1}>
          <source src="/video/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 w-full">
        <div className="max-w-[680px]">
          {status && (
            <p className="inline-flex items-center gap-2.5 px-4 h-10 rounded-full glass-card text-[15px] font-semibold mb-6">
              <span className={`w-2.5 h-2.5 rounded-full ${DOT[status]}`} />{t(`status_${status}`)}
            </p>
          )}
          <h1 className="font-display font-bold text-[2.35rem] sm:text-5xl lg:text-[4rem] leading-[1.06] tracking-tight">
            {t('hero_1')}<br /><span className="accent-gradient-text">{t('hero_2')}</span>
          </h1>
          <p className="mt-5 text-lg text-[#c3cfde] max-w-xl leading-relaxed">{t('hero_sub')}</p>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label={t('destination')}>
            {ROUTES.map((d) => (
              <button key={d.id} onClick={() => update({ dest: d.id })} aria-pressed={d.id === trip.dest}
                className={`h-11 px-3.5 sm:px-[18px] rounded-full text-[15px] font-semibold border transition-colors ${d.id === trip.dest ? 'bg-[var(--fg)] text-[#0B1120] border-[var(--fg)]' : 'glass-card hover:border-[var(--accent)]'}`}>
                {d.name[lang]}
              </button>
            ))}
          </div>

          <div className="mt-6 hidden md:flex gap-3">
            <a href={bookLink} target="_blank" rel="noopener noreferrer" className="btn-main">
              <WhatsAppIcon />{!r.km ? t('write_wa') : lang === 'al' ? `Rezervo për në ${r.name.al}` : `Book to ${r.name.en}`}
            </a>
            <a href={`tel:+${phone}`} className="btn-ghost"><PhoneIcon />{nicePhone(phone)}</a>
          </div>

          {r.km && (
            <dl className="mt-6 md:mt-8 grid grid-cols-3 gap-3 max-w-lg" aria-live="polite">
              {[['distance', `${r.km} km`], ['duration', r.time[lang]], ['price', price(r.id) || t('ask')]].map(([k, v]) => (
                <div key={k} className="glass-card rounded-xl px-3 sm:px-4 py-3.5 flex flex-col-reverse justify-end">
                  <dt className="text-sm text-[#a9b7c9] mt-1">{t(k)}</dt>
                  <dd className="font-display font-bold text-lg sm:text-[22px] leading-tight">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
