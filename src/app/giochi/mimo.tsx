// Mimo lampo: si mima, senza parlare, il più veloce possibile.
import { GiocoATempo } from '@/components/aTempo';
import { MIMO } from '@/data/carte';
import { colors } from '@/theme';

export default function Mimo() {
  return (
    <GiocoATempo titolo="Mimo lampo" mazzo={MIMO} etichetta="MIMA" colore={colors.green}
      regole="A turno mimi quello che c'è sulla carta, senza parlare e senza suoni. Ogni carta indovinata è un punto."
      istruzione={(n) => `${n}, guarda la carta e mima senza parlare.`} />
  );
}
