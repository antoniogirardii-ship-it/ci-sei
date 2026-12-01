// Proponi: che si fa, quando (giorno e ora), dove. Poi "Fallo sapere alla crew".
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { Screen, Title, BigButton, Chip, RoundButton, ICON_CLOSE } from '@/components/ui';
import { tipiUscita } from '@/data/crew';
import { useStore } from '@/lib/store';
import { suonoDomanda, tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

type Quando = 'adesso' | 'stasera' | 'domani' | 'altro';

const ICON_CAL = 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4';
const ICON_MENO = 'M6 12h12';
const ICON_PIU = 'M12 6v12M6 12h12';
const GIORNI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const ORE_RAPIDE = [20 * 60, 21 * 60, 22 * 60, 23 * 60];

const hhmm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

// I prossimi 30 giorni, a partire da dopodomani (oggi e domani hanno già i loro bottoni).
function prossimiGiorni() {
  const out: Date[] = [];
  const oggi = new Date();
  for (let i = 2; i < 32; i++) {
    const d = new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() + i);
    out.push(d);
  }
  return out;
}

export default function Proponi() {
  const { gruppo, setProposta } = useStore();
  const [tipo, setTipo] = useState<string>('giro');
  const [idea, setIdea] = useState('');
  const [quando, setQuando] = useState<Quando>('stasera');
  const giorni = useMemo(prossimiGiorni, []);
  const [giorno, setGiorno] = useState<Date>(giorni[0]);
  const [ora, setOra] = useState(21 * 60 + 30);
  const [dove, setDove] = useState('');

  const cambiaOra = (delta: number) => { tocco(); setOra((o) => (o + delta + 24 * 60) % (24 * 60)); };

  const testoQuando = () => {
    if (quando === 'adesso') return 'Adesso';
    const alle = `alle ${hhmm(ora)}`;
    if (quando === 'stasera') return `Stasera ${alle}`;
    if (quando === 'domani') return `Domani ${alle}`;
    return `${GIORNI[giorno.getDay()]} ${giorno.getDate()} ${MESI[giorno.getMonth()]} ${alle}`;
  };

  const invia = () => {
    const cosa = tipo === 'altro' ? idea || 'Uscita' : tipiUscita.find((t) => t.id === tipo)!.label;
    setProposta({ cosa, quando: testoQuando(), dove: dove || 'Da decidere' });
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
          <Pressable key={t.id} accessibilityRole="button" accessibilityLabel={t.label} accessibilityState={{ selected: tipo === t.id }}
            onPress={() => { tocco(); setTipo(t.id); }}
            style={[s.tile, { backgroundColor: t.colore }, tipo === t.id && s.tileOn]}>
            <Svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <Path d={t.icon} />
            </Svg>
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
        <Chip label="Adesso" on={quando === 'adesso'} onPress={() => setQuando('adesso')} style={s.chipQ} />
        <Chip label="Stasera" on={quando === 'stasera'} onPress={() => setQuando('stasera')} style={s.chipQ} />
        <Chip label="Domani" on={quando === 'domani'} onPress={() => setQuando('domani')} style={s.chipQ} />
        <Chip label="Altro" icon={ICON_CAL} on={quando === 'altro'} onPress={() => setQuando('altro')} style={s.chipQ} />
      </View>

      {quando === 'altro' && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.giorniScroll} contentContainerStyle={s.giorni}>
          {giorni.map((d) => {
            const on = d.getTime() === giorno.getTime();
            return (
              <Pressable key={d.getTime()} accessibilityRole="button" accessibilityState={{ selected: on }}
                accessibilityLabel={`${GIORNI[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()]}`}
                onPress={() => { tocco(); setGiorno(d); }}
                style={[s.giorno, on && s.giornoOn]}>
                <Text style={[s.giornoSett, on && { color: colors.white }]}>{GIORNI[d.getDay()]}</Text>
                <Text style={[s.giornoNum, on && { color: colors.white }]}>{d.getDate()}</Text>
                <Text style={[s.giornoMese, on && { color: colors.white }]}>{MESI[d.getMonth()]}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      {quando !== 'adesso' && (
        <View style={s.oraBox}>
          <Text style={s.oraLabel}>A che ora?</Text>
          <View style={s.oraRiga}>
            <Pressable accessibilityRole="button" accessibilityLabel="Un quarto d'ora prima" onPress={() => cambiaOra(-15)} style={s.oraBtn}>
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2.6} strokeLinecap="round"><Path d={ICON_MENO} /></Svg>
            </Pressable>
            <Text style={s.ora} accessibilityLiveRegion="polite">{hhmm(ora)}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Un quarto d'ora dopo" onPress={() => cambiaOra(15)} style={s.oraBtn}>
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2.6} strokeLinecap="round"><Path d={ICON_PIU} /></Svg>
            </Pressable>
          </View>
          <View style={s.chips}>
            {ORE_RAPIDE.map((m) => (
              <Chip key={m} label={hhmm(m)} on={ora === m} onPress={() => setOra(m)} style={s.chipOra} />
            ))}
          </View>
        </View>
      )}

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
  tile: { width: '48%', height: 104, borderRadius: 24, padding: 16, justifyContent: 'space-between', borderWidth: 3, borderColor: 'transparent' },
  tileOn: { borderColor: colors.ink },
  tileText: { fontFamily: fonts.display, fontSize: 20, color: colors.ink },
  input: { height: 52, borderRadius: 18, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.ink, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 16, color: colors.ink, marginTop: 10 },
  label: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink, marginTop: 24, marginBottom: 10 },
  chips: { flexDirection: 'row', gap: 8 },
  chipQ: { flex: 1, paddingHorizontal: 4 },
  chipOra: { flex: 1, paddingHorizontal: 4, height: 40 },
  giorniScroll: { marginTop: 12, marginHorizontal: -22, flexGrow: 0 },
  giorni: { gap: 8, paddingHorizontal: 22 },
  giorno: { width: 62, height: 78, borderRadius: 18, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' },
  giornoOn: { backgroundColor: colors.ink },
  giornoSett: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.muted },
  giornoNum: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, marginVertical: 1 },
  giornoMese: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.muted },
  oraBox: { marginTop: 14, padding: 14, borderRadius: 22, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.softer, gap: 12 },
  oraLabel: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  oraRiga: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  oraBtn: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' },
  ora: { fontFamily: fonts.display, fontSize: 44, color: colors.ink, fontVariant: ['tabular-nums'] },
  hint: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 8, marginBottom: 24 },
});
