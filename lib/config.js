// KËTU NDRYSHOHEN TË DHËNAT E FAQES.
// Çfarë ruan Luli te paneli (/shoferi) ka përparësi ndaj DEFAULTS.

export const SAMPLE_PHONE = '355690000000'; // shfaqet vetëm derisa të vendoset numri i vërtetë

export const DEFAULTS = {
  phone: '', // vetëm shifra me prefiks, p.sh. '355691234567'
  status: '', // 'free' | 'busy' | 'rest'
  day: '',
  notice: '',
  ig: '', // https://instagram.com/...
  fb: '', // https://facebook.com/...
  map: '', // https://maps.app.goo.gl/...
  prices: {}, // në lekë, p.sh. { rinas: 5000 }
};

// name = emri, to = pas "për në", from = pas "nga".
// xy = pika në hartë, via = pikat ku kalon rruga nga Elbasani, label = vendi i emrit në hartë.
export const ELBASAN = [414, 295];
export const ROUTES = [
  { id: 'rinas', name: { al: 'Rinas', en: 'Tirana airport' }, to: 'aeroportin e Rinasit', from: 'aeroporti i Rinasit', km: 57, time: { al: '55 min', en: '55 min' }, xy: [261, 126], via: [[367, 237], [306, 183], [276, 146]], label: [-14, -12, 'end'] },
  { id: 'tirane', name: { al: 'Tiranë', en: 'Tirana' }, to: 'Tiranë', from: 'Tirana', km: 43, time: { al: '50 min', en: '50 min' }, xy: [303, 175], via: [[367, 237]], label: [18, -4, 'start'] },
  { id: 'durres', name: { al: 'Durrës', en: 'Durrës' }, to: 'Durrës', from: 'Durrësi', km: 80, time: { al: '1 orë 15 min', en: '1 h 15 min' }, xy: [150, 176], via: [[340, 322], [274, 332], [236, 314], [192, 254]], label: [4, -18, 'start'] },
  { id: 'cerrik', name: { al: 'Cërrik', en: 'Cërrik' }, to: 'Cërrik', from: 'Cërriku', km: 13, time: { al: '20 min', en: '20 min' }, xy: [369, 340], via: [], label: [16, 16, 'start'] },
  { id: 'berat', name: { al: 'Berat', en: 'Berat' }, to: 'Berat', from: 'Berati', km: 63, time: { al: '1 orë 25 min', en: '1 h 25 min' }, xy: [359, 522], via: [[369, 340], [352, 410], [343, 469]], label: [18, 6, 'start'] },
  { id: 'pogradec', name: { al: 'Pogradec', en: 'Pogradec' }, to: 'Pogradec', from: 'Pogradeci', km: 85, time: { al: '1 orë 35 min', en: '1 h 35 min' }, xy: [654, 412], via: [[460, 268], [512, 257], [566, 284], [609, 319], [630, 372]], label: [-18, 24, 'end'] },
  { id: 'tjeter', name: { al: 'Tjetër', en: 'Elsewhere' } },
];
export const byId = (id) => ROUTES.find((r) => r.id === id) || ROUTES[0];
export const LISTED = ROUTES.filter((r) => r.km);

export const TRIPS = [
  { id: 'kala', img: '/images/kala.jpg', al: ['Kalaja dhe ballokumet', 'Muret e vjetra të Elbasanit, Kulla e Sahatit dhe një ballokume me kafe. Mjafton gjysmë dite.'], en: ['The castle and a ballokume', 'Elbasan’s old walls, the clock tower, and a ballokume, the city’s own corn cookie, with coffee. Half a day is enough.'] },
  { id: 'belsh', img: '/images/liqen.jpg', al: ['Liqenet e Belshit', 'Liqenet e Dumresë, një shëtitje buzë ujit dhe drekë pa u nxituar.'], en: ['The lakes of Belsh', 'The Dumre lakes, a walk by the water and an unhurried lunch.'] },
  { id: 'berat', img: '/images/berat.jpg', al: ['Berati për një ditë', 'Dritaret e Mangalemit, kalaja lart dhe kthimi në mbrëmje.'], en: ['Berat in a day', 'The windows of Mangalem, the castle above, and back by evening.'] },
];
