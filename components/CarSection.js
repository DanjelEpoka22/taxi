'use client';

import { useRef, useState } from 'react';
import { useApp } from '../lib/context';
import CarDrawing from './CarDrawing';

export default function CarSection({ photo }) {
  const { t } = useApp();
  const [lit, setLit] = useState(false);
  const audio = useRef(null);

  function honk() {
    setLit(true);
    setTimeout(() => setLit(false), 1100);
    try {
      audio.current ??= new AudioContext();
      const ac = audio.current;
      ac.resume();
      for (const [start, length] of [[0, 0.13], [0.2, 0.4]]) {
        for (const freq of [392, 494]) {
          const o = ac.createOscillator(); const g = ac.createGain(); const at = ac.currentTime + start;
          o.type = 'sawtooth'; o.frequency.value = freq;
          g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.07, at + 0.02);
          g.gain.setValueAtTime(0.07, at + length); g.gain.linearRampToValueAtTime(0, at + length + 0.05);
          o.connect(g).connect(ac.destination); o.start(at); o.stop(at + length + 0.08);
        }
      }
    } catch { /* pa zë */ }
  }

  return (
    <section id="makina" className="dark studio text-[var(--fg)] scroll-mt-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 pt-10 pb-16 md:pt-16 md:pb-20">
        <h2 className="title">{t('car_title')}</h2>
        <p className="lead">{t('car_sub')}</p>
        <div className="mt-10 max-w-[980px] mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photo ? <img src="/images/makina.jpg" alt="Taxi Luli" className="w-full rounded-2xl" /> : <CarDrawing lit={lit} />}
        </div>
        <div className="mt-6 flex justify-center"><button onClick={honk} className="btn-ghost">{t('honk')}</button></div>

        <div className="mt-14 grid grid-cols-2 max-w-4xl mx-auto">
          {[['vs_e', 'vs_e'], [null, 'vs_l']].map(([head, k], col) => (
            <div key={k} className={col ? 'pl-5 sm:pl-10 border-l border-[var(--border)]' : 'pr-5 sm:pr-10 text-[var(--muted)]'}>
              <h3 className={`font-display font-bold text-xl sm:text-2xl min-h-[2.4em] sm:min-h-0 ${col ? 'accent-gradient-text' : ''}`}>{head ? t(head) : 'Taxi Luli'}</h3>
              <ul className="mt-4">
                {[1, 2, 3].map((n) => <li key={n} className="py-4 border-t border-[var(--border)] text-[17px] sm:text-xl min-h-[5.2rem] sm:min-h-0">{t(`${k}${n}`)}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
