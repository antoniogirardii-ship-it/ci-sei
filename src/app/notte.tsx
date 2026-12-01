// Fine serata: "Tutti a casa. Bella serata."
import { View } from 'react-native';
import { router } from 'expo-router';
import { Screen, Title, Body, BigButton } from '@/components/ui';

export default function Notte() {
  return (
    <Screen>
      <View style={{ marginTop: 60 }}>
        <Title>{'Tutti a casa.\nBella serata.'}</Title>
        <Body style={{ fontSize: 16, marginTop: 12 }}>La crew lo sa già, non devi scrivere niente.</Body>
      </View>
      <BigButton label="Buonanotte" onPress={() => router.replace('/')} style={{ marginTop: 'auto' }} />
    </Screen>
  );
}
