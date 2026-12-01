// Tutte le carte dei giochi, divise per livello.
// "tutti" (14+): niente alcol, niente domande spinte.
// "adulti" (18+): serate, locali, "paga il giro" (mai "bevi").
// "piccante" (18+): provocante e da coppia, mai esplicito.
import type { Livello } from '@/components/gioco';

type Mazzo = Partial<Record<Livello, string[]>>;

export const VERITA: Mazzo = {
  tutti: [
    'Qual è la scusa più assurda che hai usato per non uscire?',
    'Chi della crew chiameresti alle 3 di notte, e perché?',
    'Qual è la canzone che ascolti di nascosto?',
    'Qual è la figuraccia che non hai mai raccontato?',
    'Se potessi rubare una qualità a qualcuno qui, quale sarebbe?',
    'Qual è la cosa più strana che hai cercato su internet?',
    'Chi qui dentro ti ha fatto ridere di più quest’anno?',
    'Qual è il soprannome più brutto che ti hanno dato?',
    'Cosa faresti con 1.000 € da spendere entro stasera?',
    'Qual è la bugia più grossa che hai detto ai tuoi?',
    'Chi della crew sarebbe il peggior coinquilino?',
    'Qual è la tua paura più ridicola?',
  ],
  adulti: [
    'Qual è la serata peggiore della tua vita? Racconta.',
    'Il messaggio più imbarazzante che hai mandato a mezzanotte?',
    'Con chi della crew non andresti mai in vacanza?',
    'Il posto più assurdo dove ti sei addormentato dopo una serata?',
    'Qual è la scusa che usi per non pagare il giro?',
    'Hai mai finto di non vedere qualcuno per strada? Chi?',
    'Il lavoro più strano che hai fatto per soldi?',
    'Qual è la cosa che rimpiangi di aver postato?',
    'Chi qui è il più tirchio quando si esce?',
    'Hai mai stalkerato un ex sui social? Quanto?',
  ],
  piccante: [
    'Qual è la cosa che ti fa perdere la testa in una persona?',
    'Il primo appuntamento più disastroso che hai avuto?',
    'Hai mai avuto una cotta per qualcuno della crew?',
    'Qual è la frase di rimorchio peggiore che hai usato?',
    'Che cosa noti per primo in una persona che ti piace?',
    'Il complimento più bello che hai ricevuto?',
    'Hai mai mandato un messaggio alla persona sbagliata?',
    'Qual è la tua idea di appuntamento perfetto?',
    'Ti sei mai innamorato di qualcuno al primo sguardo?',
    'Con quale personaggio famoso usciresti stasera?',
  ],
};

export const OBBLIGHI: Mazzo = {
  tutti: [
    'Fai una storia cantando il ritornello della prima canzone che parte.',
    'Imita qualcuno della crew finché non indovinano chi è.',
    'Per i prossimi 10 minuti parli solo in rima.',
    'Fai il telecronista di quello che sta facendo chi hai a destra.',
    'Racconta la tua giornata come se fosse un film d’azione.',
    'Fai 10 squat mentre dici i nomi di tutti i presenti.',
    'Parla con un accento straniero fino al tuo prossimo turno.',
    'Fai la tua migliore imitazione di un influencer che apre un pacco.',
    'Inventa uno slogan per la crew e urlalo.',
    'Lascia che il gruppo scelga la tua foto profilo per un giorno.',
    'Balla 15 secondi senza musica.',
    'Racconta una barzelletta: se nessuno ride, rifai.',
  ],
  adulti: [
    'Ordina al bancone parlando solo in rima.',
    'Fatti fare un selfie con il barista (se ci sta).',
    'Manda un vocale da 10 secondi alla persona che il gruppo sceglie.',
    'Leggi ad alta voce l’ultimo messaggio che hai mandato.',
    'Per il prossimo giro scegli tu la musica, ma solo anni ’80.',
    'Racconta il tuo ultimo appuntamento in 30 secondi.',
    'Fai un brindisi serio e commovente alla crew.',
    'Lascia che il gruppo scriva il tuo prossimo post.',
    'Chiedi a qualcuno del locale qual è la sua canzone preferita.',
    'Mostra l’ultima foto della tua galleria.',
  ],
  piccante: [
    'Fai il tuo miglior sguardo seducente per 10 secondi senza ridere.',
    'Descrivi il tuo tipo ideale usando solo tre parole.',
    'Fai un complimento sincero a ogni persona del gruppo.',
    'Racconta come faresti colpo su qualcuno in 20 secondi.',
    'Recita una dichiarazione d’amore a una bottiglia d’acqua.',
    'Balla un lento immaginario per 15 secondi.',
    'Scrivi un messaggio dolce e fallo leggere al gruppo prima di mandarlo (o no).',
    'Imita il tuo primo bacio con le mani.',
    'Scegli qualcuno e fagli una serenata di 10 secondi.',
    'Dì qual è la cosa più attraente della persona alla tua sinistra.',
  ],
};

