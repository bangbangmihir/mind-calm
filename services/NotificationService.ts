import * as Notifications from 'expo-notifications';
import { Linking } from 'react-native';
import { getAllScheduleSlots, FIXED_SCHEDULE_SLOTS } from '../constants/schedule';
import { NotificationPermissionStatus, CustomScheduleSlot } from '../types';
import { StorageService } from './StorageService';

// Configure notification behavior
Notifications.setNotificationHandler({
    handleNotification: async () => {
        return {
            shouldShowAlert: true,
            shouldPlaySound: true, // Play notification sound
            shouldSetBadge: false,
            shouldShowBanner: true,
            shouldShowList: true,
        };
    },
});

/**
 * Notification service for scheduling daily meditation cues
 */
export const NotificationService = {
    /**
     * Request notification permission from the user
     */
    async requestPermission(): Promise<boolean> {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();

        if (existingStatus === 'granted') {
            return true;
        }

        const { status } = await Notifications.requestPermissionsAsync();
        return status === 'granted';
    },

    /**
     * Get current notification permission status
     */
    async getPermissionStatus(): Promise<NotificationPermissionStatus> {
        const { status } = await Notifications.getPermissionsAsync();

        if (status === 'granted') return 'granted';
        if (status === 'denied') return 'denied';
        return 'undetermined';
    },

    /**
     * Schedule local notifications for all daily time slots (fixed + custom)
     * Should be called on app startup and when enabling notifications
     */
    async scheduleAllNotifications(): Promise<void> {
        try {
            // Cancel existing notifications first
            await this.cancelAllNotifications();

            // Check permission
            const hasPermission = await this.requestPermission();
            if (!hasPermission) {
                console.log('Notification permission not granted');
                return;
            }

            // Get custom slots from storage
            const settings = await StorageService.loadSettings();
            const allSlots = getAllScheduleSlots(settings.customSlots);

            // Get user's selected sound file for notifications
            const soundFile = `${settings.selectedSound}.mp3`;

            // Schedule a notification for each time slot
            for (const slot of allSlots) {
                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: 'Sit in silence',
                        body: 'One minute. Return to stillness.',
                        data: { slotId: slot.id },
                        // Use user's selected 1-minute meditation sound
                        sound: settings.quietMode ? false : soundFile,
                    },
                    trigger: {
                        type: Notifications.SchedulableTriggerInputTypes.DAILY,
                        hour: slot.hour,
                        minute: slot.minute,
                    },
                });
            }

            console.log(`Scheduled ${allSlots.length} notifications with sound: ${settings.quietMode ? 'off' : soundFile}`);
        } catch (error) {
            console.error('Error scheduling notifications:', error);
            throw error;
        }
    },

    /**
     * Cancel all scheduled notifications
     */
    async cancelAllNotifications(): Promise<void> {
        try {
            await Notifications.cancelAllScheduledNotificationsAsync();
        } catch (error) {
            console.error('Error canceling notifications:', error);
        }
    },

    /**
     * Get count of scheduled notifications
     */
    async getScheduledCount(): Promise<number> {
        const scheduled = await Notifications.getAllScheduledNotificationsAsync();
        return scheduled.length;
    },

    /**
     * Add listener for when user taps on a notification
     * @returns cleanup function
     */
    addResponseListener(
        callback: (slotId: string | null) => void
    ): () => void {
        const subscription = Notifications.addNotificationResponseReceivedListener(
            (response: Notifications.NotificationResponse) => {
                const slotId = response.notification.request.content.data?.slotId as string | null;
                callback(slotId);
            }
        );

        return () => subscription.remove();
    },

    /**
     * Add listener for notifications received while app is in foreground
     * @returns cleanup function
     */
    addReceivedListener(
        callback: (slotId: string | null) => void
    ): () => void {
        const subscription = Notifications.addNotificationReceivedListener(
            (notification: Notifications.Notification) => {
                const slotId = notification.request.content.data?.slotId as string | null;
                callback(slotId);
            }
        );

        return () => subscription.remove();
    },

    /**
     * Open system settings for notification permissions
     */
    async openSettings(): Promise<void> {
        await Linking.openSettings();
    },
};
