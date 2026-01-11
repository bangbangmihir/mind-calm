# Platform Limitations & Compliance

This document explains iOS and Android restrictions on background behavior and how Mind Traffic complies with platform policies.

## The Core Challenge

> **Both iOS and Android prohibit arbitrary background audio playback at exact times without user interaction.**

This is by design to:
- Preserve battery life
- Respect user attention
- Prevent malicious behavior

## How We Comply

| Requirement | Our Approach |
|-------------|--------------|
| Audio at scheduled times | **Local notifications** trigger user to open app, then audio plays |
| Exact timing | Pre-schedule notifications (±1-2 min variance acceptable) |
| Background audio | NOT used — audio only plays when app is in foreground |
| User interaction | Required — tapping notification opens app and starts session |

## Platform-Specific Behavior

### iOS

| Feature | Behavior |
|---------|----------|
| **Notifications** | Delivered reliably if permission granted |
| **Silent Mode** | Audio respects the ring/silent switch |
| **Background** | App cannot play audio in background |
| **Timing** | iOS may batch notifications to optimize battery |

**Key Limitation**: When iPhone is in Silent mode (physical switch), no audio will play. This is expected behavior — we do NOT bypass the silent switch.

### Android

| Feature | Behavior |
|---------|----------|
| **Notifications** | Use high-priority for timely delivery |
| **Doze Mode** | May delay notifications when device is idle |
| **Volume** | Respects system media volume |
| **Background** | Cannot reliably trigger audio playback |

**Exact Alarms**: Android has `AlarmManager.setExactAndAllowWhileIdle()` for exact timing, but:
- Requires `SCHEDULE_EXACT_ALARM` permission (user must grant in settings on Android 12+)
- Still cannot autoplay audio without user interaction
- Expo managed workflow doesn't expose AlarmManager directly

## What Users Experience

### Happy Path
1. **Phone receives notification** at scheduled time (±1-2 min)
2. **User taps notification** → App opens
3. **Meditation session starts immediately** with audio and countdown
4. **60 seconds later** → Session ends automatically

### Edge Cases

| Scenario | Behavior |
|----------|----------|
| App already open at scheduled time | Session auto-starts if within ±2 min window |
| User opens app manually near scheduled time | Session auto-starts if within ±2 min window |
| Notification permission denied | Banner shown in app with link to settings |
| Silent mode enabled (iOS) | Visual session only, no audio |
| Do Not Disturb enabled | Notifications may be silenced (OS behavior) |

## Why Not Background Audio?

Apps CAN request background audio mode for:
- Music streaming (continuous playback)
- Navigation (turn-by-turn directions)
- VoIP calls (active call in progress)

But NOT for:
- Playing audio at arbitrary future times without user action
- "Scheduling" audio to play when app is not in use

Apple and Google specifically prevent this pattern to:
- Avoid unwanted audio interruptions
- Preserve battery
- Give users control

## Our Philosophy

**We work WITH the platform, not against it.**

Rather than fighting OS restrictions with hacky workarounds that may:
- Be rejected from app stores
- Break with OS updates
- Drain battery unexpectedly

We embrace the limitation:
- Notifications are the appropriate pattern for scheduled reminders
- User interaction (tap) is the right trigger for a meditation experience
- The brief delay to tap is itself a mindful moment
