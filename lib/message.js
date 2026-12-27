// Teksti që hapet gati në WhatsApp. Në anglisht shtohet edhe shqipja, që ta kuptojë Luli.
import { byId } from './config';

export const waLink = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

export const nicePhone = (p) =>
  p.startsWith('355') ? `+355 ${p.slice(3, 5)} ${p.slice(5, 8)} ${p.slice(8)}` : `+${p}`;

export function bookingMessage(trip, lang) {
  const r = byId(trip.dest);
  const other = trip.other.trim();
  const flight = trip.dest === 'rinas' ? trip.flight.trim() : '';
  const day = trip.day ? trip.day.split('-').reverse().join('.') : '';
  const free = trip.dest === 'tjeter';

  let where;
  if (!free) where = trip.back ? `nga ${r.from} për në Elbasan.` : `nga Elbasani për në ${r.to}.`;
  else if (!other) where = 'nga Elbasani.';
  else where = trip.back ? `me nisje nga: ${other}, për në Elbasan.` : `nga Elbasani, me destinacion: ${other}.`;

  const al = [
    `Përshëndetje Taxi Luli! Dëshiroj të rezervoj një taksi ${where}`,
    day && `Dita: ${day}`,
    trip.time && `Ora: ${trip.time}`,
    `Pasagjerë: ${trip.pax}`,
    flight && `Fluturimi: ${flight}`,
    'Sa kushton? Faleminderit!',
  ].filter(Boolean).join('\n');
  if (lang === 'al') return al;

  const place = free ? other : trip.dest === 'rinas' ? 'Tirana airport (Rinas)' : r.name.en;
  const route = !place ? 'from Elbasan' : trip.back ? `from ${place} to Elbasan` : `from Elbasan to ${place}`;
  const en = [
    `Hello Taxi Luli! I would like to book a taxi ${route}.`,
    day && `Day: ${day}`,
    trip.time && `Time: ${trip.time}`,
    `Passengers: ${trip.pax}`,
    flight && `Flight: ${flight}`,
    'How much is it? Thank you!',
  ].filter(Boolean).join('\n');
  return `${en}\n\n🇦🇱 ${al}`;
}

export function tripMessage(trip, lang) {
  const al = `Përshëndetje Taxi Luli! Më intereson shëtitja “${trip.al[0]}”. Kur jeni i lirë dhe sa kushton?`;
  return lang === 'al' ? al : `Hello Taxi Luli! I am interested in the day trip “${trip.en[0]}”. When are you free and how much is it?\n\n🇦🇱 ${al}`;
}
