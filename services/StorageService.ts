import AsyncStorage from '@react-native-async-storage/async-storage';
import { Settings, DEFAULT_SETTINGS } from '../types';

const SETTINGS_KEY = '@mind_traffic_settings';

/**
 * Storage service for persisting app settings
 */
export const StorageService = {
    /**
     * Load settings from storage, returns defaults if not found
     */
    async loadSettings(): Promise<Settings> {
        try {
            const json = await AsyncStorage.getItem(SETTINGS_KEY);
            if (json) {
                const stored = JSON.parse(json);
                // Merge with defaults to handle new fields
                return { ...DEFAULT_SETTINGS, ...stored };
            }
            return DEFAULT_SETTINGS;
        } catch (error) {
            console.error('Error loading settings:', error);
            return DEFAULT_SETTINGS;
        }
    },

    /**
     * Save settings to storage (partial update)
     */
    async saveSettings(updates: Partial<Settings>): Promise<void> {
        try {
            const current = await this.loadSettings();
            const updated = { ...current, ...updates };
            await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Error saving settings:', error);
            throw error;
        }
    },

    /**
     * Get a single setting value
     */
    async getSetting<K extends keyof Settings>(key: K): Promise<Settings[K]> {
        const settings = await this.loadSettings();
        return settings[key];
    },

    /**
     * Clear all settings (reset to defaults)
     */
    async clearSettings(): Promise<void> {
        try {
            await AsyncStorage.removeItem(SETTINGS_KEY);
        } catch (error) {
            console.error('Error clearing settings:', error);
            throw error;
        }
    },

    /**
     * Mark a slot as triggered to prevent duplicate plays
     */
    async markSlotTriggered(slotKey: string): Promise<void> {
        await this.saveSettings({ lastTriggeredSlot: slotKey });
    },

    /**
     * Check if a slot has already been triggered
     */
    async isSlotTriggered(slotKey: string): Promise<boolean> {
        const lastTriggered = await this.getSetting('lastTriggeredSlot');
        return lastTriggered === slotKey;
    },
};
