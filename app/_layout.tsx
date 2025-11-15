import React from 'react';
import { View } from 'react-native';
import { Slot } from 'expo-router';

export default function RootLayout(): React.JSX.Element {
  return (
    <View style={{ flex: 1 }}>
      <Slot />
    </View>
  );
}