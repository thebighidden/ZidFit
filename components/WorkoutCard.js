import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const WorkoutCard = ({ plan, onPress, onDelete }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="bg-card rounded-2xl p-4 mb-3 border border-gray-800"
    >
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-text text-lg font-bold flex-1">{plan.title}</Text>
        <TouchableOpacity onPress={onDelete} className="ml-2">
          <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
        </TouchableOpacity>
      </View>
      
      <Text className="text-gray-400 text-sm mb-3">
        {plan.days?.length} أيام • {new Date(plan.createdAt).toLocaleDateString('ar-MA')}
      </Text>
      
      <View className="space-y-2">
        {plan.days?.slice(0, 2).map((day, index) => (
          <View key={index} className="flex-row items-center">
            <View className="w-2 h-2 bg-primary rounded-full mr-2" />
            <Text className="text-text text-sm">{day.name}</Text>
          </View>
        ))}
        {plan.days?.length > 2 && (
          <Text className="text-gray-400 text-xs">+{plan.days.length - 2} أيام أخرى</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};