export const PROBABILE: Mazzo = {
  tutti: [
    'diventare famoso per sbaglio', 'arrivare in ritardo al proprio matrimonio', 'adottare dieci gatti',
    'vincere un reality', 'perdersi nella propria città', 'diventare milionario', 'ridere in un momento serio',
    'scrivere un libro', 'rispondere ai messaggi dopo una settimana', 'organizzare la prossima uscita',
    'aiutare uno sconosciuto per strada', 'finire su un meme',
  ],
  adulti: [
    'chiudere il locale', 'pagare il giro senza che nessuno lo chieda', 'perdere le chiavi stasera',
    'fare amicizia con il buttafuori', 'svegliarsi a mezzogiorno', 'tornare con un ex',
    'organizzare una festa improvvisata', 'farsi riconoscere da tutto il pub',
  ],
  piccante: [
    'innamorarsi stasera', 'mandare un messaggio all’ex alle 2 di notte', 'avere un appuntamento al buio',
    'farsi lasciare il numero', 'fare il primo passo', 'avere una cotta segreta',
  ],
};

export const MAI: Mazzo = {
  tutti: [
    'sono rimasto chiuso fuori casa', 'ho riso a un funerale', 'ho finto di stare male per saltare la scuola',
    'ho mandato un messaggio alla persona sbagliata', 'ho dormito più di 14 ore', 'ho pianto per un film d’animazione',
    'ho fatto finta di conoscere una canzone', 'mi sono perso in un centro commerciale', 'ho bruciato la pasta',
    'ho cantato sotto la doccia a squarciagola', 'ho fatto spoiler di proposito', 'ho mangiato qualcosa caduto per terra',
  ],
  adulti: [
    'sono uscito senza portafoglio', 'mi sono addormentato al tavolo di un locale', 'ho perso il telefono in serata',
    'ho dimenticato dove avevo parcheggiato', 'ho fatto l’alba', 'ho cambiato locale tre volte in una sera',
    'ho finto di essere un turista', 'ho saltato il lavoro dopo una serata',
  ],
  piccante: [
    'ho dato un bacio a una festa', 'ho avuto una cotta per un amico', 'ho dato un numero falso',
    'ho scritto all’ex di notte', 'ho avuto un appuntamento al buio', 'mi sono dichiarato per messaggio',
  ],
};

export const CHI_SONO: Mazzo = {
  tutti: [
    'Pizza', 'Gelato', 'Spiaggia', 'Ascensore', 'Pinguino', 'Supereroe', 'Astronauta', 'Pagliaccio', 'Monopattino',
    'Selfie', 'Calcetto', 'Karaoke', 'Vespa', 'Arcobaleno', 'Ombrello', 'Dinosauro', 'Panettone', 'Babbo Natale',
    'Professore', 'Zombie', 'Sirena', 'Pirata', 'Chef', 'Fantasma', 'Robot', 'Influencer', 'Bagnino', 'Mago',
  ],
  adulti: ['Barista', 'Buttafuori', 'DJ', 'Aperitivo', 'After', 'Discoteca', 'Taxi', 'Scontrino', 'Happy hour', 'Brindisi'],
};

export const BOMBA: Mazzo = {
  tutti: [
    'Una marca di scarpe', 'Un frutto', 'Un calciatore', 'Una città italiana', 'Un animale con quattro zampe',
    'Un cantante', 'Un colore', 'Un cartone animato', 'Una cosa che trovi in cucina', 'Un nome che inizia con M',
    'Una materia di scuola', 'Uno sport', 'Un film', 'Un’app', 'Un piatto pugliese', 'Una parola in inglese',
  ],
  adulti: ['Un cocktail', 'Una birra', 'Un locale della zona', 'Una scusa per non uscire', 'Un lavoro'],
};

export const MIMO: Mazzo = {
  tutti: [
    'Lavarsi i denti', 'Fare surf', 'Guidare un autobus', 'Fare un selfie', 'Cucinare la pizza', 'Pescare',
    'Un gatto arrabbiato', 'Suonare la batteria', 'Fare yoga', 'Montare un mobile', 'Uscire dalla piscina',
    'Fare la fila alla posta', 'Un robot', 'Un cameriere di fretta', 'Andare in bici', 'Fare il bucato',
  ],
  adulti: ['Pagare il conto al ristorante', 'Ballare in discoteca', 'Chiamare un taxi', 'Fare un brindisi', 'Il buttafuori'],
};

