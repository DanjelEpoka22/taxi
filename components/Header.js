'use client';

import { useState } from 'react';
import { useApp } from '../lib/context';
import { languages } from '../lib/i18n';
import { Icon, Logo } from './Icons';

const NAV = [['nav_routes', '#rruget'], ['nav_car', '#makina'], ['nav_trips', '#shetitje'], ['nav_contact', '#kontakti']];
const SUN = ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400'];
const MOON = ['M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z'];

function Languages() {
  const { lang, setLang } = useApp();
  return (
    <div className="flex items-center rounded-full border border-[var(--border)] p-1">
      {languages.map((l) => (
        <button key={l.code} onClick={() => setLang(l.code)} aria-pressed={lang === l.code} lang={l.code === 'al' ? 'sq' : 'en'}
          className={`px-3 h-9 text-sm font-semibold rounded-full transition-colors ${lang === l.code ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[var(--muted)] hover:text-[var(--fg)]'}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { dark, setDark, t } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-[var(--bg)]/85 header-bg border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-3">
        <a href="#kreu" className="flex items-center gap-2.5 shrink-0">
          <Logo />
          <span className="font-display font-bold text-lg tracking-tight">Taxi Luli</span>
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[var(--muted)]">
          {NAV.map(([k, href]) => <a key={k} href={href} className="hover:text-[var(--fg)] transition-colors">{t(k)}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Languages />
          <button onClick={() => setDark(!dark)} aria-label={t('theme')} className="hidden sm:grid place-items-center w-11 h-11 rounded-full border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
            <Icon d={dark ? SUN : MOON} size={18} />
          </button>
          <a href="#rezervo" className="hidden md:inline-flex items-center h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[15px] font-semibold hover:bg-[var(--accent-2)] transition-colors">{t('nav_book')}</a>
          <button className="lg:hidden grid place-items-center w-11 h-11" onClick={() => setOpen(!open)} aria-label={t('menu')} aria-expanded={open}>
            <Icon d={open ? ['M6 6l12 12M18 6L6 18'] : ['M4 7h16M4 12h16M4 17h16']} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-[var(--border)] px-5 py-2 bg-[var(--bg)]">
          {NAV.map(([k, href]) => <a key={k} href={href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium border-b border-[var(--border)]">{t(k)}</a>)}
          <button onClick={() => setDark(!dark)} className="sm:hidden flex items-center gap-3 py-3 text-lg font-medium text-left"><Icon d={dark ? SUN : MOON} size={20} />{t('theme')}</button>
        </nav>
      )}
    </header>
  );
}
