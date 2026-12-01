// L'impostore: tutti hanno la stessa parola tranne uno. Si passa il telefono per vedere la propria.
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Title, Body, BigButton, Chip } from '@/components/ui';
import { Gioco, Intro, Orologio, Classifica, useGiocatori, useLivelli, useTimer } from '@/components/gioco';
import { suonoDomanda, suonoRisposta, tocco } from '@/lib/feedback';
import { colors, fonts } from '@/theme';

const CATEGORIE: Record<string, string[]> = {
  Posti: ['Spiaggia', 'Pizzeria', 'Palestra', 'Scuola', 'Aeroporto', 'Cinema', 'Ospedale', 'Discoteca', 'Supermercato', 'Stadio'],
  Cibo: ['Lasagna', 'Gelato', 'Sushi', 'Panzerotto', 'Burger', 'Orecchiette', 'Tiramisù', 'Kebab', 'Patatine', 'Cornetto'],
  Oggetti: ['Ombrello', 'Chitarra', 'Telecomando', 'Zaino', 'Specchio', 'Bicicletta', 'Cuffie', 'Orologio', 'Candela', 'Pallone'],
  Lavori: ['Pompiere', 'Barbiere', 'Dentista', 'Pilota', 'Cuoco', 'Meccanico', 'Maestro', 'Youtuber', 'Poliziotto', 'Contadino'],
  Animali: ['Delfino', 'Giraffa', 'Pinguino', 'Leone', 'Formica', 'Polpo', 'Cavallo', 'Pappagallo', 'Coccodrillo', 'Gufo'],
};
const CATEGORIE_ADULTI: Record<string, string[]> = {
  'Al bar': ['Spritz', 'Barista', 'Scontrino', 'Bancone', 'Happy hour', 'Brindisi', 'Ghiaccio', 'Cannuccia', 'Tavolino', 'DJ set'],
};

type Fase = 'intro' | 'rivela' | 'discuti' | 'vota' | 'esito';

