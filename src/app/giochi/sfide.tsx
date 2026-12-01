// Sfide della serata: segnapunti live. Categorie per tutti; "Pali" e "Giri" solo 18+.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, BigButton, Chip, Faccina, RoundButton, ICON_BACK } from '@/components/ui';
import { suonoRisposta } from '@/lib/feedback';
import { useStore } from '@/lib/store';
import { useGiocatori } from '@/components/gioco';
import { colors, fonts } from '@/theme';

const CATEGORIE_TUTTI = [
  { id: 'fig', label: 'Figuracce' },
  { id: 'ris', label: 'Risate' },
  { id: 'km', label: 'Km a piedi' },
];
// Solo maggiorenni: si contano le proprie, mai nomi o foto di altre persone.
const CATEGORIE_ADULTI = [
  { id: 'pali', label: 'Pali' },
  { id: 'giri', label: 'Giri offerti' },
];
const COLORI = [colors.orange, colors.green, colors.blue, colors.sand, colors.peach, colors.pink, colors.yellow];

export default function Sfide() {
  const { profilo } = useStore();
  const { nomi } = useGiocatori();
  const CATEGORIE = profilo?.minorenne ? CATEGORIE_TUTTI : [...CATEGORIE_TUTTI, ...CATEGORIE_ADULTI];
  const GIOCATORI = nomi.map((n, i) => ({ i: n.slice(0, 2).toUpperCase(), n, c: COLORI[i % COLORI.length] }));
  const [cat, setCat] = useState('fig');
  const [punti, setPunti] = useState<Record<string, number[]>>({});
  const p = punti[cat] ?? nomi.map(() => 0);
  const best = p.indexOf(Math.max(...p));
  const label = CATEGORIE.find((c) => c.id === cat)!.label.toLowerCase();

  const piu = (i: number) => {
    setPunti({ ...punti, [cat]: p.map((v, j) => (j === i ? v + 1 : v)) });
    suonoRisposta();
  };

  return (
    <Screen scroll>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <RoundButton label="Indietro" icon={ICON_BACK} />
        <Title size={30} style={{ flex: 1, marginLeft: 12 }}>Sfide della serata</Title>
      </View>
      <View style={s.chips}>
        {CATEGORIE.map((c) => <Chip key={c.id} label={c.label} on={cat === c.id} onPress={() => setCat(c.id)} />)}
      </View>

      <View style={s.leader}>
        <Text style={s.leaderSmall}>In testa per ora</Text>
        <Text style={s.leaderBig}>{p[best] > 0 ? `${GIOCATORI[best].n} · ${p[best]} ${label}` : 'Ancora nessuno'}</Text>
      </View>

      <View style={{ gap: 8, marginTop: 12 }}>
        {GIOCATORI.map((g, i) => (
          <View key={g.i} style={s.row}>
            <Faccina iniziali={g.i} colore={g.c} size={44} ring={p[best] > 0 && i === best} />
            <Text style={s.name}>{g.n}</Text>
            <Text style={s.count}>{p[i]}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={`Più uno a ${g.n}`} onPress={() => piu(i)} style={s.plus}>
              <Text style={s.plusText}>+1</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <BigButton label="Chiudi le sfide e premia il re" onPress={() => router.replace('/notte')} style={{ marginTop: 24 }} />
    </Screen>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  leader: { marginTop: 14, backgroundColor: colors.ink, borderRadius: 22, padding: 16 },
  leaderSmall: { fontFamily: fonts.body, fontSize: 13, color: '#C9CBD8' },
  leaderBig: { fontFamily: fonts.display, fontSize: 20, color: colors.white, marginTop: 2 },
  row: { height: 64, borderRadius: 20, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 10, paddingRight: 8 },
  name: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
  count: { fontFamily: fonts.display, fontSize: 26, minWidth: 30, textAlign: 'center', color: colors.ink },
  plus: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.orange, alignItems: 'center', justifyContent: 'center' },
  plusText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
});
