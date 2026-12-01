// Duello lampo: schermo diviso a metà, si tocca appena compare "ORA!". Chi tocca prima del segnale perde il punto.
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BigButton, Title, Body } from '@/components/ui';
import { suonoRisposta } from '@/lib/feedback';
import { useStore } from '@/lib/store';
import { colors, fonts } from '@/theme';

const VITTORIA = 5;

export default function Duello() {
  const { profilo } = useStore();
  const [nomeB, setNomeB] = useState('');
  const [fase, setFase] = useState<'intro' | 'attesa' | 'ora' | 'punto' | 'fine'>('intro');
  const [punti, setPunti] = useState([0, 0]);
  const [msg, setMsg] = useState('');
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nomi = [profilo?.nome ?? 'Giocatore 1', nomeB.trim() || 'Giocatore 2'];

  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);

  const round = () => {
    setFase('attesa');
    t.current = setTimeout(() => { setFase('ora'); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); }, 1500 + Math.random() * 3500);
  };
  const tocca = (chi: 0 | 1) => {
    if (fase === 'attesa') {
      if (t.current) clearTimeout(t.current);
      const p = [...punti]; p[1 - chi]++; setPunti(p);
      setMsg(`${nomi[chi]} è partito troppo presto! Punto a ${nomi[1 - chi]}.`);
      chiudi(p);
    } else if (fase === 'ora') {
      const p = [...punti]; p[chi]++; setPunti(p);
      setMsg(`Più veloce: ${nomi[chi]}!`);
      suonoRisposta();
      chiudi(p);
    }
  };
  const chiudi = (p: number[]) => setFase(p[0] >= VITTORIA || p[1] >= VITTORIA ? 'fine' : 'punto');

  if (fase === 'intro' || fase === 'fine') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, padding: 22 }}>
        <Title size={38} style={{ marginTop: 20 }}>{fase === 'fine' ? `Vince ${punti[0] > punti[1] ? nomi[0] : nomi[1]}!` : 'Duello lampo'}</Title>
        <Body style={{ marginTop: 8 }}>
          {fase === 'fine' ? `${punti[0]} a ${punti[1]}.` : `In due, un telefono in mezzo. Quando lo schermo dice ORA!, tocca la tua metà. Chi tocca prima del segnale regala il punto. Vince chi arriva a ${VITTORIA}.`}
        </Body>
        {fase === 'intro' && (
          <TextInput value={nomeB} onChangeText={setNomeB} placeholder="Nome dello sfidante" placeholderTextColor={colors.muted} accessibilityLabel="Nome dello sfidante"
            style={{ marginTop: 18, height: 52, borderRadius: 18, backgroundColor: colors.white, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 16, color: colors.ink }} />
        )}
        <BigButton label={fase === 'fine' ? 'Rivincita' : 'Inizia'} variant="orange" onPress={() => { setPunti([0, 0]); round(); }} style={{ marginTop: 20 }} />
        <BigButton label="Esci" variant="soft" onPress={() => router.back()} style={{ marginTop: 10 }} />
      </SafeAreaView>
    );
  }

  const meta = (chi: 0 | 1) => (
    <Pressable accessibilityRole="button" accessibilityLabel={`Tocca ${nomi[chi]}`} onPressIn={() => tocca(chi)}
      style={{ flex: 1, backgroundColor: fase === 'ora' ? colors.orange : chi === 0 ? colors.blue : colors.peach, alignItems: 'center', justifyContent: 'center', transform: chi === 1 ? [{ rotate: '180deg' }] : [] }}>
      <Text style={{ fontFamily: fonts.display, fontSize: 28, color: colors.ink }}>{nomi[chi]} · {punti[chi]}</Text>
      <Text style={{ fontFamily: fonts.display, fontSize: 56, color: colors.ink, marginTop: 8 }}>
        {fase === 'ora' ? 'ORA!' : fase === 'attesa' ? 'Aspetta…' : ''}
      </Text>
      {fase === 'punto' && (
        <>
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, textAlign: 'center', paddingHorizontal: 20 }}>{msg}</Text>
          <Pressable accessibilityRole="button" onPress={round} style={{ marginTop: 14, height: 48, paddingHorizontal: 22, borderRadius: 24, backgroundColor: colors.ink, justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.white }}>Prossimo round</Text>
          </Pressable>
        </>
      )}
    </Pressable>
  );

  return (
    <View style={{ flex: 1 }}>
      {meta(1)}
      <View style={{ height: 4, backgroundColor: colors.ink }} />
      {meta(0)}
    </View>
  );
}
