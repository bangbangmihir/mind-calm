# Mac Setup Guide

This guide covers running Mind Traffic on macOS with iOS Simulator and Android Emulator.

## Prerequisites

### General
- Node.js 18+ (`node -v`)
- npm or yarn

### For iOS Simulator
- macOS (required)
- Xcode (from Mac App Store)
- Xcode Command Line Tools: `xcode-select --install`
- iOS Simulator (included with Xcode)

### For Android Emulator
- Android Studio
- Android SDK
- ADB (`adb version` to verify)

## Installation

```bash
cd mind-traffic

# Install dependencies
npm install

# Install iOS pods (if using development client)
cd ios && pod install && cd ..
```

## Running the App

### Option 1: Expo Go (Fastest)

```bash
npm start
```

Then:
- **iOS Simulator**: Press `i`
- **Android Emulator**: Press `a`
- **Physical Device**: Scan QR code with Expo Go app

### Option 2: Development Build

For full native functionality (notifications may require this):

```bash
# iOS
npx expo run:ios

# Android
npx expo run:android
```

## Testing Notifications

### iOS Simulator
- Notifications work in simulator
- Grant permission when prompted
- Background notifications require physical device for full testing

### Android Emulator
- Use API level 26+ for notification channels
- Grant notification permission in Settings > Apps > Mind Traffic

## Troubleshooting

### "Unable to load script"
```bash
npx expo start --clear
```

### iOS Simulator not found
```bash
# List available simulators
xcrun simctl list devices

# Boot a specific simulator
xcrun simctl boot "iPhone 15"
```

### Android Emulator not starting
```bash
# Start emulator manually
emulator -avd YOUR_AVD_NAME

# Then run app
npm run android
```

## Testing Checklist

1. ✅ App launches without errors
2. ✅ Settings screen opens
3. ✅ Sound picker works
4. ✅ "Start Session" triggers meditation
5. ✅ 60-second timer counts down
6. ✅ Audio plays (if not in quiet mode)
7. ✅ Session ends automatically
