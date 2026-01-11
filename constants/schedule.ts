import { ScheduleSlot, CustomScheduleSlot } from '../types';

/**
 * Fixed daily schedule times for meditation cues.
 * These times are in the user's local timezone.
 */
export const FIXED_SCHEDULE_SLOTS: ScheduleSlot[] = [
    { id: 'slot_0330', hour: 3, minute: 30, label: '3:30 AM' },
    { id: 'slot_0545', hour: 5, minute: 45, label: '5:45 AM' },
    { id: 'slot_0700', hour: 7, minute: 0, label: '7:00 AM' },
    { id: 'slot_1030', hour: 10, minute: 30, label: '10:30 AM' },
    { id: 'slot_1230', hour: 12, minute: 30, label: '12:30 PM' },
    { id: 'slot_1730', hour: 17, minute: 30, label: '5:30 PM' },
    { id: 'slot_1930', hour: 19, minute: 30, label: '7:30 PM' },
    { id: 'slot_2130', hour: 21, minute: 30, label: '9:30 PM' },
];

// For backward compatibility
export const SCHEDULE_SLOTS = FIXED_SCHEDULE_SLOTS;

/**
 * Session duration in milliseconds (60 seconds)
 */
export const SESSION_DURATION_MS = 60 * 1000;

/**
 * Session duration in seconds
 */
export const SESSION_DURATION_SECONDS = 60;

/**
 * Window in minutes for auto-triggering session on app open
 */
export const TRIGGER_WINDOW_MINUTES = 2;

/**
 * Format hour and minute to readable time label
 */
export function formatTimeLabel(hour: number, minute: number): string {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    const displayMinute = minute.toString().padStart(2, '0');
    return `${displayHour}:${displayMinute} ${period}`;
}

/**
 * Convert custom slots to full ScheduleSlot format
 */
export function customToScheduleSlot(custom: CustomScheduleSlot): ScheduleSlot {
    return {
        id: custom.id,
        hour: custom.hour,
        minute: custom.minute,
        label: formatTimeLabel(custom.hour, custom.minute),
        isCustom: true,
    };
}

/**
 * Get all schedule slots (fixed + custom), sorted by time
 */
export function getAllScheduleSlots(customSlots: CustomScheduleSlot[] = []): ScheduleSlot[] {
    const customConverted = customSlots.map(customToScheduleSlot);
    const allSlots = [...FIXED_SCHEDULE_SLOTS, ...customConverted];

    // Sort by time (hour * 60 + minute)
    return allSlots.sort((a, b) => {
        const aMinutes = a.hour * 60 + a.minute;
        const bMinutes = b.hour * 60 + b.minute;
        return aMinutes - bMinutes;
    });
}

/**
 * Generate unique ID for a custom slot
 */
export function generateCustomSlotId(hour: number, minute: number): string {
    return `custom_${hour.toString().padStart(2, '0')}${minute.toString().padStart(2, '0')}`;
}

/**
 * Get the next occurrence of a schedule slot from now
 */
export function getNextSlotOccurrence(slot: ScheduleSlot, fromDate: Date = new Date()): Date {
    const next = new Date(fromDate);
    next.setHours(slot.hour, slot.minute, 0, 0);

    // If this time has already passed today, schedule for tomorrow
    if (next <= fromDate) {
        next.setDate(next.getDate() + 1);
    }

    return next;
}

/**
 * Find the nearest schedule slot to the current time
 */
export function findNearestSlot(
    allSlots: ScheduleSlot[],
    now: Date = new Date()
): { slot: ScheduleSlot; diffMinutes: number } | null {
    if (allSlots.length === 0) return null;

    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    let nearestSlot: ScheduleSlot | null = null;
    let smallestAbsDiff = Infinity;
    let nearestDiff = 0;

    for (const slot of allSlots) {
        const slotMinutes = slot.hour * 60 + slot.minute;
        const diff = slotMinutes - nowMinutes;
        const absDiff = Math.abs(diff);

        if (absDiff < smallestAbsDiff) {
            smallestAbsDiff = absDiff;
            nearestSlot = slot;
            nearestDiff = diff;
        }
    }

    return nearestSlot ? { slot: nearestSlot, diffMinutes: nearestDiff } : null;
}

/**
 * Check if current time is within the trigger window of a slot
 */
export function isWithinTriggerWindow(
    slot: ScheduleSlot,
    windowMinutes: number = TRIGGER_WINDOW_MINUTES,
    now: Date = new Date()
): boolean {
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const slotMinutes = slot.hour * 60 + slot.minute;
    const diff = Math.abs(slotMinutes - nowMinutes);

    return diff <= windowMinutes;
}

/**
 * Generate a unique key for a slot on a specific date (for duplicate prevention)
 */
export function getSlotDateKey(slotId: string, date: Date = new Date()): string {
    const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
    return `${slotId}_${dateStr}`;
}
