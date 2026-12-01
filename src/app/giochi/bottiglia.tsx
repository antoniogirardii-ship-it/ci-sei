// Gira la bottiglia: il telefono va in mezzo al tavolo, la bottiglia gira e sceglie qualcuno.
// Poi, se volete, pesca un obbligo o una verità del livello scelto.
import { useRef, useState } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { Body, BigButton, Title } from '@/components/ui';
import { Gioco, Intro, st, useGiocatori, useLivelli } from '@/components/gioco';
import { OBBLIGHI, VERITA, carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const R = 130;

export default function Bottiglia() {
  const lv = useLivelli();
  const { nomi } = useGiocatori();
  const [fase, setFase] = useState<'intro' | 'gioco'>('intro');
  const [scelto, setScelto] = useState<number | null>(null);
  const [carta, setCarta] = useState('');
  const angolo = useRef(new Animated.Value(0)).current;
  const totale = useRef(0);

  const gira = () => {
    setScelto(null); setCarta('');
    const chi = Math.floor(Math.random() * nomi.length);
    const target = (360 / nomi.length) * chi;
    const base = totale.current - (totale.current % 360);
    const fine = base + 360 * 4 + target;
    totale.current = fine;
    suonoDomanda();
    Animated.timing(angolo, { toValue: fine, duration: 2600, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => { setScelto(chi); suonoRisposta(); });
  };
  const pesca = (tipo: 'v' | 'o') => {
    const m = carteDi(tipo === 'v' ? VERITA : OBBLIGHI, lv.livello);
    setCarta(`${tipo === 'v' ? 'VERITÀ' : 'OBBLIGO'}: ${m[Math.floor(Math.random() * m.length)]}`);
  };

  if (fase === 'intro') {
    return <Intro titolo="Gira la bottiglia" livelli={lv} min={2} onStart={() => setFase('gioco')}
      regole="Mettete il telefono in mezzo al tavolo e sedetevi in cerchio nell'ordine dei nomi. La bottiglia gira e sceglie qualcuno: poi decidete voi cosa deve fare, o pescate una carta." />;
  }

  const rotate = angolo.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });

  return (
    <Gioco titolo="Gira la bottiglia" livello={lv.livello} scroll>
      <View style={{ width: R * 2 + 60, height: R * 2 + 60, alignSelf: 'center', marginTop: 20 }}>
        {nomi.map((n, i) => {
          const a = ((360 / nomi.length) * i - 90) * (Math.PI / 180);
          return (
            <Text key={n} style={{ position: 'absolute', left: R + 30 + Math.cos(a) * R - 40, top: R + 30 + Math.sin(a) * R - 10, width: 80, textAlign: 'center',
              fontFamily: fonts.bodyBold, fontSize: 14, color: scelto === i ? colors.orange : colors.ink }}>{n}</Text>
          );
        })}
        <Animated.View style={{ position: 'absolute', left: R + 30 - 30, top: R + 30 - 90, width: 60, height: 180, transform: [{ rotate }] }}>
          <Svg width={60} height={180} viewBox="0 0 60 180">
            <Rect x={22} y={0} width={16} height={30} rx={4} fill={colors.orange} stroke={colors.ink} strokeWidth={3} />
            <Path d="M22 30 L22 52 L10 76 L10 168 a8 8 0 0 0 8 8 L42 176 a8 8 0 0 0 8 -8 L50 76 L38 52 L38 30 Z" fill={colors.green} stroke={colors.ink} strokeWidth={3} />
          </Svg>
        </Animated.View>
      </View>
      {scelto !== null && <Title size={32} style={{ textAlign: 'center' }}>Tocca a {nomi[scelto]}!</Title>}
      <BigButton label="Gira!" variant="orange" onPress={gira} style={{ marginTop: 16 }} />
      {scelto !== null && (
        <View style={[st.row2, { marginTop: 10 }]}>
          <BigButton label="Obbligo" variant="soft" onPress={() => pesca('o')} style={{ flex: 1, backgroundColor: colors.peach }} />
          <BigButton label="Verità" variant="soft" onPress={() => pesca('v')} style={{ flex: 1, backgroundColor: colors.blue }} />
        </View>
      )}
      {carta ? <Body style={{ marginTop: 14, fontSize: 18, color: colors.ink }}>{carta}</Body> : null}
    </Gioco>
  );
}
