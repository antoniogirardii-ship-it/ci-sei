// Chi è più probabile che…: al tre tutti indicano qualcuno, chi riceve più dita prende il titolo.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Title, Body, BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Classifica, mescola, st, useGiocatori, useLivelli } from '@/components/gioco';
import { PROBABILE, carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Probabile() {
  const lv = useLivelli();
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'gioco'>('intro');
  const [mazzo, setMazzo] = useState<string[]>([]);
  const [punti, setPunti] = useState<Record<string, number>>({});
  const [conta, setConta] = useState<number | null>(null);

  const inizia = () => { setMazzo(mescola(carteDi(PROBABILE, lv.livello))); setPunti(Object.fromEntries(nomi.map((n) => [n, 0]))); setFase('gioco'); suonoDomanda(); };
  const treDueUno = () => {
    setConta(3);
    setTimeout(() => setConta(2), 800);
    setTimeout(() => setConta(1), 1600);
    setTimeout(() => { setConta(0); suonoRisposta(); }, 2400);
  };
  const assegna = (n: string) => {
    setPunti({ ...punti, [n]: (punti[n] ?? 0) + 1 });
    setConta(null);
    setMazzo((m) => (m.length > 1 ? m.slice(1) : mescola(carteDi(PROBABILE, lv.livello))));
    suonoDomanda();
  };

  if (fase === 'intro') {
    return <Intro titolo="Chi è più probabile che…" livelli={lv} min={3} onStart={inizia}
      regole="Esce una frase. Al tre tutti indicano qualcuno: chi riceve più dita prende il titolo. Solo per ridere, mai per prendere in giro." />;
  }

  return (
    <Gioco titolo="Chi è più probabile" livello={lv.livello} scroll>
      <View style={[st.card, { backgroundColor: colors.green }]}>
        <Text style={st.cardKind}>CHI È PIÙ PROBABILE CHE…</Text>
        <Text style={st.cardText}>{mazzo[0]}?</Text>
      </View>
      {conta === null && <BigButton label="Al tre, indicate!" variant="orange" onPress={treDueUno} style={{ marginTop: 16 }} />}
      {conta !== null && conta > 0 && <Title size={80} style={{ textAlign: 'center', marginTop: 16 }}>{conta}</Title>}
      {conta === 0 && (
        <>
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginTop: 18, marginBottom: 10 }}>Chi ha preso più dita?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {nomi.map((n) => <Chip key={n} label={n} on={false} onPress={() => assegna(n)} />)}
          </View>
        </>
      )}
      <Body style={{ marginTop: 12 }}>Titoli vinti finora:</Body>
      <Classifica punti={punti} titolo="" />
    </Gioco>
  );
}
