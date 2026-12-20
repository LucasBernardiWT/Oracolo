// Messaggi dedicati a Martina: uno per carta, al dritto (up) e capovolta (rev).
// Allusioni, non dichiarazioni: devono sembrare intuizioni dello spirito.
// Temi nascosti: stagista, viene da lontano (Basilicata), il lavoro all'inizio le piaceva
// ma l'ambiente si è rivelato brutto, sa riunire le persone (l'aperitivo con i colleghi),
// l'amicizia con Sara, ama l'oroscopo, è del segno del Leone (La Forza e Il Sole sono le sue carte),
// è nata il 10 agosto: la notte di San Lorenzo, delle stelle cadenti (La Stella).
const PROFILE_MARTINA = {
  name: 'Martina',
  birthday: '08-10', // il 10 agosto lo spirito le fa gli auguri
  cards: [
    /* 0 Il Matto */ {
      up: "Sei partita da una terra lontana, di sassi e di vento, con il coraggio di chi non si volta indietro. Il prossimo salto sarà ancora più tuo.",
      rev: "Prima di saltare di nuovo, chiediti cosa cerchi davvero: non scappare da un posto, corri verso il tuo." },
    /* 1 Il Bagatto */ {
      up: "Sai far nascere qualcosa dal nulla: un tavolo apparecchiato, bicchieri che tintinnano, persone che sorridono. È un talento raro: non sprecarlo dove nessuno lo vede.",
      rev: "Stai mettendo il tuo talento al servizio di chi non sa riconoscerlo. Tienilo per chi lo merita." },
    /* 2 La Papessa */ {
      up: "Tu ascolti le stelle, e le stelle ascoltano te. L'intuizione che hai avuto su quel posto era giusta fin dall'inizio, anche quando non volevi crederci.",
      rev: "C'è qualcosa che hai capito e che non dici. Fidati di quella voce: non ti ha mai mentito." },
    /* 3 L'Imperatrice */ {
      up: "Dove arrivi tu nasce calore: una tavola, una risata, un gruppo che si stringe. Questa abbondanza tornerà a te, moltiplicata.",
      rev: "Dai calore a tutti, ma chi lo restituisce a te? Coltiva anche il tuo giardino." },
    /* 4 L'Imperatore */ {
      up: "Ti serve un ambiente con regole chiare e persone giuste. Esiste, e lo riconoscerai subito: ti sentirai rispettata.",
      rev: "Un ambiente rigido e freddo non è il tuo regno. Una regina non resta dove non viene rispettata." },
    /* 5 Il Papa */ {
      up: "Una guida, un maestro: qualcuno che ti insegni davvero, invece di metterti alla prova. Lo incontrerai.",
      rev: "Non tutti quelli che hanno un ruolo meritano di insegnarti qualcosa. Prendi ciò che serve e lascia il resto." },
    /* 6 Gli Amanti */ {
      up: "Un legame nato dove meno te lo aspettavi: un'alleata accanto a te, una che come te viene da lontano. Certe amicizie durano più di qualsiasi lavoro.",
      rev: "Una scelta ti divide: restare per gli altri o andare per te. Il cuore sa già cosa pesa di più." },
    /* 7 Il Carro */ {
      up: "Il tuo carro è pronto a ripartire, e stavolta la strada la scegli tu. Avanti, a testa alta, come sai fare.",
      rev: "Non lasciare che un brutto ambiente ti tolga la direzione. Il tuo viaggio è molto più grande di questa tappa." },
    /* 8 La Giustizia */ {
      up: "Ciò che hai dato verrà pesato con giustizia. Chi non ti ha trattata bene, prima o poi, dovrà fare i conti con la bilancia.",
      rev: "Hai sopportato più del giusto. Dirlo non è debolezza: è giustizia verso te stessa." },
    /* 9 L'Eremita */ {
      up: "Lontana da casa, a volte le sere sono lunghe. Ma in quella luce raccolta ritrovi te stessa, e la tua terra ti sembra più vicina.",
      rev: "Non chiuderti: anche qui hai attorno persone che ti vogliono bene. Lasciale entrare." },
    /* 10 La Ruota della Fortuna */ {
      up: "La ruota gira, e il vento sta cambiando a tuo favore. Le stelle dicono che il tuo momento si avvicina.",
      rev: "Stai attraversando una fase storta, ma è solo una fase. Le ruote, per natura, girano." },
    /* 11 La Forza: il Leone */ {
      up: "Il leone è il tuo segno, e questa carta lo sa: la tua forza non ruggisce, splende. Puoi tenere testa a qualsiasi ambiente ostile con la sola dignità.",
      rev: "Anche il leone si stanca. Concediti di riposare: la tua forza non se ne andrà." },
    /* 12 L'Appeso */ {
      up: "Questa attesa sembra infinita, ma ti sta insegnando a guardare le cose da un'altra angolazione. Presto saprai esattamente cosa non vuoi più.",
      rev: "Non restare sospesa per senso del dovere. Hai già capito abbastanza." },
    /* 13 La Morte */ {
      up: "Un'illusione è finita: quel posto non era ciò che sembrava. Ma ogni fine sgombra il campo per qualcosa di vero.",
      rev: "Sai già che qualcosa va lasciato andare. Più lo trattieni, più pesa." },
    /* 14 La Temperanza */ {
      up: "Equilibrio tra la nostalgia di casa e la vita che stai costruendo qui. Puoi avere entrambe, a piccoli sorsi.",
      rev: "Stai dando troppo e ricevendo poco. Rimetti in equilibrio i bicchieri." },
    /* 15 Il Diavolo */ {
      up: "Un ambiente che fa male trattiene con catene invisibili: il senso di colpa, la paura di deludere. Guardale bene: sono più fragili di quanto credi.",
      rev: "Le catene si stanno allentando. Hai già cominciato a liberarti." },
    /* 16 La Torre */ {
      up: "Ciò che era costruito male crollerà, e tu sarai già fuori, al sicuro. Non trattenere la torre: non era tua.",
      rev: "C'è una tensione che rimandi da tempo. Meglio una scossa adesso che un crollo dopo." },
    /* 17 La Stella */ {
      up: "Sei nata nella notte in cui le stelle cadono: ogni desiderio espresso quella notte ti appartiene un po'. E stasera brillano tutte dalla tua parte.",
      rev: "Anche quando il cielo è coperto, le stelle ci sono. Tornerai a vederle." },
    /* 18 La Luna */ {
      up: "Non tutto era come sembrava all'inizio, e la Luna lo sapeva. Ma ora vedi le ombre per quello che sono: non possono più ingannarti.",
      rev: "La nebbia si dirada: ciò che ti confondeva sta perdendo potere." },
    /* 19 Il Sole: il pianeta del Leone */ {
      up: "Il Sole è il tuo astro, leonessa: questa carta è nata per te. Gioia, calore, e finalmente un posto dove brillare.",
      rev: "Il tuo sole è solo dietro una nuvola. Non è spento: aspetta il momento giusto per uscire." },
    /* 20 Il Giudizio */ {
      up: "Ti stai risvegliando: sai cosa meriti e non ti accontenti più. Rispondi a quella chiamata.",
      rev: "Smetti di rimproverarti per esserti fidata all'inizio. Fidarsi è da coraggiosi." },
    /* 21 Il Mondo */ {
      up: "Il cerchio si chiude: un posto dove sei apprezzata, persone che ti somigliano, e casa un po' più vicina. Il mondo ti aspetta.",
      rev: "Manca un ultimo passo. Fallo con l'andatura fiera del tuo segno." },
  ],
  greeting: [
    'Martina, ti stavo aspettando…',
    'Le stelle mi avevano avvisato: una leonessa venuta da lontano, nata nella notte delle stelle cadenti.',
    'Chiudi gli occhi. Pensa a ciò che desideri.',
    'Quando sei pronta, tocca il mazzo.',
  ],
  // Chiusura della lettura: ne viene scelta una diversa ogni giorno
  dreams: [
    'Le stelle del Leone brillano forte in questo periodo: è il momento di chiedere di più, perché lo meriti.',
    'Un posto dove sarai apprezzata esiste già. Ti sta solo aspettando.',
    'Chi sa riunire le persone attorno a un tavolo sa costruire qualsiasi cosa. Non dimenticarlo.',
    'Sei partita da lontano e non hai perso la tua luce. Nessun ambiente potrà spegnerla.',
    'Chi nasce sotto le stelle cadenti porta con sé un desiderio in più. Il tuo si sta avvicinando.',
  ],
  lastVision: [
    'Il tuo sole tornerà a splendere, Martina. Le carte non mentono.',
    'Torna da me domani.',
  ],
};
