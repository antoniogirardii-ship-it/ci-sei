// Animazione di avvio "Domanda e risposta" (variante A):
// il "?" cade e rimbalza, il "!" spunta da sotto e gli si incastra accanto,
// poi il ?! sale e compare la scritta CiSei?. Dura circa 1,9 secondi.
import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import * as Haptics from 'expo-haptics';
import { colors, fonts } from '@/theme';

const SCURO = '#16161A';
const CREMA = '#FBFAF7';
const MARK = 150;

export default function Intro({ onFine }: { onFine: () => void }) {
  const q = useRef(new Animated.Value(-600)).current; // caduta del "?"
  const qSquash = useRef(new Animated.Value(1)).current;
  const e = useRef(new Animated.Value(520)).current; // salita del "!"
  const eRot = useRef(new Animated.Value(0)).current;
  const sali = useRef(new Animated.Value(0)).current; // 0 = al centro, 1 = in alto e più piccolo
  const scritta = useRef(new Animated.Value(0)).current;
  const tutto = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let annullata = false;
    const tocco = () => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); };
    const fine = () => {
      Animated.timing(tutto, { toValue: 0, duration: 280, easing: Easing.out(Easing.quad), useNativeDriver: true })
        .start(() => { if (!annullata) onFine(); });
    };

    (async () => {
      const ridotto = await AccessibilityInfo.isReduceMotionEnabled().catch(() => false);
      await SplashScreen.hideAsync().catch(() => {});
      if (annullata) return;

      if (ridotto) {
        // Movimento ridotto: tutto già al suo posto, poi dissolvenza.
        q.setValue(0); e.setValue(0); sali.setValue(1); scritta.setValue(1);
        setTimeout(fine, 700);
        return;
      }

      const caduta = Animated.sequence([
        Animated.timing(q, { toValue: 0, duration: 360, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.parallel([
          Animated.sequence([
            Animated.timing(q, { toValue: -34, duration: 130, easing: Easing.out(Easing.quad), useNativeDriver: true }),
            Animated.timing(q, { toValue: 0, duration: 130, easing: Easing.in(Easing.quad), useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(qSquash, { toValue: 0.86, duration: 70, useNativeDriver: true }),
            Animated.spring(qSquash, { toValue: 1, friction: 4, tension: 160, useNativeDriver: true }),
          ]),
        ]),
      ]);

      const risposta = Animated.sequence([
        Animated.delay(470),
        Animated.parallel([
          Animated.sequence([
            Animated.timing(e, { toValue: -30, duration: 250, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
            Animated.spring(e, { toValue: 0, friction: 5, tension: 180, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(eRot, { toValue: 1, duration: 250, useNativeDriver: true }),
            Animated.spring(eRot, { toValue: 0, friction: 4, tension: 160, useNativeDriver: true }),
          ]),
        ]),
      ]);

      const finale = Animated.sequence([
        Animated.delay(950),
        Animated.parallel([
          Animated.timing(sali, { toValue: 1, duration: 360, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
          Animated.sequence([
            Animated.delay(120),
            Animated.timing(scritta, { toValue: 1, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          ]),
        ]),
        Animated.delay(420),
      ]);

      setTimeout(() => { if (!annullata) tocco(); }, 360); // il "?" tocca terra
      setTimeout(() => { if (!annullata) tocco(); }, 720); // arriva il "!"
      Animated.parallel([caduta, risposta, finale]).start(() => { if (!annullata) fine(); });
    })();

    return () => { annullata = true; };
  }, []);

  const markStyle = {
    transform: [
      { translateY: sali.interpolate({ inputRange: [0, 1], outputRange: [0, -62] }) },
      { scale: sali.interpolate({ inputRange: [0, 1], outputRange: [1, 0.6] }) },
    ],
  };

  return (
    <Animated.View style={[StyleSheet.absoluteFill, s.fondo, { opacity: tutto }]} pointerEvents="none"
      accessible accessibilityLabel="Ci sei?">
      <View style={s.centro}>
        <Animated.View style={[s.mark, markStyle]}>
          <Animated.Text style={[s.segno, { color: CREMA, transform: [{ translateY: q }, { scaleY: qSquash }] }]}>?</Animated.Text>
          <Animated.Text style={[s.segno, s.esclamativo, {
            transform: [
              { translateY: e },
              { rotate: eRot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '10deg'] }) },
            ],
          }]}>!</Animated.Text>
        </Animated.View>
        <Animated.View style={[s.scrittaBox, {
          opacity: scritta,
          transform: [{ translateY: scritta.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        }]}>
          <Text style={s.scritta}>CiSei<Text style={{ color: colors.orange }}>?</Text></Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  fondo: { backgroundColor: SCURO, zIndex: 100, elevation: 100 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mark: { flexDirection: 'row', alignItems: 'flex-end' },
  segno: { fontFamily: fonts.display, fontSize: MARK, lineHeight: MARK * 1.05, includeFontPadding: false },
  esclamativo: { color: colors.orange, marginLeft: -MARK * 0.1 },
  scrittaBox: { position: 'absolute', top: '50%', marginTop: 20 },
  scritta: { fontFamily: fonts.display, fontSize: 60, color: CREMA },
});
