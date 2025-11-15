import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CoachScreen(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>AI Coach</Text>
        <Text style={styles.subtitle}>المدرب الذكي 🤖</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#161819',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F5F5F5',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#E95F31',
    textAlign: 'center',
  },
});