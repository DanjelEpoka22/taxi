'use client';

import { useApp } from '../lib/context';
import { TRIPS } from '../lib/config';
import { tripMessage, waLink } from '../lib/message';
import { WhatsAppIcon } from './Icons';

export default function Trips() {
  const { t, lang, phone } = useApp();
  return (
    <section id="shetitje" className="max-w-6xl mx-auto px-5 py-20 md:py-28 scroll-mt-16">
      <h2 className="title">{t('trips_title')}</h2>
      <p className="lead">{t('trips_sub')}</p>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {TRIPS.map((trip) => (
          <article key={trip.id} className="card overflow-hidden flex flex-col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={trip.img} alt="" width="900" height="600" loading="lazy" className="w-full aspect-[3/2] object-cover object-top" />
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display font-bold text-[22px] leading-snug">{trip[lang][0]}</h3>
              <p className="mt-2 mb-5 text-[var(--muted)] leading-relaxed flex-1">{trip[lang][1]}</p>
              <a href={waLink(phone, tripMessage(trip, lang))} target="_blank" rel="noopener noreferrer" className="btn-line self-start"><WhatsAppIcon />{t('ask_luli')}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
