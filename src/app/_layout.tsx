import { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { BricolageGrotesque_600SemiBold, BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { StoreProvider } from '@/lib/store';
import { initFeedback } from '@/lib/feedback';
import { colors } from '@/theme';
import Intro from '@/components/Intro';

// La schermata nativa resta (scura, vuota) finché i font non sono pronti:
// poi parte l'animazione di avvio.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [loaded] = useFonts({ BricolageGrotesque_600SemiBold, BricolageGrotesque_800ExtraBold, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  const [intro, setIntro] = useState(true);
  useEffect(() => { initFeedback(); }, []);
  if (!loaded) return null;
  return (
    <StoreProvider>
      <StatusBar style={intro ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="proponi" options={{ presentation: 'modal' }} />
      </Stack>
      {intro && <Intro onFine={() => setIntro(false)} />}
    </StoreProvider>
  );
}
