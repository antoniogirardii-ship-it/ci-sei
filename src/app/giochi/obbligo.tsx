// Obbligo o verità, versione "Per tutti": giocabile con un solo telefono.
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen, Title, BigButton, Chip, RoundButton, ICON_CLOSE } from '@/components/ui';
import { obblighi, verita } from '@/data/giochi';
import { crew } from '@/data/crew';
import { suonoDomanda } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const PEGNI = ['Offre le patatine', 'Sceglie la musica', 'Prenota la prossima'];

export default function Obbligo() {
  const giocatori = useMemo(() => ['Tu', ...crew.filter((c) => c.on).map((c) => c.nome)], []);
  const [turno, setTurno] = useState(0);
  const [carta, setCarta] = useState<{ tipo: 'v' | 'o'; testo: string } | null>(null);
  const [pegno, setPegno] = useState(PEGNI[0]);

  const pesca = (tipo: 'v' | 'o') => {
    const mazzo = tipo === 'v' ? verita : obblighi;
    setCarta({ tipo, testo: mazzo[Math.floor(Math.random() * mazzo.length)] });
    suonoDomanda();
  };
  const prossimo = () => { setCarta(null); setTurno((t) => (t + 1) % giocatori.length); };

  return (
    <Screen>
      <View style={s.row}>
        <RoundButton label="Esci dal gioco" icon={ICON_CLOSE} />
        <View style={s.pill}><Text style={s.pillText}>Obbligo o verità · Per tutti</Text></View>
      </View>

      <Text style={s.label}>Chi passa, paga pegno:</Text>
      <View style={s.chips}>
        {PEGNI.map((p) => <Chip key={p} label={p} on={pegno === p} onPress={() => setPegno(p)} style={{ paddingHorizontal: 12, height: 40 }} />)}
      </View>

      <Title size={28} style={{ marginTop: 24 }}>Tocca a {giocatori[turno]}</Title>

      <View style={[s.card, { backgroundColor: carta?.tipo === 'o' ? colors.peach : colors.blue }]}>
        {carta ? (
          <>
            <Text style={s.kind}>{carta.tipo === 'v' ? 'VERITÀ' : 'OBBLIGO'}</Text>
            <Text style={s.text}>{carta.testo}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <BigButton label="Fatto!" onPress={prossimo} style={{ flex: 1, height: 50 }} />
              <BigButton label="Passo" variant="white" onPress={prossimo} style={{ flex: 1, height: 50 }} />
            </View>
          </>
        ) : (
          <Text style={s.text}>Obbligo o verità?</Text>
        )}
      </View>

      {!carta && (
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 'auto' }}>
          <BigButton label="Obbligo" variant="orange" onPress={() => pesca('o')} style={{ flex: 1, height: 64 }} />
          <BigButton label="Verità" variant="soft" onPress={() => pesca('v')} style={{ flex: 1, height: 64, backgroundColor: colors.blue }} />
        </View>
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.soft, justifyContent: 'center' },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.muted, marginTop: 18, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  card: { marginTop: 14, borderRadius: 30, padding: 22, gap: 18 },
  kind: { fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 1, color: colors.ink },
  text: { fontFamily: fonts.display, fontSize: 27, lineHeight: 31, color: colors.ink },
});
