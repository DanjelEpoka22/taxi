'use client';

// Paneli i Lulit: shkronja të mëdha, pak butona, vetëm shqip.
import { useEffect, useState } from 'react';
import { api, liveStatus, today } from '../lib/api';
import { DEFAULTS, LISTED } from '../lib/config';

const STATES = [['free', 'Jam i lirë', '#0F7A4A'], ['busy', 'Jam në rrugë me klient', '#9A5600'], ['rest', 'Sot pushoj', '#B4232B']];
const LINKS = [['ig', 'Instagram', 'https://instagram.com/...'], ['fb', 'Facebook', 'https://facebook.com/...'], ['map', 'Google Maps', 'https://maps.app.goo.gl/...']];
const LOGIN_ERRORS = {
  401: 'Fjalëkalimi nuk është i saktë. Provo përsëri.',
  404: 'Funksionet nuk po punojnë. Nis projektin me “npm run dev”.',
  429: 'Shumë prova. Prit një minutë.',
  503: 'Mungon DRIVER_PASSWORD te Netlify.',
};

const localPhone = (p) => (p.startsWith('355') ? `0${p.slice(3)}` : p);
const toForm = (s) => ({ phone: localPhone(s.phone), notice: s.notice, ig: s.ig, fb: s.fb, map: s.map, prices: Object.fromEntries(LISTED.map((r) => [r.id, String(s.prices?.[r.id] || '')])) });

function Login({ onDone }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api('driver', { action: 'login', password });
      if (res.ok) return onDone();
      setError(LOGIN_ERRORS[res.status] || 'Diçka nuk shkoi. Provo përsëri.');
    } catch { setError('Nuk ka lidhje. Kontrollo internetin.'); }
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto pt-10">
      <h1 className="font-display font-bold text-4xl">Mirë se erdhe, Luli!</h1>
      <p className="mt-3">Shkruaj fjalëkalimin. Telefoni e mban mend për gjashtë muaj.</p>
      <label className="p-field mt-6">Fjalëkalimi<input id="d-pass" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button className="p-btn w-full mt-4">Hyr</button>
      <p role="alert" className="mt-4 font-semibold text-[#B4232B]">{error}</p>
      <a href="/" className="inline-block py-3 underline underline-offset-4">Kthehu te faqja</a>
    </form>
  );
}

