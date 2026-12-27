'use client';

import { useApp } from '../lib/context';
import { Logo, PhoneIcon, WhatsAppIcon } from './Icons';

export default function Footer() {
  const { t, phone, bookLink } = useApp();
  return (
    <>
      <footer className="border-t border-[var(--border)] pb-24 md:pb-0">
        <div className="max-w-6xl mx-auto px-5 py-9 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="flex items-center gap-2.5 font-display font-bold text-lg"><Logo size={28} />Taxi Luli</span>
          <span className="text-[var(--muted)]">{t('place')}</span>
          <a href="/shoferi/" className="sm:ml-auto py-2.5 text-[var(--muted)] hover:text-[var(--fg)] underline underline-offset-4">{t('driver')}</a>
        </div>
      </footer>
      {/* Në telefon: dy butonat kryesorë gjithmonë në fund të ekranit */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-2 p-2.5 bg-[var(--bg)] border-t border-[var(--border)]">
        <a href={bookLink} target="_blank" rel="noopener noreferrer" className="btn-main !h-12"><WhatsAppIcon />WhatsApp</a>
        <a href={`tel:+${phone}`} className="btn-ghost !h-12"><PhoneIcon />{t('call')}</a>
      </div>
    </>
  );
}
