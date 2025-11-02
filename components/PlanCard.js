import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const PlanCard = ({ plan, onPress, onDelete, type = 'workout' }) => {
  const isWorkout = type === 'workout';
  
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
        {isWorkout 
          ? `${plan.days?.length} أيام • ${new Date(plan.createdAt).toLocaleDateString('ar-MA')}`
          : `${plan.totalCalories} سعرة • ${plan.totalProtein}g بروتين`
        }
      </Text>
      
      <View className="space-y-2">
        {isWorkout ? (
          plan.days?.slice(0, 2).map((day, index) => (
            <View key={index} className="flex-row items-center">
              <View className="w-2 h-2 bg-primary rounded-full mr-2" />
              <Text className="text-text text-sm">{day.name}</Text>
            </View>
          ))
        ) : (
          plan.meals?.slice(0, 2).map((meal, index) => (
            <View key={index} className="flex-row items-center">
              <View className="w-2 h-2 bg-success rounded-full mr-2" />
              <Text className="text-text text-sm">{meal.name} - {meal.calories} سعرة</Text>
            </View>
          ))
        )}
        
        {((isWorkout && plan.days?.length > 2) || (!isWorkout && plan.meals?.length > 2)) && (
          <Text className="text-gray-400 text-xs">
            +{(isWorkout ? plan.days?.length : plan.meals?.length) - 2} {isWorkout ? 'أيام' : 'وجبات'} أخرى
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};