export const CANTICCHIA: Mazzo = {
  tutti: [
    'Una sigla di un cartone animato', 'Una canzone dell’estate', 'Una canzone di Natale', 'Una canzone di Sanremo',
    'Una canzone da stadio', 'Una canzone rap italiana', 'Una pubblicità famosa', 'Una canzone dei tuoi genitori',
    'Una canzone in inglese', 'Una canzone da discoteca', 'Una sigla di una serie TV', 'Una canzone napoletana',
  ],
};

export const BUGIA_SPUNTI = [
  'Viaggi che hai fatto', 'Cose che hai mangiato', 'Persone famose che hai visto', 'Lavori che hai fatto',
  'Figuracce', 'Talenti nascosti', 'Paure', 'Animali che hai avuto', 'Cose che hai rotto', 'Sport che hai fatto',
];

export const NON_RIDERE = [
  'Racconta la barzelletta più brutta che conosci', 'Fai la tua faccia più seria e fissa negli occhi',
  'Imita un animale a scelta del gruppo', 'Leggi una frase a caso con la voce di un cartone animato',
  'Fai una pubblicità per una sedia', 'Canta il tuo nome come in un’opera lirica', 'Fai finta di essere un robot rotto',
  'Spiega come si cuoce la pasta come un professore serissimo',
];

/** Domande a scelta per "Quanto mi conosci?" */
export type Domanda = { d: string; o: string[] };
export const CONOSCI: Partial<Record<Livello, Domanda[]>> = {
  tutti: [
    { d: 'Mare o montagna?', o: ['Mare', 'Montagna'] },
    { d: 'Cosa ordino sempre?', o: ['Pizza', 'Panino', 'Sushi', 'Dolce'] },
    { d: 'Mattiniero o nottambulo?', o: ['Mattiniero', 'Nottambulo'] },
    { d: 'Il mio superpotere ideale?', o: ['Volare', 'Leggere nel pensiero', 'Teletrasporto', 'Invisibilità'] },
    { d: 'In una serata sono quello che…', o: ['Organizza', 'Arriva tardi', 'Fa ridere', 'Va via prima'] },
    { d: 'Cosa mi fa arrabbiare di più?', o: ['I ritardi', 'La fame', 'Il caldo', 'Chi non risponde'] },
    { d: 'La mia vacanza ideale?', o: ['Città d’arte', 'Spiaggia', 'Avventura', 'Divano'] },
    { d: 'Cane o gatto?', o: ['Cane', 'Gatto'] },
    { d: 'Il mio genere musicale?', o: ['Rap', 'Pop', 'Reggaeton', 'Rock'] },
    { d: 'Quanto ci metto a rispondere a un messaggio?', o: ['Subito', 'Qualche ora', 'Giorni', 'Mai'] },
  ],
  piccante: [
    { d: 'Primo appuntamento ideale?', o: ['Cena', 'Passeggiata', 'Cinema', 'Concerto'] },
    { d: 'Faccio io il primo passo?', o: ['Sempre', 'Mai', 'Dipende'] },
    { d: 'Cosa mi conquista?', o: ['Il sorriso', 'L’ironia', 'Lo sguardo', 'La sicurezza'] },
    { d: 'Romantico o pratico?', o: ['Romantico', 'Pratico'] },
    { d: 'La sorpresa che mi piacerebbe?', o: ['Un viaggio', 'Una cena', 'Una lettera', 'Un regalo'] },
    { d: 'Gelosia: da 1 a 4?', o: ['1', '2', '3', '4'] },
  ],
};

export const QUESTO_QUELLO: Partial<Record<Livello, [string, string][]>> = {
  tutti: [
    ['Pizza', 'Sushi'], ['Mare', 'Montagna'], ['Netflix', 'Uscire'], ['Alba', 'Tramonto'], ['Caldo', 'Freddo'],
    ['Dolce', 'Salato'], ['Messaggio', 'Vocale'], ['Instagram', 'TikTok'], ['Cane', 'Gatto'], ['Viaggio', 'Shopping'],
    ['Calcio', 'Basket'], ['Città', 'Campagna'],
  ],
  piccante: [
    ['Cena romantica', 'Serata a casa'], ['Baci', 'Abbracci'], ['Sorpresa', 'Programma'], ['Sguardi', 'Parole'],
    ['Lento', 'Reggaeton'], ['Primo passo', 'Aspetto'],
  ],
};

/** Le carte del livello scelto (se il gioco non ha quel livello, usa "Per tutti"). */
export function carteDi<T>(m: Partial<Record<Livello, T[]>>, l: Livello): T[] {
  return m[l] && m[l]!.length ? m[l]! : m.tutti ?? [];
}
