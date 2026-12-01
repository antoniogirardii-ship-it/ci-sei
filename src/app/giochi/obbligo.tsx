// Obbligo o verità: a turno, con livelli e pegni. Un telefono solo.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { BigButton, Chip, Title } from '@/components/ui';
import { Gioco, Intro, Classifica, mescola, st, useGiocatori, useLivelli } from '@/components/gioco';
import { OBBLIGHI, VERITA, carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors } from '@/theme';

export default function Obbligo() {
  const lv = useLivelli();
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'gioco'>('intro');
  const [turno, setTurno] = useState(0);
  const [carta, setCarta] = useState<{ tipo: 'v' | 'o'; testo: string } | null>(null);
  const [mazzi, setMazzi] = useState<{ v: string[]; o: string[] }>({ v: [], o: [] });
  const [pegni, setPegni] = useState<Record<string, number>>({});
  const pegniPossibili = lv.livello === 'tutti' ? ['Offre le patatine', 'Sceglie la musica', 'Prenota la prossima'] : ['Paga il giro', 'Offre le patatine', 'Sceglie la musica'];
  const [pegno, setPegno] = useState(pegniPossibili[0]);

  const inizia = () => {
    setMazzi({ v: mescola(carteDi(VERITA, lv.livello)), o: mescola(carteDi(OBBLIGHI, lv.livello)) });
    setPegni(Object.fromEntries(nomi.map((n) => [n, 0])));
    setPegno(pegniPossibili[0]);
    setTurno(0); setCarta(null); setFase('gioco');
  };
  const pesca = (tipo: 'v' | 'o') => {
    let m = mazzi[tipo];
    if (!m.length) m = mescola(carteDi(tipo === 'v' ? VERITA : OBBLIGHI, lv.livello));
    setCarta({ tipo, testo: m[0] });
    setMazzi({ ...mazzi, [tipo]: m.slice(1) });
    suonoDomanda();
  };
  const prossimo = (passato: boolean) => {
    const chi = nomi[turno];
    if (passato) setPegni({ ...pegni, [chi]: (pegni[chi] ?? 0) + 1 }); else suonoRisposta();
    setCarta(null);
    setTurno((t) => (t + 1) % nomi.length);
  };

  if (fase === 'intro') {
    return (
      <Intro titolo="Obbligo o verità" livelli={lv} onStart={inizia}
        regole="A turno scegli Obbligo o Verità. Se passi, prendi un pegno: a fine partita chi ne ha di più paga." />
    );
  }

  return (
    <Gioco titolo="Obbligo o verità" livello={lv.livello} scroll>
      <Text style={{ fontFamily: 'Inter_700Bold', fontSize: 13, color: colors.muted, marginTop: 16, marginBottom: 8 }}>Chi passa, paga pegno:</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {pegniPossibili.map((p) => <Chip key={p} label={p} on={pegno === p} onPress={() => setPegno(p)} style={{ height: 40, paddingHorizontal: 12 }} />)}
      </View>
      <Title size={28} style={{ marginTop: 22 }}>Tocca a {nomi[turno]}</Title>
      <View style={[st.card, { backgroundColor: carta?.tipo === 'o' ? colors.peach : colors.blue }]}>
        {carta ? (
          <>
            <Text style={st.cardKind}>{carta.tipo === 'v' ? 'VERITÀ' : 'OBBLIGO'}</Text>
            <Text style={st.cardText}>{carta.testo}</Text>
            <View style={st.row2}>
              <BigButton label="Fatto!" onPress={() => prossimo(false)} style={{ flex: 1, height: 50 }} />
              <BigButton label="Passo" variant="white" onPress={() => prossimo(true)} style={{ flex: 1, height: 50 }} />
            </View>
          </>
        ) : (
          <Text style={st.cardText}>Obbligo o verità?</Text>
        )}
      </View>
      {!carta && (
        <View style={[st.row2, { marginTop: 14 }]}>
          <BigButton label="Obbligo" variant="orange" onPress={() => pesca('o')} style={{ flex: 1, height: 64 }} />
          <BigButton label="Verità" variant="soft" onPress={() => pesca('v')} style={{ flex: 1, height: 64, backgroundColor: colors.blue }} />
        </View>
      )}
      <Classifica punti={pegni} titolo={`Pegni (${pegno.toLowerCase()})`} />
    </Gioco>
  );
}
