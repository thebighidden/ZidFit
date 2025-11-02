import { create } from 'zustand';

export const useChatStore = create((set, get) => ({
  // Chat data
  messages: [],
  isTyping: false,
  
  // Actions
  addMessage: (message) => {
    const newMessage = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...message
    };
    set((state) => ({ messages: [...state.messages, newMessage] }));
  },
  
  setIsTyping: (isTyping) => {
    set({ isTyping });
  },
  
  clearMessages: () => {
    set({ messages: [] });
  },
  
  // Quick actions
  addQuickAction: (action) => {
    const quickActions = {
      'form_tips': 'أعطيني نصائح للتمرين الصحيح 💪',
      'nutrition': 'شنو ناكل باش نزيد فالعضلات؟ 🥗',
      'rest_time': 'قداش نرتاح بين التمارين؟ ⏰'
    };
    
    const message = quickActions[action] || action;
    get().addMessage({ text: message, sender: 'user' });
  },
}));