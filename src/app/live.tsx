// Uscita live: chi c'è, chi arriva, "Sono a casa".
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, Body, BigButton, Faccina, RoundButton, ICON_CLOSE } from '@/components/ui';
import { useStore } from '@/lib/store';
import { colors, fonts } from '@/theme';

const PERSONE = [
  { i: 'GI', c: colors.peach, st: 'già lì' },
  { i: 'LU', c: colors.blue, st: 'già lì' },
  { i: 'Tu', c: colors.orange, st: 'già lì' },
  { i: 'SA', c: colors.sand, st: 'tra 4 min', ring: true },
];

export default function Live() {
  const { proposta } = useStore();
  const p = proposta ?? { cosa: 'Giretto', quando: 'Stasera', dove: 'Lungomare, alla rotonda' };
  return (
    <Screen>
      <View style={s.row}>
        <View style={s.live}><View style={s.dot} /><Text style={s.liveText}>Live · {p.quando}</Text></View>
        <RoundButton label="Chiudi" icon={ICON_CLOSE} onPress={() => router.replace('/')} />
      </View>
      <Title size={42} style={{ marginTop: 22 }}>{p.cosa}</Title>
      <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.ink, marginTop: 4 }}>{p.dove}</Text>
      <Body style={{ marginTop: 8 }}>Siete in 3, Sara sta arrivando</Body>

      <View style={s.people}>
        {PERSONE.map((x) => (
          <View key={x.i} style={{ alignItems: 'center', gap: 8, width: 76 }}>
            <Faccina iniziali={x.i} colore={x.c} size={66} ring={x.ring} />
            <Text style={s.st}>{x.st}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 'auto', gap: 12 }}>
        <Body style={{ textAlign: 'center', fontSize: 13 }}>La posizione la vede solo la crew, solo stasera.</Body>
        <BigButton label="Sono a casa" onPress={() => router.replace('/notte')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  live: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.orangeSoft, flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.orange },
  liveText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  people: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  st: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink },
});
