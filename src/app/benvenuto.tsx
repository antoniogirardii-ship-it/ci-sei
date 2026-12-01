// Registrazione: nome, data di nascita (decide la fascia d'età), foto o avatar.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Screen, Title, Body, BigButton } from '@/components/ui';
import { Avatar, COLORI_AVATAR, FACCE_AVATAR } from '@/components/Avatar';
import { calcolaEta, dataValida, useStore, type AvatarApp } from '@/lib/store';
import { tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const ETA_MINIMA = 14;

export default function Benvenuto() {
  const { setProfilo } = useStore();
  const [step, setStep] = useState<1 | 2>(1);
  const [nome, setNome] = useState('');
  const [g, setG] = useState('');
  const [m, setM] = useState('');
  const [a, setA] = useState('');
  const [errore, setErrore] = useState('');
  const [eta, setEta] = useState(0);
  const [foto, setFoto] = useState<string | undefined>();
  const [avatar, setAvatar] = useState<AvatarApp>({ colore: colors.orange, faccia: 'sorriso' });

  const avanti = () => {
    const anno = Number(a), mese = Number(m), giorno = Number(g);
    if (!nome.trim()) return setErrore('Scrivi come ti chiamano gli amici.');
    if (!dataValida(anno, mese, giorno)) return setErrore('Controlla la data di nascita.');
    const e = calcolaEta(anno, mese, giorno);
    if (e < ETA_MINIMA) return setErrore(`Ci sei? è per chi ha almeno ${ETA_MINIMA} anni. Ti aspettiamo!`);
    setErrore('');
    setEta(e);
    setStep(2);
  };

  const scegliFoto = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.7 });
    if (!r.canceled && r.assets[0]) setFoto(r.assets[0].uri);
  };

  const fine = () => {
    setProfilo({
      nome: nome.trim(),
      nascita: `${a}-${m.padStart(2, '0')}-${g.padStart(2, '0')}`,
      eta,
      minorenne: eta < 18,
      foto,
      avatar,
    });
    router.replace('/');
  };

  if (step === 1) {
    return (
      <Screen scroll>
        <Title style={{ marginTop: 40 }}>{'Ciao!\nChi sei?'}</Title>
        <Text style={s.label}>Come ti chiamano gli amici</Text>
        <TextInput value={nome} onChangeText={setNome} placeholder="Es. Toni" placeholderTextColor={colors.muted}
          accessibilityLabel="Nome" style={s.input} autoCapitalize="words" />
        <Text style={s.label}>Data di nascita</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput value={g} onChangeText={setG} placeholder="GG" keyboardType="number-pad" maxLength={2} accessibilityLabel="Giorno" style={[s.input, { flex: 1 }]} placeholderTextColor={colors.muted} />
          <TextInput value={m} onChangeText={setM} placeholder="MM" keyboardType="number-pad" maxLength={2} accessibilityLabel="Mese" style={[s.input, { flex: 1 }]} placeholderTextColor={colors.muted} />
          <TextInput value={a} onChangeText={setA} placeholder="AAAA" keyboardType="number-pad" maxLength={4} accessibilityLabel="Anno" style={[s.input, { flex: 1.4 }]} placeholderTextColor={colors.muted} />
        </View>
        <Body style={{ marginTop: 10, fontSize: 13 }}>Serve per mostrarti i giochi giusti per la tua età. Non la vede nessuno.</Body>
        {errore ? <Text style={s.err}>{errore}</Text> : null}
        <BigButton label="Avanti" onPress={avanti} style={{ marginTop: 'auto' }} />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Title style={{ marginTop: 24 }}>{'La tua\nfaccia'}</Title>
      <Body style={{ marginTop: 8 }}>Una foto oppure un avatar fatto qui. Lo vede solo la tua crew.</Body>
      <View style={{ alignItems: 'center', marginTop: 24 }}>
        <Avatar foto={foto} avatar={avatar} size={140} />
      </View>

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 20 }}>
        <BigButton label="Scegli una foto" variant="soft" onPress={scegliFoto} style={{ flex: 1, height: 52 }} />
        {foto ? <BigButton label="Usa l'avatar" variant="soft" onPress={() => setFoto(undefined)} style={{ flex: 1, height: 52 }} /> : null}
      </View>

      {!foto && (
        <>
          <Text style={s.label}>Colore</Text>
          <View style={s.row}>
            {COLORI_AVATAR.map((c) => (
              <Pressable key={c} accessibilityRole="button" accessibilityLabel={`Colore ${c}`} onPress={() => { tocco(); setAvatar({ ...avatar, colore: c }); }}
                style={[s.swatch, { backgroundColor: c }, avatar.colore === c && s.on]} />
            ))}
          </View>
          <Text style={s.label}>Espressione</Text>
          <View style={s.row}>
            {FACCE_AVATAR.map((f) => (
              <Pressable key={f} accessibilityRole="button" accessibilityLabel={f} onPress={() => { tocco(); setAvatar({ ...avatar, faccia: f }); }}
                style={[s.face, avatar.faccia === f && s.on]}>
                <Avatar avatar={{ ...avatar, faccia: f }} size={52} />
              </Pressable>
            ))}
          </View>
        </>
      )}

      {eta < 18 && (
        <View style={s.note}>
          <Text style={s.noteText}>Hai meno di 18 anni: avrai la modalità protetta. Posizione solo con la tua crew e niente giochi 18+.</Text>
        </View>
      )}
      <BigButton label="Entra in Ci sei?" variant="orange" onPress={fine} style={{ marginTop: 24 }} />
    </Screen>
  );
}

const s = StyleSheet.create({
  label: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink, marginTop: 24, marginBottom: 10 },
  input: { height: 56, borderRadius: 18, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.ink, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 18, color: colors.ink },
  err: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#B3261E', marginTop: 12 },
  row: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  swatch: { width: 46, height: 46, borderRadius: 23 },
  face: { borderRadius: 30, padding: 2 },
  on: { borderWidth: 3, borderColor: colors.ink },
  note: { marginTop: 20, backgroundColor: colors.orangeSoft, borderRadius: 18, padding: 14 },
  noteText: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.ink, lineHeight: 20 },
});
