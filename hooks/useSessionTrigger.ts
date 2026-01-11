import { useEffect, useState, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import {
    findNearestSlot,
    getSlotDateKey,
    TRIGGER_WINDOW_MINUTES,
    getAllScheduleSlots,
} from '../constants/schedule';
import { StorageService } from '../services';

/**
 * Hook to detect if a meditation session should auto-start
 * based on proximity to a scheduled time slot (fixed or custom).
 */
export function useSessionTrigger() {
    const [shouldStartSession, setShouldStartSession] = useState(false);
    const [triggeredSlotId, setTriggeredSlotId] = useState<string | null>(null);
    const hasChecked = useRef(false);

    const checkTrigger = useCallback(async () => {
        try {
            // Load settings to get custom slots
            const settings = await StorageService.loadSettings();
            const allSlots = getAllScheduleSlots(settings.customSlots);

            const now = new Date();
            const nearest = findNearestSlot(allSlots, now);

            if (!nearest) {
                setShouldStartSession(false);
                return;
            }

            const { slot, diffMinutes } = nearest;

            // Check if within the trigger window (±2 minutes)
            if (Math.abs(diffMinutes) > TRIGGER_WINDOW_MINUTES) {
                setShouldStartSession(false);
                return;
            }

            // Check if this slot was already triggered today
            const slotKey = getSlotDateKey(slot.id);
            const alreadyTriggered = await StorageService.isSlotTriggered(slotKey);

            if (alreadyTriggered) {
                console.log('Slot already triggered today:', slot.id);
                setShouldStartSession(false);
                return;
            }

            // Mark slot as triggered and start session
            await StorageService.markSlotTriggered(slotKey);
            setTriggeredSlotId(slot.id);
            setShouldStartSession(true);

            console.log('Auto-starting session for slot:', slot.id);
        } catch (error) {
            console.error('Error checking session trigger:', error);
            setShouldStartSession(false);
        }
    }, []);

    // Check on mount and when app comes to foreground
    useEffect(() => {
        // Initial check
        if (!hasChecked.current) {
            hasChecked.current = true;
            checkTrigger();
        }

        // Listen for app state changes
        const handleAppStateChange = (nextState: AppStateStatus) => {
            if (nextState === 'active') {
                checkTrigger();
            }
        };

        const subscription = AppState.addEventListener('change', handleAppStateChange);

        return () => {
            subscription.remove();
        };
    }, [checkTrigger]);

    const clearTrigger = useCallback(() => {
        setShouldStartSession(false);
        setTriggeredSlotId(null);
    }, []);

    const manualTrigger = useCallback((slotId: string) => {
        setTriggeredSlotId(slotId);
        setShouldStartSession(true);
    }, []);

    return {
        shouldStartSession,
        triggeredSlotId,
        clearTrigger,
        manualTrigger,
        recheckTrigger: checkTrigger,
    };
}
