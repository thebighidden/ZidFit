// User types
export interface UserProfile {
  height: number;
  weight: number;
  goal: 'muscle_gain' | 'fat_loss' | 'strength' | 'endurance';
  darkMode: boolean;
  streak: number;
  dailyProteinTarget: number;
}

// Workout types
export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface WorkoutDay {
  name: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  title: string;
  days: WorkoutDay[];
  createdAt: string;
}

// Meal types
export interface Meal {
  name: string;
  calories: number;
  protein: number;
  foods: string[];
}

export interface MealPlan {
  id: string;
  title: string;
  totalCalories: number;
  totalProtein: number;
  meals: Meal[];
  createdAt: string;
}

// Chat types
export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

// Store types
export interface UserStore extends UserProfile {
  setHeight: (height: number) => void;
  setWeight: (weight: number) => void;
  setGoal: (goal: UserProfile['goal']) => void;
  toggleDarkMode: () => void;
  incrementStreak: () => void;
  setDailyProteinTarget: (target: number) => void;
  resetAll: () => void;
  saveToStorage: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
}

export interface PlansStore {
  workoutPlans: WorkoutPlan[];
  mealPlans: MealPlan[];
  currentWorkoutPlan: WorkoutPlan | null;
  currentMealPlan: MealPlan | null;
  addWorkoutPlan: (plan: Omit<WorkoutPlan, 'id' | 'createdAt'>) => void;
  addMealPlan: (plan: Omit<MealPlan, 'id' | 'createdAt'>) => void;
  setCurrentWorkoutPlan: (plan: WorkoutPlan) => void;
  setCurrentMealPlan: (plan: MealPlan) => void;
  deleteWorkoutPlan: (planId: string) => void;
  deleteMealPlan: (planId: string) => void;
  saveToStorage: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
}

export interface ChatStore {
  messages: ChatMessage[];
  isTyping: boolean;
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  setIsTyping: (isTyping: boolean) => void;
  clearMessages: () => void;
  addQuickAction: (action: string) => void;
}