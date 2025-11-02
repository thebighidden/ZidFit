# ZidFit - زيد فالقوة، زيد فالحماس 💪

A Moroccan AI-powered fitness and nutrition coach built with React Native and Expo.

## 🎯 Features

- 🏋️ **AI Workout Plans**: Generate personalized workout routines
- 🥗 **Smart Meal Plans**: Create nutrition plans with calorie tracking
- 🤖 **AI Coach Chat**: Interactive coaching in Darija and English
- 📊 **Progress Tracking**: Monitor streaks and fitness goals
- 🌙 **Dark Mode**: Beautiful dark theme optimized for fitness
- 💾 **Offline Storage**: All data stored locally

## 🛠 Tech Stack

- **Framework**: Expo SDK 54+ with React Native 0.81+
- **Language**: JavaScript
- **Navigation**: expo-router (file-based routing)
- **State Management**: Zustand
- **Data Fetching**: @tanstack/react-query
- **Lists**: @shopify/flash-list
- **Animations**: react-native-reanimated
- **Icons**: @expo/vector-icons
- **Storage**: @react-native-async-storage/async-storage
- **AI**: OpenAI API with streaming responses

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/ZidFit.git
cd ZidFit
```

2. **Install dependencies**:
```bash
npm install --legacy-peer-deps
```

3. **Set up environment**:
Create `.env` file:
```env
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
```

4. **Start the development server**:
```bash
npx expo start
```

5. **Run on device**:
- Scan QR code with Expo Go (Android) or Camera app (iOS)
- Or press `a` for Android emulator, `i` for iOS simulator

## 📱 Platform Support

- ✅ **iOS**: Compatible with Expo Go and native builds
- ✅ **Android**: Full support with Expo Go
- ✅ **Web**: Progressive web app support

## 🎨 App Structure

```
ZidFit/
├── app/                    # Expo Router pages
│   ├── _layout.js         # Root layout
│   ├── index.js           # Welcome screen
│   └── (tabs)/            # Tab navigation
│       ├── home.js        # Dashboard
│       ├── plans.js       # Workout & meal plans
│       ├── coach.js       # AI chat
│       └── profile.js     # User settings
├── components/            # Reusable components
├── store/                # Zustand stores
├── lib/                  # Utilities & API
└── constants/            # Colors & strings
```

## 🔧 Configuration

### OpenAI Setup
1. Get API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add to `.env` file
3. The app uses GPT-4 for generating workout plans and coaching

### Customization
- **Colors**: Edit `constants/colors.js`
- **Strings**: Update `constants/slogans.js` for Darija text
- **AI Prompts**: Modify `lib/openai.js`

## 🌍 Moroccan Features

- **Darija Integration**: UI text in Moroccan Arabic
- **Cultural Context**: Fitness advice tailored for Moroccan users
- **Bilingual Support**: Seamless Arabic/English switching
- **Local Preferences**: Moroccan food and exercise preferences

## 🚀 Deployment

### Expo Build
```bash
# Build for iOS
npx eas build --platform ios

# Build for Android
npx eas build --platform android

# Build for both
npx eas build --platform all
```

### Web Deployment
```bash
npx expo export:web
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for the Moroccan fitness community
- Powered by OpenAI for intelligent coaching
- Designed with love for Arabic/Darija speakers

---

**ZidFit** - Your AI fitness companion that speaks your language! 🇲🇦💪