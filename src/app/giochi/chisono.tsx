// Chi sono?: il telefono va sulla fronte, gli altri danno indizi.
import { GiocoATempo } from '@/components/aTempo';
import { CHI_SONO } from '@/data/carte';
import { colors } from '@/theme';

export default function ChiSono() {
  return (
    <GiocoATempo titolo="Chi sono?" mazzo={CHI_SONO} etichetta="SEI…" colore={colors.yellow}
      regole="Chi è di turno mette il telefono sulla fronte, girato verso gli altri. Gli altri danno indizi senza dire la parola. Gli altri toccano Preso! quando indovina."
      istruzione={(n) => `${n}, metti il telefono sulla fronte: gli altri toccano Preso! o Passo.`} />
  );
}
