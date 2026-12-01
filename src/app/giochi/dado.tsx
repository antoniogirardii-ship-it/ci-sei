// Il dado della serata: per quando non sapete cosa fare.
import { useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, Body, BigButton, RoundButton, ICON_CLOSE } from '@/components/ui';
import { facceDado } from '@/data/giochi';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';
import { useStore } from '@/lib/store';

export default function Dado() {
  const { profilo } = useStore();
  const facce = profilo?.minorenne ? facceDado : [...facceDado, 'Aperitivo', 'Si balla'];
  const [faccia, setFaccia] = useState<string | null>(null);
  const giro = useRef(new Animated.Value(0)).current;

  const lancia = () => {
    suonoDomanda();
    giro.setValue(0);
    Animated.timing(giro, { toValue: 1, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => {
      setFaccia(facce[Math.floor(Math.random() * facce.length)]);
      suonoRisposta();
    });
  };
  const rotate = giro.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '720deg'] });

  return (
    <Screen>
      <View style={{ alignItems: 'flex-start' }}><RoundButton label="Chiudi" icon={ICON_CLOSE} /></View>
      <Title style={{ marginTop: 16 }}>{'Il dado\ndella serata'}</Title>
      <Body style={{ marginTop: 8 }}>Non sapete cosa fare? Decide lui.</Body>
      <View style={s.center}>
        <Animated.View style={[s.die, { transform: [{ rotate }] }]}>
          <Text style={s.face}>{faccia ?? '?'}</Text>
        </Animated.View>
      </View>
      <View style={{ gap: 10 }}>
        <BigButton label={faccia ? 'Rilancia' : 'Lancia il dado'} variant="orange" onPress={lancia} />
        {faccia && <BigButton label="Proponilo alla crew" onPress={() => router.push('/proponi')} />}
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  die: { width: 200, height: 200, borderRadius: 44, backgroundColor: colors.white, borderWidth: 4, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center', padding: 16 },
  face: { fontFamily: fonts.display, fontSize: 30, textAlign: 'center', color: colors.ink },
});
