// Pezzi riutilizzabili: schermata, titoli, bottoni, chip, faccine, icone dei giochi.
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { G, Path } from 'react-native-svg';
import { router } from 'expo-router';
import { colors, fonts } from '@/theme';
import { tocco } from '@/lib/feedback';
import type { Gioco } from '@/data/giochi';

export function Screen({ children, dark, scroll }: { children: ReactNode; dark?: boolean; scroll?: boolean }) {
  const bg = { backgroundColor: dark ? colors.night : colors.bg };
  return (
    <SafeAreaView style={[s.fill, bg]} edges={['top', 'bottom']}>
      {scroll ? (
        <ScrollView contentContainerStyle={s.pad}>{children}</ScrollView>
      ) : (
        <View style={[s.fill, s.pad]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Title({ children, size = 44, color = colors.ink, style }: { children: ReactNode; size?: number; color?: string; style?: TextStyle }) {
  return <Text style={[{ fontFamily: fonts.display, fontSize: size, lineHeight: size * 1.02, letterSpacing: -1, color }, style]}>{children}</Text>;
}

export function Body({ children, style }: { children: ReactNode; style?: TextStyle }) {
  return <Text style={[{ fontFamily: fonts.body, fontSize: 15, color: colors.muted, lineHeight: 21 }, style]}>{children}</Text>;
}

export function BigButton({ label, onPress, variant = 'dark', style }: { label: string; onPress: () => void; variant?: 'dark' | 'orange' | 'soft' | 'white'; style?: ViewStyle }) {
  const bg = { dark: colors.ink, orange: colors.orange, soft: colors.soft, white: colors.white }[variant];
  const fg = variant === 'dark' ? colors.white : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => { tocco(); onPress(); }}
      style={({ pressed }) => [s.big, { backgroundColor: bg, transform: [{ scale: pressed ? 0.97 : 1 }] }, style]}
    >
      <Text style={{ fontFamily: fonts.display, fontSize: 18, color: fg }}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, on, onPress, style, icon }: { label: string; on: boolean; onPress: () => void; style?: ViewStyle; icon?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => { tocco(); onPress(); }}
      style={[s.chip, { backgroundColor: on ? colors.ink : colors.soft }, icon ? { flexDirection: 'row', gap: 6 } : null, style]}>
      {icon ? (
        <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={on ? colors.white : colors.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <Path d={icon} />
        </Svg>
      ) : null}
      <Text style={{ fontFamily: fonts.bodyBold, fontSize: 14, color: on ? colors.white : colors.ink }}>{label}</Text>
    </Pressable>
  );
}

export function RoundButton({ label, icon, onPress, dark }: { label: string; icon: string; onPress?: () => void; dark?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { tocco(); (onPress ?? (() => router.back()))(); }}
      style={[s.round, { backgroundColor: dark ? colors.nightCard : colors.soft }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={dark ? colors.white : colors.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        <Path d={icon} />
      </Svg>
    </Pressable>
  );
}

export const ICON_BACK = 'M15 6l-6 6 6 6';
export const ICON_CLOSE = 'M6 6l12 12M18 6L6 18';

export function Faccina({ iniziali, colore, size = 64, dim, ring }: { iniziali: string; colore: string; size?: number; dim?: boolean; ring?: boolean }) {
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: colore, opacity: dim ? 0.45 : 1, alignItems: 'center', justifyContent: 'center' },
      ring && { borderWidth: 3, borderColor: colors.orange }]}>
      <Text style={{ fontFamily: fonts.display, fontSize: Math.round(size / 3.4), color: colors.ink }}>{iniziali}</Text>
    </View>
  );
}

export function IconaGioco({ g, size = 50 }: { g: Gioco; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <G fill={colors.white} stroke={colors.ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
        <Path d={g.a} />
        {g.b ? <Path d={g.b} fill={g.bf ?? colors.white} /> : null}
        {g.c ? <Path d={g.c} fill={g.cf ?? colors.white} stroke={g.cs ?? colors.ink} /> : null}
      </G>
    </Svg>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  pad: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 8, paddingBottom: 12 },
  big: { height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  chip: { height: 48, paddingHorizontal: 16, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  round: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
