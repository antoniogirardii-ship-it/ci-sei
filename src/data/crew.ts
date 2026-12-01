// Dati di esempio: finché non c'è il server, la crew e le proposte sono finte.
import { colors } from '@/theme';

export type Amico = { id: string; iniziali: string; nome: string; colore: string; on: boolean; stato?: string };

export const crew: Amico[] = [
  { id: 'gi', iniziali: 'GI', nome: 'Giulia', colore: colors.peach, on: true },
  { id: 'lu', iniziali: 'LU', nome: 'Luca', colore: colors.blue, on: true },
  { id: 'ma', iniziali: 'MA', nome: 'Marco', colore: colors.green, on: true, stato: 'già fuori' },
  { id: 'sa', iniziali: 'SA', nome: 'Sara', colore: colors.sand, on: false },
  { id: 'da', iniziali: 'DA', nome: 'Davide', colore: '#E7E5DE', on: false },
];

export const gruppi = [
  { nome: 'Crew del muretto', info: '7 amici', badge: '3 on', colore: colors.green },
  { nome: 'Calcetto del giovedì', info: '10 amici · giovedì alle 21', badge: '9 su 10', colore: colors.blue },
  { nome: 'Cugini', info: '8 persone', badge: '1 on', colore: colors.peach },
];

export const tipiUscita = [
  { id: 'fuori', label: 'Si esce', colore: colors.peach },
  { id: 'casa', label: 'Da me', colore: colors.blue },
  { id: 'giro', label: 'Giretto', colore: colors.green },
  { id: 'altro', label: 'Scrivi tu', colore: colors.sand },
] as const;
