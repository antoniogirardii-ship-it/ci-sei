// Gioco "a tempo" riusato da Chi sono?, Mimo lampo e Canticchia:
// a turno un giocatore ha N secondi per far indovinare più carte possibile.
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Title, Body, BigButton } from '@/components/ui';
import { Gioco, Intro, Orologio, Classifica, mescola, useGiocatori, useLivelli, useTimer, type Livello } from '@/components/gioco';
import { carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta, tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export function GiocoATempo({ titolo, regole, mazzo, secondi = 60, livelli = ['tutti', 'adulti'], etichetta, colore = colors.yellow, istruzione }: {
  titolo: string; regole: string; mazzo: Partial<Record<Livello, string[]>>; secondi?: number;
  livelli?: Livello[]; etichetta: string; colore?: string; istruzione: (nome: string) => string;
}) {
  const lv = useLivelli(livelli);
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'pronto' | 'gioco' | 'fine'>('intro');
  const [turno, setTurno] = useState(0);
  const [carte, setCarte] = useState<string[]>([]);
  const [indice, setIndice] = useState(0);
  const [round, setRound] = useState(0);
  const [punti, setPunti] = useState<Record<string, number>>({});
  const timer = useTimer(secondi, () => { setFase('fine'); suonoRisposta(); });

  const inizia = () => { setPunti(Object.fromEntries(nomi.map((n) => [n, 0]))); setTurno(0); setFase('pronto'); };
  const via = () => { setCarte(mescola(carteDi(mazzo, lv.livello))); setIndice(0); setRound(0); setFase('gioco'); timer.avvia(); suonoDomanda(); };
  const avanti = (preso: boolean) => {
    tocco();
    if (preso) { setPunti((p) => ({ ...p, [nomi[turno]]: (p[nomi[turno]] ?? 0) + 1 })); setRound((r) => r + 1); }
    setIndice((i) => (i + 1) % Math.max(carte.length, 1));
  };
  const prossimo = () => { setTurno((t) => (t + 1) % nomi.length); setFase('pronto'); };

  if (fase === 'intro') return <Intro titolo={titolo} regole={regole} livelli={lv} onStart={inizia} />;

  return (
    <Gioco titolo={titolo} livello={lv.livello} scroll>
      {fase === 'pronto' && (
        <>
          <Title size={34} style={{ marginTop: 24 }}>Tocca a {nomi[turno]}</Title>
          <Body style={{ marginTop: 8 }}>{istruzione(nomi[turno])} Hai {secondi} secondi.</Body>
          <BigButton label="Via!" variant="orange" onPress={via} style={{ marginTop: 24 }} />
          <Classifica punti={punti} />
        </>
      )}
      {fase === 'gioco' && (
        <>
          <Orologio resto={timer.resto} />
          <View style={{ backgroundColor: colore, borderRadius: 30, padding: 24, minHeight: 200, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 1, color: colors.ink }}>{etichetta}</Text>
            <Text style={{ fontFamily: fonts.display, fontSize: 36, color: colors.ink, textAlign: 'center', marginTop: 8 }}>{carte[indice]}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
            <Pressable accessibilityRole="button" onPress={() => avanti(false)} style={{ flex: 1, height: 110, borderRadius: 28, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.ink }}>Passo</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => avanti(true)} style={{ flex: 1, height: 110, borderRadius: 28, backgroundColor: colors.orange, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.ink }}>Preso!</Text>
            </Pressable>
          </View>
          <Body style={{ textAlign: 'center', marginTop: 12 }}>Indovinate: {round}</Body>
        </>
      )}
      {fase === 'fine' && (
        <>
          <Title size={34} style={{ marginTop: 24 }}>Tempo!</Title>
          <Body style={{ marginTop: 8 }}>{nomi[turno]} ne ha fatte indovinare {round}.</Body>
          <BigButton label={`Tocca a ${nomi[(turno + 1) % nomi.length]}`} variant="orange" onPress={prossimo} style={{ marginTop: 20 }} />
          <Classifica punti={punti} />
        </>
      )}
    </Gioco>
  );
}
