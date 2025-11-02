import React from 'react';
import { View, Text } from 'react-native';

export const MacrosBar = ({ current, target, label, color = '#3CE37C' }) => {
  const percentage = Math.round((current / target) * 100);
  const progressWidth = Math.min(current / target, 1) * 100;
  
  return (
    <View className="mb-4">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-text text-sm font-medium">{label}</Text>
        <Text className="text-gray-400 text-sm">
          {current}g / {target}g ({percentage}%)
        </Text>
      </View>
      
      <View className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <View 
          style={{ 
            width: `${progressWidth}%`, 
            backgroundColor: color,
            height: '100%',
            borderRadius: 9999 
          }}
        />
      </View>
    </View>
  );
};