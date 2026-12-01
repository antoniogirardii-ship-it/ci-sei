// Foto profilo oppure avatar disegnato dall'app (colore + espressione).
import { Image, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '@/theme';
import type { AvatarApp } from '@/lib/store';

const FACCE: Record<AvatarApp['faccia'], { occhi: string; bocca: string }> = {
  sorriso: { occhi: 'M22 26h.1M42 26h.1', bocca: 'M22 38c5 6 15 6 20 0' },
  occhiolino: { occhi: 'M22 26h.1M38 26h8', bocca: 'M22 38c5 6 15 6 20 0' },
  cool: { occhi: 'M16 24h14v6H16zM34 24h14v6H34zM30 26h4', bocca: 'M24 40h16' },
  stupito: { occhi: 'M22 26h.1M42 26h.1', bocca: 'M28 40a4 4 0 1 0 8 0 4 4 0 1 0-8 0z' },
};

export const COLORI_AVATAR = [colors.orange, colors.peach, colors.blue, colors.green, colors.yellow, colors.pink];
export const FACCE_AVATAR = Object.keys(FACCE) as AvatarApp['faccia'][];

export function Avatar({ foto, avatar, size = 64 }: { foto?: string; avatar: AvatarApp; size?: number }) {
  if (foto) {
    return <Image source={{ uri: foto }} accessibilityLabel="Foto profilo" style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
  const f = FACCE[avatar.faccia];
  return (
    <View accessibilityLabel="Avatar" style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Circle cx={32} cy={32} r={32} fill={avatar.colore} />
        <Path d={f.occhi} stroke={colors.ink} strokeWidth={avatar.faccia === 'cool' ? 2.5 : 6} strokeLinecap="round" strokeLinejoin="round"
          fill={avatar.faccia === 'cool' ? colors.ink : 'none'} />
        <Path d={f.bocca} stroke={colors.ink} strokeWidth={3.5} strokeLinecap="round" fill={avatar.faccia === 'stupito' ? colors.ink : 'none'} />
      </Svg>
    </View>
  );
}
