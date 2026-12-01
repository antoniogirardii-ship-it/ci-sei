// Questo o quello (in coppia): scegliete di nascosto, poi si vede quanto siete in sintonia.
import { useState } from 'react';
import { View } from 'react-native';
import { Title, Body, BigButton } from '@/components/ui';
import { Gioco, Intro, mescola, useLivelli } from '@/components/gioco';
import { QUESTO_QUELLO, carteDi } from '@/data/carte';
import { suonoDomanda, suonoRisposta, tocco } from '@/lib/feedback';
import { colors } from '@/theme';

export default function Questo() {
  const lv = useLivelli(['tutti', 'piccante']);
  const [fase, setFase] = useState<'intro' | 'a' | 'b' | 'esito' | 'fine'>('intro');
  const [coppie, setCoppie] = useState<[string, string][]>([]);
  const [i, setI] = useState(0);
  const [sceltaA, setSceltaA] = useState(-1);
  const [uguali, setUguali] = useState(0);
  const [ultimo, setUltimo] = useState(false);

  const inizia = () => { setCoppie(mescola(carteDi(QUESTO_QUELLO, lv.livello)).slice(0, 10)); setI(0); setUguali(0); setFase('a'); suonoDomanda(); };
  const c = coppie[i];

  if (fase === 'intro') {
    return <Intro titolo="Questo o quello" livelli={lv} giocatori={false} onStart={inizia}
      regole="In due, un telefono. Prima sceglie uno senza farsi vedere, poi l'altro. Alla fine scoprite quanto siete in sintonia." />;
  }

  const scegli = (k: number) => {
    tocco();
    if (fase === 'a') { setSceltaA(k); setFase('b'); return; }
    const same = k === sceltaA;
    setUltimo(same);
    if (same) { setUguali((u) => u + 1); suonoRisposta(); }
    setFase('esito');
  };
  const prossima = () => { if (i + 1 >= coppie.length) setFase('fine'); else { setI(i + 1); setFase('a'); } };

  return (
    <Gioco titolo="Questo o quello" livello={lv.livello} scroll>
      {(fase === 'a' || fase === 'b') && (
        <>
          <Body style={{ marginTop: 16 }}>{i + 1} di {coppie.length} · {fase === 'a' ? 'Sceglie il primo' : 'Ora il secondo, senza sbirciare'}</Body>
          <View style={{ gap: 12, marginTop: 20 }}>
            <BigButton label={c[0]} variant="orange" onPress={() => scegli(0)} style={{ height: 120, borderRadius: 32 }} />
            <Title size={22} style={{ textAlign: 'center' }}>o</Title>
            <BigButton label={c[1]} variant="soft" onPress={() => scegli(1)} style={{ height: 120, borderRadius: 32, backgroundColor: colors.blue }} />
          </View>
        </>
      )}
      {fase === 'esito' && (
        <>
          <Title size={36} style={{ marginTop: 24 }}>{ultimo ? 'In sintonia!' : 'Gusti diversi'}</Title>
          <BigButton label="Avanti" variant="orange" onPress={prossima} style={{ marginTop: 20 }} />
        </>
      )}
      {fase === 'fine' && (
        <>
          <Title size={64} style={{ marginTop: 24 }}>{Math.round((uguali / Math.max(coppie.length, 1)) * 100)}%</Title>
          <Body style={{ marginTop: 8 }}>di sintonia: {uguali} scelte uguali su {coppie.length}.</Body>
          <BigButton label="Rigioca" variant="orange" onPress={inizia} style={{ marginTop: 20 }} />
        </>
      )}
    </Gioco>
  );
}
