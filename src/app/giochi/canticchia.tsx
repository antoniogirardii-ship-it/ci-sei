// Canticchia: canticchi (senza parole) una canzone della categoria, gli altri indovinano.
import { GiocoATempo } from '@/components/aTempo';
import { CANTICCHIA } from '@/data/carte';
import { colors } from '@/theme';

export default function Canticchia() {
  return (
    <GiocoATempo titolo="Canticchia" mazzo={CANTICCHIA} etichetta="CANTICCHIA" colore={colors.pink} secondi={90} livelli={['tutti']}
      regole="Scegli una canzone della categoria e canticchiala a bocca chiusa, senza parole. Se gli altri la indovinano, punto per te."
      istruzione={(n) => `${n}, scegli una canzone della categoria e canticchiala senza parole.`} />
  );
}
