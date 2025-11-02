import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const usePlansStore = create((set, get) => ({
  // Plans data
  workoutPlans: [],
  mealPlans: [],
  currentWorkoutPlan: null,
  currentMealPlan: null,
  
  // Actions
  addWorkoutPlan: (plan) => {
    const newPlan = { ...plan, id: Date.now().toString(), createdAt: new Date().toISOString() };
    set((state) => ({ 
      workoutPlans: [...state.workoutPlans, newPlan],
      currentWorkoutPlan: newPlan 
    }));
    get().saveToStorage();
  },
  
  addMealPlan: (plan) => {
    const newPlan = { ...plan, id: Date.now().toString(), createdAt: new Date().toISOString() };
    set((state) => ({ 
      mealPlans: [...state.mealPlans, newPlan],
      currentMealPlan: newPlan 
    }));
    get().saveToStorage();
  },
  
  setCurrentWorkoutPlan: (plan) => {
    set({ currentWorkoutPlan: plan });
    get().saveToStorage();
  },
  
  setCurrentMealPlan: (plan) => {
    set({ currentMealPlan: plan });
    get().saveToStorage();
  },
  
  deleteWorkoutPlan: (planId) => {
    set((state) => ({
      workoutPlans: state.workoutPlans.filter(plan => plan.id !== planId),
      currentWorkoutPlan: state.currentWorkoutPlan?.id === planId ? null : state.currentWorkoutPlan
    }));
    get().saveToStorage();
  },
  
  deleteMealPlan: (planId) => {
    set((state) => ({
      mealPlans: state.mealPlans.filter(plan => plan.id !== planId),
      currentMealPlan: state.currentMealPlan?.id === planId ? null : state.currentMealPlan
    }));
    get().saveToStorage();
  },
  
  // Persistence
  saveToStorage: async () => {
    try {
      const state = get();
      await AsyncStorage.setItem('plans', JSON.stringify({
        workoutPlans: state.workoutPlans,
        mealPlans: state.mealPlans,
        currentWorkoutPlan: state.currentWorkoutPlan,
        currentMealPlan: state.currentMealPlan,
      }));
    } catch (error) {
      console.error('Failed to save plans:', error);
    }
  },
  
  loadFromStorage: async () => {
    try {
      const stored = await AsyncStorage.getItem('plans');
      if (stored) {
        const data = JSON.parse(stored);
        set(data);
      }
    } catch (error) {
      console.error('Failed to load plans:', error);
    }
  },
}));