export default function DriverPanel() {
  const [inside, setInside] = useState(null);
  const [saved, setSaved] = useState(DEFAULTS);
  const [form, setForm] = useState(toForm(DEFAULTS));
  const [msg, setMsg] = useState({ text: '', bad: false });
  const [bad, setBad] = useState({});
  const [busy, setBusy] = useState(false);

  async function open() {
    const ok = await api('driver').then((r) => r.ok).catch(() => false);
    if (ok) {
      const data = { ...DEFAULTS, ...((await api('settings').catch(() => ({}))).data || {}) };
      setSaved(data);
      setForm(toForm(data));
    }
    setInside(ok);
  }
  useEffect(() => { open(); }, []);

  async function save(data) {
    if (busy) return;
    setBusy(true);
    setMsg({ text: 'Po ruhet…' });
    try {
      const res = await api('driver', { action: 'save', data });
      if (res.ok) {
        setSaved({ ...DEFAULTS, ...res.data });
        setMsg({ text: 'U ruajt. Klientët e shohin tani.' });
      } else if (res.status === 401) setInside(false);
      else setMsg({ text: res.status === 429 ? 'Prit një minutë dhe provo përsëri.' : 'Nuk u ruajt. Provo përsëri.', bad: true });
    } catch { setMsg({ text: 'Nuk u ruajt. Kontrollo internetin dhe provo përsëri.', bad: true }); }
    setBusy(false);
  }

  function saveForm() {
    let phone = form.phone.replace(/[^\d+]/g, '').replace(/^(\+|00)/, '');
    if (/^0\d/.test(phone)) phone = `355${phone.slice(1)}`;
    const errors = {
      phone: Boolean(phone) && !/^355\d{8,9}$/.test(phone),
      links: LINKS.some(([k]) => form[k].trim() && !/^https:\/\/\S+$/.test(form[k].trim())),
    };
    setBad(errors);
    if (errors.phone || errors.links) return setMsg({ text: 'Ka një gabim. Shiko shkrimin me të kuq.', bad: true });
    const prices = {};
    for (const r of LISTED) { const v = Number(form.prices[r.id].replace(/\D/g, '')); if (v) prices[r.id] = v; }
    return save({ phone, notice: form.notice, prices, ...Object.fromEntries(LINKS.map(([k]) => [k, form[k].trim()])) });
  }

  const edit = (fields) => { setForm((f) => ({ ...f, ...fields })); setMsg({ text: 'Mos harro të ruash.' }); };
  const status = liveStatus(saved);

  return (
    <main className="panel min-h-screen px-5 pt-6 pb-40 text-xl leading-relaxed">
      {inside === false && <Login onDone={open} />}
      {inside && (
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display font-bold text-4xl">Mirë se erdhe, Luli!</h1>
            <a href="/" className="p-btn p-line">Shiko faqen</a>
          </div>

          <section>
            <h2>Si je tani?</h2>
            <p>Shtyp një nga të tria. Klientët e shohin menjëherë.</p>
            <div className="mt-4 grid gap-3">
              {STATES.map(([id, label, color]) => (
                <button key={id} onClick={() => save({ status: id, day: today() })} aria-pressed={status === id}
                  className="flex items-center gap-5 min-h-[84px] px-6 rounded-2xl border-4 text-2xl font-semibold text-left"
                  style={{ borderColor: color, background: status === id ? color : '#fff', color: status === id ? '#fff' : '#10151F' }}>
                  <span className="w-8 h-8 rounded-full border-4 shrink-0" style={{ borderColor: status === id ? '#fff' : color, background: status === id ? '#fff' : 'transparent' }} />{label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2>Numri yt i telefonit</h2>
            <p>I njëjti numër përdoret për telefon, WhatsApp dhe Viber.</p>
            <label className="p-field mt-3"><span className="sr-only">Numri i telefonit</span><input id="d-phone" type="tel" placeholder="069 123 4567" value={form.phone} onChange={(e) => edit({ phone: e.target.value })} /></label>
            {bad.phone && <p className="mt-2 font-semibold text-[#B4232B]">Numri duhet të jetë si ky: 069 123 4567</p>}
          </section>

          <section>
            <h2>Çmimet nga Elbasani</h2>
            <p>Shkruaj çmimin në lekë. Po e le bosh, faqja shkruan “Pyet për çmimin”.</p>
            {LISTED.map((r) => (
              <label key={r.id} className="p-field !grid grid-cols-[1fr_150px_46px] items-center gap-3 mt-3">{r.name.al}
                <input id={`d-p-${r.id}`} inputMode="numeric" maxLength={6} value={form.prices[r.id]} onChange={(e) => edit({ prices: { ...form.prices, [r.id]: e.target.value } })} /><span>lekë</span>
              </label>
            ))}
          </section>

          <section>
            <h2>Një fjalë për klientët</h2>
            <p>Për shembull: “Sot punoj deri në orën 22:00”. Mund ta lësh bosh.</p>
            <label className="p-field mt-3"><span className="sr-only">Njoftimi</span><textarea id="d-notice" rows={2} maxLength={160} value={form.notice} onChange={(e) => edit({ notice: e.target.value })} /></label>
          </section>

          <section>
            <details>
              <summary className="font-display font-bold text-2xl cursor-pointer min-h-[48px]">Instagram, Facebook, Google Maps</summary>
              <p>Ngjit këtu linkun e secilës faqe. Këtë e bën një herë të vetme.</p>
              {LINKS.map(([k, name, hint]) => <label key={k} className="p-field mt-4">{name}<input id={`d-${k}`} type="url" placeholder={hint} value={form[k]} onChange={(e) => edit({ [k]: e.target.value })} /></label>)}
              {bad.links && <p className="mt-2 font-semibold text-[#B4232B]">Linku duhet të fillojë me https://</p>}
            </details>
          </section>
          <button className="py-4 underline underline-offset-4" onClick={async () => { await api('driver', { action: 'logout' }).catch(() => {}); setInside(false); }}>Dil nga paneli</button>

          <div className="fixed inset-x-0 bottom-0 bg-white border-t-2 border-[#DAE1E8] p-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <button id="d-save" className="p-btn w-full max-w-md" onClick={saveForm} disabled={busy}>Ruaj ndryshimet</button>
            <p role="status" className={`font-semibold text-lg ${msg.bad ? 'text-[#B4232B]' : ''}`}>{msg.text}</p>
          </div>
        </div>
      )}
    </main>
  );
}