export default function Impostore() {
  const lv = useLivelli(['tutti', 'adulti']);
  const { nomi } = useGiocatori();
  const cats = lv.livello === 'adulti' ? { ...CATEGORIE, ...CATEGORIE_ADULTI } : CATEGORIE;
  const [categoria, setCategoria] = useState('Posti');
  const [fase, setFase] = useState<Fase>('intro');
  const [parola, setParola] = useState('');
  const [impostore, setImpostore] = useState(0);
  const [chi, setChi] = useState(0);
  const [visibile, setVisibile] = useState(false);
  const [accusato, setAccusato] = useState<number | null>(null);
  const [primo, setPrimo] = useState(0);
  const [punti, setPunti] = useState<Record<string, number>>({});
  const timer = useTimer(120, () => setFase('vota'));

  const nuovoRound = () => {
    const lista = cats[categoria] ?? CATEGORIE.Posti;
    setParola(lista[Math.floor(Math.random() * lista.length)]);
    setImpostore(Math.floor(Math.random() * nomi.length));
    setChi(0); setVisibile(false); setAccusato(null);
    if (!Object.keys(punti).length) setPunti(Object.fromEntries(nomi.map((n) => [n, 0])));
    setFase('rivela');
  };
  const passa = () => {
    tocco();
    setVisibile(false);
    if (chi + 1 < nomi.length) setChi(chi + 1);
    else { setPrimo(Math.floor(Math.random() * nomi.length)); setFase('discuti'); timer.avvia(); suonoDomanda(); }
  };
  const vota = (i: number) => {
    setAccusato(i);
    const scoperto = i === impostore;
    const p = { ...punti };
    if (scoperto) nomi.forEach((n, j) => { if (j !== impostore) p[n] = (p[n] ?? 0) + 1; });
    else p[nomi[impostore]] = (p[nomi[impostore]] ?? 0) + 2;
    setPunti(p);
    suonoRisposta();
    setFase('esito');
  };

  if (fase === 'intro') {
    return (
      <Intro titolo="L'impostore" livelli={lv} min={3} onStart={nuovoRound}
        regole="Il telefono passa di mano: tutti vedono la stessa parola, tranne l'impostore. Poi a turno dite una parola collegata, senza essere troppo chiari. Alla fine votate chi bluffa."
        extra={
          <View style={{ marginTop: 18 }}>
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink, marginBottom: 10 }}>Categoria</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {Object.keys(cats).map((c) => <Chip key={c} label={c} on={categoria === c} onPress={() => setCategoria(c)} />)}
            </View>
          </View>
        } />
    );
  }

  return (
    <Gioco titolo="L'impostore" livello={lv.livello} dark scroll>
      {fase === 'rivela' && (
        <>
          <Title size={32} color={colors.white} style={{ marginTop: 24 }}>Passa il telefono a {nomi[chi]}</Title>
          <Body style={{ color: '#C9CBD8', marginTop: 8 }}>Solo {nomi[chi]} deve guardare.</Body>
          <Pressable accessibilityRole="button" onPress={() => { tocco(); setVisibile(true); }}
            style={{ marginTop: 24, height: 220, borderRadius: 30, backgroundColor: visibile ? colors.orange : colors.nightCard, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            {visibile ? (
              chi === impostore ? (
                <>
                  <Text style={{ fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink }}>SEI L'IMPOSTORE</Text>
                  <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textAlign: 'center', marginTop: 6 }}>Bluffa! Categoria: {categoria}</Text>
                </>
              ) : (
                <>
                  <Text style={{ fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink }}>LA TUA PAROLA</Text>
                  <Text style={{ fontFamily: fonts.display, fontSize: 44, color: colors.ink, marginTop: 6 }}>{parola}</Text>
                </>
              )
            ) : (
              <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.white }}>Tocca per vedere</Text>
            )}
          </Pressable>
          {visibile && <BigButton label={chi + 1 < nomi.length ? 'Nascondi e passa' : 'Nascondi e iniziamo'} variant="white" onPress={passa} style={{ marginTop: 16 }} />}
        </>
      )}

      {fase === 'discuti' && (
        <>
          <Title size={32} color={colors.white} style={{ marginTop: 24 }}>Una parola a testa</Title>
          <Body style={{ color: '#C9CBD8', marginTop: 8 }}>Inizia {nomi[primo]}, poi in senso orario. Due giri, poi si vota.</Body>
          <Orologio resto={timer.resto} colore={colors.white} />
          <BigButton label="Votiamo adesso" variant="orange" onPress={() => { timer.ferma(); setFase('vota'); }} style={{ marginTop: 16 }} />
        </>
      )}

      {fase === 'vota' && (
        <>
          <Title size={32} color={colors.white} style={{ marginTop: 24 }}>Chi è l'impostore?</Title>
          <Body style={{ color: '#C9CBD8', marginTop: 8 }}>Mettetevi d'accordo e toccate il nome.</Body>
          <View style={{ gap: 8, marginTop: 16 }}>
            {nomi.map((n, i) => <BigButton key={n} label={n} variant="white" onPress={() => vota(i)} />)}
          </View>
        </>
      )}

      {fase === 'esito' && (
        <>
          <Title size={32} color={colors.white} style={{ marginTop: 24 }}>
            {accusato === impostore ? 'Preso!' : `L'impostore l'ha fatta franca`}
          </Title>
          <Body style={{ color: '#C9CBD8', marginTop: 8 }}>
            L'impostore era {nomi[impostore]}. La parola era «{parola}».
          </Body>
          <View style={{ backgroundColor: colors.bg, borderRadius: 24, padding: 14, marginTop: 16 }}>
            <Classifica punti={punti} />
          </View>
          <BigButton label="Altro round" variant="orange" onPress={nuovoRound} style={{ marginTop: 16 }} />
        </>
      )}
    </Gioco>
  );
}
