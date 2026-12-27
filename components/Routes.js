'use client';

import { useApp } from '../lib/context';
import { LISTED, byId } from '../lib/config';
import { Icon } from './Icons';
import RouteMap from './RouteMap';

const SERVICES = [
  ['s1', ['M3 21h18', 'M20.500 7.500c.6-1-.2-2.200-1.600-1.900L15 6.500 7.500 3.500 5.500 4.300l5 4-3.700 1.200-2.300-1.500-1.500.6 2.500 4.200c.4.6 1.100.8 1.800.6L19.300 9.300c.6-.2 1-.9 1.200-1.800z']],
  ['s2', ['M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21z', 'M12 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z']],
  ['s3', ['M8 21 11 3', 'M16 21 13 3', 'M12 7v1', 'M12 12v1.500', 'M12 17.500V20']],
];

export default function Routes() {
  const { t, lang, trip, update, price } = useApp();
  const active = byId(trip.dest);

  return (
    <section id="rruget" className="max-w-6xl mx-auto px-5 py-20 md:py-28 scroll-mt-16">
      <h2 className="title">{t('routes_title')}</h2>
      <p className="lead">{t('routes_sub')}</p>

      <div className="mt-10 grid lg:grid-cols-[1fr_1.18fr] gap-6 items-stretch">
        <div className="card overflow-hidden order-2 lg:order-1 flex flex-col">
          {LISTED.map((r) => {
            const on = r.id === trip.dest;
            return (
              <button key={r.id} onClick={() => update({ dest: r.id })} aria-pressed={on}
                className={`flex-1 w-full text-left px-5 py-4 grid grid-cols-[1fr_auto] gap-x-4 items-center border-b last:border-b-0 border-[var(--border)] transition-colors ${on ? 'bg-[var(--surface-2)]' : 'hover:bg-[var(--surface-2)]'}`}>
                <span className={`font-display font-bold text-xl ${on ? 'text-[var(--accent)]' : ''}`}>{r.name[lang]}</span>
                <span className="font-display font-bold text-lg text-right">{r.km} km</span>
                <span className="text-[15px] text-[var(--muted)]">{t('about')} {r.time[lang]}</span>
                <span className="text-[15px] text-[var(--muted)] text-right">{price(r.id) || t('ask_price')}</span>
              </button>
            );
          })}
        </div>
        <div className="card overflow-hidden order-1 lg:order-2 flex flex-col">
          <div className="flex-1 grid items-center bg-[var(--map-far)]"><RouteMap /></div>
          <div className="border-t border-[var(--border)] p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-display font-bold text-lg">{active.km ? `Elbasan – ${active.name[lang]}` : 'Elbasan'}<span className="block font-body font-normal text-sm text-[var(--muted)]">{t('map_note')}</span></p>
            <a href="#rezervo" className="btn-main !h-12">{t('book_route')}</a>
          </div>
        </div>
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-10">
        {SERVICES.map(([k, d]) => (
          <div key={k}>
            <span className="text-[var(--accent)]"><Icon d={d} size={30} /></span>
            <h3 className="mt-3 font-display font-bold text-xl">{t(`${k}_t`)}</h3>
            <p className="mt-2 text-[var(--muted)] leading-relaxed">{t(`${k}_d`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
