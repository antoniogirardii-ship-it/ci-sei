// Home: "Stasera ci sei?", Ci sto / Nel chill, la crew a bolle, Proponi.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import { Screen, Title, BigButton, Faccina } from '@/components/ui';
import { crew } from '@/data/crew';
import { useStore } from '@/lib/store';
import { suonoDomanda, suonoRisposta, tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

// Posizioni delle bolle: sembrano sparse a mano.
const POS = [{ x: 6, y: 10, s: 96 }, { x: 128, y: 0, s: 80 }, { x: 236, y: 30, s: 90 }, { x: 20, y: 168, s: 64 }, { x: 262, y: 170, s: 60 }];

export default function Home() {
  const { on, setOn, gruppo, profilo } = useStore();
  if (!profilo) return <Redirect href="/benvenuto" />;
  return (
    <Screen>
      <View style={s.row}>
        <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.ink }}>
          Ci sei<Text style={{ color: colors.orange }}>{on ? '!' : '?'}</Text>
        </Text>
        <Pressable accessibilityRole="button" onPress={() => { tocco(); router.push('/giochi'); }} style={s.pill}>
          <Text style={s.pillText}>Si gioca</Text>
        </Pressable>
      </View>
      <Text style={s.group}>{gruppo}</Text>

      <Title style={{ marginTop: 28 }}>{on ? 'Stasera\nci sei!' : 'Stasera\nnel chill.'}</Title>

      <View style={s.toggle}>
        <BigButton label="Ci sto!" variant={on ? 'orange' : 'soft'} style={{ flex: 1 }} onPress={() => { setOn(true); suonoRisposta(); }} />
        <BigButton label="Nel chill" variant="soft" style={{ flex: 1, backgroundColor: on ? colors.soft : colors.softer }} onPress={() => setOn(false)} />
      </View>

      <View style={s.cluster}>
        {crew.map((a, i) => (
          <View key={a.id} style={[s.bubble, { left: POS[i].x, top: POS[i].y }]}>
            <Faccina iniziali={a.iniziali} colore={a.colore} size={POS[i].s} dim={!a.on} />
            <Text style={[s.status, !a.on && { color: '#8A8880' }]}>{a.stato ?? (a.on ? 'ci sta' : 'nel chill')}</Text>
          </View>
        ))}
        <View style={[s.bubble, { left: 110, top: 132 }]}>
          <View style={{ opacity: on ? 1 : 0.5, borderRadius: 60, borderWidth: on ? 4 : 0, borderColor: colors.orange }}>
            <Avatar foto={profilo.foto} avatar={profilo.avatar} size={on ? 100 : 72} />
          </View>
          <Text style={[s.status, !on && { color: '#8A8880' }]}>{on ? `${profilo.nome}, ci stai` : 'nel chill'}</Text>
        </View>
      </View>

      <View style={{ marginTop: 'auto', gap: 10 }}>
        <BigButton label="Proponi" onPress={() => router.push('/proponi')} />
        <Pressable onPress={() => { suonoDomanda(); router.push('/live'); }} style={{ alignSelf: 'center', padding: 8 }}>
          <Text style={{ fontFamily: fonts.bodySemi, fontSize: 13, color: colors.muted, textDecorationLine: 'underline' }}>Prova: Giulia ti propone un giretto</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { height: 44, paddingHorizontal: 16, borderRadius: 22, backgroundColor: colors.soft, justifyContent: 'center' },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  group: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.muted, marginTop: 4 },
  toggle: { flexDirection: 'row', gap: 10, marginTop: 22 },
  cluster: { height: 290, marginTop: 30 },
  bubble: { position: 'absolute', alignItems: 'center', gap: 6 },
  status: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink },
});
