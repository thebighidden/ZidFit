import React from 'react';
import { View, Text, StyleSheet, StatusBar, Platform } from 'react-native';

const PlansScreen: React.FC = React.memo(() => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#161819" />
      <View style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>Plans Screen</Text>
          <Text style={styles.subtitle}>خطط التمرين والغذاء</Text>
        </View>
      </View>
    </View>
  );
});

export default PlansScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#161819',
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 50 : 25,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F5F5F5',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E95F31',
    textAlign: 'center',
    fontWeight: '500',
  },
});