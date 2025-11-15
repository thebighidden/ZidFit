import React from 'react';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';

export default function WelcomeScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="fitness" size={48} color="white" />
          </View>
          
          <Text style={styles.title}>ZidFit</Text>
          <Text style={styles.subtitle}>زيد فالقوة، زيد فالحماس 💪</Text>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.description}>
            مدربك الشخصي للياقة والتغذية{'\n'}
            Your AI-powered fitness & nutrition coach
          </Text>
          
          <TouchableOpacity
            onPress={() => router.replace('/(tabs)/home')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              ابدأ رحلتك • Start Your Journey
            </Text>
          </TouchableOpacity>
          
          <Text style={styles.tagline}>
            Train smarter, eat better, get stronger
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  iconContainer: {
    width: 96,
    height: 96,
    backgroundColor: colors.primary,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    color: colors.primary,
    textAlign: 'center',
    fontWeight: '500',
  },
  footer: {
    width: '100%',
  },
  description: {
    color: colors.text,
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 32,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tagline: {
    color: colors.gray,
    textAlign: 'center',
    fontSize: 14,
  },
});