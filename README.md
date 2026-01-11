# Mind Traffic / Silence Bell

**Traffic control for the mind** — A minimalist meditation app that gently brings you back to stillness through scheduled audio cues.

## Quick Start

```bash
# Install dependencies
npm install

# Start development
npm start
```

Then press:
- `i` for iOS Simulator
- `a` for Android Emulator
- Scan QR code with Expo Go for physical device

## Audio Files

Place your meditation audio files in `assets/audio/`:
- `tibetan_bowl.mp3` — Default sound (Tibetan singing bowl)
- `gentle_chime.mp3` — Soft chime sound
- `soft_bell.mp3` — Light bell sound

**Requirements:**
- MP3 format recommended
- Duration: 10-30 seconds (will loop for 60 seconds total)
- Avoid overly loud files (respects system volume)

## Project Structure

```
mind-traffic/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root navigation
│   ├── index.tsx           # Home screen
│   └── settings.tsx        # Settings screen
├── components/             # UI components
├── services/               # Notification, audio, storage
├── constants/              # Schedule, sounds, theme
├── hooks/                  # React hooks
├── types/                  # TypeScript definitions
└── assets/audio/           # Meditation sounds
```

## Features

- ✅ 8 daily scheduled meditation cues
- ✅ 60-second meditation sessions with countdown
- ✅ 3 bundled sound options
- ✅ Quiet mode (visual only)
- ✅ Notification permission handling
- ✅ Duplicate trigger prevention
- ✅ Auto-session start on app open (within ±2 min of scheduled time)
