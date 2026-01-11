import { useState, useEffect, useCallback } from 'react';
import { Settings, DEFAULT_SETTINGS, CustomScheduleSlot } from '../types';
import { StorageService } from '../services';
import { generateCustomSlotId } from '../constants/schedule';

/**
 * Hook for accessing and updating app settings
 */
export function useSettings() {
    const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
    const [isLoading, setIsLoading] = useState(true);

    // Load settings on mount
    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const loaded = await StorageService.loadSettings();
            setSettings(loaded);
        } catch (error) {
            console.error('Error loading settings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateSettings = useCallback(async (updates: Partial<Settings>) => {
        try {
            await StorageService.saveSettings(updates);
            setSettings(prev => ({ ...prev, ...updates }));
        } catch (error) {
            console.error('Error updating settings:', error);
            throw error;
        }
    }, []);

    const toggleEnabled = useCallback(async () => {
        await updateSettings({ enabled: !settings.enabled });
    }, [settings.enabled, updateSettings]);

    const toggleQuietMode = useCallback(async () => {
        await updateSettings({ quietMode: !settings.quietMode });
    }, [settings.quietMode, updateSettings]);

    /**
     * Add a custom schedule time
     */
    const addCustomSlot = useCallback(async (hour: number, minute: number) => {
        const id = generateCustomSlotId(hour, minute);

        // Check if this time already exists
        const exists = settings.customSlots.some(s => s.hour === hour && s.minute === minute);
        if (exists) {
            console.log('Custom slot already exists:', hour, minute);
            return false;
        }

        const newSlot: CustomScheduleSlot = { id, hour, minute };
        const updatedSlots = [...settings.customSlots, newSlot];
        await updateSettings({ customSlots: updatedSlots });
        return true;
    }, [settings.customSlots, updateSettings]);

    /**
     * Remove a custom schedule time by ID
     */
    const removeCustomSlot = useCallback(async (slotId: string) => {
        const updatedSlots = settings.customSlots.filter(s => s.id !== slotId);
        await updateSettings({ customSlots: updatedSlots });
    }, [settings.customSlots, updateSettings]);

    /**
     * Clear all custom slots
     */
    const clearCustomSlots = useCallback(async () => {
        await updateSettings({ customSlots: [] });
    }, [updateSettings]);

    return {
        settings,
        isLoading,
        updateSettings,
        toggleEnabled,
        toggleQuietMode,
        addCustomSlot,
        removeCustomSlot,
        clearCustomSlots,
        reload: loadSettings,
    };
}
