// Suoni e vibrazioni firma dell'app: la "domanda" (tre bolle che salgono)
// e la "risposta" (due bolle che scendono).
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';

let domanda: AudioPlayer | null = null;
let risposta: AudioPlayer | null = null;

export async function initFeedback() {
  try {
    await setAudioModeAsync({ playsInSilentMode: false });
    domanda = createAudioPlayer(require('../../assets/sounds/ci-sei.wav'));
    risposta = createAudioPlayer(require('../../assets/sounds/ci-sto.wav'));
  } catch {
    // Se l'audio non parte, l'app funziona lo stesso: restano le vibrazioni.
  }
}

function play(p: AudioPlayer | null) {
  if (!p) return;
  try {
    p.seekTo(0);
    p.play();
  } catch {}
}

/** Qualcuno propone un'uscita o un gioco: "Ci sei?" */
export function suonoDomanda() {
  play(domanda);
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), 110);
  setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 220);
}

/** Qualcuno risponde "Ci sto!" */
export function suonoRisposta() {
  play(risposta);
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

/** Tocco leggero per i bottoni normali */
export function tocco() {
  Haptics.selectionAsync();
}
