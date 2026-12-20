// Messaggi dedicati a Sara: uno per carta, al dritto (up) e capovolta (rev).
// Si aggiungono al significato generale della carta (cards.js).
// Sono allusioni, non dichiarazioni: devono sembrare intuizioni dello spirito.
// Temi nascosti: lo stage in QA, il sogno del marketing farmaceutico, una casa
// tutta sua, il bassotto, la forza di essere partita lontano da casa.
const DEDICA = {
  name: 'Sara',
  cards: [
    /* 0 Il Matto */ {
      up: "Hai già fatto un salto così, una volta: hai lasciato le tue radici e sei atterrata in piedi. La carta dice che non sarà l'ultimo.",
      rev: "Prima del prossimo salto, disegnati una mappa. Non per paura: perché il passo che hai in mente merita la meta giusta." },
    /* 1 Il Bagatto */ {
      up: "Vedo mani abituate alla precisione, a controllare, verificare, rifare. Sono strumenti rari. Altrove, dove si parla alle persone, varrebbero oro.",
      rev: "Non sminuire ciò che impari ora, anche se non lo ami. Ogni strumento sul tavolo, prima o poi, trova il suo uso." },
    /* 2 La Papessa */ {
      up: "C'è un desiderio che custodisci con cura, e l'intuito sa già dove ti porta. Studia in silenzio: quel sapere presto parlerà per te.",
      rev: "Tieni qualcosa per te da troppo tempo. Dillo ad alta voce, almeno una volta, a chi può aiutarti." },
    /* 3 L'Imperatrice */ {
      up: "Sento il desiderio di un nido. Uno spazio dove ogni oggetto l'hai scelto tu, e il silenzio, la sera, è solo tuo.",
      rev: "Ti prendi cura di tutto tranne che di te. Il nido che sogni comincia da un angolo che, già oggi, senti davvero tuo." },
    /* 4 L'Imperatore */ {
      up: "La tua indipendenza ha fondamenta solide. Stai costruendo, mattone dopo mattone, qualcosa che porterà il tuo nome.",
      rev: "Un ambiente rigido ti va stretto: regole, procedure, moduli. Non è un tuo limite. È il segnale che quel posto non è cucito su di te." },
    /* 5 Il Papa */ {
      up: "Sulla tua strada c'è qualcuno che ha già fatto il cammino che desideri. Un incontro, un consiglio, un caffè che cambia tutto: cercalo.",
      rev: "Il percorso che altri hanno tracciato per te non è l'unico. Hai il diritto di uscire dal sentiero." },
    /* 6 Gli Amanti */ {
      up: "Una scelta del cuore si avvicina. E vedo un amore fedele, uno di quelli che ti aspettano alla porta e non ti chiedono niente in cambio.",
      rev: "Sei divisa tra la sicurezza di ciò che hai e il desiderio di ciò che vuoi. Ascolta quale dei due ti fa battere il cuore." },
    /* 7 Il Carro */ {
      up: "È la carta del cambio di rotta. Vedo una nuova strada, un nuovo ruolo, e le redini salde nelle tue mani.",
      rev: "Correre in tutte le direzioni non basta. Scegli una meta precisa e punta lì tutta la tua forza." },
    /* 8 La Giustizia */ {
      up: "Ciò che stai dando non va perso. L'impegno di questi mesi tornerà indietro, con gli interessi.",
      rev: "Ti stai dando meno di quanto meriti. Chiedi il giusto, per il tuo lavoro e per il tuo tempo." },
    /* 9 L'Eremita */ {
      up: "Sei lontana da casa, e a volte pesa. Ma in questa distanza stai scoprendo chi sei, e quella persona è forte.",
      rev: "Non devi farcela sempre da sola. Chiama casa, chiama un'amica: la tua forza non si consuma se ti appoggi a qualcuno." },
    /* 10 La Ruota della Fortuna */ {
      up: "Ciò che vivi ora è una tappa, non la destinazione. La ruota sta già girando: l'occasione arriverà quando meno te lo aspetti.",
      rev: "Ti sembra di girare a vuoto, ma la ruota non si ferma mai davvero. Il tuo momento è rimandato, non cancellato." },
    /* 11 La Forza */ {
      up: "Hai lasciato tutto per inseguire qualcosa: pochi ne avrebbero il coraggio. E la belva da domare, un giorno, avrà le zampe corte e un carattere testardo.",
      rev: "I giorni grigi non dicono chi sei. Ricorda il giorno in cui sei partita, e quanto eri sicura di te." },
    /* 12 L'Appeso */ {
      up: "Questo periodo sembra fermo, ma stai guardando un mondo dall'interno, da un'angolazione che pochi conoscono. Un giorno sarà questo a renderti diversa.",
      rev: "Non restare appesa a qualcosa che non ti rende felice solo per senso del dovere. Hai già dato abbastanza." },
    /* 13 La Morte */ {
      up: "Un capitolo si sta chiudendo. Stanze condivise, ruoli provvisori, cose che non erano davvero tue: lasciano spazio a qualcosa di tuo.",
      rev: "Sai già che qualcosa deve finire. Lasciarlo andare ti libererà le mani per ciò che desideri." },
    /* 14 La Temperanza */ {
      up: "Il passaggio che desideri non sarà un salto, ma un ponte. Costruiscilo un passo alla volta, con pazienza.",
      rev: "Stai dando tutto al dovere. Rallenta: anche il riposo fa parte del piano." },
    /* 15 Il Diavolo */ {
      up: "Cosa ti trattiene? La paura di ricominciare, la comodità del noto? Sono catene più leggere di quanto sembrino.",
      rev: "Ti stai liberando di ciò che ti frenava. La prossima porta la attraverserai più leggera." },
    /* 16 La Torre */ {
      up: "Uno scossone potrebbe arrivare all'improvviso. Non temerlo: abbatterà solo ciò che non ti somigliava.",
      rev: "Stai rimandando una decisione. Ma ciò che è costruito su basi fragili prima o poi cede: meglio che sia tu a scegliere quando." },
    /* 17 La Stella */ {
      up: "La tua stella brilla sopra una porta con il tuo nome sul campanello. E dietro quella porta, qualcuno scodinzola.",
      rev: "Quando il sogno ti sembra lontano, ricorda quanta strada hai fatto dal giorno in cui sei partita." },
    /* 18 La Luna */ {
      up: "Non tutto ciò che ti preoccupa è reale. Le paure notturne sul futuro sono ombre: alla luce del giorno sono molto più piccole.",
      rev: "Le incertezze si stanno diradando. Presto vedrai con chiarezza quale porta bussare." },
    /* 19 Il Sole */ {
      up: "Vedo mattine luminose: una chiave che gira in una serratura tutta tua, due orecchie lunghe che corrono a salutarti, un lavoro che ti fa sentire al posto giusto.",
      rev: "La felicità che cerchi è più vicina di quanto credi. Concediti di festeggiare anche le piccole vittorie." },
    /* 20 Il Giudizio */ {
      up: "Qualcosa ti chiama, e tu lo senti da tempo. Rispondi: scrivi quella lettera, bussa a quella porta.",
      rev: "Non giudicarti per non essere ancora dove vuoi. Sei esattamente nel punto da cui si parte." },
    /* 21 Il Mondo */ {
      up: "Il cerchio si chiude: il posto giusto, una casa che sia solo tua, un amico fedele ai tuoi piedi. Il mondo è pronto ad accoglierti.",
      rev: "Manca poco. Un ultimo sforzo, e il cerchio sarà completo." },
  ],
  // Saluto iniziale (prima carta del giorno)
  greeting: [
    'Sara, ti stavo aspettando…',
    'Sei venuta da lontano, inseguendo qualcosa che senti tuo. Le carte lo sanno.',
    'Chiudi gli occhi. Pensa a ciò che desideri.',
    'Quando sei pronta, tocca il mazzo.',
  ],
  // Chiusura della lettura: ne viene scelta una diversa ogni giorno
  dreams: [
    'Vedo una porta tutta tua, un passo leggero che ti corre incontro, un lavoro in cui le tue idee arrivano alle persone. La strada c\'è, e la stai già percorrendo.',
    'Ciò che desideri non è un miraggio: è una porta che si apre a chi bussa con ostinazione. E tu ne hai da vendere.',
    'Un giorno girerai la chiave di casa tua, e qualcuno di molto piccolo e molto felice verrà a salutarti. Le carte lo hanno visto.',
    'Sei partita da sola e sei ancora in piedi. Ciò che desideri non è troppo: è esattamente ciò che ti spetta.',
  ],
};
