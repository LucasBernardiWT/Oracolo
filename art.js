// Illustrazioni dei 22 Arcani: disegno a tratto dorato, in SVG (viewBox 100 x 120).
// Ogni disegno riprende l'iconografia classica e ciò che la carta dice a Sara
// (sara.js). Il bassotto è la sorpresa finale: compare solo sulla carta del Futuro.
const ART = (() => {
  const f = (v) => +v.toFixed(2);
  const FILL = 'fill="currentColor" stroke="none"';
  const SOFT = 'fill="currentColor" fill-opacity=".16"';

  // ---------- elementi ricorrenti ----------
  const star = (cx, cy, R, r, n = 5, extra = '') => {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / n;
      const rr = i % 2 ? r : R;
      p.push(`${f(cx + rr * Math.cos(a))},${f(cy + rr * Math.sin(a))}`);
    }
    return `<polygon points="${p.join(' ')}" ${extra}/>`;
  };
  const sparkle = (cx, cy, R) => star(cx, cy, R, R * 0.28, 4, FILL);
  const rays = (cx, cy, r1, r2, n, off = 0) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = off + (i * 2 * Math.PI) / n;
      d += `M${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}L${f(cx + r2 * Math.cos(a))} ${f(cy + r2 * Math.sin(a))}`;
    }
    return `<path d="${d}"/>`;
  };
  // falce di luna aperta a destra
  const moon = (cx, cy, r, extra = SOFT) =>
    `<path d="M${cx} ${cy - r}A${r} ${r} 0 1 0 ${cx} ${cy + r}A${f(r * 0.62)} ${r} 0 1 1 ${cx} ${cy - r}Z" ${extra}/>`;
  const inf = (cx, cy, w) => {
    const h = w * 0.33;
    return `<path d="M${cx} ${cy}C${f(cx - w * 0.15)} ${f(cy - h)} ${f(cx - w * 0.5)} ${f(cy - h)} ${f(cx - w * 0.5)} ${cy}C${f(cx - w * 0.5)} ${f(cy + h)} ${f(cx - w * 0.15)} ${f(cy + h)} ${cx} ${cy}C${f(cx + w * 0.15)} ${f(cy - h)} ${f(cx + w * 0.5)} ${f(cy - h)} ${f(cx + w * 0.5)} ${cy}C${f(cx + w * 0.5)} ${f(cy + h)} ${f(cx + w * 0.15)} ${f(cy + h)} ${cx} ${cy}Z"/>`;
  };
  const heart = (cx, cy, s, extra = SOFT) =>
    `<path d="M${cx} ${f(cy + s * 0.9)}C${f(cx - s * 1.3)} ${cy} ${f(cx - s * 0.7)} ${f(cy - s * 0.9)} ${cx} ${f(cy - s * 0.3)}C${f(cx + s * 0.7)} ${f(cy - s * 0.9)} ${f(cx + s * 1.3)} ${cy} ${cx} ${f(cy + s * 0.9)}Z" ${extra}/>`;
  const ground = (y, x1 = 8, x2 = 92) => `<path d="M${x1} ${y}H${x2}"/>`;
  const sky = (list) => list.map(([x, y, r]) => sparkle(x, y, r)).join('');

  // Il bassotto: corpo lungo, zampe corte, orecchie lunghe. Centro in (x, y), guarda a destra.
  const DOG = `<g transform="translate(-33 -12)">
    <path d="M10 12C10 9 13 8 17 8L41 8C44 8 46 7 47.5 5L49 2.5C50.5 .5 54 .3 56 1.8L61.5 5C62.8 5.8 62.4 7.6 60.8 7.6L55 8C53 8.3 51.5 10 50.5 12.5C49.5 15.5 47 17 44 17L17 17C13 17 10 15 10 12Z" ${SOFT}/>
    <path d="M45 16.5L45.5 22H48M41 17V22H43.5M17 16.8L16 22H18.5M21 17V22H23.5M10.5 11C7 9 5 6 4.5 2.5"/>
    <path d="M52 2.3C50.2 4 49.8 7.5 51.4 10.6C53 9.4 53.8 6 53.2 2.8Z" ${FILL}/>
    <circle cx="56" cy="3.7" r=".75" ${FILL}/><circle cx="61.5" cy="6.3" r=".9" ${FILL}/>
  </g>`;
  const dog = (x, y, s = 1, flip = false) =>
    `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${DOG}</g>`;

  // Figura femminile stilizzata: piedi in (x, y), alta circa 40 * s.
  const fig = (x, y, s = 1, { arms = 'M-3 -27L-8 -16M3 -27L8 -16', extra = '', flip = false } = {}) =>
    `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
      <path d="M-3.2 -31L-9 0H9L3.2 -31Z" ${SOFT}/>
      <circle cx="0" cy="-35.5" r="4"/>
      <path d="M-3.8 -37C-5.6 -31 -4.4 -28 -6.6 -23.5M3.8 -37C5.6 -31 4.4 -28 6.6 -23.5"/>
      <path d="${arms}"/>${extra}
    </g>`;

  const house = (x, y, w, h, { door = true, chimney = false } = {}) => {
    const l = x - w / 2, r = x + w / 2, roof = y - h, top = roof - w * 0.42;
    let s = `<path d="M${f(l - 3)} ${roof}L${x} ${f(top)}L${f(r + 3)} ${roof}M${l} ${roof}V${y}H${r}V${roof}" ${SOFT}/>`;
    if (door) s += `<path d="M${f(x - w * 0.13)} ${y}V${f(y - h * 0.55)}A${f(w * 0.13)} ${f(w * 0.13)} 0 0 1 ${f(x + w * 0.13)} ${f(y - h * 0.55)}V${y}"/><circle cx="${f(x + w * 0.07)}" cy="${f(y - h * 0.25)}" r=".7" ${FILL}/>`;
    if (chimney) s += `<path d="M${f(r - w * 0.22)} ${f(roof - w * 0.16)}V${f(top + w * 0.05)}H${f(r - w * 0.08)}V${f(roof - w * 0.04)}"/><path d="M${f(r - w * 0.15)} ${f(top)}q-3 -4 0 -7q3 -3 0 -7" stroke-dasharray="2 2"/>`;
    return s;
  };
  const wheat = (x, y, h) => {
    let s = `<path d="M${x} ${y}V${y - h}"/>`;
    for (let i = 0; i < 4; i++) {
      const yy = y - h + 3 + i * 4;
      s += `<ellipse cx="${x - 2.2}" cy="${yy}" rx="1.3" ry="2.6" transform="rotate(-30 ${x - 2.2} ${yy})" ${SOFT}/><ellipse cx="${x + 2.2}" cy="${yy}" rx="1.3" ry="2.6" transform="rotate(30 ${x + 2.2} ${yy})" ${SOFT}/>`;
    }
    return s;
  };
  const cup = (x, y, rot = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-7 -8H7L5 1H-5Z" ${SOFT}/><path d="M0 1V7M-4 7H4"/></g>`;
  const key = (cx, cy, rot) =>
    `<g transform="translate(${cx} ${cy}) rotate(${rot})"><circle cx="0" cy="-26" r="5"/><circle cx="0" cy="-26" r="1.6"/><path d="M0 -21V24M0 16H6V20H0M0 22H4.5"/></g>`;

  // ---------- le carte ----------
  const cards = [
    /* 0 Il Matto: il viandante parte verso l'ignoto */
    `${sky([[84, 18, 3], [62, 14, 2]])}
     <circle cx="24" cy="22" r="7"/>${rays(24, 22, 10, 14, 10)}
     <path d="M6 96H56L62 114" ${SOFT}/>
     ${fig(44, 96, 1.05, { arms: 'M-3 -27L-9 -17M3 -27L10 -33', extra: '<path d="M2 -30L20 -46"/><circle cx="21" cy="-47" r="4.5" fill="currentColor" fill-opacity=".16"/>' })}
     <path d="M22 72q-6 -6 -8 0q2 5 8 0q6 -6 8 0q-2 5 -8 0M22 72v4" ${SOFT}/>`,

    /* 1 Il Bagatto: il tavolo degli strumenti, tra cui una provetta */
    `${inf(50, 16, 22)}
     <path d="M70 26L76 74"/><circle cx="69.6" cy="24" r="2.2" ${FILL}/>
     ${cup(26, 68)}
     <circle cx="44" cy="70" r="6"/>${star(44, 70, 4, 1.6)}
     <path d="M57 44V55L52 72H66L61 55V44M55 44H63M54 66H64" ${SOFT}/>
     <path d="M14 78H86V82H14ZM20 82V112M80 82V112"/>
     ${sky([[16, 30, 2], [86, 40, 2]])}`,

    /* 2 La Papessa: tra le colonne, il libro del sapere nascosto */
    `${moon(48, 18, 8)}
     <path d="M16 30H28V110H16ZM72 30H84V110H72ZM14 30H30M70 30H86M14 110H30M70 110H86"/>
     <path d="M28 34H72V68Q50 74 28 68Z" fill="currentColor" fill-opacity=".1"/>
     <path d="M36 36V68M44 36V70M56 36V70M64 36V68" stroke-dasharray="1 3"/>
     <path d="M32 82Q41 77 50 82Q59 77 68 82V98Q59 93 50 98Q41 93 32 98ZM50 82V98" ${SOFT}/>
     <text x="22" y="76" font-size="7" text-anchor="middle" ${FILL}>B</text><text x="78" y="76" font-size="7" text-anchor="middle" ${FILL}>J</text>`,

    /* 3 L'Imperatrice: il nido, una casa tutta sua tra il grano */
    `${Array.from({ length: 9 }, (_, i) => {
        const a = Math.PI * (1.12 + (i * 0.76) / 8);
        return star(f(50 + 22 * Math.cos(a)), f(34 + 22 * Math.sin(a)), 2.4, 1, 5, FILL);
      }).join('')}
     ${house(50, 102, 34, 30, { chimney: true })}
     ${heart(50, 62, 3, FILL)}
     ${wheat(18, 102, 26)}${wheat(26, 102, 20)}${wheat(82, 102, 26)}${wheat(74, 102, 20)}
     ${ground(102)}`,

    /* 4 L'Imperatore: fondamenta solide, mattone dopo mattone */
    `<path d="M30 62V40L40 50L50 34L60 50L70 40V62Z" ${SOFT}/><path d="M30 66H70"/>
     <circle cx="50" cy="30" r="2" ${FILL}/><circle cx="30" cy="38" r="1.6" ${FILL}/><circle cx="70" cy="38" r="1.6" ${FILL}/>
     <path d="M22 52C14 52 13 42 19 41C24 40 25 47 20 47M78 52C86 52 87 42 81 41C76 40 75 47 80 47"/>
     ${(() => {
        let s = '<path d="M18 76H82V112H18Z"/>';
        for (let r = 0; r < 4; r++) {
          const y = 76 + r * 9;
          if (r) s += `<path d="M18 ${y}H82"/>`;
          for (let x = 18 + (r % 2 ? 8 : 16); x < 82; x += 16) s += `<path d="M${x} ${y}V${y + 9}"/>`;
        }
        return s;
      })()}
     ${sky([[16, 20, 2], [84, 20, 2]])}`,

    /* 5 Il Papa: le chiavi del sapere e il caffè con chi ti guida */
    `<path d="M50 12V36M44 17H56M42 22H58M40 27H60"/>
     ${key(50, 64, -32)}${key(50, 64, 32)}
     <path d="M38 96H58V101A10 8 0 0 1 38 101Z" ${SOFT}/><path d="M58 97.5A4 4 0 0 1 58 104.5M34 110H62"/>
     <path d="M44 92q-2 -3 0 -6q2 -3 0 -6M51 92q-2 -3 0 -6q2 -3 0 -6" stroke-dasharray="2 1.5"/>
     ${sky([[18, 22, 2], [82, 22, 2]])}`,

    /* 6 Gli Amanti: la freccia d'amore, una scelta del cuore */
    `${heart(50, 26, 12)}<path d="M28 38L72 14M72 14L65 14M72 14L69 20.5M28 38L24 35M28 38L27 42"/>
     ${heart(50, 82, 3, FILL)}
     ${fig(32, 104, 1, { arms: 'M-3 -27L-8 -16M3 -27L12 -20' })}
     ${fig(68, 104, 1, { arms: 'M-3 -27L-8 -16M3 -27L12 -20', flip: true })}
     ${ground(104)}
     ${sky([[14, 14, 2], [86, 40, 2]])}`,

    /* 7 Il Carro: il cambio di rotta, la strada davanti */
    `${star(50, 18, 7, 2.8, 5, SOFT)}
     <path d="M30 56Q50 40 70 56" ${SOFT}/><circle cx="42" cy="50" r=".9" ${FILL}/><circle cx="50" cy="47" r=".9" ${FILL}/><circle cx="58" cy="50" r=".9" ${FILL}/>
     <path d="M32 56H68V76H32Z" ${SOFT}/><path d="M32 56V50M68 56V50"/>
     <circle cx="36" cy="80" r="8"/><circle cx="64" cy="80" r="8"/>${rays(36, 80, 0, 8, 6)}${rays(64, 80, 0, 8, 6)}
     <path d="M18 114L42 92M82 114L58 92M50 96V100M50 104V108M50 112V116"/>`,

    /* 8 La Giustizia: la bilancia e la spada */
    `<path d="M50 10V72M43 72H57M50 72V84"/><circle cx="50" cy="87" r="2.6"/>
     <path d="M22 38H78"/><circle cx="50" cy="38" r="2" ${FILL}/>
     <path d="M24 38L16 60M24 38L32 60M76 38L68 60M76 38L84 60"/>
     <path d="M14 60Q24 70 34 60Z" ${SOFT}/><path d="M66 60Q76 70 86 60Z" ${SOFT}/>
     <path d="M36 108H64M42 108L46 96H54L58 108"/>
     ${sky([[18, 18, 2], [82, 18, 2]])}`,

    /* 9 L'Eremita: la lanterna nel buio, lontano da casa */
    `${moon(22, 20, 6)}${sky([[80, 14, 2], [62, 24, 1.6]])}
     <path d="M6 106L26 78L40 94L58 66L94 106" fill="currentColor" fill-opacity=".08"/>
     <path d="M70 18V112M70 24Q60 24 60 32"/>
     <path d="M53 36H67L65 32H55Z" ${SOFT}/><rect x="54" y="36" width="12" height="18" rx="2"/>
     ${star(60, 45, 4.5, 1.8, 6, FILL)}<path d="M54 54H66L64 58H56Z" ${SOFT}/>
     ${rays(60, 45, 13, 18, 8, Math.PI / 8)}`,

    /* 10 La Ruota della Fortuna */
    `<circle cx="50" cy="58" r="32"/><circle cx="50" cy="58" r="24"/><circle cx="50" cy="58" r="5" ${SOFT}/>
     ${rays(50, 58, 5, 24, 8)}
     ${Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        return `<circle cx="${f(50 + 28 * Math.cos(a))}" cy="${f(58 + 28 * Math.sin(a))}" r="1.3" fill="currentColor" stroke="none"/>`;
      }).join('')}
     <path d="M78 26A40 40 0 0 1 90 50M86 44L90 50L93 43M22 90A40 40 0 0 1 10 66M14 72L10 66L7 73"/>
     ${sky([[12, 14, 2.4], [88, 106, 2.4]])}<path d="M40 104H60M50 90V104"/>`,

    /* 11 La Forza: la belva domata con dolcezza */
    `${inf(38, 48, 14)}
     ${fig(38, 104, 1.1, { arms: 'M-3 -27L-8 -16M3 -27L16 -18' })}
     ${star(67, 90, 12, 8.5, 12, SOFT)}<circle cx="67" cy="90" r="6.5"/>
     <circle cx="64.5" cy="88.5" r=".9" ${FILL}/><circle cx="69.5" cy="88.5" r=".9" ${FILL}/><path d="M66 92H68L67 93.5ZM67 93.5V95M65 95.5Q67 97 69 95.5"/>
     ${ground(104)}
     <path d="M14 104V96M12 98L14 96L16 98M88 104V98M86 100L88 98L90 100"/>
     ${sky([[20, 20, 2], [80, 26, 2.4], [60, 14, 1.6]])}`,

    /* 12 L'Appeso: il mondo visto a testa in giù */
    `<path d="M22 112V18M78 112V18M16 20H84"/>
     <path d="M26 24l-4 -4M74 24l4 -4"/>
     <path d="M50 20V36M50 36V62M50 44L58 52L50 56"/>
     <path d="M44 62H56L54 82H46Z" ${SOFT}/>
     <path d="M44 64L39 76L46 80M56 64L61 76L54 80"/>
     <circle cx="50" cy="88" r="5"/><circle cx="50" cy="88" r="10" stroke-dasharray="1.5 2.5"/>
     ${rays(50, 88, 12, 16, 12)}`,

    /* 13 La Morte: un capitolo si chiude, il sole sorge su qualcosa di nuovo */
    `<path d="M30 90A20 20 0 0 1 70 90" ${SOFT}/>${rays(50, 90, 24, 30, 9, Math.PI)}
     ${ground(90)}
     <path d="M20 112L62 30"/><path d="M62 30Q82 28 90 46Q80 38 64 36Z" ${SOFT}/>
     <path d="M50 112V100M50 104Q44 98 40 100Q44 106 50 104M50 102Q56 94 61 97Q56 103 50 102"/>
     <path d="M30 24q-6 -6 -8 0q2 5 8 0q6 -6 8 0q-2 5 -8 0M30 24v4" ${SOFT}/>
     ${sky([[82, 14, 2]])}`,

    /* 14 La Temperanza: le acque si mescolano, il ponte da costruire */
    `<circle cx="50" cy="16" r="7"/><path d="M50 11L55 19H45Z"/>
     ${cup(30, 44, 35)}${cup(70, 80, -10)}
     <path d="M36 44C52 44 60 56 66 70M36 47C50 48 57 58 63 71" stroke-dasharray="3 2"/>
     <path d="M8 112Q50 92 92 112M8 104Q50 84 92 104M20 106V99M35 101V93M50 99V92M65 101V93M80 106V99"/>
     ${sky([[16, 22, 2], [86, 30, 2]])}`,

    /* 15 Il Diavolo: catene più leggere di quanto sembrino */
    `<path d="M38 34C34 26 34 20 40 14C38 22 40 28 43 32M62 34C66 26 66 20 60 14C62 22 60 28 57 32"/>
     <path d="M34 34H66L62 46L50 58L38 46Z" ${SOFT}/>
     <path d="M40 40L46 43M60 40L54 43M46 50H54"/>
     ${Array.from({ length: 7 }, (_, i) => {
        const x = 22 + i * 8, y = 72 + Math.sin((i / 6) * Math.PI) * 10;
        return `<ellipse cx="${x}" cy="${f(y)}" rx="4.5" ry="2.6" transform="rotate(${i % 2 ? 60 : -20} ${x} ${f(y)})"/>`;
      }).join('')}
     <path d="M76 80A4 3 0 1 1 80 88M82 98A3 4 0 1 0 86 92"/>
     ${sky([[14, 104, 2], [50, 106, 2.4], [86, 108, 2]])}`,

    /* 16 La Torre: il fulmine abbatte ciò che non ti somigliava */
    `<path d="M86 6L70 26L78 28L58 46" stroke-width="1.8"/>
     <path d="M38 112V44H62V112M36 44V38H40V42H45V38H49V42H52V38H56V42H60V38H64V44" ${SOFT}/>
     <path d="M47 60h6v9h-6zM47 80h6v9h-6zM44 112V100A6 6 0 0 1 56 100V112"/>
     <path d="M26 22l4 -10l4 6l4 -6l4 10z" ${SOFT} transform="rotate(-25 34 18)"/>
     <path d="M30 56q-6 -6 0 -12q0 6 4 6M70 66q6 -6 0 -12q0 6 -4 6"/>
     <circle cx="24" cy="74" r="1.2" ${FILL}/><circle cx="18" cy="90" r="1.2" ${FILL}/><circle cx="78" cy="84" r="1.2" ${FILL}/><circle cx="84" cy="100" r="1.2" ${FILL}/>
     ${ground(112)}`,

    /* 17 La Stella: una porta col tuo nome sul campanello */
    `${star(50, 22, 14, 5, 8, SOFT)}
     ${sky([[18, 16, 2.6], [82, 14, 2.6], [24, 40, 1.8], [78, 40, 1.8], [12, 56, 1.6], [88, 58, 1.6]])}
     ${house(46, 106, 36, 30)}
     <circle cx="58" cy="90" r="1.3"/><path d="M55 84H62"/>
     ${ground(106)}`,

    /* 18 La Luna: sogni, ombre e paure notturne */
    `${moon(50, 26, 15)}
     <path d="M36 50v4M50 50v5M64 50v4M43 58v3M57 58v3" stroke-dasharray="1.5 1.5"/>
     <path d="M10 112V70H22V112M8 70V66H24V70M78 112V70H90V112M76 70V66H92V70"/>
     <path d="M50 114C40 104 60 96 50 86C42 78 56 72 50 64"/>
     <path d="M30 104q4 -2 8 0M62 108q4 -2 8 0" stroke-dasharray="2 2"/>
     ${sky([[16, 16, 2], [84, 18, 2]])}`,

    /* 19 Il Sole: mattine luminose e la chiave di casa tua */
    `<circle cx="50" cy="32" r="13" ${SOFT}/>${rays(50, 32, 16, 24, 16)}${rays(50, 32, 16, 20, 16, Math.PI / 16)}
     <path d="M8 84H92M8 76H92M8 76V84M92 76V84M20 76V84M36 76V84M52 76V84M68 76V84M84 76V84"/>
     <path d="M16 76V62"/><circle cx="16" cy="58" r="4" ${SOFT}/>${rays(16, 58, 4, 7, 10)}
     <path d="M84 76V60"/><circle cx="84" cy="56" r="4" ${SOFT}/>${rays(84, 56, 4, 7, 10)}
     ${key(50, 98, 90)}
     ${ground(112)}`,

    /* 20 Il Giudizio: una chiamata, e la lettera da scrivere */
    `<path d="M12 30Q14 20 24 22Q28 12 40 16Q48 8 58 16Q70 12 74 22Q86 20 88 30Z" ${SOFT}/>
     <path d="M36 30L62 53M38 28L64 51"/><path d="M62 53C66 59 70 62 75 62L79 47C74 47 69 48 64 51Z" ${SOFT}/>
     <path d="M48 42V54H58V42ZM53 42V54M48 48H58" ${SOFT}/>
     ${rays(50, 30, 30, 36, 7, Math.PI * 0.15)}
     <path d="M26 86H52V102H26ZM26 86L39 96L52 86" ${SOFT}/>
     <path d="M30 80V74M39 80V72M48 80V74" stroke-dasharray="2 2"/>
     <path d="M8 112q10 -6 20 0q10 6 20 0q10 -6 20 0q10 6 24 0"/>`,

    /* 21 Il Mondo: la corona d'alloro attorno a una casa tutta tua */
    `<ellipse cx="50" cy="62" rx="27" ry="40"/>
     ${Array.from({ length: 30 }, (_, i) => {
        const t = (i / 30) * 2 * Math.PI;
        if (Math.abs(Math.sin(t)) > 0.97) return '';
        const x = 50 + 27 * Math.cos(t), y = 62 + 40 * Math.sin(t);
        const ang = (Math.atan2(40 * Math.cos(t), -27 * Math.sin(t)) * 180) / Math.PI + (i % 2 ? 35 : -35);
        return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.4" ry="1.3" transform="rotate(${f(ang)} ${f(x)} ${f(y)})" fill="currentColor" fill-opacity=".35"/>`;
      }).join('')}
     <path d="M46 20L54 24M46 24L54 20M46 100L54 104M46 104L54 100"/>
     ${house(50, 84, 20, 16)}
     <path d="M30 84H72"/>
     ${heart(50, 46, 4, FILL)}
     ${sky([[10, 12, 3], [90, 12, 3], [10, 110, 3], [90, 110, 3]])}`,

    /* 22 Il Bassotto: la carta speciale, un bassottino coccolone al centro */
    `${moon(20, 18, 6)}${sky([[82, 14, 3], [64, 24, 1.8], [40, 12, 2], [88, 38, 2], [12, 44, 1.8]])}
     <path d="M12 92A38 38 0 0 1 88 92" stroke-dasharray="1.5 3"/>
     ${heart(80, 52, 3.4, FILL)}${heart(88, 62, 2, FILL)}
     ${dog(50, 80, 1.25)}
     ${ground(94, 10, 90)}
     <path d="M18 94l2 -4l2 4M28 94l1.5 -3l1.5 3M72 94l1.5 -3l1.5 3M82 94l2 -4l2 4"/>
     <path d="M41 104H59M41 108H59"/><circle cx="40" cy="104" r="2.2"/><circle cx="40" cy="108" r="2.2"/><circle cx="60" cy="104" r="2.2"/><circle cx="60" cy="108" r="2.2"/>`,
  ];

  const wrap = (inner, box) =>
    `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  // La sorpresa: sotto il disegno della carta del Futuro, un bassottino con un cuore.
  // Se la carta è capovolta lo disegno sopra e ruotato: girata la carta, resta dritto e in basso.
  const puppy = (cx, cy) => `${dog(cx - 3, cy, 0.48)}${heart(cx + 22, cy - 8, 2.8, FILL)}`;

  return {
    get: (id, withPuppy = false, reversed = false) => {
      if (!withPuppy) return wrap(cards[id], '0 0 100 120');
      return reversed
        ? wrap(`${cards[id]}<g class="puppy"><g transform="rotate(180 50 -11)">${puppy(50, -11)}</g></g>`, '0 -22 100 142')
        : wrap(`${cards[id]}<g class="puppy">${puppy(50, 131)}</g>`, '0 0 100 142');
    },
  };
})();
