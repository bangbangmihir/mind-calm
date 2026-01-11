/**
 * Core type definitions for Mind Traffic app
 */

export interface Settings {
  /** Whether daily cues are enabled */
  enabled: boolean;
  /** ID of the selected sound */
  selectedSound: SoundId;
  /** If true, show meditation screen without audio */
  quietMode: boolean;
  /** ISO timestamp of last triggered slot (for duplicate prevention) */
  lastTriggeredSlot: string | null;
  /** User-added custom schedule times */
  customSlots: CustomScheduleSlot[];
}

export type SoundId = 'tibetan_bowl' | 'gentle_chime' | 'soft_bell';

export interface SoundOption {
  id: SoundId;
  name: string;
  file: string;
}

export interface ScheduleSlot {
  id: string;
  hour: number;
  minute: number;
  label: string;
  isCustom?: boolean;
}

export interface CustomScheduleSlot {
  id: string;
  hour: number;
  minute: number;
}

export type NotificationPermissionStatus = 'granted' | 'denied' | 'undetermined';

export interface SessionState {
  isActive: boolean;
  remainingSeconds: number;
  triggeredSlotId: string | null;
}

export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  selectedSound: 'tibetan_bowl',
  quietMode: false,
  lastTriggeredSlot: null,
  customSlots: [],
};
