(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const voice = $('#voice');
  const deck = $('#deck');
  const slots = [...document.querySelectorAll('.slot')];
  const fan = $('#fan');
  const countdown = $('#countdown');
  const form = $('#nameForm');
  const input = $('#nameInput');
  const notMe = $('#notMe');

  const KEY_NAME = 'arcana.name';
  // una lettura al giorno per ogni nome: chi usa lo stesso telefono ha la sua
  const readingKey = () => `arcana.reading.${personKey(name)}`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const POSITIONS = [
    'La prima carta affonda le radici in ciò che è stato.',
    'La seconda carta illumina il tuo presente.',
    'La terza carta solleva il velo su ciò che verrà.',
  ];
  // Ogni frase ha più varianti: ogni lettura suona diversa.
  const SHUFFLE_LINES = [
    ['Mescolo le carte per te… ascolta il loro fruscio.', 'Le carte si agitano, inquiete. Sentono la tua presenza.', 'Lascio che le carte si mescolino da sole. Sanno già chi sei.'],
    ['Il mazzo si rimescola, come un respiro.', 'Le carte ritrovano il loro ordine segreto…', 'Di nuovo il fruscio. Qualcosa si sta muovendo.'],
    ['Ultimo rimescolio. Il velo si fa sottile.', 'Le carte rallentano… sono quasi pronte a parlare.', 'Silenzio. Il mazzo trattiene il fiato.'],
  ];
  const FAN_LINES = [
    'Scegli tu. Lascia scorrere lo sguardo e tocca la carta che ti chiama.',
    'Non pensare. Tocca quella che senti più calda.',
    'Una di queste ti sta cercando. Trovala.',
    'Lascia decidere la mano, non la testa.',
  ];
  const REACTIONS = ['Mmm…', 'Ah. Interessante.', 'Lo sentivo.', 'Questa non arriva per caso.', 'Guarda bene…', 'Eccola.'];
  const NEXT_LINES = [
    ['Quando lo senti, tocca di nuovo il mazzo: la seconda carta ti attende.', 'Respira. Poi torna al mazzo per la seconda carta.'],
    ['Ancora una. Tocca il mazzo per l\'ultima carta.', 'Respira. Poi pesca l\'ultima carta.'],
  ];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const REVERSED = { m: 'capovolto', f: 'capovolta', mp: 'capovolti', fp: 'capovolte' };

  // ---------- utilità ----------
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage pieno o bloccato */ } },
    del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
  };
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 80) : ms));
  const roman = (n) => {
    if (typeof n !== 'number') return n; // carta speciale
    if (!n) return '0';
    let s = '';
    for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; }
    return s;
  };
  const cleanName = (v) => v.replace(/\s+/g, ' ').trim().slice(0, 24)
    .split(' ').map((w) => w.charAt(0).toLocaleUpperCase('it') + w.slice(1)).join(' ');
  let name = store.get(KEY_NAME);
  let profile = name ? profileFor(name) : null;
  let reading = null;
  let busy = false;
  let revealing = false;   // un testo sta affiorando
  let skipReveal = false;  // tocco durante la rivelazione: mostra tutto subito
  let tapResolve = null;   // in attesa del tocco per andare avanti

  // ---------- la voce dello spirito ----------
  // Ogni carattere affiora dal nulla: da sfocato e trasparente a nitido, con un bagliore dorato.
  const REVEAL_MS = 500; // durata dell'animazione di un singolo carattere (vedi .ch in style.css)

  function buildReveal(p, text, start = 0) {
    let delay = start;
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { p.append(part); continue; }
      const word = document.createElement('span');
      word.className = 'w'; // tiene unita la parola: niente a capo a metà
      for (const ch of part) {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        s.style.animationDelay = `${delay}ms`;
        word.appendChild(s);
        delay += /[.…!?]/.test(ch) ? 260 : /[,;:]/.test(ch) ? 140 : 28;
      }
      p.appendChild(word);
      delay += 20;
    }
    return delay;
  }

  // Il testo procede a pagine: ogni pagina affiora, poi si va avanti con un tocco.
  // Il riquadro ha altezza fissa, così le carte non si spostano mai.
  function toPages(lines) {
    const pages = [];
    for (let k = 0; k < lines.length; k++) {
      const l = lines[k];
      // il nome della carta resta sulla stessa pagina della frase che segue
      if (typeof l === 'object' && l.cls === 'title' && k + 1 < lines.length) { pages.push([l, lines[k + 1]]); k++; }
      else pages.push([l]);
    }
    return pages;
  }

  async function showPage(page) {
    voice.replaceChildren();
    revealing = true;
    skipReveal = false;
    let end = 0;
    for (const line of page) {
      const p = document.createElement('p');
      if (typeof line === 'object') {
        if (line.cls) p.className = line.cls;
        if (line.onShow) line.onShow();
      }
      const text = typeof line === 'object' ? line.text : line;
      p.setAttribute('aria-label', text);
      voice.appendChild(p);
      if (reduced) p.textContent = text;
      else end = buildReveal(p, text, end ? end + 250 : 0);
    }
    if (!reduced) {
      const total = end + REVEAL_MS;
      const t0 = performance.now();
      while (performance.now() - t0 < total) {
        if (skipReveal) { voice.querySelectorAll('p').forEach((p) => p.classList.add('instant')); break; }
        await new Promise((r) => setTimeout(r, 40));
      }
    }
    revealing = false;
  }

  function waitTap() {
    voice.classList.add('waiting');
    return new Promise((r) => { tapResolve = r; }).then(() => voice.classList.remove('waiting'));
  }

  // hold: aspetta il tocco anche dopo l'ultima pagina (quando segue un'altra frase)
  async function say(lines, { hold = false } = {}) {
    const pages = toPages(lines);
    for (let i = 0; i < pages.length; i++) {
      await showPage(pages[i]);
      if (i < pages.length - 1 || hold) await waitTap();
    }
  }

  // Un tocco ovunque (tranne mazzo, ventaglio e carte) completa il testo o va avanti.
  document.addEventListener('click', (e) => {
    if (e.target.closest('.deck, .fan, .slot')) return;
    if (revealing) { skipReveal = true; return; }
    if (tapResolve) { const r = tapResolve; tapResolve = null; r(); }
  });

  // ---------- carte ----------
  // pos: posizione nella stesa (0 passato, 1 presente, 2 futuro)
  function cardEl({ id, rev }, pos) {
    const a = ARCANA[id];
    const el = document.createElement('div');
    el.className = 'card' + (rev ? ' reversed' : '');
    el.innerHTML = `
      <div class="card-inner">
        <div class="card-back"></div>
        <div class="card-face">
          <span class="num"></span><div class="art"></div><span class="name"></span>
        </div>
      </div>`;
    el.querySelector('.num').textContent = roman(a.n);
    // il bassottino appare solo sulla carta del Futuro, e solo per chi lo deve ricevere
    el.querySelector('.art').innerHTML = ART.get(id, pos === 2 && profile.puppy && !a.special, rev);
    el.querySelector('.name').textContent = a.name;
    return el;
  }

  function placeCard(c, i) {
    const el = cardEl(c, i);
    el.classList.add('flipped');
    slots[i].appendChild(el);
    slots[i].classList.add('filled');
  }

  // origin: la carta scelta nel ventaglio ({ el, angle }); senza, parte dal mazzo
  async function flyToSlot(c, i, origin) {
    let from;
    let rot = 0;
    if (origin) {
      const b = origin.el.getBoundingClientRect(); // bounding box della carta ruotata
      const w = origin.el.offsetWidth;
      const h = origin.el.offsetHeight;
      from = { left: b.left + b.width / 2 - w / 2, top: b.top + b.height / 2 - h / 2, width: w, height: h };
      rot = origin.angle;
    } else {
      from = deck.getBoundingClientRect();
    }
    const to = slots[i].getBoundingClientRect();
    const el = cardEl(c, i);
    el.classList.add('flying');
    const ease = 'cubic-bezier(.2,.7,.2,1)';
    Object.assign(el.style, {
      position: 'fixed', left: `${from.left}px`, top: `${from.top}px`,
      width: `${from.width}px`, height: `${from.height}px`, transform: `rotate(${rot}deg)`,
    });
    document.body.appendChild(el);
    closeFan();
    el.getBoundingClientRect(); // forza il layout prima della transizione
    el.style.transition = `left .9s ${ease}, top .9s ${ease}, width .9s ${ease}, height .9s ${ease}, transform .9s ${ease}`;
    Object.assign(el.style, {
      left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, transform: 'rotate(0deg)',
    });
    await wait(950);
    el.classList.add('flipped');
    await wait(900);
    el.removeAttribute('style');
    el.classList.remove('flying');
    slots[i].appendChild(el);
    slots[i].classList.add('filled');
  }

  function describeLines(i) {
    const c = reading.cards[i];
    const a = ARCANA[c.id];
    const mine = profile.cards && profile.cards[c.id]; // messaggio dedicato, se c'è
    return [
      POSITIONS[i],
      { cls: 'title', text: c.rev ? `${a.name}, ${REVERSED[a.g]}` : a.name },
      c.rev ? a.rev : a.up,
      ...(mine ? [c.rev ? mine.rev : mine.up] : []),
    ];
  }

  function finaleLines() {
    const cs = reading.cards.map((c) => ({ ...c, a: ARCANA[c.id] }));
    const rv = cs.filter((c) => c.rev).length;
    const tone = [
      'Le tre carte scorrono limpide, come un fiume che conosce la sua strada.',
      'Un solo nodo attraversa la tua lettura: è lì che l\'universo ti chiede attenzione.',
      'Due carte capovolte: qualcosa dentro di te chiede di essere guardato prima di andare avanti.',
      'Tutte le carte si sono capovolte. Non è una condanna: è l\'invito a fermarti e a cambiare punto di vista.',
    ][rv];
    const f = cs[2];
    const future = f.rev
      ? `Il futuro non è scritto nella pietra: ${f.a.name} ti mostra un ostacolo, non un destino.`
      : `${f.a.name} veglia sul tuo cammino: lascia che la sua energia ti guidi.`;
    const words = `Porta con te tre parole: ${cs.map((c) => (c.rev ? c.a.kr : c.a.k)).join(', ')}.`;
    const day = Math.floor(Date.parse(reading.date) / 864e5);
    const ds = profile.dreams;
    const dream = ds[((day % ds.length) + ds.length) % ds.length];
    // per chi lo deve ricevere, il bassottino affiora sulla carta del Futuro con la frase di congedo
    const spoken = { text: `Le carte hanno parlato, ${profile.name}.`, onShow: profile.puppy ? showPuppy : null };
    return [tone, future, dream, ...(profile.keywords ? [words] : []), spoken, ...profile.lastVision];
  }

  // La sorpresa: il bassottino affiora sulla carta del Futuro.
  function showPuppy() {
    slots.forEach((s, k) => s.classList.toggle('active', k === 2));
    slots[2].classList.add('puppy-on');
  }

  // ---------- il ventaglio: si sceglie la carta ----------
  function openFan() {
    return new Promise((resolve) => {
      const n = 9;
      let chosen = false;
      fan.replaceChildren();
      fan.classList.remove('chosen');
      fan.hidden = false;
      deck.classList.add('away');
      const angles = [];
      for (let k = 0; k < n; k++) {
        // piccole imperfezioni: un ventaglio aperto a mano, non col righello
        const angle = -24 + (48 * k) / (n - 1) + (Math.random() * 3 - 1.5);
        angles.push(angle);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fan-card card-back';
        b.setAttribute('aria-label', `Carta ${k + 1} di ${n}`);
        b.style.setProperty('--a', '0deg');
        b.style.transitionDelay = `${k * 45}ms`;
        b.addEventListener('click', () => {
          if (chosen) return;
          chosen = true;
          if (revealing) skipReveal = true; // chiude subito la frase in corso
          b.style.transitionDelay = '0ms';
          b.classList.add('picked');
          fan.classList.add('chosen');
          setTimeout(() => resolve({ el: b, angle }), 700);
        });
        fan.appendChild(b);
      }
      fan.getBoundingClientRect();
      requestAnimationFrame(() => {
        [...fan.children].forEach((b, k) => b.style.setProperty('--a', `${angles[k]}deg`));
      });
      say([pick(FAN_LINES)]);
    });
  }

  function closeFan() {
    fan.hidden = true;
    fan.replaceChildren();
    deck.classList.remove('away');
  }

  // ---------- stato del mazzo ----------
  function refreshDeck() {
    const done = reading && reading.cards.length >= 3;
    deck.classList.toggle('spent', !!done);
    deck.classList.toggle('ready', !!reading && !done && !busy);
    deck.classList.toggle('dim', !reading);
  }

  async function draw() {
    if (busy) return;
    if (!reading || reading.cards.length >= 3) return;
    busy = true;
    refreshDeck();

    const i = reading.cards.length;
    // la frase accompagna la mescolata; finita l'animazione il ventaglio si apre subito
    deck.classList.add('shuffling');
    const talk = say([pick(SHUFFLE_LINES[i])]);
    await wait(1350); // durata della mescolata (3 x .45s, vedi .deck.shuffling in style.css)
    if (revealing) skipReveal = true;
    await talk;
    deck.classList.remove('shuffling');

    const chosen = await openFan();

    // La carta è davvero casuale: si decide nel momento in cui viene toccata.
    const used = reading.cards.map((c) => c.id);
    let id;
    do { id = Math.floor(Math.random() * DECK_SIZE); } while (used.includes(id));
    let card = { id, rev: Math.random() < 0.3 };
    // giorno speciale: la terza carta è quella scelta per questa persona
    const sp = profile.special;
    if (i === 2 && sp && sp.days.includes(reading.date)) card = { id: sp.card, rev: false };
    reading.cards.push(card);
    store.set(readingKey(), reading); // salvata subito: niente ripescaggi ricaricando la pagina

    await flyToSlot(card, i, chosen);
    slots.forEach((s, k) => s.classList.toggle('active', k === i));
    const lines = describeLines(i);
    if (ARCANA[card.id].special) lines.splice(1, 0, 'Oh… questa non dovrebbe essere nel mazzo.');
    else if (Math.random() < 0.5) lines.splice(1, 0, pick(REACTIONS));
    await say(lines, { hold: true });

    if (reading.cards.length < 3) {
      await say([pick(NEXT_LINES[i])]);
    } else {
      await wait(900);
      slots.forEach((s) => s.classList.remove('active'));
      await say(finaleLines());
      startCountdown();
    }
    busy = false;
    refreshDeck();
  }

  async function reread(i) {
    if (busy) return;
    if (!reading || !reading.cards[i]) return;
    busy = true;
    refreshDeck();
    slots.forEach((s, k) => s.classList.toggle('active', k === i));
    const more = reading.cards.length < 3;
    await say(describeLines(i), { hold: more });
    if (more) await say([pick(NEXT_LINES[reading.cards.length - 1])]);
    busy = false;
    refreshDeck();
  }

  // ---------- conto alla rovescia fino a mezzanotte ----------
  let timer = null;
  function startCountdown() {
    clearInterval(timer);
    const tick = () => {
      const now = new Date();
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const ms = next - now;
      if (ms <= 1000) { location.reload(); return; }
      const h = Math.floor(ms / 3.6e6);
      const m = Math.floor((ms % 3.6e6) / 6e4);
      countdown.textContent = `Tocca una carta per riascoltarla\nIl mazzo si riaprirà tra ${h} h ${String(m).padStart(2, '0')} min`;
    };
    tick();
    timer = setInterval(tick, 20000);
  }

  // ---------- trucco segreto (test e debug) ----------
  // A lettura finita, 13 tocchi rapidi in qualsiasi punto dello schermo cancellano
  // la lettura di oggi per il nome in uso e ricaricano la pagina con il mazzo intatto.
  let secretTaps = 0;
  let secretTimer = null;
  document.addEventListener('click', () => {
    if (!name || !reading || reading.cards.length < 3) return;
    secretTaps++;
    clearTimeout(secretTimer);
    secretTimer = setTimeout(() => { secretTaps = 0; }, 1500);
    if (secretTaps >= 13) {
      store.del(readingKey());
      location.reload();
    }
  }, true);

  // ---------- flusso ----------
  async function start() {
    const today = todayKey();
    const saved = store.get(readingKey());
    reading = saved && saved.date === today && Array.isArray(saved.cards) ? saved : { date: today, cards: [] };
    slots.forEach((s) => { s.replaceChildren(); s.classList.remove('filled', 'active', 'puppy-on'); });
    reading.cards.forEach(placeCard);

    busy = true;
    refreshDeck();
    const n = reading.cards.length;
    notMe.textContent = `Non sei ${profile.name}?`;
    notMe.hidden = false;
    if (n >= 3) {
      slots[2].classList.add('puppy-on');
      await say([
        `${profile.name}, le carte hanno già parlato per te oggi.`,
        'Tocca una carta per riascoltarne la voce. Il mazzo riposerà fino a domani.',
      ]);
      startCountdown();
    } else if (n > 0) {
      await say([`${profile.name}, la lettura è rimasta sospesa.`, 'Le carte ti attendono: tocca il mazzo per continuare.']);
    } else {
      const greet = [...profile.greeting];
      if (profile.birthday && today.slice(5) === profile.birthday) {
        greet.splice(1, 0, 'Oggi le stelle sono in festa per te: buon compleanno.');
      }
      await say(greet);
    }
    busy = false;
    refreshDeck();
  }

  // ---------- il nome ----------
  async function askName() {
    reading = null;
    busy = true;
    slots.forEach((s) => { s.replaceChildren(); s.classList.remove('filled', 'active', 'puppy-on'); });
    countdown.textContent = '';
    clearInterval(timer);
    notMe.hidden = true;
    deck.classList.add('away');
    refreshDeck();
    await say(['Una presenza si risveglia tra le carte…', 'Chi sei, viandante? Sussurrami il tuo nome.']);
    form.hidden = false;
    input.value = '';
    input.focus({ preventScroll: true });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = cleanName(input.value);
    if (!v) { input.focus(); return; }
    name = v;
    profile = profileFor(name);
    store.set(KEY_NAME, name);
    input.blur();
    form.hidden = true;
    deck.classList.remove('away');
    start();
  });

  notMe.addEventListener('click', () => {
    if (busy) return;
    store.del(KEY_NAME);
    name = null;
    profile = null;
    askName();
  });

  deck.addEventListener('click', draw);
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); draw(); }
  });
  slots.forEach((s, i) => s.addEventListener('click', () => reread(i)));

  // ---------- cielo stellato ----------
  (function sky() {
    const c = $('#sky');
    const ctx = c.getContext('2d');
    let stars = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((innerWidth * innerHeight) / 4500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.2 + 0.2,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.0015 + 0.0005,
      }));
    };
    const frame = (t) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const st of stars) {
        const a = reduced ? 0.6 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(st.p + t * st.s));
        ctx.globalAlpha = a;
        ctx.fillStyle = st.r > 1.1 ? '#f3dca6' : '#d9d0ff';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) requestAnimationFrame(frame);
    };
    addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
  })();

  if (name) start(); else askName();
})();
