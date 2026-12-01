// Catalogo dei giochi. "m": g = in gruppo, c = in coppia.
// "piccante": ha anche una versione 18+ (mai visibile ai minori).
// Le icone sono disegni 64x64: a = forma base, b e c = dettagli.
import { colors } from '@/theme';

const O = colors.orange, K = colors.ink, W = colors.white;

export type Gioco = {
  id: string; nome: string; colore: string; m: string; piccante: boolean; pronto: boolean;
  a: string; b?: string; bf?: string; c?: string; cf?: string; cs?: string;
};

export const giochi: Gioco[] = [
  { id: 'obbligo', nome: 'Obbligo o verità', colore: colors.peach, m: 'gc', piccante: true, pronto: true, a: 'M10 16l20-5 7 30-20 5z', b: 'M28 14h22v34H28z', bf: K, c: 'M36 25c0-3 6-3 6 0 0 3-3 3-3 6M39 37v.5', cf: 'none', cs: W },
  { id: 'impostore', nome: 'L’impostore', colore: colors.blue, m: 'g', piccante: false, pronto: true, a: 'M6 24c10-8 42-8 52 0 0 14-10 22-17 22-5 0-6-6-9-6s-4 6-9 6C16 46 6 38 6 24z', b: 'M15 28c3-4 9-4 12 0-3 3-9 3-12 0z', bf: K, c: 'M37 28c3-4 9-4 12 0-3 3-9 3-12 0z', cf: K },
  { id: 'sfide', nome: 'Sfide della serata', colore: colors.yellow, m: 'gc', piccante: false, pronto: true, a: 'M8 14h48v38H8z', b: 'M16 24v18M22 24v18M28 24v18M34 24v18M13 37l26-9', bf: 'none', c: 'M48 20l2 5 5 .5-4 3.5 1 5-4-3-4 3 1-5-4-3.5 5-.5z', cf: O },
  { id: 'probabile', nome: 'Chi è più probabile', colore: colors.green, m: 'g', piccante: true, pronto: true, a: 'M6 50a7 7 0 1 1 14 0M44 50a7 7 0 1 1 14 0', b: 'M23 50a9 9 0 1 1 18 0z', bf: O, c: 'M32 6v20M25 19l7 7 7-7', cf: 'none' },
  { id: 'mai', nome: 'Non ho mai…', colore: colors.sand, m: 'g', piccante: true, pronto: true, a: 'M22 34V16a4 4 0 0 1 8 0v14V10a4 4 0 0 1 8 0v20V14a4 4 0 0 1 8 0v24c0 11-7 18-16 18-6 0-10-3-13-9l-5-10a4 4 0 0 1 7-4l3 5' },
  { id: 'dado', nome: 'Il dado della serata', colore: colors.peach, m: 'gc', piccante: false, pronto: true, a: 'M12 14l20-8 20 8v24l-20 12-20-12z', b: 'M12 14l20 10 20-10M32 24v26', bf: 'none', c: 'M30 14a2 2 0 1 0 .1 0M21 30a2 2 0 1 0 .1 0M43 30a2 2 0 1 0 .1 0', cf: K },
  { id: 'chisono', nome: 'Chi sono?', colore: colors.yellow, m: 'gc', piccante: false, pronto: true, a: 'M14 40a18 18 0 1 0 36 0 18 18 0 1 0-36 0z', b: 'M20 8h24v20H20z', bf: O, c: 'M29 15c0-3 6-3 6 0 0 2-3 2-3 5', cf: 'none' },
  { id: 'bomba', nome: 'La bomba', colore: colors.pink, m: 'g', piccante: false, pronto: true, a: 'M10 38a18 18 0 1 0 36 0 18 18 0 1 0-36 0z', b: 'M36 22c4-8 10-10 14-8', bf: 'none', c: 'M54 8l2 5 5 1-4 3 1 5-4-3-5 2 2-5-3-4h5z', cf: O },
  { id: 'conosci', nome: 'Quanto mi conosci?', colore: colors.peach, m: 'c', piccante: true, pronto: true, a: 'M6 12h30v20H18l-8 7v-7H6z', b: 'M28 26h30v20h-4v7l-8-7H28z', bf: K, c: 'M43 43s-7-4-7-8a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 4-7 8-7 8z', cf: O },
  { id: 'questo', nome: 'Questo o quello', colore: colors.blue, m: 'c', piccante: true, pronto: true, a: 'M32 58V34L14 16M32 34l18-18', b: 'M6 14a8 8 0 1 0 16 0 8 8 0 1 0-16 0z', bf: O, c: 'M42 14a8 8 0 1 0 16 0 8 8 0 1 0-16 0z', cf: K },
  { id: 'bottiglia', nome: 'Gira la bottiglia', colore: colors.blue, m: 'g', piccante: true, pronto: true, a: 'M27 6h10v10l6 10v26a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V26l6-10z', b: 'M21 34h22', bf: 'none', c: 'M8 30a24 24 0 0 0 10 22M56 30a24 24 0 0 1-10 22M50 52l-4 0 1-5', cf: 'none' },
  { id: 'mimo', nome: 'Mimo lampo', colore: colors.green, m: 'gc', piccante: false, pronto: true, a: 'M26 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0z', b: 'M32 22v18l-10 16M32 40l10 16M32 28L16 18M32 28l16-14', bf: 'none' },
  { id: 'canticchia', nome: 'Canticchia', colore: colors.pink, m: 'gc', piccante: false, pronto: true, a: 'M26 46V14l26-6v32', b: 'M12 46a7 5 0 1 0 14 0 7 5 0 1 0-14 0z', bf: K, c: 'M38 40a7 5 0 1 0 14 0 7 5 0 1 0-14 0z', cf: O },
  { id: 'bugia', nome: 'Due verità, una bugia', colore: colors.sand, m: 'g', piccante: false, pronto: true, a: 'M4 16h16v32H4zM24 16h16v32H24z', b: 'M44 16h16v32H44z', bf: O, c: 'M8 32l3 3 6-6M28 32l3 3 6-6M48 28l8 8M56 28l-8 8', cf: 'none' },
  { id: 'duello', nome: 'Duello lampo', colore: colors.green, m: 'c', piccante: false, pronto: true, a: 'M36 4L14 36h16l-4 24 24-34H34z' },
  { id: 'ridere', nome: 'Non ridere', colore: colors.yellow, m: 'gc', piccante: false, pronto: true, a: 'M10 32a22 22 0 1 0 44 0 22 22 0 1 0-44 0z', b: 'M21 26h8M35 26h8', bf: 'none', c: 'M24 42h16', cf: 'none' },
];

// Carte "Per tutti" (14+): niente alcol, niente domande spinte.
export const verita = [
  'Qual è la scusa più assurda che hai usato per non uscire?',
  'Chi della crew chiameresti alle 3 di notte, e perché?',
  'Qual è la canzone che ascolti di nascosto?',
  'Qual è la figuraccia che non hai mai raccontato?',
  'Se potessi rubare una qualità a qualcuno della crew, quale sarebbe?',
];
export const obblighi = [
  'Fai una storia cantando il ritornello della prima canzone che parte.',
  'Imita qualcuno della crew finché non indovinano chi è.',
  'Per i prossimi 10 minuti parli solo in rima.',
  'Fai il telecronista di quello che sta facendo la persona alla tua destra.',
  'Racconta la tua giornata come se fosse un film d’azione.',
];

export const facceDado = ['Giretto', 'Pub', 'Da qualcuno', 'Gelato', 'Si gioca', 'Decidi tu'];
