// Non ho mai…: esce la frase, si toccano i nomi di chi invece l'ha fatto.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Classifica, mescola, st, useGiocatori, useLivelli } from '@/components/gioco';
import { MAI, carteDi } from '@/data/carte';
import { suonoDomanda } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Mai() {
  const lv = useLivelli();
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'gioco'>('intro');
  const [mazzo, setMazzo] = useState<string[]>([]);
  const [fatto, setFatto] = useState<string[]>([]);
  const [punti, setPunti] = useState<Record<string, number>>({});

  const inizia = () => { setMazzo(mescola(carteDi(MAI, lv.livello))); setPunti(Object.fromEntries(nomi.map((n) => [n, 0]))); setFase('gioco'); suonoDomanda(); };
  const prossima = () => {
    const p = { ...punti };
    fatto.forEach((n) => { p[n] = (p[n] ?? 0) + 1; });
    setPunti(p); setFatto([]);
    setMazzo((m) => (m.length > 1 ? m.slice(1) : mescola(carteDi(MAI, lv.livello))));
    suonoDomanda();
  };

  if (fase === 'intro') {
    return <Intro titolo="Non ho mai…" livelli={lv} min={3} onStart={inizia}
      regole="Esce una frase. Chi invece l'ha fatto alza la mano: toccate i loro nomi. A fine partita si vede chi ha vissuto di più." />;
  }

  return (
    <Gioco titolo="Non ho mai…" livello={lv.livello} scroll>
      <View style={[st.card, { backgroundColor: colors.sand }]}>
        <Text style={st.cardKind}>NON HO MAI…</Text>
        <Text style={st.cardText}>{mazzo[0]}</Text>
      </View>
      <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginTop: 18, marginBottom: 10 }}>Chi l'ha fatto?</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {nomi.map((n) => (
          <Chip key={n} label={n} on={fatto.includes(n)} onPress={() => setFatto(fatto.includes(n) ? fatto.filter((x) => x !== n) : [...fatto, n])} />
        ))}
      </View>
      <BigButton label="Prossima" variant="orange" onPress={prossima} style={{ marginTop: 18 }} />
      <Classifica punti={punti} titolo="Chi ne ha fatte di più" />
    </Gioco>
  );
}
