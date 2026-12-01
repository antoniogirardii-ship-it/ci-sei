// Pezzi comuni a tutti i giochi: livelli, chi gioca, intestazione, timer, punteggi.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Screen, Title, Body, BigButton, Chip, RoundButton, ICON_CLOSE } from '@/components/ui';
import { useStore } from '@/lib/store';
import { tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

// ---------- Livelli ----------
export type Livello = 'tutti' | 'adulti' | 'piccante';
export const NOMI_LIVELLO: Record<Livello, string> = { tutti: 'Per tutti', adulti: 'Over 18', piccante: 'Piccante' };

/** I livelli permessi dipendono dall'età: i minorenni vedono solo "Per tutti". */
export function useLivelli(disponibili: Livello[] = ['tutti', 'adulti', 'piccante']) {
  const { profilo } = useStore();
  const permessi = disponibili.filter((l) => l === 'tutti' || !profilo?.minorenne);
  const [livello, setLivello] = useState<Livello>(permessi[0] ?? 'tutti');
  return { permessi, livello, setLivello, minorenne: !!profilo?.minorenne };
}

export function LivelloPicker({ permessi, livello, setLivello }: { permessi: Livello[]; livello: Livello; setLivello: (l: Livello) => void }) {
  if (permessi.length < 2) return null;
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={s.label}>Livello</Text>
      <View style={s.wrap}>
        {permessi.map((l) => <Chip key={l} label={NOMI_LIVELLO[l]} on={livello === l} onPress={() => setLivello(l)} />)}
      </View>
    </View>
  );
}

// ---------- Chi gioca ----------
export function useGiocatori() {
  const { giocatori, setGiocatori, profilo } = useStore();
  const nomi = giocatori.map((g) => (g === 'Tu' && profilo ? profilo.nome : g));
  return { nomi, giocatori, setGiocatori };
}

