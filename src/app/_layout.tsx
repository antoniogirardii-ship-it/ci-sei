import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { BricolageGrotesque_600SemiBold, BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { StoreProvider } from '@/lib/store';
import { initFeedback } from '@/lib/feedback';
import { colors } from '@/theme';

export default function RootLayout() {
  const [loaded] = useFonts({ BricolageGrotesque_600SemiBold, BricolageGrotesque_800ExtraBold, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  useEffect(() => { initFeedback(); }, []);
  if (!loaded) return null;
  return (
    <StoreProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="proponi" options={{ presentation: 'modal' }} />
      </Stack>
    </StoreProvider>
  );
}
