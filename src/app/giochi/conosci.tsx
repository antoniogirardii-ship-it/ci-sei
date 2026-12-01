// Quanto mi conosci? (in coppia): uno risponde di nascosto su di sé, l'altro prova a indovinare.
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Title, Body, BigButton } from '@/components/ui';
import { Gioco, Intro, mescola, st, useLivelli } from '@/components/gioco';
import { CONOSCI, carteDi, type Domanda } from '@/data/carte';
import { useStore } from '@/lib/store';
import { suonoDomanda, suonoRisposta } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const DOMANDE_PER_PARTITA = 8;

export default function Conosci() {
  const lv = useLivelli(['tutti', 'piccante']);
  const { profilo } = useStore();
  const io = profilo?.nome ?? 'Tu';
  const [altro, setAltro] = useState('');
  const [fase, setFase] = useState<'intro' | 'risponde' | 'indovina' | 'esito' | 'fine'>('intro');
  const [domande, setDomande] = useState<Domanda[]>([]);
  const [i, setI] = useState(0);
  const [chiRisponde, setChiRisponde] = useState(0);
  const [risposta, setRisposta] = useState(-1);
  const [tentativo, setTentativo] = useState(-1);
  const [punti, setPunti] = useState([0, 0]);
  const coppia = [io, altro.trim() || 'L’altra persona'];

  const inizia = () => { setDomande(mescola(carteDi(CONOSCI, lv.livello)).slice(0, DOMANDE_PER_PARTITA)); setI(0); setChiRisponde(0); setPunti([0, 0]); setFase('risponde'); suonoDomanda(); };
  const prossima = () => {
    if (i + 1 >= domande.length) { setFase('fine'); return; }
    setI(i + 1); setChiRisponde(1 - chiRisponde); setRisposta(-1); setTentativo(-1); setFase('risponde');
  };
  const d = domande[i];

  if (fase === 'intro') {
    return <Intro titolo="Quanto mi conosci?" livelli={lv} giocatori={false} onStart={inizia}
      regole="Si gioca in due, con un telefono. A turno uno risponde di nascosto su di sé, poi passa il telefono e l'altro prova a indovinare."
      extra={
        <View style={{ marginTop: 18 }}>
          <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginBottom: 10 }}>Con chi giochi?</Text>
          <TextInput value={altro} onChangeText={setAltro} placeholder="Nome" placeholderTextColor={colors.muted} accessibilityLabel="Nome dell'altra persona"
            style={{ height: 52, borderRadius: 18, backgroundColor: colors.white, paddingHorizontal: 16, fontFamily: fonts.bodySemi, fontSize: 16, color: colors.ink }} />
        </View>
      } />;
  }

  const opzioni = (scelta: number, set: (k: number) => void) => (
    <View style={{ gap: 8, marginTop: 14 }}>
      {d.o.map((o, k) => <BigButton key={o} label={o} variant={scelta === k ? 'orange' : 'white'} onPress={() => set(k)} />)}
    </View>
  );

  return (
    <Gioco titolo="Quanto mi conosci?" livello={lv.livello} scroll>
      {fase !== 'fine' && <Body style={{ marginTop: 16 }}>Domanda {i + 1} di {domande.length}</Body>}
      {fase === 'risponde' && (
        <>
          <Title size={28} style={{ marginTop: 8 }}>{coppia[chiRisponde]}, rispondi di nascosto</Title>
          <View style={[st.card, { backgroundColor: colors.peach }]}><Text style={st.cardText}>{d.d}</Text></View>
          {opzioni(risposta, setRisposta)}
          {risposta >= 0 && <BigButton label={`Passa a ${coppia[1 - chiRisponde]}`} onPress={() => setFase('indovina')} style={{ marginTop: 16 }} />}
        </>
      )}
      {fase === 'indovina' && (
        <>
          <Title size={28} style={{ marginTop: 8 }}>{coppia[1 - chiRisponde]}, cosa ha risposto {coppia[chiRisponde]}?</Title>
          <View style={[st.card, { backgroundColor: colors.blue }]}><Text style={st.cardText}>{d.d}</Text></View>
          {opzioni(tentativo, (k) => {
            setTentativo(k);
            if (k === risposta) { const p = [...punti]; p[1 - chiRisponde]++; setPunti(p); suonoRisposta(); }
            setFase('esito');
          })}
        </>
      )}
      {fase === 'esito' && (
        <>
          <Title size={34} style={{ marginTop: 8 }}>{tentativo === risposta ? 'Lo sapevi!' : 'Sbagliato!'}</Title>
          <Body style={{ marginTop: 8 }}>La risposta era «{d.o[risposta]}».</Body>
          <BigButton label="Prossima domanda" variant="orange" onPress={prossima} style={{ marginTop: 20 }} />
        </>
      )}
      {fase === 'fine' && (
        <>
          <Title size={34} style={{ marginTop: 20 }}>{punti[0] === punti[1] ? 'Pari!' : `Vince ${punti[0] > punti[1] ? coppia[0] : coppia[1]}`}</Title>
          <Body style={{ marginTop: 8 }}>{coppia[0]}: {punti[0]} · {coppia[1]}: {punti[1]}</Body>
          <BigButton label="Rigioca" variant="orange" onPress={inizia} style={{ marginTop: 20 }} />
        </>
      )}
    </Gioco>
  );
}
