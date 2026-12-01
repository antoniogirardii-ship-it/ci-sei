// Due verità e una bugia: chi è di turno dice tre cose, gli altri votano quale è falsa.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Title, Body, BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Orologio, Classifica, useGiocatori, useTimer } from '@/components/gioco';
import { BUGIA_SPUNTI } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Bugia() {
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'racconta' | 'vota' | 'svela'>('intro');
  const [turno, setTurno] = useState(0);
  const [spunto, setSpunto] = useState('');
  const [voti, setVoti] = useState<Record<string, number>>({});
  const [punti, setPunti] = useState<Record<string, number>>({});
  const timer = useTimer(45, () => setFase('vota'));

  const nuovoTurno = (t: number) => {
    setTurno(t); setVoti({});
    setSpunto(BUGIA_SPUNTI[Math.floor(Math.random() * BUGIA_SPUNTI.length)]);
    setFase('racconta'); timer.avvia(); suonoDomanda();
  };
  const svela = (bugia: number) => {
    const p = { ...punti };
    let ingannati = 0;
    Object.entries(voti).forEach(([n, v]) => { if (v === bugia) p[n] = (p[n] ?? 0) + 1; else ingannati++; });
    p[nomi[turno]] = (p[nomi[turno]] ?? 0) + ingannati;
    setPunti(p); suonoRisposta(); setFase('svela');
  };
  const altri = nomi.filter((_, i) => i !== turno);

  if (fase === 'intro') {
    return <Intro titolo="Due verità e una bugia" min={3}
      onStart={() => { setPunti(Object.fromEntries(nomi.map((n) => [n, 0]))); nuovoTurno(0); }}
      regole="Chi è di turno dice tre cose su di sé: due vere e una falsa. Gli altri votano la bugia. Un punto a chi indovina, e uno a chi racconta per ogni persona ingannata." />;
  }

  return (
    <Gioco titolo="Due verità, una bugia" scroll>
      {fase === 'racconta' && (
        <>
          <Title size={32} style={{ marginTop: 20 }}>Racconta, {nomi[turno]}</Title>
          <Body style={{ marginTop: 8 }}>Tre cose, una falsa. Se non hai idee, spunto: <Text style={{ fontFamily: fonts.bodyBold, color: colors.ink }}>{spunto}</Text>.</Body>
          <Orologio resto={timer.resto} />
          <BigButton label="Fatto, votiamo" variant="orange" onPress={() => { timer.ferma(); setFase('vota'); }} />
        </>
      )}
      {fase === 'vota' && (
        <>
          <Title size={30} style={{ marginTop: 20 }}>Quale era la bugia?</Title>
          <Body style={{ marginTop: 8 }}>Ognuno tocca il numero che pensa (1ª, 2ª o 3ª cosa detta).</Body>
          {altri.map((n) => (
            <View key={n} style={{ marginTop: 12 }}>
              <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginBottom: 6 }}>{n}</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {[1, 2, 3].map((k) => <Chip key={k} label={`${k}ª`} on={voti[n] === k} onPress={() => setVoti({ ...voti, [n]: k })} style={{ flex: 1 }} />)}
              </View>
            </View>
          ))}
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginTop: 22, marginBottom: 8 }}>{nomi[turno]}, qual era la bugia?</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[1, 2, 3].map((k) => <BigButton key={k} label={`La ${k}ª`} onPress={() => svela(k)} style={{ flex: 1 }} />)}
          </View>
        </>
      )}
      {fase === 'svela' && (
        <>
          <Title size={32} style={{ marginTop: 20 }}>Punti aggiornati</Title>
          <BigButton label={`Tocca a ${nomi[(turno + 1) % nomi.length]}`} variant="orange" onPress={() => nuovoTurno((turno + 1) % nomi.length)} style={{ marginTop: 16 }} />
          <Classifica punti={punti} />
        </>
      )}
    </Gioco>
  );
}
