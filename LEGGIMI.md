# Ci sei? — progetto dell'app (versione 0.1)

App per iPhone e Android fatta con Expo (React Native). Lo stesso codice diventa l'IPA per iPhone e l'APK/AAB per Android.

## Cosa c'è già

- **Registrazione**: nome, data di nascita (sotto i 14 anni non si entra; 14-17 = modalità protetta), foto profilo dalla galleria oppure avatar creato nell'app (colore + espressione).
- **Home**: "Stasera ci sei?", Ci sto / Nel chill, la crew a bolle, il tuo avatar al centro.
- **Proponi**: che si fa (Si esce, Da me, Giretto, Scrivi tu), quando, dove → "Fallo sapere alla crew".
- **Uscita live** e **Tutti a casa**.
- **Si gioca**: catalogo in gruppo / in coppia con le icone. Giocabili: **Obbligo o verità** (versione per tutti), **Il dado della serata**, **Sfide della serata** (segnapunti). Gli altri sono segnati "in arrivo".
- **Suono e vibrazione firma**: le tre bolle che salgono ("Ci sei?") e le due che scendono ("Ci sto!").

Per ora i dati (crew, proposte) sono di esempio e restano sul telefono.

## Prossimi passi (domani)

1. Server con Supabase: account veri, crew vere, inviti con link, proposte che arrivano agli amici.
2. Notifiche push con il suono "Ci sei?".
3. Posizione durante l'uscita e "Sono a casa" automatico.
4. Mappa con locali e segnalini.
5. Altri giochi: L'impostore (un telefono a testa), Chi è più probabile, Non ho mai.
6. Dopo: widget, Live Activity / Dynamic Island, Apple Watch (richiedono parti native).

## Cosa serve per avere l'IPA

1. **Apple Developer Program** (99 $/anno) a nome tuo o della società: senza questo nessuna app va su iPhone fuori dal simulatore.
2. **Account Expo** gratuito (expo.dev).
3. Da un computer con Node installato, nella cartella del progetto:
   - `npm install`
   - `npx eas-cli@latest login`
   - `npx eas-cli@latest build -p ios --profile preview` → crea l'IPA da installare sui tuoi iPhone di prova
   - per TestFlight / App Store: `npx eas-cli@latest build -p ios --profile production` e poi `npx eas-cli@latest submit -p ios`

Il build avviene sui server di Expo: non serve Xcode.

## IPA di prova gratis (come Quadrante: GitHub + Sideloadly)

1. Su GitHub, scheda **Actions** → "IPA di prova (non firmato)" → **Run workflow**.
2. Dopo circa 15-20 minuti l'IPA `CiSei-prova.ipa` è nel ramo **ipa** del repository (e tra gli artifact del run).
3. Con **Sideloadly** (sideloadly.io): colleghi l'iPhone, trascini l'IPA, inserisci il tuo ID Apple, Start.
4. Sull'iPhone: Impostazioni › Generali › VPN e gestione dispositivi → il tuo ID Apple → Autorizza.

Con l'ID Apple gratuito l'app va reinstallata ogni 7 giorni e le notifiche push dal server non funzionano: per quelle serve l'Apple Developer Program.

## Provarla subito sul telefono (senza IPA)

Con l'app **Expo Go** sull'iPhone: nella cartella del progetto `npm install` e poi `npx expo start`, inquadri il QR col telefono.
