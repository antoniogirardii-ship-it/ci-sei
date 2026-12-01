// Non ridere: a turno uno fa il provocatore con una sfida; chi ride per primo perde un punto.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Title, Body, BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Orologio, Classifica, mescola, st, useGiocatori, useTimer } from '@/components/gioco';
import { NON_RIDERE } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Ridere() {
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'pronto' | 'gioco' | 'fine'>('intro');
  const [turno, setTurno] = useState(0);
  const [mazzo, setMazzo] = useState<string[]>([]);
  const [risate, setRisate] = useState<Record<string, number>>({});
  const timer = useTimer(30, () => { setFase('fine'); suonoRisposta(); });

  const via = () => { setFase('gioco'); timer.avvia(); suonoDomanda(); };
  const harriso = (n: string) => setRisate({ ...risate, [n]: (risate[n] ?? 0) + 1 });
  const prossimo = () => { setTurno((t) => (t + 1) % nomi.length); setMazzo((m) => (m.length > 1 ? m.slice(1) : mescola(NON_RIDERE))); setFase('pronto'); };

  if (fase === 'intro') {
    return <Intro titolo="Non ridere" min={2}
      onStart={() => { setMazzo(mescola(NON_RIDERE)); setRisate(Object.fromEntries(nomi.map((n) => [n, 0]))); setFase('pronto'); }}
      regole="A turno uno fa il provocatore con la sfida della carta. Gli altri devono restare seri per 30 secondi. Ogni risata è un punto in negativo: a fine partita perde chi ha riso di più." />;
  }

  return (
    <Gioco titolo="Non ridere" scroll>
      <Title size={30} style={{ marginTop: 18 }}>Provoca: {nomi[turno]}</Title>
      <View style={[st.card, { backgroundColor: colors.yellow }]}>
        <Text style={st.cardKind}>LA SFIDA</Text>
        <Text style={st.cardText}>{mazzo[0]}</Text>
      </View>
      {fase === 'pronto' && <BigButton label="Via, tutti seri!" variant="orange" onPress={via} style={{ marginTop: 16 }} />}
      {fase === 'gioco' && (
        <>
          <Orologio resto={timer.resto} />
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginBottom: 8 }}>Chi ha riso?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {nomi.filter((_, i) => i !== turno).map((n) => <Chip key={n} label={`${n} +1`} on={false} onPress={() => harriso(n)} />)}
          </View>
        </>
      )}
      {fase === 'fine' && (
        <>
          <Body style={{ marginTop: 12 }}>Tempo scaduto!</Body>
          <BigButton label={`Tocca a ${nomi[(turno + 1) % nomi.length]}`} variant="orange" onPress={prossimo} style={{ marginTop: 12 }} />
        </>
      )}
      <Classifica punti={risate} titolo="Risate (meno è meglio)" />
    </Gioco>
  );
}
