// Le persone con una lettura dedicata.
// La chiave è il nome in minuscolo e senza accenti: "Sara", "sara" e "SARA" sono la stessa persona.
// Un profilo può avere: name, cards (un messaggio per carta, vedi sara.js), greeting,
// dreams, lastVision, puppy, special, birthday. Ciò che manca viene preso dal profilo generico qui sotto.
const PEOPLE = {
  sara: PROFILE_SARA,
  barbara: { name: 'Barbara' }, // in attesa delle informazioni
  martina: PROFILE_MARTINA,
};

// Lettura per chi non ha (ancora) un profilo dedicato: significato classico delle carte.
const DEFAULT_PROFILE = {
  greeting: (name) => [
    `${name}, ti stavo aspettando…`,
    'Chiudi gli occhi. Pensa a ciò che desideri.',
    'Quando lo senti, tocca il mazzo.',
  ],
  dreams: [
    'Ciò che desideri non è un miraggio: è una porta che si apre a chi bussa con pazienza.',
    'La strada che cerchi esiste già. Devi solo fare il primo passo.',
    'Le stelle non decidono per te: ti indicano soltanto dove guardare.',
    'Ogni giorno le carte cambiano, ma il tuo coraggio resta lo stesso.',
  ],
  lastVision: ['Torna da me domani.'],
};

const personKey = (name) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function profileFor(name) {
  const p = PEOPLE[personKey(name)] || {};
  const shown = p.name || name;
  return {
    name: shown,
    cards: p.cards || null,
    greeting: p.greeting || DEFAULT_PROFILE.greeting(shown),
    dreams: p.dreams || DEFAULT_PROFILE.dreams,
    lastVision: p.lastVision || DEFAULT_PROFILE.lastVision,
    puppy: !!p.puppy,
    special: p.special || null,
    keywords: p.keywords !== false, // le tre parole chiave nella chiusura
    birthday: p.birthday || null, // 'MM-GG': quel giorno lo spirito fa gli auguri
  };
}
