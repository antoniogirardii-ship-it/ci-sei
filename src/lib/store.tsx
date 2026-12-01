// Stato condiviso dell'app (per ora solo sul telefono; domani lo colleghiamo al server).
import { createContext, useContext, useState, type ReactNode } from 'react';

export type AvatarApp = { colore: string; faccia: 'sorriso' | 'occhiolino' | 'cool' | 'stupito' };

export type Profilo = {
  nome: string;
  nascita: string; // AAAA-MM-GG
  eta: number;
  minorenne: boolean; // 14-17: modalità protetta, niente contenuti 18+
  foto?: string; // foto dalla galleria
  avatar: AvatarApp; // usato se non c'è la foto
};

type Stato = {
  profilo: Profilo | null;
  setProfilo: (p: Profilo) => void;
  on: boolean;
  setOn: (v: boolean) => void;
  gruppo: string;
  setGruppo: (v: string) => void;
  proposta: { cosa: string; quando: string; dove: string } | null;
  setProposta: (p: Stato['proposta']) => void;
  giocatori: string[];
  setGiocatori: (g: string[]) => void;
};

const Ctx = createContext<Stato | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [profilo, setProfilo] = useState<Profilo | null>(null);
  const [on, setOn] = useState(true);
  const [gruppo, setGruppo] = useState('Crew del muretto');
  const [proposta, setProposta] = useState<Stato['proposta']>(null);
  const [giocatori, setGiocatori] = useState<string[]>(['Tu', 'Giulia', 'Luca', 'Marco']);
  return (
    <Ctx.Provider value={{ profilo, setProfilo, on, setOn, gruppo, setGruppo, proposta, setProposta, giocatori, setGiocatori }}>
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore fuori da StoreProvider');
  return v;
}

/** Età esatta da una data di nascita. */
export function calcolaEta(anno: number, mese: number, giorno: number, oggi = new Date()) {
  let eta = oggi.getFullYear() - anno;
  const m = oggi.getMonth() + 1;
  if (m < mese || (m === mese && oggi.getDate() < giorno)) eta--;
  return eta;
}

/** Controlla che la data esista davvero (niente 31 febbraio). */
export function dataValida(anno: number, mese: number, giorno: number) {
  const d = new Date(anno, mese - 1, giorno);
  return d.getFullYear() === anno && d.getMonth() === mese - 1 && d.getDate() === giorno && anno > 1900 && d <= new Date();
}
