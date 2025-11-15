import { WorkoutPlan, MealPlan } from '../types';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
const OPENAI_BASE_URL = 'https://api.openai.com/v1';

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// Validate JSON schema for workout plans
const validateWorkoutPlan = (data: any): data is Omit<WorkoutPlan, 'id' | 'createdAt'> => {
  return data && 
    Array.isArray(data.days) && 
    data.days.length > 0 &&
    data.days.every(day => day.name && Array.isArray(day.exercises));
};

// Validate JSON schema for meal plans
const validateMealPlan = (data: any): data is Omit<MealPlan, 'id' | 'createdAt'> => {
  return data && 
    Array.isArray(data.meals) && 
    data.meals.length > 0 &&
    data.meals.every(meal => meal.name && meal.calories);
};

// Repair JSON by asking OpenAI to fix it
const repairJSON = async (brokenJSON: string): Promise<any> => {
  try {
    const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{
          role: 'user',
          content: `Fix this broken JSON and return only valid JSON: ${brokenJSON}`
        }],
        max_tokens: 1000,
      }),
    });

    const result = await response.json();
    return JSON.parse(result.choices[0].message.content);
  } catch (error) {
    throw new Error('سمح ليا، عاود جرب من جديد 🔁');
  }
};

export const generateWorkoutPlan = async (
  level: string,
  days: string,
  goal: string
): Promise<Omit<WorkoutPlan, 'id' | 'createdAt'>> => {
  try {
    const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{
          role: 'system',
          content: 'You are a Moroccan fitness coach. Create workout plans in JSON format only. Respond in Darija when possible.'
        }, {
          role: 'user',
          content: `Create a ${days}-day workout plan for ${level} level with goal: ${goal}. Return strict JSON format:
          {
            "title": "خطة التمرين",
            "days": [
              {
                "name": "يوم الصدر والكتف",
                "exercises": [
                  {"name": "ضغط البنش", "sets": 3, "reps": "8-12", "rest": "60s"},
                  {"name": "ضغط الكتف", "sets": 3, "reps": "10-15", "rest": "45s"}
                ]
              }
            ]
          }`
        }],
        max_tokens: 1500,
      }),
    });

    const result = await response.json();
    let data = JSON.parse(result.choices[0].message.content);
    
    if (!validateWorkoutPlan(data)) {
      // Try to repair once
      data = await repairJSON(result.choices[0].message.content);
      if (!validateWorkoutPlan(data)) {
        throw new Error('Invalid workout plan format');
      }
    }
    
    return data;
  } catch (error) {
    throw new Error('سمح ليا، عاود جرب من جديد 🔁');
  }
};

export const generateMealPlan = async (
  calories: string,
  proteinTarget: string
): Promise<Omit<MealPlan, 'id' | 'createdAt'>> => {
  try {
    const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [{
          role: 'system',
          content: 'You are a Moroccan nutrition coach. Create meal plans in JSON format. Use Moroccan/Arabic food names when possible.'
        }, {
          role: 'user',
          content: `Create a daily meal plan with ${calories} calories and ${proteinTarget}g protein. Return strict JSON:
          {
            "title": "خطة الأكل اليومية",
            "totalCalories": ${calories},
            "totalProtein": ${proteinTarget},
            "meals": [
              {"name": "الفطور", "calories": 400, "protein": 25, "foods": ["بيض مسلوق", "خبز كامل"]},
              {"name": "الغداء", "calories": 500, "protein": 35, "foods": ["دجاج مشوي", "أرز"]},
              {"name": "العشاء", "calories": 300, "protein": 20, "foods": ["سمك", "خضار"]}
            ]
          }`
        }],
        max_tokens: 1000,
      }),
    });

    const result = await response.json();
    let data = JSON.parse(result.choices[0].message.content);
    
    if (!validateMealPlan(data)) {
      data = await repairJSON(result.choices[0].message.content);
      if (!validateMealPlan(data)) {
        throw new Error('Invalid meal plan format');
      }
    }
    
    return data;
  } catch (error) {
    throw new Error('سمح ليا، عاود جرب من جديد 🔁');
  }
};

export const coachChat = async function* (messages: OpenAIMessage[]): AsyncGenerator<string, void, unknown> {
  try {
    const response = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are ZidFit, a Moroccan AI fitness coach. Respond in Darija (Moroccan Arabic) mixed with English. Keep responses short, actionable, and motivating. Use emojis. Focus on fitness, nutrition, and motivation.'
          },
          ...messages
        ],
        stream: true,
        max_tokens: 200,
      }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') return;
          
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              yield content;
            }
          } catch (e) {
            // Skip invalid JSON chunks
          }
        }
      }
    }
  } catch (error) {
    yield 'سمح ليا، ما فهمتش السؤال، عاود جرب 🔁';
  }
};