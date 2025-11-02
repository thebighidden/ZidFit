import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useUserStore = create((set, get) => ({
  // User profile data
  height: 170,
  weight: 70,
  goal: 'muscle_gain',
  darkMode: true,
  streak: 0,
  dailyProteinTarget: 120,
  
  // Actions
  setHeight: (height) => {
    set({ height });
    get().saveToStorage();
  },
  
  setWeight: (weight) => {
    set({ weight });
    get().saveToStorage();
  },
  
  setGoal: (goal) => {
    set({ goal });
    get().saveToStorage();
  },
  
  toggleDarkMode: () => {
    set((state) => ({ darkMode: !state.darkMode }));
    get().saveToStorage();
  },
  
  incrementStreak: () => {
    set((state) => ({ streak: state.streak + 1 }));
    get().saveToStorage();
  },
  
  setDailyProteinTarget: (target) => {
    set({ dailyProteinTarget: target });
    get().saveToStorage();
  },
  
  resetAll: () => {
    set({
      height: 170,
      weight: 70,
      goal: 'muscle_gain',
      darkMode: true,
      streak: 0,
      dailyProteinTarget: 120,
    });
    get().saveToStorage();
  },
  
  // Persistence
  saveToStorage: async () => {
    try {
      const state = get();
      await AsyncStorage.setItem('userProfile', JSON.stringify({
        height: state.height,
        weight: state.weight,
        goal: state.goal,
        darkMode: state.darkMode,
        streak: state.streak,
        dailyProteinTarget: state.dailyProteinTarget,
      }));
    } catch (error) {
      console.error('Failed to save user profile:', error);
    }
  },
  
  loadFromStorage: async () => {
    try {
      const stored = await AsyncStorage.getItem('userProfile');
      if (stored) {
        const data = JSON.parse(stored);
        set(data);
      }
    } catch (error) {
      console.error('Failed to load user profile:', error);
    }
  },
}));