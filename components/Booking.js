'use client';

import { useEffect, useState } from 'react';
import { useApp } from '../lib/context';
import { ROUTES, byId } from '../lib/config';
import { today } from '../lib/api';
import { Icon, WhatsAppIcon } from './Icons';

export default function Booking() {
  const { t, lang, trip, update, message, bookLink } = useApp();
  const [min, setMin] = useState('');
  useEffect(() => setMin(today()), []);

  const free = trip.dest === 'tjeter';
  const other = free ? trip.other.trim() || t('anywhere') : byId(trip.dest).name[lang];
  const set = (k) => (e) => update({ [k]: e.target.value });

  return (
    <section id="rezervo" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-5 -mt-24 md:-mt-32 scroll-mt-24">
      <div className="gradient-border shadow-2xl">
        <div className="rounded-2xl bg-[var(--surface)] p-5 sm:p-8 md:p-10 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12">
          <div>
            <h2 className="title">{t('book_title')}</h2>
            <p className="lead">{t('book_sub')}</p>

            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-xl bg-[var(--surface-2)] px-4 sm:px-5 py-3 font-display font-bold text-lg sm:text-xl">
              <span className="break-words min-w-0">{trip.back ? other : 'Elbasan'}</span>
              <button onClick={() => update({ back: !trip.back })} aria-label={t('swap')} className="grid place-items-center w-11 h-11 rounded-full bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-2)] transition-colors">
                <Icon d={['M4 8h15l-4-4', 'M20 16H5l4 4']} size={20} />
              </button>
              <span className="text-right break-words min-w-0">{trip.back ? 'Elbasan' : other}</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <label className="field col-span-2">{t('f_dest')}
                <select id="k-dest" value={trip.dest} onChange={set('dest')}>{ROUTES.map((d) => <option key={d.id} value={d.id}>{d.name[lang]}</option>)}</select>
              </label>
              {free && <label className="field col-span-2">{t('f_other')}<input id="k-other" value={trip.other} onChange={set('other')} maxLength={60} placeholder="Vlorë, Korçë, Gjirokastër" /></label>}
              <label className="field">{t('f_day')}<input id="k-day" type="date" min={min} value={trip.day} onChange={set('day')} /></label>
              <label className="field">{t('f_time')}<input id="k-time" type="time" value={trip.time} onChange={set('time')} /></label>
              <label className={`field ${trip.dest === 'rinas' ? '' : 'col-span-2'}`}>{t('f_pax')}
                <select id="k-pax" value={trip.pax} onChange={set('pax')}>{['1', '2', '3', '4'].map((n) => <option key={n}>{n}</option>)}</select>
              </label>
              {trip.dest === 'rinas' && <label className="field">{t('f_flight')}<input id="k-flight" value={trip.flight} onChange={set('flight')} maxLength={12} /></label>}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B141A] border border-white/10 p-4 sm:p-5 flex flex-col text-[#E9EDEF]">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-[#2DD4BF] text-[#0B1120] font-display font-bold text-xl">L</span>
              <span className="font-semibold text-lg">Taxi Luli</span>
            </div>
            <div className="flex-1 py-5 flex flex-col justify-end">
              <p className="self-end max-w-[94%] rounded-2xl rounded-br-sm bg-[#005C4B] px-4 py-3 whitespace-pre-line break-words leading-relaxed" aria-live="polite">{message}</p>
            </div>
            <a href={bookLink} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppIcon />{t('open_wa')}</a>
            <p className="mt-3 text-sm text-[#a7b4ba] text-center">{t('wa_note')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