export function GiocatoriSetup({ min = 2, max = 12 }: { min?: number; max?: number }) {
  const { nomi, giocatori, setGiocatori } = useGiocatori();
  const [nuovo, setNuovo] = useState('');
  const aggiungi = () => {
    const n = nuovo.trim();
    if (!n || giocatori.length >= max || giocatori.includes(n)) return;
    tocco();
    setGiocatori([...giocatori, n]);
    setNuovo('');
  };
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={s.label}>Chi gioca ({giocatori.length})</Text>
      <View style={s.wrap}>
        {nomi.map((n, i) => (
          <Pressable key={giocatori[i]} accessibilityRole="button" accessibilityLabel={`Togli ${n}`}
            onPress={() => { if (giocatori.length > min && giocatori[i] !== 'Tu') { tocco(); setGiocatori(giocatori.filter((_, j) => j !== i)); } }}
            style={s.player}>
            <Text style={s.playerText}>{n}</Text>
            {giocatori[i] !== 'Tu' && <Text style={s.x}>×</Text>}
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
        <TextInput value={nuovo} onChangeText={setNuovo} onSubmitEditing={aggiungi} placeholder="Aggiungi un nome" placeholderTextColor={colors.muted}
          accessibilityLabel="Nome di chi gioca" style={s.input} returnKeyType="done" />
        <BigButton label="+" onPress={aggiungi} style={{ width: 56, height: 52 }} />
      </View>
      {giocatori.length < min && <Text style={s.warn}>Servono almeno {min} giocatori.</Text>}
    </View>
  );
}

// ---------- Schermata di un gioco ----------
export function Gioco({ titolo, livello, children, scroll, dark }: { titolo: string; livello?: Livello; children: ReactNode; scroll?: boolean; dark?: boolean }) {
  return (
    <Screen scroll={scroll} dark={dark}>
      <View style={s.head}>
        <RoundButton label="Esci dal gioco" icon={ICON_CLOSE} dark={dark} onPress={() => router.back()} />
        <View style={[s.pill, dark && { backgroundColor: colors.nightCard }]}>
          <Text style={[s.pillText, dark && { color: colors.white }]}>{titolo}{livello ? ` · ${NOMI_LIVELLO[livello]}` : ''}</Text>
        </View>
      </View>
      {children}
    </Screen>
  );
}

/** Schermata iniziale standard: regole, livello, giocatori, "Inizia". */
export function Intro({ titolo, regole, onStart, livelli, giocatori = true, min = 2, max = 12, extra }: {
  titolo: string; regole: string; onStart: () => void;
  livelli?: ReturnType<typeof useLivelli>; giocatori?: boolean; min?: number; max?: number; extra?: ReactNode;
}) {
  const { giocatori: g } = useStore();
  return (
    <Gioco titolo={titolo} scroll>
      <Title size={38} style={{ marginTop: 18 }}>{titolo}</Title>
      <Body style={{ marginTop: 8 }}>{regole}</Body>
      {livelli && <LivelloPicker {...livelli} />}
      {giocatori && <GiocatoriSetup min={min} max={max} />}
      {extra}
      <BigButton label="Inizia" variant="orange" onPress={() => { if (!giocatori || g.length >= min) onStart(); }} style={{ marginTop: 28 }} />
    </Gioco>
  );
}

// ---------- Timer ----------
export function useTimer(secondi: number, onFine: () => void) {
  const [resto, setResto] = useState(secondi);
  const [attivo, setAttivo] = useState(false);
  const fine = useRef(onFine);
  fine.current = onFine;
  useEffect(() => {
    if (!attivo) return;
    if (resto <= 0) { setAttivo(false); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); fine.current(); return; }
    const t = setTimeout(() => { setResto((r) => r - 1); if (resto <= 6) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }, 1000);
    return () => clearTimeout(t);
  }, [attivo, resto]);
  return {
    resto, attivo,
    avvia: (s = secondi) => { setResto(s); setAttivo(true); },
    ferma: () => setAttivo(false),
  };
}

export function Orologio({ resto, colore = colors.ink }: { resto: number; colore?: string }) {
  return <Text style={{ fontFamily: fonts.display, fontSize: 56, color: colore, textAlign: 'center' }}>{resto}</Text>;
}

// ---------- Punteggi ----------
export function Classifica({ punti, titolo = 'Classifica' }: { punti: Record<string, number>; titolo?: string }) {
  const righe = Object.entries(punti).sort((a, b) => b[1] - a[1]);
  return (
    <View style={{ marginTop: 18, gap: 6 }}>
      <Text style={s.label}>{titolo}</Text>
      {righe.map(([n, p], i) => (
        <View key={n} style={[s.row, i === 0 && p > 0 && { backgroundColor: colors.orangeSoft }]}>
          <Text style={s.rowName}>{i + 1}. {n}</Text>
          <Text style={s.rowPts}>{p}</Text>
        </View>
      ))}
    </View>
  );
}

/** Mescola un mazzo (copia). */
export function mescola<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

export const st = StyleSheet.create({
  card: { borderRadius: 30, padding: 22, gap: 16, marginTop: 16 },
  cardKind: { fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 1, color: colors.ink },
  cardText: { fontFamily: fonts.display, fontSize: 27, lineHeight: 31, color: colors.ink },
  row2: { flexDirection: 'row', gap: 10 },
});

const s = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.soft, justifyContent: 'center', flexShrink: 1, marginLeft: 10 },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink },
  label: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  player: { height: 44, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 8 },
  playerText: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink },
  x: { fontFamily: fonts.bodyBold, fontSize: 18, color: colors.muted },
  input: { flex: 1, height: 52, borderRadius: 18, backgroundColor: colors.white, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 16, color: colors.ink },
  warn: { fontFamily: fonts.bodySemi, fontSize: 13, color: '#B3261E', marginTop: 8 },
  row: { height: 48, borderRadius: 16, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  rowName: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
  rowPts: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
});
