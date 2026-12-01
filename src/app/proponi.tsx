// Proponi: che si fa, quando, dove. Poi "Fallo sapere alla crew".
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, BigButton, Chip, RoundButton, ICON_CLOSE } from '@/components/ui';
import { tipiUscita } from '@/data/crew';
import { useStore } from '@/lib/store';
import { suonoDomanda, tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const QUANDO = ['Adesso', 'Stasera', 'Domani'];

export default function Proponi() {
  const { gruppo, setProposta } = useStore();
  const [tipo, setTipo] = useState<string>('giro');
  const [idea, setIdea] = useState('');
  const [quando, setQuando] = useState('Stasera');
  const [dove, setDove] = useState('');

  const invia = () => {
    const cosa = tipo === 'altro' ? idea || 'Uscita' : tipiUscita.find((t) => t.id === tipo)!.label;
    setProposta({ cosa, quando, dove: dove || 'Da decidere' });
    suonoDomanda();
    router.replace('/live');
  };

  return (
    <Screen scroll>
      <View style={s.row}>
        <View style={s.pill}><Text style={s.pillText}>Per: {gruppo}</Text></View>
        <RoundButton label="Chiudi" icon={ICON_CLOSE} />
      </View>
      <Title style={{ marginTop: 8 }}>Che si fa?</Title>

      <View style={s.grid}>
        {tipiUscita.map((t) => (
          <Pressable key={t.id} accessibilityRole="button" accessibilityState={{ selected: tipo === t.id }}
            onPress={() => { tocco(); setTipo(t.id); }}
            style={[s.tile, { backgroundColor: t.colore }, tipo === t.id && s.tileOn]}>
            <Text style={s.tileText}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
      {tipo === 'altro' && (
        <TextInput value={idea} onChangeText={setIdea} placeholder="Es. karaoke da Luca" placeholderTextColor={colors.muted}
          accessibilityLabel="La tua idea" style={s.input} />
      )}

      <Text style={s.label}>Quando?</Text>
      <View style={s.chips}>
        {QUANDO.map((q) => <Chip key={q} label={q} on={quando === q} onPress={() => setQuando(q)} style={{ flex: 1 }} />)}
      </View>

      <Text style={s.label}>Dove?</Text>
      <TextInput value={dove} onChangeText={setDove} placeholder="Es. lungomare, alla rotonda" placeholderTextColor={colors.muted}
        accessibilityLabel="Dove" style={[s.input, { marginTop: 0 }]} />
      <Text style={s.hint}>La mappa con i locali e i segnalini arriva nella prossima versione.</Text>

      <BigButton label="Fallo sapere alla crew" variant="orange" onPress={invia} style={{ marginTop: 'auto' }} />
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.soft, justifyContent: 'center' },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22 },
  tile: { width: '48%', height: 96, borderRadius: 24, padding: 16, justifyContent: 'flex-end' },
  tileOn: { borderWidth: 3, borderColor: colors.ink },
  tileText: { fontFamily: fonts.display, fontSize: 20, color: colors.ink },
  input: { height: 52, borderRadius: 18, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.ink, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 16, color: colors.ink, marginTop: 10 },
  label: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink, marginTop: 24, marginBottom: 10 },
  chips: { flexDirection: 'row', gap: 8 },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 8, marginBottom: 24 },
});
