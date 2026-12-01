// La bomba: esce una categoria, si dice una parola e si passa il telefono. Quando esplode, chi ce l'ha perde.
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Title, Body, BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Classifica, useGiocatori, useLivelli } from '@/components/gioco';
import { BOMBA, carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Bomba() {
  const lv = useLivelli(['tutti', 'adulti']);
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'pronto' | 'miccia' | 'boom'>('intro');
  const [categoria, setCategoria] = useState('');
  const [punti, setPunti] = useState<Record<string, number>>({});
  const scoppio = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tic = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (scoppio.current) clearTimeout(scoppio.current); if (tic.current) clearTimeout(tic.current); }, []);

  const accendi = () => {
    const lista = carteDi(BOMBA, lv.livello);
    setCategoria(lista[Math.floor(Math.random() * lista.length)]);
    setFase('miccia');
    suonoDomanda();
    const durata = 15000 + Math.random() * 30000;
    const inizio = Date.now();
    const batti = () => {
      const passato = Date.now() - inizio;
      Haptics.impactAsync(passato > durata * 0.75 ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Light);
      const prossimo = Math.max(150, 1000 - (passato / durata) * 850);
      tic.current = setTimeout(batti, prossimo);
    };
    batti();
    scoppio.current = setTimeout(() => {
      if (tic.current) clearTimeout(tic.current);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setFase('boom');
    }, durata);
  };
  const perde = (n: string) => { setPunti({ ...punti, [n]: (punti[n] ?? 0) + 1 }); suonoRisposta(); setFase('pronto'); };

  if (fase === 'intro') {
    return <Intro titolo="La bomba" livelli={lv} min={3}
      onStart={() => { setPunti(Object.fromEntries(nomi.map((n) => [n, 0]))); setFase('pronto'); }}
      regole="Esce una categoria. Chi ha il telefono dice una parola giusta e lo passa al vicino. La miccia è segreta: quando esplode, chi ha il telefono in mano perde." />;
  }

  return (
    <Gioco titolo="La bomba" livello={lv.livello} dark={fase === 'miccia'} scroll>
      {fase === 'pronto' && (
        <>
          <Title size={34} style={{ marginTop: 24 }}>Pronti?</Title>
          <Body style={{ marginTop: 8 }}>Mettetevi in cerchio. Chi tocca il bottone inizia.</Body>
          <BigButton label="Accendi la miccia" variant="orange" onPress={accendi} style={{ marginTop: 20 }} />
          <Classifica punti={punti} titolo="Bombe esplose in mano" />
        </>
      )}
      {fase === 'miccia' && (
        <Pressable accessibilityRole="button" accessibilityLabel="Passa il telefono" onPress={() => Haptics.selectionAsync()}
          style={{ flex: 1, marginTop: 24, borderRadius: 30, backgroundColor: colors.nightCard, alignItems: 'center', justifyContent: 'center', padding: 24, minHeight: 420 }}>
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 1, color: colors.orange }}>CATEGORIA</Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 34, color: colors.white, textAlign: 'center', marginTop: 10 }}>{categoria}</Text>
          <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: '#C9CBD8', marginTop: 24 }}>Di' una parola e passa!</Text>
        </Pressable>
      )}
      {fase === 'boom' && (
        <>
          <Title size={64} style={{ marginTop: 24, color: colors.orange }}>BOOM!</Title>
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginTop: 12, marginBottom: 10 }}>Chi aveva il telefono?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {nomi.map((n) => <Chip key={n} label={n} on={false} onPress={() => perde(n)} />)}
          </View>
        </>
      )}
    </Gioco>
  );
}
