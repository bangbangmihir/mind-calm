# Test Plan

Manual and automated test cases for Mind Traffic app.

## Test Environment Setup

1. Add audio files to `assets/audio/` (see `assets/audio/README.md`)
2. Run `npm install`
3. Start app with `npm start`
4. Open on iOS Simulator (`i`) or Android Emulator (`a`)

---

## Automated Tests

### Unit Tests (Jest)

```bash
npm test
```

| Test File | Coverage |
|-----------|----------|
| `schedule.test.ts` | `findNearestSlot()`, `isWithinTriggerWindow()`, `getSlotDateKey()` |
| `StorageService.test.ts` | Settings persistence, slot triggering |

---

## Manual Test Cases

### TC-01: Notification Permission Request

**Precondition**: Fresh app install or permission reset

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open app | Permission banner shows "Enable notifications" |
| 2 | Tap "Enable" button | OS permission dialog appears |
| 3 | Grant permission | Banner changes to "✓ Notifications enabled" |

---

### TC-02: Notification Scheduling

**Precondition**: Permission granted

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Settings | 8 schedule times displayed in grid |
| 2 | Enable "Daily Cues" toggle | Toggle turns ON |
| 3 | [Debug] Check scheduled notifications | 8 notifications scheduled |

**Note**: To test faster, temporarily modify `constants/schedule.ts` to add a time 2 minutes from now.

---

### TC-03: Notification → Session Flow

**Precondition**: Permission granted, cues enabled

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Wait for scheduled notification | Notification appears: "Sit in silence" |
| 2 | Tap notification | App opens |
| 3 | Observe session | Full-screen meditation UI shows |
| 4 | Observe audio | Selected sound plays (if not quiet mode) |
| 5 | Observe timer | Countdown from 1:00 → 0:00 |
| 6 | Wait 60 seconds | Session ends, audio stops, returns to home |

---

### TC-04: 60-Second Audio Cutoff

**Precondition**: Audio files present, quiet mode OFF

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Tap "Start Session" on home screen | Session starts |
| 2 | Start a stopwatch | Measure actual duration |
| 3 | Wait without interaction | Audio continues |
| 4 | Observe at 60 seconds | Audio stops (±1 second tolerance) |
| 5 | Observe session | Session overlay dismisses |

**Pass Criteria**: Audio duration = 60 ± 1 second

---

### TC-05: Quiet Mode

**Precondition**: Audio files present

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Settings | Settings screen appears |
| 2 | Enable "Quiet Mode" toggle | Toggle turns ON |
| 3 | Note: Sound picker should appear disabled | UI is dimmed |
| 4 | Return to Home | Settings save |
| 5 | Tap "Start Session" | Session starts |
| 6 | Observe | NO audio plays, visual session works |
| 7 | Wait 60 seconds | Session completes normally |

---

### TC-06: Sound Selection

**Precondition**: Audio files present, quiet mode OFF

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Settings | Sound picker shows 3 options |
| 2 | Select "Gentle Chime" | Radio button updates |
| 3 | Return to Home, start session | Selected sound plays |
| 4 | End session | — |
| 5 | Repeat with "Soft Bell" | Different sound plays |

---

### TC-07: Permission Denied State

**Precondition**: Notification permission denied

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Settings | Permission banner shows warning state |
| 2 | Observe banner text | "Notifications disabled" message |
| 3 | Tap "Open Settings" | OS app settings opens |
| 4 | Enable notifications in OS | — |
| 5 | Return to app | Banner updates to granted state |

---

### TC-08: Auto-Start on App Open

**Precondition**: Modified schedule to have slot in ±2 minutes

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Set schedule slot to 1 min from now | Edit `constants/schedule.ts` |
| 2 | Close app completely | App not in memory |
| 3 | Wait 1 minute | — |
| 4 | Open app (NOT from notification) | — |
| 5 | Observe | Session auto-starts |

---

### TC-09: Duplicate Prevention

**Precondition**: Within ±2 min of schedule slot

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open app, session auto-starts | Session running |
| 2 | Tap "tap to exit" to dismiss | Returns to home |
| 3 | Close and reopen app immediately | — |
| 4 | Observe | Session does NOT restart (already triggered) |

---

### TC-10: Settings Persistence

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Settings | — |
| 2 | Disable "Daily Cues" | Toggle OFF |
| 3 | Enable "Quiet Mode" | Toggle ON |
| 4 | Select "Soft Bell" | Radio selected |
| 5 | Force close app | — |
| 6 | Reopen app, go to Settings | All settings preserved |

---

## Regression Checklist

Before release, verify:

- [ ] App builds without errors (`npm run build`)
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] All 10 test cases pass
- [ ] iOS Simulator: Session works
- [ ] Android Emulator: Session works
- [ ] Audio files play correctly
- [ ] 60-second cutoff works
- [ ] Settings persist across app restarts
