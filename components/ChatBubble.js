import React from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export const ChatBubble = ({ message, isUser }) => {
  return (
    <Animated.View 
      entering={FadeInUp.delay(100)}
      className={`mb-4 ${isUser ? 'items-end' : 'items-start'}`}
    >
      <View 
        className={`max-w-[80%] p-3 rounded-2xl ${
          isUser 
            ? 'bg-primary rounded-br-md' 
            : 'bg-card rounded-bl-md'
        }`}
      >
        <Text className={`text-sm ${isUser ? 'text-white' : 'text-text'}`}>
          {message.text}
        </Text>
        <Text className={`text-xs mt-1 ${isUser ? 'text-orange-200' : 'text-gray-400'}`}>
          {new Date(message.timestamp).toLocaleTimeString('ar-MA', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </Text>
      </View>
    </Animated.View>
  );
};