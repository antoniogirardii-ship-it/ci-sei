// Rotella per scegliere l'ora: due colonne (ore e minuti a passi di 5) che scorrono e si fermano a scatto.
// Fatta a mano così è identica su iPhone e su Android e usa i colori e i font dell'app.
import { useEffect, useRef } from 'react';
import { Animated, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, Text, View } from 'react-native';
import { tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const H = 46; // altezza di una riga
const VISIBILI = 5; // righe visibili (quella centrale è la scelta)

const ORE = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTI = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));

function Colonna({ voci, indice, onIndice, etichetta }: { voci: string[]; indice: number; onIndice: (i: number) => void; etichetta: string }) {
  const ref = useRef<any>(null);
  const y = useRef(new Animated.Value(indice * H)).current;
  const ultimo = useRef(indice);
  const pronto = useRef(false);

  // Se l'ora cambia da fuori (scorciatoie), la rotella si sposta da sola.
  useEffect(() => {
    if (ultimo.current === indice && pronto.current) return;
    ultimo.current = indice;
    ref.current?.scrollTo({ y: indice * H, animated: pronto.current });
    pronto.current = true;
  }, [indice]);

  const fermo = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.max(0, Math.min(voci.length - 1, Math.round(e.nativeEvent.contentOffset.y / H)));
    if (i !== indice) onIndice(i);
    ultimo.current = i;
  };

  const scatto = useRef(indice);
  const suScroll = Animated.event([{ nativeEvent: { contentOffset: { y } } }], {
    useNativeDriver: true,
    listener: (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const i = Math.round(e.nativeEvent.contentOffset.y / H);
      if (i !== scatto.current && i >= 0 && i < voci.length) { scatto.current = i; tocco(); }
    },
  });

  return (
    <Animated.ScrollView
      ref={ref}
      style={{ height: H * VISIBILI, width: 92 }}
      contentContainerStyle={{ paddingVertical: H * Math.floor(VISIBILI / 2) }}
      showsVerticalScrollIndicator={false}
      snapToInterval={H}
      decelerationRate="fast"
      nestedScrollEnabled
      scrollEventThrottle={16}
      onScroll={suScroll}
      onMomentumScrollEnd={fermo}
      onScrollEndDrag={fermo}
      contentOffset={{ x: 0, y: indice * H }}
      accessibilityRole="adjustable"
      accessibilityLabel={etichetta}
      accessibilityValue={{ text: voci[indice] }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(ev) => {
        const d = ev.nativeEvent.actionName === 'increment' ? 1 : -1;
        onIndice(Math.max(0, Math.min(voci.length - 1, indice + d)));
      }}
    >
      {voci.map((v, i) => {
        const r = [(i - 2) * H, (i - 1) * H, i * H, (i + 1) * H, (i + 2) * H];
        const opacity = y.interpolate({ inputRange: r, outputRange: [0.18, 0.4, 1, 0.4, 0.18], extrapolate: 'clamp' });
        const scale = y.interpolate({ inputRange: r, outputRange: [0.78, 0.88, 1, 0.88, 0.78], extrapolate: 'clamp' });
        return (
          <Animated.View key={v} style={[s.riga, { opacity, transform: [{ scale }] }]}>
            <Text style={s.voce}>{v}</Text>
          </Animated.View>
        );
      })}
    </Animated.ScrollView>
  );
}

export default function Rotella({ minuti, onChange }: { minuti: number; onChange: (m: number) => void }) {
  const ora = Math.floor(minuti / 60);
  const min5 = Math.round((minuti % 60) / 5) % 12;
  return (
    <View style={s.box}>
      <View style={s.banda} pointerEvents="none" />
      <Colonna voci={ORE} indice={ora} etichetta="Ora" onIndice={(i) => onChange(i * 60 + min5 * 5)} />
      <Text style={s.duepunti}>:</Text>
      <Colonna voci={MINUTI} indice={min5} etichetta="Minuti" onIndice={(i) => onChange(ora * 60 + i * 5)} />
    </View>
  );
}

const s = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: H * VISIBILI },
  banda: { position: 'absolute', left: 0, right: 0, top: H * Math.floor(VISIBILI / 2), height: H, borderRadius: 16, backgroundColor: colors.orangeSoft },
  riga: { height: H, alignItems: 'center', justifyContent: 'center' },
  voce: { fontFamily: fonts.display, fontSize: 32, color: colors.ink, fontVariant: ['tabular-nums'] },
  duepunti: { fontFamily: fonts.display, fontSize: 32, color: colors.ink, marginHorizontal: 6, marginTop: -4 },
});
