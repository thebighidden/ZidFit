import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';

export default function TabLayout(): React.JSX.Element {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#161819',
            borderTopColor: '#2B2C2E',
          },
          tabBarActiveTintColor: '#E95F31',
          tabBarInactiveTintColor: '#8E8E93',
        }}
      >
        <Tabs.Screen 
          name="home" 
          options={{ 
            title: 'Home',
            tabBarLabel: 'Home'
          }} 
        />
        <Tabs.Screen 
          name="plans" 
          options={{ 
            title: 'Plans',
            tabBarLabel: 'Plans'
          }} 
        />
        <Tabs.Screen 
          name="coach" 
          options={{ 
            title: 'Coach',
            tabBarLabel: 'Coach'
          }} 
        />
        <Tabs.Screen 
          name="profile" 
          options={{ 
            title: 'Profile',
            tabBarLabel: 'Profile'
          }} 
        />
      </Tabs>
    </View>
  );
}