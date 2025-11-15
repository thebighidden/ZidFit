import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Platform } from 'react-native';
import { router } from 'expo-router';

const HomeScreen: React.FC = React.memo(() => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#161819" />
      <View style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>ZidFit Home</Text>
          <Text style={styles.subtitle}>زيد فالقوة، زيد فالحماس 💪</Text>
          
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/plans')}
            style={styles.button}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Go to Plans</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/coach')}
            style={styles.button}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Talk to Coach</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});

export default HomeScreen;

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
    fontSize: 32,
    fontWeight: '700',
    color: '#F5F5F5',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#E95F31',
    marginBottom: 40,
    textAlign: 'center',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#E95F31',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});