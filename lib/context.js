'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULTS, SAMPLE_PHONE } from './config';
import { translate } from './i18n';
import { api, liveStatus } from './api';
import { bookingMessage, waLink } from './message';

const AppContext = createContext(null);
const read = (k) => { try { return window.localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { window.localStorage.setItem(k, v); } catch { /* pa ruajtje lokale */ } };

export function AppProvider({ children }) {
  const [lang, setLangState] = useState('al');
  const [dark, setDarkState] = useState(true);
  const [settings, setSettings] = useState(DEFAULTS);
  const [trip, setTrip] = useState({ dest: 'rinas', back: false, other: '', day: '', time: '', pax: '2', flight: '' });

  useEffect(() => {
    if (read('luli_lang') === 'en') setLangState('en');
    if (read('luli_dark') === 'false') setDarkState(false);
    try { setSettings((s) => ({ ...s, ...JSON.parse(read('luli_cache') || '{}') })); } catch { /* cache e prishur */ }
    api('settings').then((r) => {
      if (!r.ok) return;
      setSettings({ ...DEFAULTS, ...r.data });
      write('luli_cache', JSON.stringify(r.data));
    }).catch(() => {});
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  useEffect(() => { document.documentElement.lang = lang === 'al' ? 'sq' : 'en'; }, [lang]);

  const value = useMemo(() => {
    const phone = settings.phone || SAMPLE_PHONE;
    const price = (id) => {
      const p = Number(settings.prices?.[id]);
      if (!(p > 0)) return '';
      return `${p.toLocaleString(lang === 'al' ? 'de-DE' : 'en-US')} ${lang === 'al' ? 'lekë' : 'lek'}`;
    };
    return {
      lang, setLang: (l) => { setLangState(l); write('luli_lang', l); },
      dark, setDark: (d) => { setDarkState(d); write('luli_dark', String(d)); },
      settings, phone, isSample: !settings.phone, price, status: liveStatus(settings),
      trip, update: (fields) => setTrip((x) => ({ ...x, ...fields })),
      message: bookingMessage(trip, lang),
      bookLink: waLink(phone, bookingMessage(trip, lang)),
      t: (key) => translate(key, lang),
    };
  }, [lang, dark, settings, trip]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp duhet përdorur brenda AppProvider');
  return ctx;
}
