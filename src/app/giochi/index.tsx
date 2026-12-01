// Catalogo "Si gioca": in gruppo o in coppia, con le icone dei giochi.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, Chip, RoundButton, IconaGioco, ICON_BACK } from '@/components/ui';
import { giochi } from '@/data/giochi';
import { tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

export default function Giochi() {
  const [modo, setModo] = useState<'g' | 'c'>('g');
  const lista = giochi.filter((g) => g.m.includes(modo));
  return (
    <Screen scroll>
      <View style={s.row}>
        <RoundButton label="Indietro" icon={ICON_BACK} />
        <Title size={34} style={{ flex: 1, marginLeft: 12 }}>Si gioca</Title>
      </View>
      <View style={s.chips}>
        <Chip label="In gruppo" on={modo === 'g'} onPress={() => setModo('g')} style={{ flex: 1 }} />
        <Chip label="In coppia" on={modo === 'c'} onPress={() => setModo('c')} style={{ flex: 1 }} />
      </View>
      <View style={s.grid}>
        {lista.map((g) => (
          <Pressable key={g.id} accessibilityRole="button" accessibilityLabel={g.nome}
            onPress={() => { tocco(); if (g.pronto) router.push(`/giochi/${g.id}` as never); }}
            style={({ pressed }) => [s.tile, { backgroundColor: g.colore, opacity: g.pronto ? 1 : 0.55, transform: [{ scale: pressed ? 0.96 : 1 }] }]}>
            <IconaGioco g={g} />
            <Text style={s.name}>{g.nome}</Text>
            {!g.pronto && <Text style={s.soon}>in arrivo</Text>}
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  chips: { flexDirection: 'row', gap: 8, marginTop: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  tile: { width: '31.5%', height: 124, borderRadius: 22, padding: 8, alignItems: 'center', justifyContent: 'center', gap: 6 },
  name: { fontFamily: fonts.display, fontSize: 13, lineHeight: 14, textAlign: 'center', color: colors.ink },
  soon: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.ink },
});
